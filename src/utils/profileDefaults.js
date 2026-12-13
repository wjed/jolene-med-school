import { JOLENE_DEFAULT_ACTIVITIES } from '../data/activities';

// Starting profile, updated from Jolene's resume (Dec 2026). Whatever she
// enters in the app is saved in her browser and takes priority over this.
export const DEFAULT_PROFILE = {
  name: 'Jolene VanderHeyden',
  school: 'Penn State University',
  major: 'Integrative Science (B.S.)',
  minor: 'Psychology',
  year: 'Junior',
  gradYear: 2028,
  state: 'VA',        // Legal residence (home is in Virginia), used for in-state odds
  gpa: 3.76,          // Dean's List every semester
  scienceGpa: 3.75,   // Not on the resume; carried over from the earlier profile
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
