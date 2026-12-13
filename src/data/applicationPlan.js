const ACTIVITY_TO_COMPETENCIES = {
  clinical_hours: ['empathy', 'interpersonal', 'reliability', 'service'],
  research_hours: ['scientific', 'criticalThinking', 'writtenCommunication'],
  volunteering_hours: ['service', 'culturalHumility', 'teamwork'],
  shadowing_hours: ['interpersonal', 'ethicalResponsibility', 'learningGrowth'],
  leadership: ['teamwork', 'oralCommunication', 'reliability'],
  teaching: ['oralCommunication', 'interpersonal', 'learningGrowth'],
  publications: ['scientific', 'writtenCommunication', 'criticalThinking'],
  awards: ['learningGrowth', 'reliability'],
};

export const COMPETENCIES = [
  {
    id: 'learningGrowth',
    group: 'Professional',
    label: 'Learning and Growth',
    description: 'Shows reflection, improvement, feedback-seeking, and maturity over time.',
  },
  {
    id: 'culturalHumility',
    group: 'Professional',
    label: 'Cultural Humility',
    description: 'Seeks different perspectives and recognizes how identity, context, and bias shape care.',
  },
  {
    id: 'empathy',
    group: 'Professional',
    label: 'Empathy and Compassion',
    description: 'Recognizes patient and family perspectives and responds with care.',
  },
  {
    id: 'ethicalResponsibility',
    group: 'Professional',
    label: 'Ethical Responsibility',
    description: 'Acts honestly, handles responsibility, and reasons through competing obligations.',
  },
  {
    id: 'interpersonal',
    group: 'Professional',
    label: 'Interpersonal Skills',
    description: 'Adjusts communication and behavior to work well with patients, families, and teams.',
  },
  {
    id: 'oralCommunication',
    group: 'Professional',
    label: 'Oral Communication',
    description: 'Explains ideas clearly in clinical, academic, and peer settings.',
  },
  {
    id: 'reliability',
    group: 'Professional',
    label: 'Reliability',
    description: 'Follows through consistently and can be trusted with commitments.',
  },
  {
    id: 'service',
    group: 'Professional',
    label: 'Service Orientation',
    description: 'Builds a sustained pattern of helping communities beyond personal advancement.',
  },
  {
    id: 'teamwork',
    group: 'Professional',
    label: 'Teamwork',
    description: 'Works toward shared goals while adapting between member and leader roles.',
  },
  {
    id: 'criticalThinking',
    group: 'Thinking',
    label: 'Critical Thinking',
    description: 'Uses reasoning to evaluate alternatives, evidence, and tradeoffs.',
  },
  {
    id: 'scientific',
    group: 'Thinking',
    label: 'Scientific Inquiry',
    description: 'Uses scientific methods to ask questions, analyze data, and explain evidence.',
  },
  {
    id: 'writtenCommunication',
    group: 'Thinking',
    label: 'Written Communication',
    description: 'Turns experience and reasoning into clear written reflection.',
  },
];

function hours(profile, id) {
  return profile.activities?.[id] ?? 0;
}

function task(id, phase, title, detail, target, sourceIds, blocked = false) {
  return { id, phase, title, detail, target, sourceIds, blocked };
}

