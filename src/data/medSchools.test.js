import { describe, expect, it } from 'vitest';
import { MED_SCHOOLS, MED_SCHOOL_SOURCE_INFO, TIER_LABELS, TIER_COLORS } from './medSchools';

const SOURCE_TYPES = ['school', 'aamc', 'aacom', 'aggregator', 'estimate'];

describe('medSchools data', () => {
  it('keeps every original school id (starred schools are saved by id)', () => {
    const ids = new Set(MED_SCHOOLS.map((s) => s.id));
    for (let id = 1; id <= 212; id += 1) expect(ids.has(id)).toBe(true);
  });

  it('has unique ids and names', () => {
    const ids = MED_SCHOOLS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    const names = MED_SCHOOLS.map((s) => s.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('gives every school the fields the UI relies on', () => {
    for (const s of MED_SCHOOLS) {
      expect(typeof s.name).toBe('string');
      expect(['MD', 'DO']).toContain(s.degree);
      expect(s.state).toMatch(/^[A-Z]{2}$/);
      expect(typeof s.stateName).toBe('string');
      expect(s.gpa).toBeGreaterThanOrEqual(3.0);
      expect(s.gpa).toBeLessThanOrEqual(4.0);
      expect(s.mcat).toBeGreaterThanOrEqual(490);
      expect(s.mcat).toBeLessThanOrEqual(528);
      expect(s.acceptRate).toBeGreaterThan(0);
      expect(s.acceptRate).toBeLessThan(100);
      expect(Object.keys(TIER_LABELS)).toContain(String(s.tier));
      expect(typeof s.inStateBonus).toBe('boolean');
      expect(['curated', 'estimated']).toContain(s.dataQuality);
      expect(typeof s.source).toBe('string');
      expect(s.sourceUrl).toMatch(/^https:\/\//);
    }
  });

  it('only marks numbers as curated when a real source and class are cited', () => {
    for (const s of MED_SCHOOLS) {
      expect(s.sourceUrl).not.toMatch(/wikipedia\.org/);
      if (s.sourceType !== undefined) expect(SOURCE_TYPES).toContain(s.sourceType);
      if (s.dataQuality === 'curated') {
        expect(['school', 'aamc', 'aacom', 'aggregator']).toContain(s.sourceType);
        expect(['median', 'mean']).toContain(s.statsType);
        expect(typeof s.asOf).toBe('string');
      }
      if (s.sourceType === 'aggregator') expect(s.source).toMatch(/third-party/i);
    }
  });

  it('keeps optional numeric fields in sensible ranges', () => {
    for (const s of MED_SCHOOLS) {
      for (const k of ['inStatePercent', 'inStateApplicantPercent']) {
        if (s[k] !== undefined) {
          expect(s[k]).toBeGreaterThanOrEqual(0);
          expect(s[k]).toBeLessThanOrEqual(100);
        }
      }
      if (s.mcatMin !== undefined) expect(s.mcatMin).toBeLessThanOrEqual(s.mcat);
      if (s.gpaMin !== undefined) expect(s.gpaMin).toBeLessThanOrEqual(s.gpa);
      if (s.classStats !== undefined) {
        for (const [k, v] of Object.entries(s.classStats)) {
          if (k === 'asOf') expect(typeof v).toBe('string');
          else expect(Number.isInteger(v)).toBe(true);
        }
      }
      if (s.otherSources !== undefined) {
        for (const o of s.otherSources) {
          expect(typeof o.label).toBe('string');
          expect(o.url).toMatch(/^https:\/\//);
        }
      }
    }
  });

  it('keeps text notes as strings and apply restrictions to known values', () => {
    const textFields = ['asOf', 'gpaNote', 'mcatNote', 'statsNote', 'acceptRateSource', 'residencyNote', 'eligibilityNote', 'requirements', 'accreditation', 'formerName'];
    for (const s of MED_SCHOOLS) {
      for (const k of textFields) {
        if (s[k] !== undefined) expect(typeof s[k]).toBe('string');
      }
      if (s.applyRestriction !== undefined) {
        expect(['in-state-only', 'bs-md-only']).toContain(s.applyRestriction);
        expect(typeof s.eligibilityNote).toBe('string');
      }
    }
  });

  it('keeps the source info keys and tier tables the UI reads', () => {
    for (const k of ['generatedAt', 'schoolListSource', 'schoolListUrl', 'lcmeUrl', 'aoaUrl', 'aamcFactsUrl', 'note']) {
      expect(typeof MED_SCHOOL_SOURCE_INFO[k]).toBe('string');
    }
    expect(Object.keys(TIER_LABELS)).toEqual(['1', '2', '3', '4', '5']);
    expect(Object.keys(TIER_COLORS)).toEqual(['1', '2', '3', '4', '5']);
  });
});
