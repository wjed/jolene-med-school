import { JOLENE_DEFAULT_ACTIVITIES } from '../data/activities';

export const DEFAULT_PROFILE = {
  name: 'Jolene VanderHeyden',
  school: 'Penn State University',
  major: 'Integrative Sciences (B.S.)',
  minor: 'Psychology',
  year: 'Sophomore',
  gradYear: 2028,
  state: 'PA',
  gpa: 3.8,
  scienceGpa: 3.75,
  mcat: null,
  targetSpecialty: 'Pediatrics',
  activities: { ...JOLENE_DEFAULT_ACTIVITIES },
  schoolShortlist: [],
  taskStatus: {},
};

export function mergeProfile(data = {}) {
  return {
    ...DEFAULT_PROFILE,
    ...data,
    activities: {
      ...DEFAULT_PROFILE.activities,
      ...(data.activities ?? {}),
    },
    schoolShortlist: Array.isArray(data.schoolShortlist) ? data.schoolShortlist : [],
    taskStatus: data.taskStatus && typeof data.taskStatus === 'object' ? data.taskStatus : {},
  };
}

export function createProfileSnapshot(profile, score) {
  return {
    date: new Date().toISOString(),
    score,
    gpa: profile.gpa,
    mcat: profile.mcat,
    clinical: profile.activities.clinical_hours ?? 0,
    research: profile.activities.research_hours ?? 0,
    teaching: profile.activities.teaching ?? 0,
  };
}
