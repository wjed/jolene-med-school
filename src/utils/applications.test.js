import { describe, expect, it } from 'vitest';
import { MED_SCHOOLS } from '../data/medSchools';
import { MCAT_DATES } from '../data/mcatDates';
import { AMCAS_2027, AACOMAS_2027, SECONDARIES_2027, DO_SUPPLEMENTS_2027 } from '../data/deadlines';
import { DATA_SOURCES } from '../data/sources';
import { applicationBudget, getDeadlines, publishedDeadlines, service, asLocalDate } from './applications';
import { getNextMilestone, programMilestones } from './timeline';
import { importBackup, mergeProfile, validDate } from './profileDefaults';

const all = MED_SCHOOLS;
const school = (id) => all.find((s) => s.id === id);
const list = (...ids) => ids.map(school);
const profile = mergeProfile();

describe('application routes and fees', () => {
  it('distinguishes statewide, national and combined degree applications', () => {
    expect(all.filter((s) => service(s) === 'TMDSAS')).toHaveLength(14);
    expect(service(school(139))).toBe('AMCAS');
    expect(service(school(206))).toBe('AACOMAS');
    expect(service(school(89))).toBe('BS/MD');
    expect(applicationBudget(list(205, 207, 138, 89, 221))).toMatchObject({ total: 235, excluded: 2, texas: 235 });
  });

  it('calculates the six Virginia applications from the two services separately', () => {
    expect(applicationBudget(all.filter((s) => s.state === 'VA'))).toMatchObject({
      amcas: 324, aacomas: 258, total: 582, counts: { AMCAS: 4, AACOMAS: 2, TMDSAS: 0 },
    });
  });

  it('does not charge a second time for a campus on the same designation', () => {
    for (const pair of [[209,162], [172,199], [189,195]]) {
      expect(applicationBudget(list(...pair)).total).toBe(198);
    }
    expect(applicationBudget(list(200,174)).total).toBe(258);
    expect(applicationBudget([]).total).toBe(0);
  });
});

describe('published school dates', () => {
  it('accounts for omissions explicitly and links every published cutoff', () => {
    expect(Object.keys(AMCAS_2027)).toHaveLength(151);
    expect(Object.keys(AACOMAS_2027)).toHaveLength(53);
    expect(Object.keys(SECONDARIES_2027)).toHaveLength(126);
    expect(Object.keys(DO_SUPPLEMENTS_2027)).toHaveLength(44);
    expect(all.filter((s) => !publishedDeadlines(s).primary).map((s) => s.id).sort((a,b) => a-b)).toEqual([89,172,173,221]);
    for (const s of all) {
      const row = publishedDeadlines(s);
      const plan = getDeadlines(s, profile, 2027);
      for (const kind of ['primary','secondary']) {
        if (row[kind]) {
          expect(row[kind + 'Url'], s.name).toMatch(/^https:\/\//);
          expect(validDate(row[kind]), s.name).toBe(true);
        }
        if (plan[kind]) expect(plan[kind].slice(0,4)).toMatch(/^202[67]$/);
      }
      if (row.days) expect(row.secondaryUrl).toMatch(/^https:/);
      if (row.note) expect(row.note.url).toMatch(/^https:/);
      if (plan.primary && plan.secondary) expect(plan.primary <= plan.secondary, s.name).toBe(true);
    }
  });

  it('keeps differences between schools and directories visible and plans around earlier dates', () => {
    const uva = getDeadlines(school(152), profile, 2027);
    expect(uva.reference.primary).toBe('2026-11-02');
    expect(uva.primary).toBe('2026-11-01');
    expect(getDeadlines(school(184),profile,2027).primary).toBe('2027-04-08');
    expect(getDeadlines(school(206),profile,2027).primary).toBe('2027-03-15');
    expect(getDeadlines(school(210),profile,2027).secondary).toBe('2027-03-15');
  });

  it('keeps the clock from an invitation separate from a calendar date', () => {
    expect(getDeadlines(school(153),profile,2027)).toMatchObject({ primary:'2026-10-15', days:30, secondary:null });
    expect(getDeadlines(school(153),profile,2028)).toMatchObject({ primary:null, days:null, secondary:null });
  });

  it('uses an exact-year publication where one is available', () => {
    expect(getDeadlines(school(157), profile, 2028)).toMatchObject({ primary:'2027-11-01', secondary:'2027-12-15' });
    expect(getDeadlines(school(157), profile, 2029)).toMatchObject({ primary:null, secondary:null });
    for (const s of all.filter((s) => s.id !== 157)) {
      expect(getDeadlines(s,profile,2028), s.name).toMatchObject({primary:null, secondary:null, days:null});
    }
  });

  it('isolates user dates by year and school and ignores dates for removed schools', () => {
    const p = importBackup({ ...profile, schoolDeadlines: { '2028-153-primary':'2027-10-10' } });
    expect(getDeadlines(school(153),p,2028).primary).toBe('2027-10-10');
    expect(getDeadlines(school(153),p,2029).primary).toBeNull();
    expect(getDeadlines(school(152),p,2028).primary).toBeNull();
    const next = (saved) => getNextMilestone(2028, new Date(2027,9,1), saved, p);
    expect(next(list(153)).date).toEqual(new Date(2027,9,10));
    expect(next(list(152)).date).not.toEqual(new Date(2027,9,10));
    for (const dates of [{ '2028-153-primary':'2026-10-10' }, { '2028-555-secondary':'2027-11-01' }]) {
      expect(() => importBackup({ ...profile, schoolDeadlines: dates })).toThrow();
    }
  });
});

describe('calendar and milestone sources', () => {
  it('uses 2027 U.S. exam dates, including dates offered at limited locations', () => {
    expect(MCAT_DATES).toHaveLength(35);
    expect(new Set(MCAT_DATES.map(([test]) => test)).size).toBe(35);
    expect(MCAT_DATES).toContainEqual(['2027-01-30','2027-03-02',true]);
    for (const [exam,release] of MCAT_DATES) {
      expect(validDate(exam) && validDate(release)).toBe(true);
      expect(asLocalDate(release).getTime()).toBeGreaterThan(asLocalDate(exam).getTime());
    }
    const plan = programMilestones(2028, list(153,210,205), '2027-04-10');
    expect(plan.find((m) => m.id === 'scores').when).toBe('May 11, 2027');
    expect(plan.find((m) => m.id === 'scores').projected).toBeFalsy();
    for (const item of plan) for (const id of item.sourceIds) expect(DATA_SOURCES[id]?.url).toMatch(/^https:/);
  });

  it('matches the schedule to the selected services', () => {
    const doOnly = programMilestones(2028, list(210));
    expect(doOnly.map((m) => m.id)).toContain('aacomas-open');
    expect(doOnly.map((m) => m.id)).not.toContain('amcas-opens');
    expect(programMilestones(2027, list(207)).find((m) => m.id === 'texas-due').when).toBe('October 1, 2026');
  });
});
