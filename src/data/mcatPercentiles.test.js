import { describe, expect, it } from 'vitest';
import { describePercentile, mcatPercentile, ordinal } from './mcatPercentiles';

describe('MCAT percentiles', () => {
  it('matches the AAMC table at a few known points', () => {
    expect(mcatPercentile(472)).toBe(0);
    expect(mcatPercentile(500)).toBe(48);
    expect(mcatPercentile(505)).toBe(64);
    expect(mcatPercentile(524)).toBe(99);
    expect(mcatPercentile(510.4)).toBeNull();
    expect(mcatPercentile(508)).toBe(74);
    expect(mcatPercentile(510)).toBe(79);
    expect(mcatPercentile(515)).toBe(91);
    expect(mcatPercentile(528)).toBe(100);
  });

  it('returns null outside the score range', () => {
    expect(mcatPercentile(471)).toBeNull();
    expect(mcatPercentile(529)).toBeNull();
    expect(mcatPercentile(null)).toBeNull();
  });

  it('writes ordinals the way people say them', () => {
    expect(['1', '2', '3', '4', '11', '12', '13', '21', '82', '91'].map((n) => ordinal(Number(n)))).toEqual([
      '1st', '2nd', '3rd', '4th', '11th', '12th', '13th', '21st', '82nd', '91st',
    ]);
    expect(describePercentile(511)).toBe('82nd percentile');
  });
});
