import { describe, expect, it } from 'vitest';
import { applicationFees } from '../data/cycle';
import { describeWait, formatDate, getMilestones, getNextMilestone, nextBusinessDay, planYears } from './timeline';

const DEC_2026 = new Date(2026, 11, 12);

describe('timeline', () => {
  it('offers her graduation year and two gap years', () => {
    expect(planYears({ gradYear: 2028 }, DEC_2026)).toEqual({ startYear: 2028, applyYear: 2027, options: [2028, 2029, 2030] });
    expect(planYears({ gradYear: 2028, startYear: 2029 }, DEC_2026).startYear).toBe(2029);
    expect(planYears({ gradYear: 2028, startYear: 2035 }, DEC_2026).startYear).toBe(2035);
  });

  it('preserves an active cycle across the opening date and year rollover', () => {
    const profile = { gradYear: 2028, startYear: 2028 };
    expect(planYears({ gradYear: 2026 }, DEC_2026).options[0]).toBe(2027);
    for (const date of [new Date(2027, 3, 30), new Date(2027, 4, 1), new Date(2028, 1, 1)]) {
      expect(planYears(profile, date).startYear).toBe(2028);
      expect(planYears(profile, date).options).toContain(2028);
    }
  });

  it('moves weekend dates to the next business day', () => {
    expect(formatDate(nextBusinessDay(new Date(2026, 7, 1)))).toBe('August 3, 2026');
    expect(formatDate(nextBusinessDay(new Date(2027, 7, 1)))).toBe('August 2, 2027');
    expect(formatDate(nextBusinessDay(new Date(2028, 3, 17)))).toBe('April 17, 2028');
  });

  it('uses the published 2027 dates and labels later cycles as projected', () => {
    const published = getMilestones(2027);
    expect(published[0].when).toBe('May 5, 2026');
    expect(published[2].when).toBe('June 26, 2026');
    expect(published.find((m) => m.id === 'early-decision').when).toBe('August 3, 2026');

    const later = getMilestones(2028);
    expect(later[0].when).toBe('Early May 2027');
    expect(later[0].detail).toMatch(/Projected/);
    expect(later.find((m) => m.id === 'first-offers').when).toBe('October 15, 2027');
    expect(later.find((m) => m.id === 'narrow-three').when).toBe('April 17, 2028');
    expect(later.find((m) => m.id === 'choose-school').when).toBe('May 1, 2028');
  });

  it('keeps milestones in date order', () => {
    const dates = getMilestones(2029).map((m) => m.date.getTime());
    expect([...dates].sort((a, b) => a - b)).toEqual(dates);
  });

  it('finds the next milestone and how far off it is', () => {
    const next = getNextMilestone(2028, DEC_2026);
    expect(next.id).toBe('amcas-opens');
    expect(describeWait(next.date, DEC_2026)).toBe('In about 5 months');
  });

  it('adds up primary application fees', () => {
    expect(applicationFees(0, 0).total).toBe(0);
    expect(applicationFees(20, 0).amcas).toBe(1092);
    expect(applicationFees(15, 5)).toEqual({ amcas: 852, aacomas: 438, total: 1290 });
  });
});
