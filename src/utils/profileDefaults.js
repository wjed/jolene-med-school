import { US_STATES } from '../data/states';
import { validMcat } from './admissions';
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
  state: 'VA',
  gpa: 3.76,          // Dean's List every semester
  scienceGpa: 3.75,   // Not on the resume; carried over from the earlier profile
  scienceConfirmed: false,
  aacomasScienceGpa: null,
  mcat: null,
  mcatType: 'unconfirmed',
  verifiedActivities: {},
  startYear: null,
  testDate: null,
  schoolDeadlines: {},
  targetSpecialty: 'Pediatrics',
  activities: { ...JOLENE_DEFAULT_ACTIVITIES },
  schoolShortlist: [],
  taskStatus: {},
};

export const validGpa = (n) => Number.isFinite(n) && n >= 0 && n <= 4 && Math.abs(n * 100 - Math.round(n * 100)) < 1e-7;
export const validCount = (n) => Number.isSafeInteger(n) && n >= 0;
const validYear = (n) => Number.isInteger(n) && n >= 2000 && n <= 2100;
const isRecord = (o) => o != null && typeof o === 'object' && !Array.isArray(o);
const validState = (value) => US_STATES.some(([code]) => code === value);
const validFlags = (v) => isRecord(v) && Object.values(v).every((flag) => typeof flag === 'boolean');
export function validDate(text) {
  if (typeof text !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const date = new Date(text + 'T00:00:00Z');
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0,10) === text;
}
const validSchoolId = (id) => Number.isInteger(id) && id >= 1 && id <= 223;
const validDeadlines = (v) => isRecord(v) && Object.entries(v).every(([key, date]) => {
  const match = /^(\d{4})-([1-9]\d{0,2})-(primary|secondary)$/.exec(key);
  if (!match || !validDate(date)) return false;
  const start = Number(match[1]);
  const year = Number(date.slice(0, 4));
  return validYear(start) && validSchoolId(Number(match[2])) && (year === start || year === start - 1);
});

const validators = {
  mcat: (v) => v === null || validMcat(v),
  mcatType: (v) => ['official', 'practice', 'unconfirmed'].includes(v),
  gpa: validGpa, scienceGpa: validGpa, scienceConfirmed: (v) => typeof v === 'boolean',
  aacomasScienceGpa: (v) => v === null || validGpa(v),
  state: validState, gradYear: validYear, startYear: (v) => v === null || validYear(v),
  testDate: (v) => v === null || validDate(v),
  schoolDeadlines: validDeadlines, taskStatus: validFlags, verifiedActivities: validFlags,
  schoolShortlist: (v) => Array.isArray(v) && v.every(validSchoolId),
};

// Read old saves field by field. A malformed value must not wipe lists and tasks.
// Imported backups are checked as a unit before replacing anything.
export function mergeProfile(data = {}, strict = false) {
  if (strict && (!isRecord(data) || !('gpa' in data) || !('activities' in data))) throw new Error('Choose an exported profile.');
  const source = isRecord(data) ? data : {};
  const profile = { ...DEFAULT_PROFILE, activities: { ...DEFAULT_PROFILE.activities } };
  for (const key of Object.keys(profile)) {
    if (key === 'activities' || !Object.hasOwn(source, key)) continue;
    const value = source[key];
    const valid = validators[key] ? validators[key](value) : typeof value === 'string';
    if (valid) profile[key] = value;
    else if (strict) throw new Error('Invalid field ' + key + '.');
    else if (key === 'schoolShortlist' && Array.isArray(value)) profile[key] = value.filter((id) => validators.schoolShortlist([id]));
  }
  profile.schoolShortlist = [...new Set(profile.schoolShortlist)];
  if (!profile.mcat) profile.mcatType = 'unconfirmed';
  if (!validGpa(source.scienceGpa)) profile.scienceConfirmed = false;
  if (!isRecord(source.activities) && strict) throw new Error('Invalid activity data.');
  for (const id of Object.keys(profile.activities)) {
    const value = source.activities?.[id];
    if (value === undefined) continue;
    if (validCount(value)) profile.activities[id] = value;
    else if (strict) throw new Error('Invalid activity count.');
  }
  return profile;
}

export function importBackup(data) {
  return mergeProfile(data, true);
}
