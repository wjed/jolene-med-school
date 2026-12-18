import { PUBLISHED_CYCLE } from '../data/cycle';
import { MCAT_DATES } from '../data/mcatDates';
import { asLocalDate, getDeadlines, service } from './applications';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// AAMC dates that land on a weekend move to the next business day.
export function nextBusinessDay(date) {
  const day = date.getDay();
  if (day === 6) return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 2);
  if (day === 0) return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  return date;
}

export function formatDate(date) {
  return `${MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

export function monthName(month) {
  return MONTHS[month];
}

// Whole months from today until a date, for "in about 5 months".
export function monthsUntil(date, today = new Date()) {
  return (date.getFullYear() - today.getFullYear()) * 12 + date.getMonth() - today.getMonth();
}

export function describeWait(date, today = new Date()) {
  const months = monthsUntil(date, today);
  if (date < new Date(today.getFullYear(), today.getMonth(), today.getDate())) return 'Past';
  if (date.toDateString() === today.toDateString()) return 'Today';
  if (months <= 0) return 'This month';
  if (months === 1) return 'Next month';
  if (months < 24) return `In about ${months} months`;
  return `In about ${Math.round(months / 12)} years`;
}

// Keep the selected entry year even when a cycle opens or the calendar rolls over.
export function planYears(profile, today = new Date()) {
  const first = Math.max(Number(profile.gradYear) || 0, today.getFullYear() + (today.getMonth() < 7 ? 0 : 1));
  const startYear = Number.isInteger(profile.startYear) ? profile.startYear : first;
  const options = [...new Set([first, first + 1, first + 2, startYear])].sort((a, b) => a - b);
  return { startYear, applyYear: startYear - 1, options };
}

// A protocol date, plus a note when a weekend pushes it back.
function businessDate(year, month, day) {
  const nominal = new Date(year, month, day);
  const date = nextBusinessDay(nominal);
  const moved = date.getTime() !== nominal.getTime()
    ? ` ${MONTHS[month]} ${day} is a ${WEEKDAYS[nominal.getDay()]} that year, so it moves to the next business day.`
    : '';
  return { date, moved };
}

function cycleDates(applyYear) {
  if (applyYear + 1 === PUBLISHED_CYCLE.startYear) {
    const [opensYear, opensMonth, opensDay] = PUBLISHED_CYCLE.opens;
    const [submitYear, submitMonth, submitDay] = PUBLISHED_CYCLE.submitFrom;
    const [sentYear, sentMonth, sentDay] = PUBLISHED_CYCLE.firstSent;
    return {
      exact: true,
      opens: new Date(opensYear, opensMonth, opensDay),
      submit: new Date(submitYear, submitMonth, submitDay),
      sent: new Date(sentYear, sentMonth, sentDay),
    };
  }
  return {
    exact: false,
    opens: new Date(applyYear, 4, 1),
    submit: new Date(applyYear, 4, 20),
    sent: new Date(applyYear, 5, 20),
  };
}

// Dated steps from AMCAS opening to the first day of medical school.
export function getMilestones(startYear) {
  const applyYear = startYear - 1;
  const cycle = cycleDates(applyYear);
  const projected = 'Projected from the 2027 cycle. The AAMC posts exact dates each spring.';
  const earlyDecision = businessDate(applyYear, 7, 1);
  const firstOffers = businessDate(applyYear, 9, 15);
  const narrow = businessDate(startYear, 3, 15);
  const choose = businessDate(startYear, 3, 30);

  return [
    {
      id: 'amcas-opens',
      date: cycle.opens,
      when: cycle.exact ? formatDate(cycle.opens) : `Early May ${applyYear}`,
      title: 'AMCAS Opens',
      detail: cycle.exact ? 'You can start filling it in.' : `You can start filling it in. ${projected}`,
      sourceIds: ['amcasDates'],
    },
    {
      id: 'amcas-submit',
      date: cycle.submit,
      when: cycle.exact ? formatDate(cycle.submit) : `Late May ${applyYear}`,
      title: 'Submissions Begin',
      detail: 'AMCAS checks each application, then sends it to the schools you picked.',
      sourceIds: ['amcasDates', 'mcatScores'],
    },
    {
      id: 'amcas-sent',
      date: cycle.sent,
      when: cycle.exact ? formatDate(cycle.sent) : `Late June ${applyYear}`,
      title: 'First Applications Sent to Schools',
      detail: 'Secondary applications start arriving after this.',
      sourceIds: ['amcasDates'],
    },
    {
      id: 'early-decision',
      date: earlyDecision.date,
      when: formatDate(earlyDecision.date),
      title: 'Early Decision Deadline',
      detail: `Only matters if you apply Early Decision to a single school.${earlyDecision.moved}`,
      sourceIds: ['amcasGuide'],
    },
    {
      id: 'school-deadlines',
      date: new Date(applyYear, 8, 1),
      when: `September to December ${applyYear}`,
      title: 'Main MD Deadline Season',
      detail: 'Deadlines vary. Some programs close before September or after December. Check your saved schools separately.',
      sourceIds: ['amcasDates'],
    },
    {
      id: 'first-offers',
      date: firstOffers.date,
      when: formatDate(firstOffers.date),
      title: 'First MD Acceptances',
      detail: `Interviews run through the fall and winter, and offers keep coming into the spring.${firstOffers.moved}`,
      sourceIds: ['schoolProtocols'],
    },
    {
      id: 'narrow-three',
      date: narrow.date,
      when: formatDate(narrow.date),
      title: 'Narrow to Three Acceptances',
      detail: `Withdraw from the rest so other applicants can get those seats.${narrow.moved}`,
      sourceIds: ['applicantProtocols'],
    },
    {
      id: 'choose-school',
      date: choose.date,
      when: formatDate(choose.date),
      title: 'Choose Your School',
      detail: `Pick one and withdraw from the others.${choose.moved}`,
      sourceIds: ['applicantProtocols'],
    },
    {
      id: 'start',
      date: new Date(startYear, 7, 1),
      when: `Fall ${startYear}`,
      title: 'Start Medical School',
      detail: '',
      sourceIds: [],
    },
  ].map((event) => ({ ...event, projected: !cycle.exact && event.id !== 'start' }));
}

export function programMilestones(startYear, schools = [], testDate = null) {
  const channels = new Set(schools.map(service));
  const applyYear = startYear - 1;
  const projected = startYear !== PUBLISHED_CYCLE.startYear;
  const events = getMilestones(startYear).filter((event) =>
    !schools.length || channels.has('AMCAS') || event.id === 'start');
  const serviceDate = (id, title, month, day, estimate, detail, sourceId) => {
    const date = new Date(applyYear, month, day);
    events.push({ id, date, title, projected, when: projected ? estimate + ' ' + applyYear : formatDate(date), detail, sourceIds: [sourceId] });
  };
  if (channels.has('AACOMAS')) {
    serviceDate('aacomas-open', 'AACOMAS Opens', 4, 4, 'Early May',
      'Start the DO application. Check each school’s deadline for the primary and supplemental applications.', 'aacomasDates');
  }
  if (channels.has('TMDSAS')) {
    serviceDate('texas-open', 'TMDSAS Opens', 4, 1, 'Early May', 'Texas uses a separate application for participating schools.', 'tmdsasDates');
    serviceDate('texas-submit', 'TMDSAS Submissions Begin', 4, 15, 'Mid-May', 'Check special program deadlines separately.', 'tmdsasDates');
    serviceDate('texas-due', 'TMDSAS Medical Deadline', 9, 1, 'Early October', 'Regular medical application deadline.', 'tmdsasDates');
  }
  const selected = MCAT_DATES.find(([exam]) => exam === testDate);
  if (selected) {
    for (const [id, title, iso] of [['test', 'Planned MCAT', selected[0]], ['scores', 'MCAT Score Release', selected[1]]]) {
      const date = asLocalDate(iso);
      events.push({ id, date, title, when: formatDate(date), sourceIds: ['mcatCalendar'] });
    }
  }
  return events.sort((a, b) => a.date - b.date);
}

export function getNextMilestone(startYear, today = new Date(), schools = [], profile = {}) {
  const events = programMilestones(startYear, schools, profile.testDate);
  for (const school of schools) {
    const row = getDeadlines(school, profile, startYear);
    for (const kind of ['primary', 'secondary']) {
      if (!row[kind]) continue;
      const date = asLocalDate(row[kind]);
      events.push({ date, when: formatDate(date), title: school.name + ' · ' + kind + ' deadline' });
    }
  }
  const midnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return events.filter((event) => event.date >= midnight).sort((a,b) => a.date - b.date)[0] ?? null;
}