export function getApplicationTasks(profile) {
  const tasks = [
    task(
      'mcat-date',
      'Now',
      'Choose MCAT target window',
      profile.mcat
        ? `MCAT score entered: ${profile.mcat}. Keep this updated if she retakes or has a new official score.`
        : 'Pick a realistic test month, then build weekly content review, passage practice, and full-length exams around it.',
      profile.mcat ? 'Official score in profile' : 'Test date + target score entered',
      ['mcatPercentiles', 'aamcFacts2025']
    ),
    task(
      'school-shortlist',
      'Now',
      'Build a 15-25 school shortlist',
      `Currently saved: ${(profile.schoolShortlist ?? []).length}. Include PA programs, nearby MD options, DO programs, and a few mission-fit reaches.`,
      '15+ starred schools',
      ['msarReports', 'msar', 'chooseDo']
    ),
    task(
      'shadowing-pediatrics',
      'Now',
      'Add pediatrics-facing shadowing',
      `Current shadowing: ${hours(profile, 'shadowing_hours')} hours. Add a pediatric, family medicine, or adolescent-facing setting to make the specialty interest concrete.`,
      '80-100 total hours',
      ['competencies']
    ),
    task(
      'service-thread',
      'Now',
      'Strengthen non-clinical service',
      `Current non-clinical volunteering: ${hours(profile, 'volunteering_hours')} hours. Admissions readers should see service separate from clinical exposure.`,
      '150+ hours',
      ['competencies', 'aamc2025Enrollment']
    ),
    task(
      'research-output',
      'Next',
      'Turn research into a concrete output',
      'Ask the lab about a poster, abstract, manuscript contribution, conference submission, or internal presentation.',
      'At least one output',
      ['competencies']
    ),
    task(
      'letters',
      'Next',
      'Line up recommendation letters',
      'Identify science faculty, research mentor, clinical supervisor, and teaching/leadership recommenders while memories are fresh.',
      '4-5 recommenders identified',
      ['msarReports']
    ),
    task(
      'activity-stories',
      'Next',
      'Draft activity stories',
      'For EMT, research, teaching, volunteering, and leadership, write problem-action-impact notes before application season.',
      '15 experience notes drafted',
      ['competencies', 'amcasProgram']
    ),
    task(
      'personal-statement',
      'Next',
      'Build the personal statement spine',
      'Connect patient-facing EMT experience, teaching communication, and pediatrics motivation into one coherent narrative.',
      'One rough draft',
      ['competencies', 'amcasProgram']
    ),
    task(
      'secondary-bank',
      'Later',
      'Prepare secondary essay bank',
      'Pre-write common diversity, adversity, service, teamwork, research, and why-this-school prompts before submissions arrive.',
      '6 reusable essays',
      ['msarReports', 'amcasDeadlines']
    ),
    task(
      'official-verification',
      'Later',
      'Verify every final school',
      'Before applying, confirm each school deadline, residency preference, prerequisites, letter rules, and secondary policy.',
      'All shortlisted schools checked',
      ['msarReports', 'msar', 'chooseDo', 'amcasDeadlines']
    ),
  ];

  return tasks.map((item) => {
    const complete = {
      'mcat-date': Boolean(profile.mcat),
      'school-shortlist': (profile.schoolShortlist ?? []).length >= 15,
      'shadowing-pediatrics': hours(profile, 'shadowing_hours') >= 80,
      'service-thread': hours(profile, 'volunteering_hours') >= 150,
      'research-output': hours(profile, 'publications') >= 1,
    }[item.id];

    return {
      ...item,
      autoComplete: Boolean(complete),
    };
  });
}

export function getPlanProgress(profile, taskStatus = {}) {
  const tasks = getApplicationTasks(profile);
  const completed = tasks.filter((item) => item.autoComplete || taskStatus[item.id]).length;
  return {
    total: tasks.length,
    completed,
    percent: Math.round((completed / tasks.length) * 100),
  };
}

export function getCompetencyCoverage(profile) {
  const evidence = {};

  Object.entries(ACTIVITY_TO_COMPETENCIES).forEach(([activityId, competencyIds]) => {
    const value = hours(profile, activityId);
    if (!value) return;

    competencyIds.forEach((competencyId) => {
      evidence[competencyId] = evidence[competencyId] ?? [];
      evidence[competencyId].push({ activityId, value });
    });
  });

  return COMPETENCIES.map((competency) => {
    const items = evidence[competency.id] ?? [];
    const strength = items.reduce((sum, item) => sum + Math.min(item.value, 300), 0);
    const status = strength >= 300 ? 'strong' : strength > 0 ? 'developing' : 'gap';
    return {
      ...competency,
      evidence: items,
      status,
    };
  });
}
