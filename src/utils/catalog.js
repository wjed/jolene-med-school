import { MED_SCHOOLS } from '../data/medSchools';
import { SCHOOL_ALIASES } from '../data/admissionRules';
import { screenSchool } from './admissions';
import { withSchoolFacts } from './schoolFacts';

export function buildCatalog(profile, score, startYear, source = MED_SCHOOLS) {
  return withSchoolFacts(source, profile).map((school) => ({
    ...school, screen: screenSchool(school, profile, score, startYear),
  }));
}

export const EMPTY_FILTERS = {
  query: '', state: '', degree: '', screen: '', hours: '', budget: '', source: '',
  starred: false, pediatric: false, sort: 'distance',
};

export const SORT_LABELS = {
  distance: 'Closest to Home', name: 'School Name', tuition: 'Lowest Tuition',
  mcat: 'Lowest Class MCAT', gpa: 'Lowest Overall GPA',
};

export function sortSchools(schools, key) {
  const get = {
    distance: (s) => s.travel?.hours,
    tuition: (s) => s.costs?.tuition,
    mcat: (s) => s.mcat,
    gpa: (s) => s.gpaType === 'science' ? null : s.gpa,
  }[key];
  return [...schools].sort((a, b) => {
    const diff = get ? (get(a) ?? Infinity) - (get(b) ?? Infinity) : 0;
    return diff || a.name.localeCompare(b.name);
  });
}

function normalized(s) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.'’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

function mixedSources(school) {
  return school.gpaSourceType === 'aggregator' || school.mcatSourceType === 'aggregator';
}

export function filterSchools(schools, filters, saved) {
  const { query, degree, state, screen, hours, budget, source, pediatric, starred, sort } = filters;
  const terms = normalized(query).split(' ').filter(Boolean);
  const matches = schools.filter((s) => {
    if (degree && s.degree !== degree || state && s.state !== state) return false;
    if (starred && !saved.includes(s.id) || pediatric && !s.details?.childrensHospital) return false;
    if (screen && s.screen.status !== screen) return false;
    const category = mixedSources(s) ? 'aggregator' : s.sourceType;
    if (source === 'direct' && !['school','aacom'].includes(category)) return false;
    if (source && source !== 'direct' && source !== category) return false;
    if (budget !== '' && (s.costs?.tuition == null || s.costs.tuition > Number(budget))) return false;
    if (hours !== '' && (s.travel?.hours == null || s.travel.hours > Number(hours))) return false;
    if (!terms.length) return true;
    const haystack = normalized([s.name, s.formerName, s.city, s.stateName, s.state, SCHOOL_ALIASES[s.id]].join(' '));
    return terms.every((word) => word.length === 2 ? haystack.split(' ').includes(word) : haystack.includes(word));
  });
  return sortSchools(matches, sort);
}

export function comparisonText(value, reference, digits) {
  if (reference == null || value == null) return null;
  const precision = Math.max(digits, String(reference).split('.')[1]?.length ?? 0);
  const diff = Number((value - reference).toFixed(precision));
  if (!diff) return 'Same as reported';
  const amount = digits === 2 ? Math.abs(diff).toFixed(2) : Math.abs(diff);
  return amount + (diff > 0 ? ' above' : ' below');
}

export function sourceName(s) {
  if (mixedSources(s)) return 'Mixed sources';
  return { school: 'School', aacom: 'AACOM', aggregator: 'Third-party', unavailable: 'No class figures' }[s.sourceType];
}
