import {
  DO_SUPPLEMENTAL_SCREENS, NONRESIDENT_CHECKS, POLICIES, SCIENCE_FLOORS, SCREEN_LABELS,
  SECONDARY_SCREENS, VCOM_CAMPUSES, VCOM_FAQ, VCOM_POLICY, msarSource,
} from '../data/admissionRules';
import { mcatPercentile } from '../data/mcatPercentiles';

export const validMcat = (value) => Number.isInteger(value) && value >= 472 && value <= 528;

export function scoreContext(profile, scenario = null) {
  if (validMcat(scenario)) return { value: scenario, label: 'Scenario' };
  if (!validMcat(profile.mcat)) return { value: null, label: 'Pending' };
  if (profile.mcatType === 'official') return { value: profile.mcat, label: 'Official' };
  if (profile.mcatType === 'practice') return { value: profile.mcat, label: 'Practice' };
  return { value: null, label: 'Confirm Score Type' };
}

// AMCAS includes math in BCPM. AACOMAS lists it as non-science.
function scienceFor(school, profile) {
  if (school.degree === 'DO') return profile.aacomasScienceGpa ?? null;
  return profile.scienceConfirmed ? profile.scienceGpa : null;
}

export function comparableGpa(school, profile) {
  if (school.gpaType === 'science') return scienceFor(school, profile);
  return profile.gpa;
}

