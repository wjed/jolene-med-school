import { PUBLISHED_CYCLE } from '../data/cycle';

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
  if (date < today && months <= 0) return 'Done';
  if (months <= 0) return 'This month';
  if (months === 1) return 'Next month';
  if (months < 24) return `In about ${months} months`;
  return `In about ${Math.round(months / 12)} years`;
}

// The start years she can still aim for: the year she graduates, or one or two gap years.
// AMCAS opens in May, so once May has passed the soonest start is two years out.
export function planYears(profile, today = new Date()) {
  const soonest = today.getFullYear() + (today.getMonth() < 4 ? 1 : 2);
  const first = Math.max(Number(profile.gradYear) || soonest, soonest);
  const options = [first, first + 1, first + 2];
  const chosen = Number(profile.startYear);
  const startYear = options.includes(chosen) ? chosen : first;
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
      title: 'The AMCAS application opens',
      detail: cycle.exact ? 'You can start filling it in.' : `You can start filling it in. ${projected}`,
      sourceIds: ['amcasDates'],
    },
    {
      id: 'amcas-submit',
      date: cycle.submit,
      when: cycle.exact ? formatDate(cycle.submit) : `Late May ${applyYear}`,
      title: 'You can submit',
      detail: 'Your MCAT score should be back by now. Submitting early helps, because many schools review applications as they come in.',
      sourceIds: ['amcasDates', 'mcatScores'],
    },
    {
      id: 'amcas-sent',
      date: cycle.sent,
      when: cycle.exact ? formatDate(cycle.sent) : `Late June ${applyYear}`,
      title: 'Schools get the first applications',
      detail: 'Secondary applications start arriving after this.',
      sourceIds: ['amcasDates'],
    },
    {
      id: 'early-decision',
      date: earlyDecision.date,
      when: formatDate(earlyDecision.date),
      title: 'Early Decision deadline',
      detail: `Only matters if you apply Early Decision to a single school.${earlyDecision.moved}`,
      sourceIds: ['amcasGuide'],
    },
    {
      id: 'school-deadlines',
      date: new Date(applyYear, 8, 1),
      when: `September to December ${applyYear}`,
      title: 'Most school deadlines',
      detail: 'Each school sets its own, so check every school on your list.',
      sourceIds: ['amcasDates'],
    },
    {
      id: 'first-offers',
      date: firstOffers.date,
      when: formatDate(firstOffers.date),
      title: 'MD schools can start sending acceptances',
      detail: `Interviews run through the fall and winter, and offers keep coming into the spring.${firstOffers.moved}`,
      sourceIds: ['schoolProtocols'],
    },
    {
      id: 'narrow-three',
      date: narrow.date,
      when: formatDate(narrow.date),
      title: 'Hold no more than three acceptances',
      detail: `Withdraw from the rest so other applicants can get those seats.${narrow.moved}`,
      sourceIds: ['applicantProtocols'],
    },
    {
      id: 'choose-school',
      date: choose.date,
      when: formatDate(choose.date),
      title: 'Choose your school',
      detail: `Pick one and withdraw from the others.${choose.moved}`,
      sourceIds: ['applicantProtocols'],
    },
    {
      id: 'start',
      date: new Date(startYear, 7, 1),
      when: `Fall ${startYear}`,
      title: 'Start medical school',
      detail: '',
      sourceIds: [],
    },
  ];
}

export function getNextMilestone(startYear, today = new Date()) {
  return getMilestones(startYear).find((milestone) => milestone.date >= today) ?? null;
}
