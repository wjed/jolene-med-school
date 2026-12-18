// How many schools have a typical (median or average) entering MCAT at or below each score.
// A missing value is never counted, even at the bottom of the scale.

export const COVERAGE_DEGREES = ['MD', 'DO'];

export function publishedMcatSchools(schools, primaryOnly = false) {
  return schools.filter((school) => {
    const source = school.mcatSourceType ?? school.sourceType;
    const usable = ['school', 'aacom', 'aamc'].includes(source) || (!primaryOnly && source === 'aggregator');
    return usable && Number.isFinite(school.mcat) && COVERAGE_DEGREES.includes(school.degree);
  });
}

// One point below the lowest typical MCAT to one point above the highest, inside the 472 to 528 scale.
export function mcatRange(schools) {
  const values = publishedMcatSchools(schools).map((school) => school.mcat);
  if (values.length === 0) return { low: 500, high: 528 };
  return {
    low: Math.max(472, Math.floor(Math.min(...values)) - 1),
    high: Math.min(528, Math.ceil(Math.max(...values)) + 1),
  };
}

export function mcatCoverage(schools, low, high) {
  const published = publishedMcatSchools(schools);
  const scores = [];
  for (let score = low; score <= high; score += 1) scores.push(score);
  const series = COVERAGE_DEGREES.map((degree) => {
    const values = published.filter((school) => school.degree === degree).map((school) => school.mcat);
    return {
      degree,
      total: values.length,
      counts: scores.map((score) => values.filter((value) => value <= score).length),
    };
  });
  return { scores, series };
}

// The stretch of `width` points where a series climbs the most, for the chart's one-line summary.
export function steepestStretch(scores, counts, width = 4) {
  let best = null;
  for (let i = 0; i + width < scores.length; i += 1) {
    const gain = counts[i + width] - counts[i];
    if (!best || gain > best.gain) {
      best = { from: scores[i], to: scores[i + width], fromCount: counts[i], toCount: counts[i + width], gain };
    }
  }
  return best;
}
