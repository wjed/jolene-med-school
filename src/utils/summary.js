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

export function specialtyText(specialty) {
  if (!specialty || specialty === 'Other') return null;
  return /[A-Z]{2}/.test(specialty) ? specialty : specialty.toLowerCase();
}
