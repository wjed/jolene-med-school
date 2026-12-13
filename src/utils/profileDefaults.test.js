import { describe, expect, it } from 'vitest';
import { DEFAULT_PROFILE, mergeProfile } from './profileDefaults';

describe('profile defaults', () => {
  it('merges imported profile fields with default activities', () => {
    const profile = mergeProfile({
      name: 'Jolene V.',
      activities: {
        clinical_hours: 700,
      },
    });

    expect(profile.name).toBe('Jolene V.');
    expect(profile.activities.clinical_hours).toBe(700);
    expect(profile.activities.research_hours).toBe(DEFAULT_PROFILE.activities.research_hours);
    expect(profile.schoolShortlist).toEqual([]);
  });

  it('keeps a complete default profile when import data is empty', () => {
    const profile = mergeProfile();

    expect(profile.school).toBe('Penn State University');
    expect(profile.activities.teaching).toBeGreaterThan(0);
    expect(profile.schoolShortlist).toEqual([]);
    expect(profile.taskStatus).toEqual({});
  });

  it('preserves imported shortlisted schools', () => {
    const profile = mergeProfile({ schoolShortlist: [12, 33, 44], taskStatus: { letters: true } });

    expect(profile.schoolShortlist).toEqual([12, 33, 44]);
    expect(profile.taskStatus).toEqual({ letters: true });
  });
});
