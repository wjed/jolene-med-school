// Application dates and fees, each with the page it came from. Checked 2026-12-12.
//
// The AAMC publishes each AMCAS cycle's exact dates the spring before it opens. The latest
// published cycle is the 2027 one (for students starting medical school in fall 2027), so
// dates for later cycles are projected from it and labeled that way on the site.

export const PUBLISHED_CYCLE = {
  startYear: 2027,
  opens: [2026, 4, 5], // May 5, 2026 (months count from 0, as in Date)
  submitFrom: [2026, 4, 28], // May 28, 2026
  firstSent: [2026, 5, 26], // June 26, 2026
};

export const AMCAS_FEES = {
  first: 180,
  additional: 48,
  cycle: 'the 2027 AMCAS cycle',
};

export const AACOMAS_FEES = {
  first: 198,
  additional: 60,
  cycle: 'the 2026 to 2027 AACOMAS cycle',
};

// The AAMC Fee Assistance Program waives AMCAS fees for one application with up to 20 schools.
export const FEE_ASSISTANCE_SCHOOLS = 20;

export function applicationFees(mdCount, doCount) {
  const amcas = mdCount > 0 ? AMCAS_FEES.first + (mdCount - 1) * AMCAS_FEES.additional : 0;
  const aacomas = doCount > 0 ? AACOMAS_FEES.first + (doCount - 1) * AACOMAS_FEES.additional : 0;
  return { amcas, aacomas, total: amcas + aacomas };
}
