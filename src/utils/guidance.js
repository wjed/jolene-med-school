import { ACTIVITY_CATEGORIES } from '../data/activities';
import { MED_SCHOOL_SOURCE_INFO } from '../data/medSchools';
import { computeApplicationScore, getRankedSchools } from './scoring';

function hours(profile, key) {
  return profile.activities?.[key] ?? 0;
}

export function getPriorityActions(profile) {
  const actions = [];

  if (!profile.mcat) {
    actions.push({
      id: 'mcat',
      title: 'Lock the MCAT plan',
      priority: 'Highest impact',
      detail: 'Pick a test window, build a weekly schedule, and aim for 511+ as a baseline with 515+ as the stretch target.',
    });
  } else if (profile.mcat < 511) {
    actions.push({
      id: 'mcat-retake',
      title: 'Reassess MCAT ceiling',
      priority: 'High impact',
      detail: 'A 511+ score materially changes the MD school list; a retake plan may be worth considering if practice scores support it.',
    });
  }

  if (hours(profile, 'shadowing_hours') < 100) {
    actions.push({
      id: 'shadowing',
      title: 'Add pediatric shadowing',
      priority: 'Narrative fit',
      detail: 'Move toward 80-100 total shadowing hours, with at least one pediatric or adolescent-facing setting.',
    });
  }

  if (hours(profile, 'publications') < 1) {
    actions.push({
      id: 'research-output',
      title: 'Convert research into an output',
      priority: 'Differentiator',
      detail: 'Ask the lab about a poster, abstract, manuscript contribution, or conference submission before application season.',
    });
  }

  if (hours(profile, 'volunteering_hours') < 150) {
    actions.push({
      id: 'service',
      title: 'Build a service thread',
      priority: 'Mission fit',
      detail: 'Add consistent non-clinical volunteering so the file is not only clinical-heavy.',
    });
  }

  if ((profile.schoolShortlist ?? []).length < 15) {
    actions.push({
      id: 'shortlist',
      title: 'Build the shortlist',
      priority: 'Application logistics',
      detail: 'Star 15-25 schools across PA, nearby MD programs, DO options, and a few high-fit reaches.',
    });
  }

  if (actions.length < 4) {
    actions.push({
      id: 'school-list',
      title: 'Refine the school list',
      priority: 'Application strategy',
      detail: 'Keep Pennsylvania programs central, then balance regional MD programs, DO options, and a few high-fit reaches.',
    });
  }

  return actions.slice(0, 5);
}

