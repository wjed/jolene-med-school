import { describe, expect, it } from 'vitest';
import { mergeProfile } from '../utils/profileDefaults';
import { getApplicationTasks, getNextTasks, getPlanProgress } from './applicationPlan';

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

  it('puts the MCAT first when there is no score yet', () => {
    const next = getNextTasks(mergeProfile({ mcat: null }));

    expect(next[0].id).toBe('mcat-date');
    expect(next).toHaveLength(3);
  });

  it('asks about a retake below 511 and treats it as a separate task', () => {
    const profile = mergeProfile({ mcat: 506, taskStatus: { 'mcat-date': true } });
    const first = getApplicationTasks(profile)[0];

    expect(first.id).toBe('mcat-retake');
    expect(getNextTasks(profile)[0].id).toBe('mcat-retake');
  });

  it('skips tasks that were checked off by hand', () => {
    const profile = mergeProfile({ mcat: null, taskStatus: { 'mcat-date': true } });

    expect(getNextTasks(profile).map((task) => task.id)).not.toContain('mcat-date');
  });
});
