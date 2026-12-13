import { describe, expect, it } from 'vitest';
import { MED_SCHOOLS } from './medSchools';
import { SCHOOL_DETAILS, SCHOOL_DETAILS_META } from './schoolDetails';

const entries = Object.entries(SCHOOL_DETAILS).map(([id, details]) => [Number(id), details]);
const schoolsById = new Map(MED_SCHOOLS.map((school) => [school.id, school]));
const TIERS = ['Tier 1', 'Tier 2', 'Tier 3', 'Tier 4', 'Unranked'];
const isYear = (value) => {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  return Boolean(match) && (Number(match[1]) + 1) % 100 === Number(match[2]);
};

describe('school details', () => {
  it('keeps the origin rough', () => {
    const { lat, lon } = SCHOOL_DETAILS_META.origin;
    expect(Number.isInteger(lat * 10)).toBe(true);
    expect(Number.isInteger(lon * 10)).toBe(true);
  });

  it('only uses ids that exist in MED_SCHOOLS', () => {
    for (const [id] of entries) expect(schoolsById.has(id), `id ${id}`).toBe(true);
    expect(entries.length).toBeGreaterThan(200);
  });

  it('has coordinates inside the US and its territories', () => {
    for (const [id, d] of entries) {
      expect(d.lat, `lat ${id}`).toBeGreaterThan(17);
      expect(d.lat, `lat ${id}`).toBeLessThan(65);
      expect(d.lon, `lon ${id}`).toBeGreaterThan(-160);
      expect(d.lon, `lon ${id}`).toBeLessThan(-64);
    }
  });

  it('has sane drive times, and none for islands without a road route', () => {
    for (const [id, d] of entries) {
      const state = schoolsById.get(id).state;
      if (state === 'PR' || state === 'HI') {
        expect(d.driveHours, `drive ${id}`).toBeUndefined();
        continue;
      }
      expect(d.driveHours, `driveHours ${id}`).toBeGreaterThan(0);
      expect(d.driveHours, `driveHours ${id}`).toBeLessThan(60);
      expect(d.driveMiles, `driveMiles ${id}`).toBeGreaterThan(0);
      expect(d.driveMiles, `driveMiles ${id}`).toBeLessThan(3500);
      const mph = d.driveMiles / d.driveHours;
      expect(mph, `speed ${id}`).toBeGreaterThan(20);
      expect(mph, `speed ${id}`).toBeLessThan(75);
    }
  });

  it('has sane costs with a year attached', () => {
    for (const [id, d] of entries) {
      const costs = ['tuitionResident', 'tuitionNonresident', 'coaResident', 'coaNonresident'].filter((key) => d[key] != null);
      if (costs.length === 0) continue;
      expect(isYear(d.costYear), `costYear ${id}`).toBe(true);
      if (d.coaYear != null) expect(isYear(d.coaYear), `coaYear ${id}`).toBe(true);
      for (const key of costs) {
        expect(Number.isInteger(d[key]), `${key} ${id}`).toBe(true);
        expect(d[key], `${key} ${id}`).toBeGreaterThanOrEqual(0);
        expect(d[key], `${key} ${id}`).toBeLessThan(key.startsWith('coa') ? 200000 : 120000);
      }
      if (d.coaYear == null) {
        if (d.coaResident != null && d.tuitionResident != null) expect(d.coaResident, `coa ${id}`).toBeGreaterThan(d.tuitionResident);
        if (d.coaNonresident != null && d.tuitionNonresident != null) expect(d.coaNonresident, `coa ${id}`).toBeGreaterThan(d.tuitionNonresident);
      }
      if (d.tuitionResident != null && d.tuitionNonresident != null) {
        // Out-of-state students never pay meaningfully less; a few schools list slightly lower fees for them.
        expect(d.tuitionNonresident, `nonresident ${id}`).toBeGreaterThanOrEqual(0.99 * d.tuitionResident);
      }
    }
  });

  it('uses known U.S. News tier labels', () => {
    for (const [id, d] of entries) {
      if (d.usNewsResearch == null && d.usNewsPrimaryCare == null) continue;
      expect(TIERS, `research ${id}`).toContain(d.usNewsResearch);
      expect(TIERS, `primary care ${id}`).toContain(d.usNewsPrimaryCare);
      expect(d.usNewsEdition, `edition ${id}`).toMatch(/^\d{4}$/);
    }
  });

  it('cites a source for every entry with cost, ranking or hospital facts', () => {
    // Location and drive time are sourced in the file header; everything else needs a source on the entry.
    const sourcedKeys = ['tuitionResident', 'tuitionNonresident', 'coaResident', 'coaNonresident', 'costNote',
      'usNewsResearch', 'usNewsPrimaryCare', 'childrensHospital'];
    for (const [id, d] of entries) {
      if (sourcedKeys.some((key) => d[key] != null)) {
        expect(Array.isArray(d.sources) && d.sources.length > 0, `sources ${id}`).toBe(true);
      }
      for (const source of d.sources ?? []) {
        expect(source.label, `label ${id}`).toBeTruthy();
        expect(source.url, `url ${id}`).toMatch(/^https:\/\//);
      }
      if (d.website != null) expect(d.website, `website ${id}`).toMatch(/^https:\/\//);
    }
  });
});
