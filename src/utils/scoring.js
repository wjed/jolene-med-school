import { MED_SCHOOLS } from '../data/medSchools';

// ── Application Score (0-100) ──────────────────────────────────────────────
// Weights based on AAMC data on what adcoms prioritize

const WEIGHTS = {
  gpa: 0.22,
  mcat: 0.22,
  clinical: 0.18,
  research: 0.12,
  volunteering: 0.08,
  shadowing: 0.05,
  leadership: 0.06,
  teaching: 0.04,
  publications: 0.02,
  awards: 0.01,
};

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

function scoreGpa(gpa) {
  if (!gpa) return 0;
  // 3.0 → 40 pts, 3.5 → 70 pts, 3.7 → 80 pts, 3.9 → 95 pts, 4.0 → 100 pts
  if (gpa >= 4.0) return 100;
  if (gpa >= 3.9) return 95 + (gpa - 3.9) * 50;
  if (gpa >= 3.7) return 80 + (gpa - 3.7) * 75;
  if (gpa >= 3.5) return 70 + (gpa - 3.5) * 50;
  if (gpa >= 3.0) return 40 + (gpa - 3.0) * 60;
  return clamp((gpa / 3.0) * 40, 0, 100);
}

function scoreMcat(mcat) {
  if (!mcat) return 55; // not taken yet — assume average
  // 472=0, 500=40, 510=65, 515=80, 518=90, 520=95, 523+=100
  if (mcat >= 523) return 100;
  if (mcat >= 520) return 95 + (mcat - 520) * 1.67;
  if (mcat >= 518) return 90 + (mcat - 518) * 2.5;
  if (mcat >= 515) return 80 + (mcat - 515) * 3.33;
  if (mcat >= 510) return 65 + (mcat - 510) * 3;
  if (mcat >= 500) return 40 + (mcat - 500) * 2.5;
  return clamp(((mcat - 472) / 28) * 40, 0, 100);
}

function scoreActivity(value, minGood, minGreat) {
  if (value <= 0) return 0;
  if (value >= minGreat) return clamp(85 + (value - minGreat) / minGreat * 15, 85, 100);
  if (value >= minGood) return 60 + ((value - minGood) / (minGreat - minGood)) * 25;
  return clamp((value / minGood) * 60, 0, 100);
}

export function computeApplicationScore(profile) {
  const { gpa, scienceGpa, mcat, activities } = profile;
  const combinedGpa = scienceGpa ? (gpa * 0.5 + scienceGpa * 0.5) : gpa;

  const scores = {
    gpa: scoreGpa(combinedGpa),
    mcat: scoreMcat(mcat),
    clinical: scoreActivity(activities.clinical_hours ?? 0, 200, 500),
    research: scoreActivity(activities.research_hours ?? 0, 200, 500),
    volunteering: scoreActivity(activities.volunteering_hours ?? 0, 150, 300),
    shadowing: scoreActivity(activities.shadowing_hours ?? 0, 40, 100),
    leadership: scoreActivity(activities.leadership ?? 0, 1, 3),
    teaching: scoreActivity(activities.teaching ?? 0, 50, 150),
    publications: scoreActivity(activities.publications ?? 0, 1, 3),
    awards: scoreActivity(activities.awards ?? 0, 1, 3),
  };

  const total = Object.entries(WEIGHTS).reduce(
    (sum, [key, weight]) => sum + (scores[key] ?? 0) * weight,
    0
  );

  return { total: Math.round(total), breakdown: scores };
}

// ── Per-school acceptance probability ─────────────────────────────────────

export function computeSchoolProbability(profile, school) {
  const { gpa, scienceGpa, mcat, state } = profile;
  const combinedGpa = scienceGpa ? (gpa * 0.5 + scienceGpa * 0.5) : gpa;

  // GPA and MCAT gap from school medians
  const gpaGap = combinedGpa - school.gpa;   // positive = above median
  const mcatGap = mcat ? (mcat - school.mcat) : 0;

  // Base score: school's accept rate, modified by stats
  let prob = school.acceptRate;

  // GPA boost/penalty: each 0.1 GPA ≈ 20% relative change
  prob *= Math.pow(1.2, gpaGap / 0.1);

  // MCAT boost/penalty: each 1 point ≈ 10% relative change
  prob *= Math.pow(1.10, mcatGap);

  // In-state bonus
  if (school.inStateBonus && state === school.state) {
    prob *= 1.5;
  }

  // Activity quality bonus (max 30%)
  const { total } = computeApplicationScore(profile);
  const activityBonus = ((total - 70) / 30) * 0.30; // scale around 70 baseline
  prob *= (1 + clamp(activityBonus, -0.20, 0.30));

  // Pediatrics alignment bonus for pediatrics-focused schools
  if (profile.targetSpecialty === 'Pediatrics' && school.pediatricsFocus >= 4) {
    prob *= 1.08;
  }

  return clamp(prob, 0.1, 95);
}

export function classifySchool(probability) {
  if (probability >= 35) return 'safety';
  if (probability >= 12) return 'target';
  if (probability >= 4) return 'reach';
  return 'longshot';
}

export function getRankedSchools(profile) {
  return MED_SCHOOLS.map((school) => {
    const probability = computeSchoolProbability(profile, school);
    const classification = classifySchool(probability);
    return { ...school, probability, classification };
  }).sort((a, b) => b.probability - a.probability);
}

// ── What-if delta calculation ──────────────────────────────────────────────

export function computeActivityImpact(profile, activityId, newValue) {
  const before = computeApplicationScore(profile);
  const hypotheticalProfile = {
    ...profile,
    activities: { ...profile.activities, [activityId]: newValue },
  };
  const after = computeApplicationScore(hypotheticalProfile);
  return {
    scoreBefore: before.total,
    scoreAfter: after.total,
    delta: after.total - before.total,
    breakdownBefore: before.breakdown,
    breakdownAfter: after.breakdown,
  };
}

export function computeStatImpact(profile, statKey, newValue) {
  const before = computeApplicationScore(profile);
  const hypotheticalProfile = { ...profile, [statKey]: newValue };
  const after = computeApplicationScore(hypotheticalProfile);

  const rankedBefore = getRankedSchools(profile);
  const rankedAfter = getRankedSchools(hypotheticalProfile);

  const reachableCountBefore = rankedBefore.filter(s => s.classification !== 'longshot').length;
  const reachableCountAfter = rankedAfter.filter(s => s.classification !== 'longshot').length;

  return {
    scoreBefore: before.total,
    scoreAfter: after.total,
    delta: after.total - before.total,
    newSchoolsUnlocked: reachableCountAfter - reachableCountBefore,
  };
}
