import { describe, expect, it } from 'vitest';
import { MED_SCHOOLS } from '../data/medSchools';
import { mcatCoverage, mcatRange, publishedMcatSchools, steepestStretch } from './mcatCoverage';

const sample = [
  { degree: 'MD', mcat: 510, sourceType: 'school' },
  { degree: 'MD', mcat: 515, sourceType: 'aggregator' },
  { degree: 'MD', mcat: 520, sourceType: 'estimate' },
  { degree: 'DO', mcat: 504.6, sourceType: 'aacom' },
];

describe('MCAT coverage', () => {
  it('leaves out schools on placeholder numbers', () => {
    expect(publishedMcatSchools(sample)).toHaveLength(3);
  });

  it('defaults the chart to school and AACOM figures for the MCAT specifically', () => {
    const direct = publishedMcatSchools(MED_SCHOOLS, true);
    expect(direct).toHaveLength(86);
    expect(publishedMcatSchools(MED_SCHOOLS)).toHaveLength(206);
    expect(direct.some((s) => s.id === 98)).toBe(false);
    expect(direct.some((s) => s.id === 26)).toBe(true);
  });

  it('counts schools with a typical MCAT at or below each score', () => {
    const { scores, series } = mcatCoverage(sample, 504, 516);
    const md = series.find((s) => s.degree === 'MD');
    const dos = series.find((s) => s.degree === 'DO');

    expect(scores[0]).toBe(504);
    expect(md.total).toBe(2);
    expect(md.counts[scores.indexOf(509)]).toBe(0);
    expect(md.counts[scores.indexOf(510)]).toBe(1);
    expect(md.counts[scores.indexOf(515)]).toBe(2);
    expect(dos.counts[scores.indexOf(504)]).toBe(0);
    expect(dos.counts[scores.indexOf(505)]).toBe(1);
  });

  it('pads the range by a point and stays on the MCAT scale', () => {
    expect(mcatRange(sample)).toEqual({ low: 503, high: 516 });
    expect(mcatRange([{ degree: 'MD', mcat: 528, sourceType: 'school' }])).toEqual({ low: 527, high: 528 });
  });

  it('finds the stretch where the count climbs the most', () => {
    const stretch = steepestStretch([500, 501, 502, 503, 504, 505], [0, 1, 1, 6, 9, 9], 2);

    expect(stretch).toMatchObject({ from: 502, to: 504, fromCount: 1, toCount: 9 });
  });

  it('never decreases and ends at the total for the real data', () => {
    const { low, high } = mcatRange(MED_SCHOOLS);
    const { series } = mcatCoverage(MED_SCHOOLS, low, high);

    for (const s of series) {
      for (let i = 1; i < s.counts.length; i += 1) expect(s.counts[i]).toBeGreaterThanOrEqual(s.counts[i - 1]);
      expect(s.counts[0]).toBe(0);
      expect(s.counts[s.counts.length - 1]).toBe(s.total);
    }
  });
});
