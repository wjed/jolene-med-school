import { planYears } from '../utils/timeline';

function hours(profile, id) {
  return Number(profile.activities?.[id]) || 0;
}

function task(id, phase, title, detail, target, sourceIds) {
  return { id, phase, title, detail, target, sourceIds };
}

function mcatTask(profile) {
  if (!profile.mcat) {
    const { applyYear } = planYears(profile);
    return task(
      'mcat-date',
      'Now',
      'Pick an MCAT test date',
      `Your score will move your school list more than anything else. To submit in late May ${applyYear}, test by early spring: scores come out 30 to 35 days after the test. Plan content review, practice passages, and full-length practice tests around that date. Aim for 511 or higher; 515 or higher is the stretch goal.`,
      'A test date and a goal score',
      ['mcatScores', 'mcatPercentiles', 'aamcGrid']
    );
  }
  if (profile.mcat < 511) {
    return task(
      'mcat-retake',
      'Now',
      'Decide whether to retake the MCAT',
      `You have a ${profile.mcat}. A 511 or higher opens up many more MD schools. If your practice tests ran higher than your real score, a retake may be worth it.`,
      'A decision, and a new date if you retake',
      ['mcatPercentiles', 'aamcFacts2025']
    );
  }
  return task('mcat-date', 'Now', 'Take the MCAT', `Your score is ${profile.mcat}.`, 'An official score', ['mcatPercentiles']);
}

const AUTO_COMPLETE = {
  'mcat-date': (profile) => Number(profile.mcat) >= 511,
  'school-shortlist': (profile) => (profile.schoolShortlist ?? []).length >= 15,
  'shadowing-pediatrics': (profile) => hours(profile, 'shadowing_hours') >= 80,
  'service-thread': (profile) => hours(profile, 'volunteering_hours') >= 150,
  'research-output': (profile) => hours(profile, 'publications') >= 1,
};

export function getApplicationTasks(profile) {
  const starred = (profile.schoolShortlist ?? []).length;

  const tasks = [
    mcatTask(profile),
    task(
      'school-shortlist',
      'Now',
      'Star 15 to 25 schools',
      `You've starred ${starred} so far. Include the public schools in your home state, where you count as in-state, plus Pennsylvania and other nearby schools, DO schools, and a few reaches.`,
      '15 or more starred',
      ['msarReports', 'msar', 'chooseDo']
    ),
    task(
      'shadowing-pediatrics',
      'Now',
      'Shadow in pediatrics',
      `You have ${hours(profile, 'shadowing_hours')} shadowing hours. Add time with a pediatrician, a family doctor, or another setting with kids and teens, so your interest in pediatrics is concrete.`,
      '80 to 100 hours in total',
      ['competencies']
    ),
    task(
      'service-thread',
      'Now',
      'Do more non-clinical volunteering',
      `You have ${hours(profile, 'volunteering_hours')} hours. Schools look for steady service that isn't patient care.`,
      '150 hours or more',
      ['competencies', 'aamc2025Enrollment']
    ),
    task(
      'research-output',
      'Next',
      'Get a poster or paper from your research',
      'Ask your lab about a poster, an abstract, helping on a paper, or a conference talk.',
      'At least one',
      ['competencies']
    ),
    task(
      'letters',
      'Next',
      'Line up letter writers',
      'Pick a science professor, your research mentor, a clinical supervisor, and someone who has seen you teach or lead. Ask while your work is fresh in their minds.',
      '4 or 5 people',
      ['msarReports']
    ),
    task(
      'activity-stories',
      'Next',
      'Write notes on each activity',
      "For EMT work, research, teaching, volunteering, and leadership, write down the problem, what you did, and what changed. You'll use these for essays and interviews.",
      '15 notes',
      ['competencies', 'amcasProgram']
    ),
    task(
      'personal-statement',
      'Next',
      'Outline your personal statement',
      'Tie your EMT patient care, your teaching, and why you want pediatrics into one story.',
      'A rough draft',
      ['competencies', 'amcasProgram']
    ),
    task(
      'secondary-bank',
      'Later',
      'Pre-write secondary essays',
      'Draft answers to the common prompts (diversity, adversity, service, teamwork, research, and why this school) before the secondaries arrive.',
      '6 essays you can reuse',
      ['msarReports', 'amcasDeadlines']
    ),
    task(
      'official-verification',
      'Later',
      'Check every school on your final list',
      "Before you pay any fees, confirm each school's deadline, in-state preference, prerequisites, letter rules, and secondary policy.",
      'Every starred school checked',
      ['msarReports', 'msar', 'chooseDo', 'amcasDeadlines']
    ),
  ];

  return tasks.map((item) => ({ ...item, autoComplete: Boolean(AUTO_COMPLETE[item.id]?.(profile)) }));
}

export function isTaskDone(item, taskStatus = {}) {
  return item.autoComplete || Boolean(taskStatus[item.id]);
}

// The first few unfinished tasks, in checklist order.
export function getNextTasks(profile, count = 3) {
  return getApplicationTasks(profile)
    .filter((item) => !isTaskDone(item, profile.taskStatus))
    .slice(0, count);
}

export function getPlanProgress(profile, taskStatus = {}) {
  const tasks = getApplicationTasks(profile);
  const completed = tasks.filter((item) => isTaskDone(item, taskStatus)).length;
  return {
    total: tasks.length,
    completed,
    percent: Math.round((completed / tasks.length) * 100),
  };
}
