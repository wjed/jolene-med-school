import { SCHOOL_DETAILS, SCHOOL_DETAILS_META } from '../data/schoolDetails';

const EARTH_RADIUS_MILES = 3958.8;
// Roads wind, so a drive is longer than the straight line. These turn a straight-line
// distance into a rough drive time for schools that have no routed time yet.
const ROAD_FACTOR = 1.2;
const AVERAGE_MPH = 55;
// No road route from the mainland.
const FLY_ONLY_STATES = new Set(['PR', 'HI']);

const moneyFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export function formatMoney(amount) {
  return moneyFormat.format(amount);
}

export function getSchoolDetails(id) {
  return SCHOOL_DETAILS[id] ?? null;
}

export function hasAnyDetails() {
  return Object.keys(SCHOOL_DETAILS).length > 0;
}

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

export function straightLineMiles(a, b) {
  const dLat = toRadians(b.lat - a.lat);
  const dLon = toRadians(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(a.lat)) * Math.cos(toRadians(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_MILES * Math.asin(Math.sqrt(h));
}

// How far a school is from home: a routed drive time when the data has one, otherwise an estimate.
export function getTravel(school, details, origin = SCHOOL_DETAILS_META.origin) {
  if (FLY_ONLY_STATES.has(school.state)) return { flight: true };
  if (!details) return null;
  if (Number.isFinite(details.driveHours)) {
    return { hours: details.driveHours, miles: details.driveMiles ?? null, estimated: false };
  }
  if (Number.isFinite(details.lat) && Number.isFinite(details.lon)) {
    const miles = straightLineMiles(origin, details) * ROAD_FACTOR;
    return { hours: miles / AVERAGE_MPH, miles: Math.round(miles), estimated: true };
  }
  return null;
}

export function formatDriveHours(hours) {
  if (hours < 0.75) return 'under an hour';
  if (hours >= 10) return `about ${Math.round(hours)} hours`;
  const half = Math.round(hours * 2) / 2;
  const whole = Math.floor(half);
  if (half === whole) return `about ${whole} ${whole === 1 ? 'hour' : 'hours'}`;
  return whole === 1 ? 'about an hour and a half' : `about ${whole} and a half hours`;
}

export function describeTravel(travel) {
  if (!travel) return null;
  if (travel.flight) return "you'd need to fly";
  return `${formatDriveHours(travel.hours)} from home`;
}

// Tuition and total yearly cost at the rate that applies to this applicant.
export function getCosts(profile, school, details) {
  if (!details) return null;
  const inState = profile.state === school.state;

  function pick(resident, nonresident) {
    if (resident != null && nonresident != null) return inState ? resident : nonresident;
    // With one published number, it's the price for everyone at a private school.
    if (school.ownership !== 'Public') return resident ?? nonresident ?? null;
    return (inState ? resident : nonresident) ?? null;
  }

  const tuition = pick(details.tuitionResident, details.tuitionNonresident);
  const total = pick(details.coaResident, details.coaNonresident);
  if (tuition == null && total == null) return null;

  const tiered = details.tuitionResident != null && details.tuitionNonresident != null
    && details.tuitionResident !== details.tuitionNonresident;
  return {
    tuition,
    total,
    rate: tiered ? (inState ? 'in-state' : 'out-of-state') : null,
    year: details.costYear ?? null,
    totalYear: details.coaYear ?? null,
  };
}

// Adds cost, travel, and the curated facts to each ranked school.
export function withSchoolFacts(schools, profile) {
  return schools.map((school) => {
    const details = getSchoolDetails(school.id);
    return { ...school, details, travel: getTravel(school, details), costs: getCosts(profile, school, details) };
  });
}

// "$98k" for chart axes.
export function formatMoneyShort(amount) {
  return amount >= 1000 ? `$${Math.round(amount / 1000)}k` : formatMoney(amount);
}

// "3.5 hr" for tight spaces.
export function formatHoursShort(hours) {
  if (hours < 0.75) return 'Under 1 hr';
  return `${Math.round(hours * 2) / 2} hr`;
}

// U.S. News tiers, worded so that "Unranked" isn't read as a verdict on the school.
export function describeUsNews(details) {
  if (!details) return null;
  const research = details.usNewsResearch;
  const primaryCare = details.usNewsPrimaryCare;
  if (!research && !primaryCare) return null;
  const ranked = (value) => value && !/^unranked$/i.test(value);
  const unrankedNote = "U.S. News only ranks schools that send it their data, and many well-known schools don't, so this says nothing about quality.";
  if (!ranked(research) && !ranked(primaryCare)) return { lines: ['Not ranked'], note: unrankedNote };
  return {
    lines: [
      ranked(research) ? `${research} for research` : 'Not ranked for research',
      ranked(primaryCare) ? `${primaryCare} for primary care` : 'Not ranked for primary care',
    ],
    note: 'Tier 1 is the top group.',
  };
}

// When 90% or more of a school's entering class comes from its own state and the applicant lives
// somewhere else, that share, rounded. Otherwise null.
export function inStateShare(school, homeState) {
  if (school.inStatePercent == null || school.state === homeState) return null;
  const share = Math.round(school.inStatePercent);
  return share >= 90 ? share : null;
}

// "97% California residents", with a longer version for a tooltip.
export function describeInStateShare(school, share) {
  const place = school.stateName ?? school.state;
  return {
    short: `${share}% ${place} residents`,
    long: `${share}% of the entering class are ${place} residents.`,
  };
}
