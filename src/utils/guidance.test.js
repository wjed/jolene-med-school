import { describe, expect, it } from 'vitest';
import { MED_SCHOOLS } from '../data/medSchools';
import { getAdvisorTopics, getPriorityActions, getSchoolGuidance } from './guidance';
import { getRankedSchools } from './scoring';
import { mergeProfile } from './profileDefaults';

describe('deterministic guidance', () => {
  it('builds topic playbooks without an LLM', () => {
    const topics = getAdvisorTopics(mergeProfile());

    expect(topics.map((topic) => topic.id)).toContain('strategy');
    expect(topics.map((topic) => topic.id)).toContain('data');
  });

  it('prioritizes MCAT when it is missing', () => {
    const actions = getPriorityActions(mergeProfile({ mcat: null }));

    expect(actions[0].id).toBe('mcat');
  });

  it('loads a broad national school list', () => {
    expect(MED_SCHOOLS.length).toBeGreaterThan(190);
    expect(MED_SCHOOLS.some((school) => school.degree === 'MD')).toBe(true);
    expect(MED_SCHOOLS.some((school) => school.degree === 'DO')).toBe(true);
  });

  it('creates school guidance from ranked local data', () => {
    const profile = mergeProfile();
    const school = getRankedSchools(profile)[0];
    const guidance = getSchoolGuidance(profile, school);

    expect(guidance.title).toBe(school.name);
    expect(guidance.summary).toContain(school.degree);
  });
});