export function getAdvisorTopics(profile) {
  const ranked = getRankedSchools(profile);
  const { total } = computeApplicationScore(profile);
  const topPaSchools = ranked.filter((school) => school.state === 'PA').slice(0, 6);
  const reachable = ranked.filter((school) => school.classification !== 'longshot');
  const actions = getPriorityActions(profile);

  return [
    {
      id: 'strategy',
      title: 'Overall strategy',
      eyebrow: `Current score: ${total}/100`,
      body:
        total >= 80
          ? 'The application is already strong. The work now is about sharpening the story, keeping the MCAT/GPA profile clean, and choosing schools intentionally.'
          : total >= 65
            ? 'The foundation is strong. The biggest unlock is turning the missing or developing pieces into proof: MCAT score, research output, and pediatrics-aligned experiences.'
            : 'The activity base is promising, but the application needs one or two hard academic anchors before the school list becomes reliable.',
      bullets: actions.map((action) => `${action.title}: ${action.detail}`),
      sourceIds: ['aamcFacts2025', 'aamc2025Enrollment', 'competencies'],
    },
    {
      id: 'mcat',
      title: 'MCAT plan',
      eyebrow: profile.mcat ? `Current MCAT: ${profile.mcat}` : 'MCAT not entered',
      body: profile.mcat
        ? 'Use the MCAT score as the main school-list filter. Programs where she is near or above median become much more realistic.'
        : 'The MCAT is the biggest unknown in the model. A 511+ score stabilizes many regional MD options; 515+ makes stronger MD programs more realistic.',
      bullets: [
        'Set a target test date and work backward into weekly content review, practice passages, and full-length exams.',
        'Move to AAMC-style practice early enough to fix weak sections before the final month.',
        'Update the profile with practice-score ranges so the school list can be recalculated before the real score arrives.',
      ],
      sourceIds: ['mcatPercentiles', 'aamc2025Enrollment'],
    },
    {
      id: 'pediatrics',
      title: 'Pediatrics narrative',
      eyebrow: 'Specialty alignment',
      body: 'Her strongest pediatrics story is not just “I like kids.” It is clinical responsibility through EMT work plus teaching/communication through TA and learning-assistant roles.',
      bullets: [
        'Add pediatric shadowing or child/adolescent-facing volunteering to make the specialty interest concrete.',
        'Frame teaching experience as evidence of patience, communication, and developmental awareness.',
        'Use EMT examples to show calm decision-making and comfort with families in stressful moments.',
      ],
      sourceIds: ['competencies'],
    },
    {
      id: 'pa-schools',
      title: 'Pennsylvania school strategy',
      eyebrow: `${topPaSchools.length} PA programs surfaced`,
      body: 'Pennsylvania should be the home-base strategy, but not the whole list. The app should include PA schools, nearby regional MD programs, DO schools, and a small number of high-fit reaches.',
      bullets: topPaSchools.map((school) => `${school.name}: ${school.classification}, estimated ${school.probability.toFixed(0)}% fit score`),
      sourceIds: ['msar', 'chooseDo', 'aamcFacts2025'],
    },
    {
      id: 'data',
      title: 'Data confidence',
      eyebrow: `${ranked.length} school entries loaded`,
      body: 'The app now includes a broad public-source MD/DO school list. School-specific medians and acceptance rates are marked as curated or estimated, because official complete details are usually checked through MSAR, Choose DO, and individual school pages.',
      bullets: [
        `${reachable.length} schools are currently not long-shot by the model.`,
        'Before applying, verify prerequisites, deadlines, state preference, and medians from official school pages.',
        MED_SCHOOL_SOURCE_INFO.note,
      ],
      sourceIds: ['msarReports', 'lcme', 'coca', 'chooseDo'],
    },
  ];
}

export function getSchoolGuidance(profile, school) {
  const combinedGpa = profile.scienceGpa ? (profile.gpa + profile.scienceGpa) / 2 : profile.gpa;
  const gpaGap = combinedGpa - school.gpa;
  const mcatGap = profile.mcat ? profile.mcat - school.mcat : null;
  const inState = school.inStateBonus && school.state === profile.state;
  const quality = school.dataQuality === 'curated' ? 'curated project estimate' : 'planning estimate';

  const strengths = [];
  if (hours(profile, 'clinical_hours') >= 500) strengths.push('clinical depth');
  if (hours(profile, 'research_hours') >= 250) strengths.push('research exposure');
  if (hours(profile, 'teaching') >= 150) strengths.push('teaching and communication');
  if (inState) strengths.push('state/residency alignment');

  const risks = [];
  if (!profile.mcat) risks.push('MCAT is not entered yet');
  if (gpaGap < -0.1) risks.push('GPA is below the school planning median');
  if (mcatGap !== null && mcatGap < -2) risks.push('MCAT is below the school planning median');
  if (school.dataQuality !== 'curated') risks.push('school-specific medians need official verification');

  return {
    title: school.name,
    summary: `${school.degree} program in ${school.city}, ${school.state}. Current model classifies it as ${school.classification} with about ${school.probability.toFixed(0)}% estimated fit. Data quality: ${quality}.`,
    strengths: strengths.length ? strengths : ['solid longitudinal activity base'],
    risks: risks.length ? risks : ['no major model flags right now'],
    nextStep: school.dataQuality === 'curated'
      ? 'Verify the latest MSAR/school page details before finalizing the list.'
      : 'Use this as a discovery entry, then verify GPA, MCAT, prerequisites, and residency preference from official sources.',
  };
}

export function getActivityGaps(profile) {
  return ACTIVITY_CATEGORIES.map((category) => {
    const current = hours(profile, category.id);
    const gap = Math.max(category.minGood - current, 0);
    return {
      id: category.id,
      label: category.label,
      current,
      target: category.minGood,
      gap,
      status: current >= category.minGreat ? 'excellent' : current >= category.minGood ? 'competitive' : 'needs work',
    };
  });
}
