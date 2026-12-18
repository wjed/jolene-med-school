// AAMC MCAT total score percentile ranks in effect May 1, 2026 through April 30, 2027,
// based on every exam given in 2023, 2024, and 2025. Each rank is the share of scores
// at or below that score. Source: https://students-residents.aamc.org/media/19701/download
// AAMC updates the table every May 1; the yearly changes are usually a point or less.

const LOWEST_SCORE = 472;

// Ranks for 472 through 528. AAMC reports 472 to 474 as "<1"; those are stored as 0.
const RANKS = [
  0, 0, 0, 1, 1, 2, 2, 3, 4, 5, // 472-481
  6, 8, 9, 11, 12, 14, 16, 18, 20, 23, // 482-491
  25, 28, 31, 33, 36, 39, 42, 45, 48, 52, // 492-501
  55, 58, 61, 64, 67, 71, 74, 76, 79, 82, // 502-511
  84, 86, 89, 91, 92, 94, 95, 96, 97, 98, // 512-521
  99, 99, 99, 100, 100, 100, 100, // 522-528
];

export function mcatPercentile(score) {
  if (!Number.isInteger(score)) return null;
  const rank = RANKS[score - LOWEST_SCORE];
  return rank === undefined ? null : rank;
}

export function ordinal(n) {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1: return `${n}st`;
    case 2: return `${n}nd`;
    case 3: return `${n}rd`;
    default: return `${n}th`;
  }
}

export function describePercentile(score) {
  const rank = mcatPercentile(score);
  if (rank === null) return '';
  if (rank === 0) return 'below the 1st percentile';
  if (rank === 100) return 'top 1% of test takers';
  return `${ordinal(rank)} percentile`;
}
