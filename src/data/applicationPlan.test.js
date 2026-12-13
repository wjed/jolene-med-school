import { describe, expect, it } from 'vitest';
import { mergeProfile } from '../utils/profileDefaults';
import { getApplicationTasks, getCompetencyCoverage, getPlanProgress } from './applicationPlan';

describe('application plan', () => {
  it('creates source-backed tasks for a premed applicant', () => {
    const tasks = getApplicationTasks(mergeProfile());

    expect(tasks.length).toBeGreaterThan(6);
    expect(tasks.every((task) => task.sourceIds.length > 0)).toBe(true);
    expect(tasks.map((task) => task.id)).toContain('school-shortlist');
  });

  it('auto-completes data-driven tasks when profile thresholds are met', () => {
    const profile = mergeProfile({
      mcat: 515,
      schoolShortlist: Array.from({ length: 15 }, (_, index) => index + 1),
      activities: {
        shadowing_hours: 100,
        volunteering_hours: 150,
        publications: 1,
      },
    });
    const progress = getPlanProgress(profile);

    expect(progress.completed).toBeGreaterThanOrEqual(5);
  });

  it('maps activities into competency coverage', () => {
    const coverage = getCompetencyCoverage(mergeProfile());

    expect(coverage.some((competency) => competency.status === 'strong')).toBe(true);
    expect(coverage.some((competency) => competency.id === 'scientific')).toBe(true);
  });
});
