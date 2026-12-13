import { ACTIVITY_CATEGORIES } from '../data/activities';

const numberFormat = new Intl.NumberFormat('en-US');

export function formatNumber(n) {
  return numberFormat.format(n);
}

const UNIT_WORDS = {
  leadership: ['leadership role', 'leadership roles'],
  publications: ['poster or paper', 'posters and papers'],
  awards: ['honor', 'honors'],
};

// "12%", or "under 1%" for the smallest odds.
export function formatOdds(probability) {
  return probability >= 1 ? `${probability.toFixed(0)}%` : 'under 1%';
}

// "1,300 hours", "2 leadership roles", "1 poster or paper"
export function formatActivityAmount(category, value) {
  const words = UNIT_WORDS[category.id];
  if (!words) return `${formatNumber(value)} ${value === 1 ? 'hour' : 'hours'}`;
  return `${formatNumber(value)} ${value === 1 ? words[0] : words[1]}`;
}

const SHORT_NOUNS = {
  clinical_hours: 'clinical hours',
  research_hours: 'research hours',
  volunteering_hours: 'volunteer hours',
  shadowing_hours: 'shadowing hours',
  teaching: 'teaching hours',
};

function amountPhrase(category, value) {
  const noun = SHORT_NOUNS[category.id];
  return noun ? `${formatNumber(value)} ${noun}` : formatActivityAmount(category, value);
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// The one-paragraph answer to "where do I stand?" that opens the Overview.
export function describeStanding(profile, total) {
  const opening =
    total >= 80 ? "You're a strong applicant for top programs."
      : total >= 65 ? "You're a strong applicant."
        : total >= 50 ? "You're a solid applicant with room to grow."
          : "You're early in this, and there's time to build.";

  const activities = profile.activities ?? {};
  const rated = ACTIVITY_CATEGORIES.map((category) => {
    const value = Number(activities[category.id]) || 0;
    return { category, value, ratio: value / category.minGreat };
  });
  const best = rated.reduce((a, b) => (b.ratio > a.ratio ? b : a));

  let strength = null;
  if (best.ratio >= 1) {
    strength = `Your ${amountPhrase(best.category, best.value)} ${best.value === 1 ? 'stands' : 'stand'} out`;
  } else if (best.value > 0) {
    strength = `Your strongest area so far is ${best.category.label.toLowerCase()}`;
  }

  let gap;
  if (!profile.mcat) {
    gap = 'the MCAT is the big open question';
  } else if (profile.mcat < 508) {
    gap = 'your MCAT is what holds your school list back most';
  } else {
    const missing = rated
      .filter(({ category, value }) => value < category.minGood)
      .sort((a, b) => b.category.impactPer100 - a.category.impactPer100)[0];
    gap = missing ? `the next thing to build is ${missing.category.label.toLowerCase()}` : 'nothing big is missing';
  }

  return strength ? `${opening} ${strength}, and ${gap}.` : `${opening} ${capitalize(gap)}.`;
}

// Where an activity sits against the marks the score uses.
export function activityStanding(category, value) {
  const strong = formatActivityAmount(category, category.minGreat);
  if (value >= category.minGreat) return `Strong. You're past ${strong}.`;
  if (value >= category.minGood) return `Competitive. Strong starts at ${strong}.`;
  return `Competitive starts at ${formatActivityAmount(category, category.minGood)}.`;
}

export function specialtyText(specialty) {
  if (!specialty || specialty === 'Other') return null;
  return /[A-Z]{2}/.test(specialty) ? specialty : specialty.toLowerCase();
}
