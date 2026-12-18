import { scoreContext } from '../utils/admissions';
import { service } from '../utils/applications';
import { MED_SCHOOLS } from './medSchools';

function hours(profile, id) {
  return Number(profile.activities?.[id]) || 0;
}

function task(id, phase, title, detail, target, sourceIds) {
  return { id, phase, title, detail, target, sourceIds };
}

function mcatTask(profile) {
  const official = scoreContext(profile).label === 'Official';
  return {
    ...task('mcat-official', 'Now', 'Take the MCAT',
      official ? 'Official score recorded in Profile.' : 'Choose a test date and check the score release date before scheduling.',
      'Complete the exam', ['mcatScores', 'mcatCalendar']),
    autoComplete: official,
  };
}

export function getApplicationTasks(profile) {
  const ids = new Set(profile.schoolShortlist);
  const starred = ids.size;
  const services = new Set(MED_SCHOOLS.filter((s) => ids.has(s.id)).map(service));

  const tasks = [
    mcatTask(profile),
    task(
      'school-shortlist',
      'Now',
      'Review Your School List',
      starred + ' saved. Check residency, minimums, costs and travel before deciding where to apply.',
      'Review every saved program',
      ['msarReports', 'msar', 'chooseDo']
    ),
    task(
      'shadowing-pediatrics',
      'Now',
      'Shadow in Pediatrics',
      hours(profile, 'shadowing_hours') + ' hours' + (profile.verifiedActivities.shadowing_hours ? ' confirmed.' : ' estimated.') + ' Record the setting and the physician you shadowed.',
      'Confirm your hours',
      ['competencies']
    ),
    task(
      'service-thread',
      'Now',
      'Document Non-Clinical Volunteering',
      hours(profile, 'volunteering_hours') + ' hours' + (profile.verifiedActivities.volunteering_hours ? ' confirmed.' : ' estimated.') + ' Record service dates and responsibilities.',
      'Verify your service log',
      ['competencies', 'aamc2025Enrollment']
    ),
    ...(services.has('AACOMAS') ? [task(
      'aacomas-prep', 'Next', 'Prepare the AACOMAS Application',
      'Check DO campus choices and transcript requirements. Review your AACOMAS science GPA and arrange for official MCAT scores to reach AACOMAS.',
      'Check each DO program and score release',
      ['aacomasInstructions', 'aacomasGpa', 'aacomasDates']
    )] : []),
    ...(services.has('TMDSAS') ? [task(
      'tmdsas-prep', 'Next', 'Prepare the Texas Application',
      'Confirm which saved programs use TMDSAS. Check the statewide deadline and any separate school forms.',
      'Verify TMDSAS selections and deadlines',
      ['tmdsasDates', 'tmdsasFees']
    )] : []),
    task(
      'research-output',
      'Next',
      'Document Research Contributions',
      'Ask your lab about a poster, an abstract, helping on a paper, or a conference talk.',
      'Confirm your role',
      ['competencies']
    ),
    task(
      'letters',
      'Next',
      'Line Up Letter Writers',
      'Pick a science professor, your research mentor, a clinical supervisor, and someone who has seen you teach or lead.',
      'Check letter requirements by school',
      ['msarReports']
    ),
    task(
      'activity-stories',
      'Next',
      'Write Notes on Each Activity',
      "For EMT work, research, teaching, volunteering, and leadership, write down the problem, what you did, and what changed. You'll use these for essays and interviews.",
      'A note for each activity',
      ['competencies', 'amcasProgram']
    ),
    task(
      'personal-statement',
      'Next',
      'Outline Your Personal Statement',
      'Tie your EMT patient care, your teaching, and why you want pediatrics into one story.',
      'A rough draft',
      ['competencies', 'amcasProgram']
    ),
    task(
      'secondary-bank',
      'Later',
      'Pre-Write Secondary Essays',
      'Draft answers to the common prompts (diversity, adversity, service, teamwork, research, and why this school) before the secondaries arrive.',
      'Draft responses',
      ['msarReports', 'amcasDeadlines']
    ),
    task(
      'official-verification',
      'Later',
      'Check Every School on Your Final List',
      "Before you pay any fees, confirm each school's deadline, in-state preference, prerequisites, letter rules, and secondary policy.",
      'Every starred school checked',
      ['msarReports', 'msar', 'chooseDo', 'amcasDeadlines']
    ),
  ];

  return tasks.map((item) => ({ ...item, autoComplete: Boolean(item.autoComplete) }));
}

export function isTaskDone(item, taskStatus = {}) {
  return item.autoComplete || Boolean(taskStatus[item.id]);
}

// The first few unfinished tasks, in timeline order.
export function getNextTasks(profile, count = 3) {
  return getApplicationTasks(profile)
    .filter((item) => !isTaskDone(item, profile.taskStatus))
    .slice(0, count);
}

export function getPlanProgress(profile, taskStatus = profile.taskStatus) {
  const tasks = getApplicationTasks(profile);
  const completed = tasks.filter((item) => isTaskDone(item, taskStatus)).length;
  return {
    total: tasks.length,
    completed,
    percent: Math.round((completed / tasks.length) * 100),
  };
}