// Evaluate only documented general pathway screens. An unmet conditional
// rule requires review. A missing rule or field must never count as a pass.
export function screenSchool(school, profile, score, startYear) {
  const { id } = school;
  const outOfState = profile.state !== school.state;
  const checks = [];
  const links = [];
  function source(url, label = 'Admissions policy') {
    if (url && !links.some((link) => link.url === url)) links.push({ url, label });
  }
  function add(status, text) { checks.push({ status, text }); }
  const review = (text) => add('review', text);
  const below = (text) => add('below', text);
  function minimum(metric, actual, cutoff, optional = false) {
    if (cutoff == null) return;
    const target = metric === 'MCAT' ? cutoff : cutoff.toFixed(2);
    if (actual == null) {
      add('pending', metric + ' minimum ' + target + (metric === 'Science GPA' ? school.degree === 'DO' ? '. Enter your AACOMAS science GPA in Profile.' : '. Confirm your AMCAS science GPA.' : '. Enter a score to compare.'));
    } else {
      const pass = actual >= cutoff;
      add(pass ? 'met' : optional ? 'review' : 'below', metric + ' ' + actual + (pass ? ' meets ' : ' is below ') + 'the ' + target + ' minimum.');
    }
  }

  if (id === 24 && (profile.gpa < 3.25 || (score != null && score < 505))) {
    review('Below GW’s published guidance. Check MCAT section scores. These are advisory values, not cutoffs.');
    source(school.sourceUrl);
  }
  if (id === 89) {
    add('restricted', school.eligibilityNote);
    source(school.sourceUrl, 'Combined BS/MD program');
  }
  if (id === 151) {
    if (scoreContext(profile).label !== 'Official' && !profile.taskStatus?.['mcat-official']) {
      add('pending', 'Take the MCAT before submitting the primary application. A practice score or scenario does not satisfy this requirement.');
    } else {
      review('Confirm the exam date and 90 completed semester hours before submitting.');
    }
    source(school.sourceUrl);
  }
  if (id === 37) {
    if (outOfState) add('restricted', 'Mercer requires Georgia residency for the MD program.');
    else review('Confirm at least 12 months of Georgia residency and supporting documents.');
  }
  if (id === 47 && outOfState) add('restricted', 'The regular MD program requires Illinois residency. The MD/JD pathway has separate rules.');
  if (id === 75 && outOfState) add('restricted', 'Mississippi residency is required for the standard MD pathway.');
  if (id === 103 && outOfState) review('Brody requires North Carolina residency or a bachelor’s degree from a UNC System school within five years.');
  if (id === 86) review('Check six months of New Mexico residency or a qualifying exception.');
  if (id === 79 && outOfState) review('Check Nevada ties or residence in an eligible western state.');
  if (id === 58) review('Check citizenship, age and commissioning requirements for uniformed service.');
  if (id === 93) {
    review('Confirm fewer than two prior applications to Einstein.');
    links.push(msarSource('residency', 16));
  }
  if (outOfState && NONRESIDENT_CHECKS[id] && !(id === 155 && ['WY','AK','MT','ID'].includes(profile.state))) {
    const [page, text] = NONRESIDENT_CHECKS[id];
    review(text);
    links.push(msarSource('residency', page));
  }
  if (id === 156) {
    if (outOfState) review('Confirm three of four Washington ties or a military or tribal exception.');
    const percentile = profile.gpa >= 3.8 ? 27 : profile.gpa >= 3.4 ? 43 : 61;
    if (profile.gpa < 2.6 || (score != null && mcatPercentile(score) < percentile)) {
      review('Below the undergraduate GPA and MCAT percentile combination. Review graduate GPA rules and the percentile on your score report.');
    } else if (score == null) {
      add('pending', 'The undergraduate GPA pathway requires an MCAT percentile of at least ' + percentile + ' for this GPA.');
    } else {
      review('Confirm a percentile of at least ' + percentile + ' on the official score report for this GPA.');
    }
  }

  let mcat = school.mcatMin;
  let gpa = school.gpaMin;
  let science = SCIENCE_FLOORS[id];
  let stage = 'Admissions Checks';
  if (mcat != null || gpa != null || science != null) {
    const page = POLICIES[id] ? null : school.otherSources?.[0];
    source(POLICIES[id] ?? page?.url ?? school.sourceUrl, page?.label ?? 'Published requirements');
  }
  if (SECONDARY_SCREENS[id]) {
    const [page, test, overall, bcpm] = SECONDARY_SCREENS[id];
    mcat = test;
    gpa = overall;
    science = bcpm;
    links.push(msarSource('secondary', page));
    stage = '2027 Secondary Screen';
  }
  if (id === 2 && outOfState) {
    mcat = 508;
    gpa = 3.8;
    stage = '2027 Nonresident Screen';
    links.push(msarSource('residency', 2));
  }
  if (id === 3) { mcat = 498; gpa = 3; science = 3; stage = 'Secondary Screen'; }
  if (id === 49) review('Check 123 in each MCAT section and 3.0 overall and science GPAs, or the alternative advanced coursework route.');
  if (id === 58 && startYear >= 2028) mcat = 500;
  if (id === 71 && outOfState) {
    stage = 'Nonresident Screen';
    mcat = 500;
    if (score != null) gpa = score >= 510 ? 3 : score >= 506 ? 3.2 : score >= 502 ? 3.4 : 3.6;
    if (score != null && (score < mcat || profile.gpa < gpa)) review('Substantial post-baccalaureate or graduate coursework can be reviewed individually.');
  }
  if (id === 122) {
    mcat = 494;
    gpa = 3;
    science = 3;
    review('Confirm fluency in Spanish and English. The school also limits the age of MCAT scores to two years.');
  }
  if (id === 130 && profile.gpa < 3.1) review('Below the usual 3.10 GPA. Check the individual review criteria.');
  if (id === 149) {
    mcat = 494;
    if (score != null) gpa = score >= 500 ? 3 : score >= 498 ? 3.6 : 3.8;
  }
  if (id === 154) {
    stage = 'Secondary Screen';
    if (score == null) add('pending', 'Usual MCAT screen 504. Scores of 501 to 503 have a separate review.');
    else if (score < 501) below('MCAT below 501, the lowest score in the published exception.');
    else if (score < 504 && profile.gpa < 3.7) below('MCAT below 504 and GPA below the 3.70 exception threshold.');
    else if (score < 504) review('An MCAT of 501 to 503 may qualify with a 3.70 undergraduate GPA and exceptional experience. Review both conditions.');
    else add('met', 'MCAT meets the usual 504 screen. The school also evaluates undergraduate GPA.');
  }
  if (DO_SUPPLEMENTAL_SCREENS[id]) {
    [mcat, gpa, science] = DO_SUPPLEMENTAL_SCREENS[id];
    stage = '2027 Supplemental Screen';
    source(school.sourceUrl, 'AACOM admissions profile');
    if (id === 201) review('AACOM also lists a 3.20 non-science GPA. Confirm this separate figure with Duquesne.');
  }
  if (id === 197 && outOfState) {
    stage = '2027 Nonresident Screen';
    mcat = 495;
    science = 3;
    source(school.sourceUrl, 'AACOM admissions profile');
  }
  if ([170, 199].includes(id)) {
    stage = '2027 Supplemental Screen';
    review('Check the 2.70 combined undergraduate and graduate GPA. LECOM accepts an MCAT of 497 or an Academic Index Score of 110.');
    source(school.sourceUrl, 'AACOM admissions profile');
    source('https://lecom.edu/college-of-osteopathic-medicine/com-entrance-requirements/');
  }
  if (id === 193 && (profile.gpa < 3.2 || profile.aacomasScienceGpa == null || profile.aacomasScienceGpa < 3.2)) {
    review('Check D’Youville’s 3.20 overall and science GPA guidance. Its admissions page describes both minimum and preferred values.');
    source(school.otherSources.find((s) => s.url.includes('aacom.org'))?.url);
  }
  if (id === 219 && profile.gpa >= 2.7 && profile.gpa < 3 && (score == null || score >= 500)) {
    review('Northern Colorado may consider a 2.70 to 2.99 overall GPA with an MCAT of at least 500.');
    gpa = null;
  }
  if (id === 222 && profile.gpa < 2.8) {
    review('AACOM lists a 2.80 undergraduate GPA for secondary review. Confirm graduate coursework exceptions.');
    source(school.otherSources.find((s) => s.url.includes('aacom.org'))?.url);
  }
  if (id === 204) {
    gpa = 3;
    review('Confirm a separate 3.00 GPA in prerequisite courses. A general science GPA cannot verify this.');
  }
  if (id === 210) { mcat = 499; gpa = 3; }
  if (VCOM_CAMPUSES.includes(id)) {
    mcat = 496;
    review('Check 3.40 cumulative and science GPAs over the last 90 credits. Full transcript GPAs cannot verify this.');
    if (score === 496) {
      mcat = null;
      review('The FAQ lists 496. The requirements page generally asks for a score above 496. Confirm with admissions.');
    }
    source(VCOM_POLICY);
    source(VCOM_FAQ, 'VCOM score guidance');
  }
  if (id === 213) {
    stage = 'Secondary Screen';
    science = 3;
    if (profile.gpa < 3 || (profile.scienceConfirmed && profile.scienceGpa < 3)) {
      review('Check the 2.80 GPA alternative with a 506 MCAT or qualifying graduate or post-baccalaureate grades.');
    }
  }
  if (id === 26) stage = 'Interview Screen';
  if (id === 214) stage = 'Secondary Screen';
  source(POLICIES[id]);
  minimum('MCAT', score, mcat, id === 71);
  minimum('Cumulative GPA', profile.gpa, gpa, id === 213 || id === 71);
  minimum('Science GPA', scienceFor(school, profile), science, id === 213);

  const status = Object.keys(SCREEN_LABELS).find((key) => checks.some((check) => check.status === key)) ?? 'unknown';
  checks.sort((a, b) => Object.keys(SCREEN_LABELS).indexOf(a.status) - Object.keys(SCREEN_LABELS).indexOf(b.status));
  return { status, label: SCREEN_LABELS[status], checks, links, stage, mcat, gpa, science };
}

export function classHistory(school) {
  const data = school.classStats;
  if (!data?.asOf) return null;
  const { applications, interviews, offers, publishedRate, rateSource } = data;
  return {
    ...data,
    interviewRate: applications && interviews != null ? 100 * interviews / applications : null,
    offerRate: rateSource ? publishedRate ?? (applications && offers != null ? 100 * offers / applications : null) : null,
  };
}
