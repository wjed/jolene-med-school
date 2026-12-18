import { AMCAS_DIRECTORY, AMCAS_2027, AACOMAS_2027, SECONDARIES_2027, DO_SUPPLEMENTS_2027, SCHOOL_GUIDANCE_2027, SCHOOL_DATES_2028 } from '../data/deadlines';
import { applicationFees, PUBLISHED_CYCLE } from '../data/cycle';
import { VCOM_CAMPUSES, msarSource } from '../data/admissionRules';
import { DATA_SOURCES } from '../data/sources';

const TEXAS_PROGRAMS = [136, 137, 138, 140, 141, 142, 143, 144, 145, 146, 147, 148, 205, 207];
export function service(school) {
  if (school.id === 89) return 'BS/MD';
  if (school.id === 221) return 'Unconfirmed';
  if (TEXAS_PROGRAMS.includes(school.id)) return 'TMDSAS';
  return school.degree === 'MD' ? 'AMCAS' : 'AACOMAS';
}

// Count application designations, not every campus as a separate purchase.
function designation(id) {
  if (VCOM_CAMPUSES.includes(id)) return 209;
  if (id === 189) return 195; // TouroCOM selects campuses in one application.
  if (id === 172) return 199; // LECOM Jacksonville is part of the Erie application.
  return id;
}

export function applicationBudget(schools) {
  const programs = { AMCAS: new Set(), AACOMAS: new Set(), TMDSAS: new Set() };
  let excluded = 0;
  for (const school of schools) {
    const ids = programs[service(school)];
    if (ids) ids.add(designation(school.id));
    else excluded++;
  }
  const counts = Object.fromEntries(Object.entries(programs).map(([key, set]) => [key, set.size]));
  const fees = applicationFees(counts.AMCAS, counts.AACOMAS);
  const texas = counts.TMDSAS ? 235 : 0;
  return { counts, ...fees, texas, total: fees.total + texas, excluded };
}

export function publishedDeadlines(school, startYear = PUBLISHED_CYCLE.startYear) {
  const { id } = school;
  const channel = service(school);
  const official = startYear === 2028 && SCHOOL_DATES_2028[id];
  if (official) {
    return {
      year: startYear, channel,
      primary: official.primary, primaryUrl: official.url,
      secondary: official.secondary, secondaryUrl: official.url, days: null,
    };
  }
  const isTexas = channel === 'TMDSAS';
  const secondary = SECONDARIES_2027[id];
  const aacom = school.otherSources?.find((s) => s.url.includes('aacom.org'))?.url ?? school.sourceUrl;
  const primary = isTexas ? '2026-10-01' : id === 213 ? '2026-11-15'
    : AMCAS_2027[id] ?? AACOMAS_2027[id] ?? null;
  const primaryUrl = isTexas ? DATA_SOURCES.tmdsasDates.url
    : id === 213 ? 'https://medicine.asu.edu/admissions/dates-deadlines'
    : channel === 'AMCAS' ? AMCAS_DIRECTORY : aacom;
  return {
    year: PUBLISHED_CYCLE.startYear,
    channel, primary, primaryUrl,
    secondary: secondary?.[1] ?? DO_SUPPLEMENTS_2027[id] ?? null,
    days: secondary?.[2] ?? null,
    secondaryUrl: secondary ? msarSource('secondary', secondary[0]).url : DO_SUPPLEMENTS_2027[id] ? aacom : null,
    note: SCHOOL_GUIDANCE_2027[id],
  };
}

export function getDeadlines(school, profile, startYear) {
  const reference = publishedDeadlines(school, startYear);
  const key = startYear + '-' + school.id + '-';
  const manual = profile.schoolDeadlines ?? {};
  const sameYear = startYear === reference.year;
  function planningDate(kind) {
    if (manual[key + kind]) return manual[key + kind];
    if (!sameYear) return null;
    return [reference[kind], reference.note?.[kind]].filter(Boolean).sort()[0] ?? null;
  }
  return {
    reference, key,
    primary: planningDate('primary'),
    secondary: planningDate('secondary'),
    days: sameYear ? reference.days : null,
  };
}

export function asLocalDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function shortDate(iso) {
  return asLocalDate(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
