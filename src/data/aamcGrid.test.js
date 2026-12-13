import { describe, expect, it } from 'vitest';
import { ALL_APPLICANTS, GPA_BANDS, MCAT_BANDS, gpaBand, mcatBandIndex } from './aamcGrid';

describe('AAMC GPA and MCAT grid', () => {
  it('has a cell for every MCAT band in every GPA band', () => {
    GPA_BANDS.forEach((band) => expect(band.cells).toHaveLength(MCAT_BANDS.length));
    expect(ALL_APPLICANTS.cells).toHaveLength(MCAT_BANDS.length);
  });

  it('adds up to the AAMC totals', () => {
    const acceptees = GPA_BANDS.reduce((sum, band) => sum + band.all[0], 0);
    const applicants = GPA_BANDS.reduce((sum, band) => sum + band.all[1], 0);

    expect(acceptees).toBe(ALL_APPLICANTS.all[0]);
    expect(applicants).toBe(ALL_APPLICANTS.all[1]);
  });

  it('matches its own rates to the counts', () => {
    GPA_BANDS.forEach((band) => band.cells.forEach((cell) => {
      if (!cell) return;
      const [acceptees, applicants, rate] = cell;
      expect(Math.abs((acceptees / applicants) * 100 - rate)).toBeLessThan(0.06);
    }));
  });

  it('finds the right bands', () => {
    expect(gpaBand(3.76).label).toBe('3.60 to 3.79');
    expect(gpaBand(3.795).label).toBe('3.80 and up');
    expect(gpaBand(4).label).toBe('3.80 and up');
    expect(gpaBand(0)).toBeNull();
    expect(MCAT_BANDS[mcatBandIndex(511)].label).toBe('510 to 513');
    expect(mcatBandIndex(528)).toBe(MCAT_BANDS.length - 1);
    expect(mcatBandIndex(null)).toBe(-1);
  });
});
