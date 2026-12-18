import { describe, expect, it } from 'vitest';
import { MED_SCHOOLS } from '../data/medSchools';
import { classHistory, comparableGpa, scoreContext, screenSchool } from './admissions';
import { buildCatalog, filterSchools, comparisonText, sourceName, EMPTY_FILTERS } from './catalog';
import { importBackup, mergeProfile } from './profileDefaults';
import { useProfileStore } from '../store/profileStore';

const lookup = (id) => MED_SCHOOLS.find((s) => s.id === id);
const va = mergeProfile();
const check = (id, score, updates = {}, year = 2028) => screenSchool(lookup(id), { ...va, ...updates }, score, year);

describe('admissions evidence', () => {
  it('does not infer an offer from an interview, an enrollment or an aggregate pool', () => {
    const offers = MED_SCHOOLS.filter((s) => classHistory(s)?.offerRate != null);
    expect(offers.map((s) => s.id).sort((a,b) => a-b)).toEqual([56,58,83,84,95,120]);
    expect(classHistory(lookup(56)).offerRate).toBe(5.62);
    expect(classHistory(lookup(120)).offerRate).toBeCloseTo(404 / 11844 * 100);
    expect(classHistory(lookup(154)).offerRate).toBeNull();
    expect(classHistory(lookup(154)).interviewRate).toBeCloseTo(332 / 6542 * 100);
    expect(classHistory({ applications: 100, matriculants: 2 })).toBeNull();
  });

  it('does not impute an MCAT or mix science and cumulative GPAs', () => {
    expect(scoreContext(va).value).toBeNull();
    expect(check(151, 528).status).toBe('pending');
    expect(check(151, 528, {mcat: 511, mcatType: 'official'}).status).toBe('review');
    expect(check(153, null).status).toBe('pending');
    expect(check(152, 528).status).toBe('unknown');
    expect(comparableGpa(lookup(117), va)).toBeNull();
    expect(comparableGpa(lookup(117), { ...va, scienceConfirmed: true })).toBe(3.75);
    expect(comparableGpa(lookup(153), va)).toBe(3.76);
  });

  it('separates published requirements, conditional review and missing data', () => {
    expect(check(153, 502).status).toBe('below');
    expect(check(153, 503).status).toBe('met');
    expect(check(153, 510, { gpa: 3.29 }).status).toBe('below');
    expect(check(154, 500).status).toBe('below');
    expect(check(154, 503).status).toBe('review');
    expect(check(154, 504).status).toBe('met');
    expect(check(209, 496).status).toBe('review');
    expect(check(209, 518).status).toBe('review');
    expect(check(210, 498).status).toBe('below');
    expect(check(210, 499).status).toBe('pending');
    expect(check(210, 499, { scienceConfirmed: true }).status).toBe('pending');
    expect(check(210, 499, { aacomasScienceGpa: 3 }).status).toBe('met');
    expect(check(210, 520, { scienceConfirmed: true, aacomasScienceGpa: 2.99 }).status).toBe('below');
    expect(check(213, 506, { gpa: 2.9 }).status).toBe('review');
    expect(check(58, 498, {}, 2027).mcat).toBe(496);
    expect(check(58, 498, {}, 2028).status).toBe('below');
  });

  it('checks pathways and residency before test comparisons', () => {
    for (const id of [37, 47, 75, 89]) expect(check(id, 528).status).toBe('restricted');
    for (const id of [103, 156, 86, 79]) expect(check(id, 528).status).toBe('review');
    expect(check(103, 510, { state: 'NC', scienceConfirmed: true }).status).toBe('met');
    expect(check(2, 508).status).toBe('below');
    expect(check(2, 508, { state: 'AL' }).status).toBe('met');
    expect(check(149, 498, { gpa: 3.59 }).status).toBe('below');
  });

  it('does not confuse a preferred number with a cutoff or ignore special routes', () => {
    expect(check(24, 504).status).toBe('review');
    expect(check(24, 505).status).toBe('unknown');
    expect(check(154, 503, {gpa: 3.69}).status).toBe('below');
    expect(check(197, 491, {state: 'OH'}).status).toBe('unknown');
    expect(check(197, 491).status).toBe('below');
    expect(check(199, 487).status).toBe('review');
    expect(check(219, 500, {gpa: 2.75}).status).toBe('review');
    expect(check(219, 499, {gpa: 2.75}).status).toBe('below');
  });

  it('keeps source types, missing figures and decimal score differences explicit', () => {
    const catalog = buildCatalog(va, 510, 2028);
    const from = (source) => filterSchools(catalog, { ...EMPTY_FILTERS, source }, []).map((s) => s.id);
    expect(from('direct')).toHaveLength(84);
    expect(from('school')).toHaveLength(37);
    expect(from('aacom')).toHaveLength(47);
    expect(from('unavailable')).toHaveLength(17);
    for (const id of [26,98,104]) {
      expect(sourceName(lookup(id))).toBe('Mixed sources');
      expect(from('aggregator')).toContain(id);
      expect(from('school')).not.toContain(id);
    }
    expect(comparisonText(514,514.03,1)).toBe('0.03 below');
    expect(comparisonText(3.76,3.79,2)).toBe('0.03 below');
    expect(comparisonText(null,514,1)).toBeNull();
  });

  it('has a primary citation for every automated screen in the catalog', () => {
    for (const school of buildCatalog(va, 510, 2028)) {
      expect(school).not.toHaveProperty('probability');
      if (school.screen.checks.length) {
        expect(school.screen.links.length, school.name).toBeGreaterThan(0);
        for (const l of school.screen.links) expect(l.url).toMatch(/^https:\/\//);
      }
    }
  });

  it('filters without admitting unknown costs or flight-only schools', () => {
    const filter = (opts) => filterSchools(buildCatalog(va, 510, 2028), { ...EMPTY_FILTERS, ...opts }, [153]);
    expect(filter({ state: 'VA' })).toHaveLength(6);
    for (const [query, id] of [['vcu', 153], ['UVA', 152], ['EVMS', 151], ['CUNY', 89], ['GW', 24]]) {
      expect(filter({ query }).map((s) => s.id)).toContain(id);
    }
    expect(filter({ budget: '0' }).map((s) => s.id)).toContain(58);
    expect(filter({ budget: '80000', hours: '5' }).every((s) => s.travel.hours <= 5 && s.costs?.tuition != null)).toBe(true);
    expect(filter({ state: 'HI', hours: '50' })).toHaveLength(0);
    expect(filter({ starred: true, degree: 'MD', screen: 'met' }).map((s) => s.id)).toEqual([153]);
  });
});

describe('profile safety', () => {
  it('never overwrites a real score while comparing scenarios', () => {
    const state = useProfileStore.getState();
    state.updateProfile({ mcat: 511, mcatType: 'official' });
    state.setScenario(503);
    state.setScenario(529);
    const { profile, scenario } = useProfileStore.getState();
    expect(scoreContext(profile, scenario)).toEqual({ value: 503, label: 'Scenario' });
    expect(profile.mcat).toBe(511);
    state.setScenario(null);
    expect(scoreContext(profile)).toEqual({ value: 511, label: 'Official' });
    state.resetToDefault();
  });

  it('preserves old saves without treating an unverified score as official', () => {
    const migrated = mergeProfile({ mcat: 510, schoolShortlist: [151, 152, 151], taskStatus: { letters: true } });
    expect(migrated.mcat).toBe(510);
    expect(scoreContext(migrated).value).toBeNull();
    expect(migrated.schoolShortlist).toEqual([151, 152]);
    expect(migrated.taskStatus.letters).toBe(true);
    expect(mergeProfile({ mcat: 529 }).mcat).toBeNull();
  });

  it('rejects corrupted backups as a unit', () => {
    for (const patch of [{mcat: 529}, {mcat: 510.4}, {gpa: 4.3}, {scienceGpa: -1}, {aacomasScienceGpa: 4.25}, {activities: {teaching: -5}}, {schoolShortlist: [2222]}, {testDate: '2027-02-30'}]) {
      expect(() => importBackup({ ...va, ...patch })).toThrow();
    }
    expect(importBackup(va)).toEqual(va);
  });
});
