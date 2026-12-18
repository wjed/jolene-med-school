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

  it('adds the relevant service tasks for saved schools only', () => {
    const ids = (...schoolShortlist) => getApplicationTasks(mergeProfile({ schoolShortlist })).map((t) => t.id);
    expect(ids(153)).not.toContain('aacomas-prep');
    expect(ids(209,210).filter((id) => id === 'aacomas-prep')).toHaveLength(1);
    expect(ids(207)).toContain('tmdsas-prep');
    expect(ids(207)).not.toContain('aacomas-prep');
    expect(ids(206)).toContain('aacomas-prep');
  });

  it('counts an official result regardless of score', () => {
    for (const mcat of [480, 506, 515]) {
      const profile = mergeProfile({ mcat, mcatType: 'official' });
      expect(getApplicationTasks(profile)[0].autoComplete).toBe(true);
      expect(getPlanProgress(profile).completed).toBe(1);
    }
  });

  it('puts the MCAT first when there is no score yet', () => {
    const next = getNextTasks(mergeProfile({ mcat: null }));

    expect(next[0].id).toBe('mcat-official');
    expect(next).toHaveLength(3);
  });

  it('does not confuse a practice score or old scheduling task with a completed exam', () => {
    for (const mcatType of ['practice', 'unconfirmed']) {
      const profile = mergeProfile({ mcat: 520, mcatType, taskStatus: { 'mcat-date': true } });
      expect(getNextTasks(profile)[0].id).toBe('mcat-official');
    }
  });

  it('skips tasks that were checked off by hand', () => {
    const profile = mergeProfile({ mcat: null, taskStatus: { 'mcat-official': true } });

    expect(getNextTasks(profile).map((task) => task.id)).not.toContain('mcat-official');
    expect(getPlanProgress(profile).completed).toBe(1);
  });
});
