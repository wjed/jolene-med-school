import { describe, expect, it } from 'vitest';
import { MED_SCHOOLS, MED_SCHOOL_SOURCE_INFO } from './medSchools';

const SOURCE_TYPES = ['school', 'aamc', 'aacom', 'aggregator', 'unavailable'];

describe('medSchools data', () => {
  it('keeps every original school id (starred schools are saved by id)', () => {
    const ids = new Set(MED_SCHOOLS.map((s) => s.id));
    for (let id = 1; id <= 223; id += 1) expect(ids.has(id)).toBe(true);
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
      expect(s).not.toHaveProperty('acceptRate');
      if (s.sourceType === 'unavailable') {
        expect(s.gpa).toBeNull();
        expect(s.mcat).toBeNull();
        expect(s.gpaNote || s.statsNote).toBeTruthy();
        expect(s.mcatNote || s.statsNote).toBeTruthy();
      } else {
        expect(s.gpa).toBeGreaterThanOrEqual(0);
        expect(s.gpa).toBeLessThanOrEqual(4);
        expect(s.mcat).toBeGreaterThanOrEqual(472);
        expect(s.mcat).toBeLessThanOrEqual(528);
      }
      expect(typeof s.source).toBe('string');
      expect(s.sourceUrl).toMatch(/^https:\/\//);
    }
  });

  it('requires a source and cohort note for each comparison', () => {
    for (const s of MED_SCHOOLS) {
      expect(s.sourceUrl).not.toMatch(/wikipedia\.org/);
      expect(s.source).not.toMatch(/placeholder|tier estimate/i);
      if (s.mcatSourceType || s.gpaSourceType) expect(s.otherSources.some((t) => t.url.includes('shemmassian'))).toBe(true);
      expect(SOURCE_TYPES).toContain(s.sourceType);
      if (s.sourceType !== 'unavailable') {
        expect(['school', 'aamc', 'aacom', 'aggregator']).toContain(s.sourceType);
        if (s.sourceType === 'aggregator') expect(s.statsType).toBe('unspecified');
        else expect(['median', 'mean']).toContain(s.statsType);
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
      if (s.mcatMin != null) expect(s.mcatMin).toBeLessThanOrEqual(528);
      if (s.gpaMin != null) expect(s.gpaMin).toBeLessThanOrEqual(4);
      if (s.classStats !== undefined) {
        for (const [k, v] of Object.entries(s.classStats)) {
          if (k === 'publishedRate') expect(v).toBeGreaterThan(0);
          else if (k === 'asOf' || k === 'rateSource') expect(typeof v).toBe('string');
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
    const textFields = ['asOf', 'gpaNote', 'mcatNote', 'statsNote', 'residencyNote', 'eligibilityNote', 'requirements', 'accreditation', 'formerName'];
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

  it('keeps the source info keys the UI reads', () => {
    for (const k of ['generatedAt', 'schoolListSource', 'schoolListUrl', 'lcmeUrl', 'aoaUrl', 'aamcFactsUrl', 'note']) {
      expect(typeof MED_SCHOOL_SOURCE_INFO[k]).toBe('string');
    }
  });
});
