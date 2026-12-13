import { describe, expect, it } from 'vitest';
import {
  classifySchool,
  computeApplicationScore,
  computeSchoolProbability,
  computeStatImpact,
} from './scoring';
import { mergeProfile } from './profileDefaults';

describe('application scoring', () => {
  it('is deterministic for the default profile', () => {
    const profile = mergeProfile();

    expect(computeApplicationScore(profile)).toEqual(computeApplicationScore(profile));
  });

  it('rewards entering a stronger MCAT score', () => {
    const profile = mergeProfile({ mcat: null });
    const baseline = computeApplicationScore(profile).total;
    const withMcat = computeApplicationScore({ ...profile, mcat: 515 }).total;

    expect(withMcat).toBeGreaterThan(baseline);
  });

  it('keeps school probabilities bounded', () => {
    const profile = mergeProfile({ gpa: 4, scienceGpa: 4, mcat: 528 });
    const school = { gpa: 3.5, mcat: 500, acceptRate: 80, inStateBonus: true, state: 'PA', pediatricsFocus: 5 };

    expect(computeSchoolProbability(profile, school)).toBeLessThanOrEqual(95);
  });

  it('classifies school buckets by probability thresholds', () => {
    expect(classifySchool(36)).toBe('safety');
    expect(classifySchool(12)).toBe('target');
    expect(classifySchool(4)).toBe('reach');
    expect(classifySchool(3.9)).toBe('longshot');
  });

  it('reports stat impact and reachable school movement', () => {
    const profile = mergeProfile({ mcat: null });
    const impact = computeStatImpact(profile, 'mcat', 515);

    expect(impact.scoreAfter).toBeGreaterThan(impact.scoreBefore);
    expect(Number.isFinite(impact.newSchoolsUnlocked)).toBe(true);
  });
});
