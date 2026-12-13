// Cost, distance and reputation details for each school in medSchools.js.
//
// Every number comes from a source that was read for this file; a field is left out when no
// trustworthy figure was found. Where the sources disagree, the school's own page wins.
//
// - lat/lon: the campus where years 1 and 2 are taught (2 decimals), from Wikipedia/Wikidata
//   coordinates for the school, or for its city when the school's article has none.
// - driveHours/driveMiles: by road from SCHOOL_DETAILS_META.origin, OSRM demo router, car profile,
//   free-flow (no traffic). Left out where there is no road route (Hawaii, Puerto Rico).
// - tuitionResident/tuitionNonresident: first-year tuition + required fees in USD. Health insurance
//   is not included (schools waive it for students who already have coverage), and neither are
//   charges a school lists only as estimates or that vary by student (such as LECOM's e-textbooks and
//   age-based disability insurance). Each cost source's label says what it covers. "Resident" means a
//   resident of the school's own state.
// - coaResident/coaNonresident: the school's published total first-year cost of attendance,
//   including living costs. Only present when the school publishes one.
// - costYear: academic year of the tuition figures. coaYear appears only when the cost of attendance
//   is from a different (older) year than the tuition, because that is the latest the school published.
// - usNewsResearch/usNewsPrimaryCare: tier in the 2026 U.S. News Best Medical Schools lists, or
//   'Unranked' where U.S. News lists the school without a tier. usNewsNote gives U.S. News's reason
//   when it shows one. Branch campuses U.S. News does not list separately have no tier.
// - childrensHospital: the main pediatric teaching hospital, taken from the school's or hospital's site.
// - costNote: a sentence shown next to the cost when the number needs explaining (USUHS's $0).

export const SCHOOL_DETAILS_META = {
  origin: { label: 'Northern Virginia', lat: 39.0, lon: -77.4 },
  generatedAt: '2026-12-12',
  driveTimeSource: 'OSRM demo router (router.project-osrm.org), free-flow driving estimate without traffic',
  usNewsEdition: '2026',
};

// Keyed by the numeric `id` in medSchools.js.
export const SCHOOL_DETAILS = {
  // University of Alabama at Birmingham Marnix E. Heersink School of Medicine (MD, Birmingham, AL)
  1: {
    lat: 33.52, lon: -86.81,
    driveHours: 13.5, driveMiles: 731,
    tuitionResident: 37726, tuitionNonresident: 69146,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of South Alabama Frederick P. Whiddon College of Medicine (MD, Mobile, AL)
  2: {
    lat: 30.7, lon: -88.18,
    driveHours: 18.1, driveMiles: 986,
    tuitionResident: 37269, tuitionNonresident: 73559,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Arizona College of Medicine - Tucson (MD, Tucson, AZ)
  3: {
    lat: 32.24, lon: -110.95,
    driveHours: 39.9, driveMiles: 2280,
    tuitionResident: 43022, tuitionNonresident: 63722,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Arizona College of Medicine - Phoenix (MD, Phoenix, AZ)
  4: {
    lat: 33.45, lon: -112.07,
    driveHours: 40.9, driveMiles: 2291,
    tuitionResident: 43046, tuitionNonresident: 63746,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Arizona State University John Shufeldt School of Medicine and Medical Engineering (MD, Phoenix, AZ)
  213: {
    lat: 33.45, lon: -112.07,
    driveHours: 40.9, driveMiles: 2291,
    tuitionResident: 49312, tuitionNonresident: 82127,
    coaResident: 95227, coaNonresident: 128042,
    costYear: '2026-27',
    childrensHospital: 'Phoenix Children\'s',
    website: 'https://medicine.asu.edu/future-students/admissions',
    sources: [
      { label: 'ASU John Shufeldt School of Medicine 2026-27 estimated cost of attendance, first year (tuition and program fee + student-initiated and graduate student support fees + $41 required disability insurance; health insurance not included; resident = Arizona)', url: 'https://medicine.asu.edu/future-students/tuition-fees' },
      { label: 'ASU John Shufeldt School of Medicine clinical affiliates: pediatric training is anchored by Phoenix Children\'s', url: 'https://medicine.asu.edu/about/clinical-affiliates' },
    ],
  },
  // Alice L. Walton School of Medicine (MD, Bentonville, AR)
  5: {
    lat: 36.38, lon: -94.2,
    driveHours: 21.6, driveMiles: 1168,
    tuitionResident: 125, tuitionNonresident: 125,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Arkansas for Medical Sciences College of Medicine (MD, Little Rock, AR)
  6: {
    lat: 34.75, lon: -92.32,
    driveHours: 18.3, driveMiles: 1003,
    tuitionResident: 40182, tuitionNonresident: 68582,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // California Northstate University College of Medicine (MD, Elk Grove, CA)
  7: {
    lat: 38.41, lon: -121.48,
    driveHours: 48, driveMiles: 2737,
    tuitionResident: 80537, tuitionNonresident: 80537,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // California University of Science and Medicine (MD, Colton, CA)
  8: {
    lat: 34.08, lon: -117.35,
    driveHours: 45.9, driveMiles: 2619,
    tuitionResident: 76800, tuitionNonresident: 76800,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Charles R. Drew University of Medicine and Science College of Medicine (MD, Los Angeles, CA)
  9: {
    lat: 33.93, lon: -118.24,
    driveHours: 46.8, driveMiles: 2667,
    tuitionResident: 72270, tuitionNonresident: 72270,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Kaiser Permanente Bernard J. Tyson School of Medicine (MD, Pasadena, CA)
  10: {
    lat: 34.14, lon: -118.14,
    driveHours: 46.5, driveMiles: 2652,
    tuitionResident: 69212, tuitionNonresident: 69212,
    coaResident: 113232, coaNonresident: 113232,
    costYear: '2027-28',
    costNote: 'Tuition is waived for all four years for students who enroll through 2026, and the figure shown is the 2027-28 rate for later classes. Tuition includes books and supplies, and the school provides health and disability insurance at no cost.',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'Kaiser Permanente Bernard J. Tyson School of Medicine estimated cost of attendance, Phase 1, 2027-28 (tuition, which includes books and supplies; no separate fees)', url: 'https://medschool.kp.org/admissions/tuition-and-financial-aid' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Southern California Keck School of Medicine (MD, Los Angeles, CA)
  11: {
    lat: 34.06, lon: -118.21,
    driveHours: 46.6, driveMiles: 2659,
    tuitionResident: 78559, tuitionNonresident: 78559,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Loma Linda University School of Medicine (MD, Loma Linda, CA)
  12: {
    lat: 34.05, lon: -117.26,
    driveHours: 45.9, driveMiles: 2622,
    tuitionResident: 71746, tuitionNonresident: 71746,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Stanford University School of Medicine (MD, Stanford, CA)
  13: {
    lat: 37.43, lon: -122.18,
    driveHours: 50.1, driveMiles: 2838,
    tuitionResident: 72945, tuitionNonresident: 72945,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of California, Davis School of Medicine (MD, Sacramento, CA)
  14: {
    lat: 38.55, lon: -121.45,
    driveHours: 47.7, driveMiles: 2724,
    tuitionResident: 49969, tuitionNonresident: 62214,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of California, Irvine School of Medicine (MD, Irvine, CA)
  15: {
    lat: 33.64, lon: -117.85,
    driveHours: 46.8, driveMiles: 2663,
    tuitionResident: 44484, tuitionNonresident: 56729,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of California, Riverside School of Medicine (MD, Riverside, CA)
  16: {
    lat: 33.98, lon: -117.32,
    driveHours: 46, driveMiles: 2627,
    tuitionResident: 43736, tuitionNonresident: 55981,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of California, San Diego School of Medicine (MD, La Jolla, CA)
  17: {
    lat: 32.88, lon: -117.24,
    driveHours: 47.1, driveMiles: 2691,
    tuitionResident: 47630, tuitionNonresident: 60057,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of California, San Francisco School of Medicine (MD, San Francisco, CA)
  18: {
    lat: 37.76, lon: -122.46,
    driveHours: 49.5, driveMiles: 2812,
    tuitionResident: 44004, tuitionNonresident: 56249,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of California, Los Angeles David Geffen School of Medicine (MD, Los Angeles, CA)
  19: {
    lat: 34.07, lon: -118.44,
    driveHours: 47, driveMiles: 2676,
    tuitionResident: 47198, tuitionNonresident: 59443,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Colorado School of Medicine (MD, Aurora, CO)
  20: {
    lat: 39.75, lon: -104.84,
    driveHours: 30.2, driveMiles: 1657,
    tuitionResident: 49280, tuitionNonresident: 75235,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Connecticut School of Medicine (MD, Farmington, CT)
  21: {
    lat: 41.73, lon: -72.79,
    driveHours: 7.6, driveMiles: 361,
    tuitionResident: 51242, tuitionNonresident: 80178,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'UConn School of Medicine 2026-27 cost of attendance, direct costs (tuition + professional and student activity fees; health insurance and the estimated first-year laptop charge not included; no total published; resident = Connecticut)', url: 'https://health.uconn.edu/financial-aid/school-of-medicine-26-27/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Quinnipiac University Frank H. Netter MD School of Medicine (MD, Hamden, CT)
  22: {
    lat: 41.42, lon: -72.89,
    driveHours: 7.1, driveMiles: 333,
    tuitionResident: 66680, tuitionNonresident: 66680,
    coaResident: 99732, coaNonresident: 99732,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'Quinnipiac Netter School of Medicine cost of attendance budget 2026-27, year 1 (tuition + fees; cost of attendance is the off-campus budget)', url: 'https://medicine.qu.edu/tuition-and-financial-aid/costs-and-budgets/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Yale School of Medicine (MD, New Haven, CT)
  23: {
    lat: 41.3, lon: -72.94,
    driveHours: 6.9, driveMiles: 323,
    tuitionResident: 79350, tuitionNonresident: 79350,
    coaResident: 120448, coaNonresident: 120448,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'Yale School of Medicine MD 2026-27 budget, M1 (tuition + activity, technology and health fees; hospitalization coverage not included)', url: 'https://medicine.yale.edu/md-program/financialaid/budget/2026-2027-cost-of-attendance/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // George Washington University School of Medicine & Health Sciences (MD, Washington, D.C., DC)
  24: {
    lat: 38.9, lon: -77.05,
    driveHours: 0.7, driveMiles: 26,
    tuitionResident: 76341, tuitionNonresident: 76341,
    coaResident: 112556, coaNonresident: 112556,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    childrensHospital: 'Children\'s National Hospital',
    sources: [
      { label: 'GW School of Medicine and Health Sciences MD standard cost of attendance 2026-27, Class of 2030 first year (tuition + university fees)', url: 'https://mdfinancialaid.smhs.gwu.edu/standard-cost-attendance' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Children\'s National third-year pediatric clerkship (pediatric partner of the GW and Howard medical schools)', url: 'https://www.childrensnational.org/for-healthcare-professionals/healthcare-education/medical-student-education/third-year-pediatric-clerkship' },
    ],
  },
  // Georgetown University School of Medicine (MD, Washington, D.C., DC)
  25: {
    lat: 38.91, lon: -77.08,
    driveHours: 0.7, driveMiles: 26,
    tuitionResident: 79191, tuitionNonresident: 79191,
    coaResident: 117954, coaNonresident: 117954,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    website: 'https://meded.georgetown.edu/admissions/',
    sources: [
      { label: 'Georgetown School of Medicine estimated cost of attendance 2026-27, M1 (tuition + fees; health insurance not included)', url: 'https://meded.georgetown.edu/admissions/financial-aid/costofattendance/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Howard University College of Medicine (MD, Washington, D.C., DC)
  26: {
    lat: 38.92, lon: -77.02,
    driveHours: 0.8, driveMiles: 29,
    tuitionResident: 61124, tuitionNonresident: 61124,
    coaResident: 99428, coaNonresident: 99428,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    childrensHospital: 'Children\'s National Hospital',
    website: 'https://medicine.howard.edu/admission-aid',
    sources: [
      { label: 'Howard University 2026-27 estimated cost of attendance, College of Medicine, Med 1 (tuition + university mandatory fees)', url: 'https://financialservices.howard.edu/2026-2027-estimated-cost-attendance' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Children\'s National third-year pediatric clerkship (pediatric partner of the GW and Howard medical schools)', url: 'https://www.childrensnational.org/for-healthcare-professionals/healthcare-education/medical-student-education/third-year-pediatric-clerkship' },
    ],
  },
  // Florida International University Herbert Wertheim College of Medicine (MD, Miami, FL)
  27: {
    lat: 25.76, lon: -80.37,
    driveHours: 19.8, driveMiles: 1070,
    tuitionResident: 38014, tuitionNonresident: 77884,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Florida College of Medicine (MD, Gainesville, FL)
  28: {
    lat: 29.64, lon: -82.34,
    driveHours: 14.9, driveMiles: 788,
    tuitionResident: 36657, tuitionNonresident: 48913,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Florida Atlantic University Charles E. Schmidt College of Medicine (MD, Boca Raton, FL)
  29: {
    lat: 26.37, lon: -80.1,
    driveHours: 18.9, driveMiles: 1019,
    tuitionResident: 31829, tuitionNonresident: 73393,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Florida State University College of Medicine (MD, Tallahassee, FL)
  30: {
    lat: 30.45, lon: -84.31,
    driveHours: 16.4, driveMiles: 884,
    tuitionResident: 27706, tuitionNonresident: 71413,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Miami Miller School of Medicine (MD, Miami, FL)
  31: {
    lat: 25.79, lon: -80.21,
    driveHours: 19.7, driveMiles: 1060,
    tuitionResident: 59624, tuitionNonresident: 59624,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Nova Southeastern University Dr. Kiran C. Patel College of Allopathic Medicine (MD, Davie, FL)
  32: {
    lat: 26.08, lon: -80.25,
    driveHours: 19.3, driveMiles: 1043,
    tuitionResident: 76862, tuitionNonresident: 76862,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Central Florida College of Medicine (MD, Orlando, FL)
  33: {
    lat: 28.37, lon: -81.26,
    driveHours: 16.3, driveMiles: 875,
    tuitionResident: 29680, tuitionNonresident: 59241,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of South Florida Morsani College of Medicine (MD, Tampa, FL)
  34: {
    lat: 27.95, lon: -82.46,
    driveHours: 17.2, driveMiles: 915,
    tuitionResident: 33694, tuitionNonresident: 60500,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Emory University School of Medicine (MD, Atlanta, GA)
  35: {
    lat: 33.79, lon: -84.32,
    driveHours: 12.2, driveMiles: 607,
    tuitionResident: 63542, tuitionNonresident: 63542,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Augusta University Medical College of Georgia (MD, Augusta, GA)
  36: {
    lat: 33.47, lon: -81.99,
    driveHours: 10.7, driveMiles: 561,
    tuitionResident: 32603, tuitionNonresident: 66467,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Mercer University School of Medicine (MD, Macon, GA)
  37: {
    lat: 32.83, lon: -83.65,
    driveHours: 13.3, driveMiles: 685,
    tuitionResident: 46023,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Morehouse School of Medicine (MD, Atlanta, GA)
  38: {
    lat: 33.74, lon: -84.41,
    driveHours: 12.3, driveMiles: 613,
    tuitionResident: 59648, tuitionNonresident: 59648,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Georgia School of Medicine (MD, Athens, GA)
  214: {
    lat: 33.95, lon: -83.38,
    driveHours: 11.6, driveMiles: 567,
    tuitionResident: 32090, tuitionNonresident: 65954,
    coaResident: 61604, coaNonresident: 96098,
    costYear: '2026-27',
    website: 'https://medicine.uga.edu/future-students/admissions/',
    sources: [
      { label: 'UGA School of Medicine cost of attendance, first year (tuition + student fees, disability and needlestick insurance; the page states no year, but its tuition and fees match the 2026-27 AAMC figures; resident = Georgia)', url: 'https://medicine.uga.edu/students/financial-aid/costs/' },
    ],
  },
  // University of Hawaiʻi at Mānoa John A. Burns School of Medicine (MD, Honolulu, HI)
  39: {
    lat: 21.3, lon: -157.86,
    tuitionResident: 37466, tuitionNonresident: 72122,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Illinois Urbana-Champaign Carle Illinois College of Medicine (MD, Urbana, IL)
  40: {
    lat: 40.11, lon: -88.23,
    driveHours: 13.4, driveMiles: 701,
    tuitionResident: 54577, tuitionNonresident: 70223,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Rosalind Franklin University Chicago Medical School (MD, North Chicago, IL)
  41: {
    lat: 42.3, lon: -87.86,
    driveHours: 13.8, driveMiles: 725,
    tuitionResident: 76367, tuitionNonresident: 76367,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Chicago Pritzker School of Medicine (MD, Chicago, IL)
  42: {
    lat: 41.79, lon: -87.6,
    driveHours: 12.8, driveMiles: 683,
    tuitionResident: 67220, tuitionNonresident: 67220,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Illinois College of Medicine (MD, Chicago, IL)
  43: {
    lat: 41.88, lon: -87.63,
    driveHours: 13, driveMiles: 689,
    tuitionResident: 53883, tuitionNonresident: 88197,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Loyola University Chicago Stritch School of Medicine (MD, Maywood, IL)
  44: {
    lat: 41.86, lon: -87.84,
    driveHours: 13.3, driveMiles: 700,
    tuitionResident: 75880, tuitionNonresident: 75880,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Northwestern University Feinberg School of Medicine (MD, Chicago, IL)
  45: {
    lat: 41.9, lon: -87.62,
    driveHours: 13.1, driveMiles: 692,
    tuitionResident: 78901, tuitionNonresident: 78901,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Rush Medical College (MD, Chicago, IL)
  46: {
    lat: 41.87, lon: -87.67,
    driveHours: 13, driveMiles: 690,
    tuitionResident: 60999, tuitionNonresident: 60999,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Southern Illinois University School of Medicine (MD, Springfield, IL)
  // Location: Springfield. SIU says first-year students study in Carbondale; years 2-4 are in Springfield.
  47: {
    lat: 39.81, lon: -89.66,
    driveHours: 15, driveMiles: 788,
    tuitionResident: 42105,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Indiana University School of Medicine (MD, Indianapolis, IN)
  48: {
    lat: 39.78, lon: -86.18,
    driveHours: 11.1, driveMiles: 583,
    tuitionResident: 42465, tuitionNonresident: 70832,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Iowa Carver College of Medicine (MD, Iowa City, IA)
  49: {
    lat: 41.66, lon: -91.55,
    driveHours: 16.9, driveMiles: 899,
    tuitionResident: 40494, tuitionNonresident: 61893,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Kansas School of Medicine (MD, Kansas City, KS)
  50: {
    lat: 39.06, lon: -94.61,
    driveHours: 20.3, driveMiles: 1066,
    tuitionResident: 44630, tuitionNonresident: 73850,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Kentucky College of Medicine (MD, Lexington, KY)
  51: {
    lat: 38.03, lon: -84.51,
    driveHours: 9.5, driveMiles: 500,
    tuitionResident: 42832, tuitionNonresident: 78104,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Louisville School of Medicine (MD, Louisville, KY)
  52: {
    lat: 38.25, lon: -85.75,
    driveHours: 10.7, driveMiles: 570,
    tuitionResident: 49412, tuitionNonresident: 75810,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // LSU Health New Orleans School of Medicine (MD, New Orleans, LA)
  53: {
    lat: 29.98, lon: -90.08,
    driveHours: 19.6, driveMiles: 1072,
    tuitionResident: 36230, tuitionNonresident: 67224,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // LSU Health Shreveport School of Medicine (MD, Shreveport, LA)
  54: {
    lat: 32.48, lon: -93.76,
    driveHours: 21.7, driveMiles: 1184,
    tuitionResident: 32384, tuitionNonresident: 67468,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Tulane University School of Medicine (MD, New Orleans, LA)
  55: {
    lat: 29.96, lon: -90.08,
    driveHours: 19.6, driveMiles: 1072,
    tuitionResident: 81782, tuitionNonresident: 81782,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Xavier Ochsner College of Medicine (MD, New Orleans, LA)
  215: {
    lat: 29.98, lon: -90.08,
    driveHours: 19.6, driveMiles: 1072,
    costNote: 'Xavier Ochsner lists tuition of $56,034 and fees of $4,854 as an estimate as of December 2026, without naming the school year.',
    website: 'https://www.xula.edu/xocom/student-affairs/admissions.html',
    sources: [
      { label: 'Xavier Ochsner College of Medicine Office of Admissions: tuition and fees', url: 'https://www.xula.edu/xocom/student-affairs/admissions.html' },
    ],
  },
  // Johns Hopkins School of Medicine (MD, Baltimore, MD)
  56: {
    lat: 39.3, lon: -76.59,
    driveHours: 1.5, driveMiles: 62,
    tuitionResident: 71508, tuitionNonresident: 71508,
    coaResident: 111386, coaNonresident: 111386,
    costYear: '2026-27',
    costNote: 'Hopkins covers tuition for students from families earning under $300,000, and the full cost of attendance for families under $175,000.',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    childrensHospital: 'Johns Hopkins Children\'s Center',
    website: 'https://www.hopkinsmedicine.org/som/education-programs/md-program/application-process',
    sources: [
      { label: 'Johns Hopkins School of Medicine medical student cost of attendance 2026-27, M1 (tuition + health-services, dental-insurance, matriculation, imaging and activity fees; health insurance not included)', url: 'https://www.hopkinsmedicine.org/som/offices/finaid/cost' },
      { label: 'Johns Hopkins School of Medicine need-based aid for medical students: full tuition and full cost of attendance awards', url: 'https://www.hopkinsmedicine.org/som/offices/finaid/applying-for-aid/med-students' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Johns Hopkins Children\'s Center medical student education (School of Medicine pediatrics clerkship and subinternships)', url: 'https://www.hopkinsmedicine.org/johns-hopkins-childrens-center/healthcare-professionals/education/medical-student-training' },
    ],
  },
  // University of Maryland School of Medicine (MD, Baltimore, MD)
  57: {
    lat: 39.29, lon: -76.63,
    driveHours: 1.4, driveMiles: 61,
    tuitionResident: 47369, tuitionNonresident: 80677,
    coaResident: 86154, coaNonresident: 119462,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    childrensHospital: 'University of Maryland Golisano Children\'s Hospital',
    website: 'https://www.medschool.umaryland.edu/admissions/',
    sources: [
      { label: 'UMB School of Medicine MD tuition and fees 2026-27 (two semesters of tuition + university and program fees, including disability, accident and malpractice insurance; health insurance not included)', url: 'https://www.umaryland.edu/student-financial-services/tuition-and-fees/medicine/md/' },
      { label: 'UMB cost of attendance 2026-27, School of Medicine MD, 1st year (resident = Maryland)', url: 'https://www.umaryland.edu/fin/cost-of-attendance/2026-27-cost-of-attendance-by-school/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'University of Maryland School of Medicine Department of Pediatrics', url: 'https://www.medschool.umaryland.edu/pediatrics/' },
    ],
  },
  // Uniformed Services University of the Health Sciences F. Edward Hébert School of Medicine (MD, Bethesda, MD)
  // No tuition: USU students are commissioned officers on active duty with a salary, and owe a service commitment after graduation.
  58: {
    lat: 39, lon: -77.09,
    driveHours: 0.7, driveMiles: 25,
    tuitionResident: 0, tuitionNonresident: 0,
    costYear: '2026-27',
    costNote: 'No tuition or fees. Students are paid as uniformed officers while in school and owe seven years of service (ten for the Public Health Service).',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    website: 'https://medschool.usuhs.edu/admissions',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'USU School of Medicine: no tuition; MD students are active-duty officers paid as junior officers and owe service after graduation', url: 'https://medschool.usuhs.edu/academics' },
      { label: 'USU degree catalog, MD program: $0 tuition and fees, O-1 officer pay, and the service requirement', url: 'https://reg.usuhs.edu/degree-catalog/md-program-description' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Boston University Chobanian & Avedisian School of Medicine (MD, Boston, MA)
  59: {
    lat: 42.34, lon: -71.07,
    driveHours: 9.6, driveMiles: 458,
    tuitionResident: 75468, tuitionNonresident: 75468,
    coaResident: 103677, coaNonresident: 103677,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'BU Chobanian & Avedisian School of Medicine 2026-27 cost of attendance, MED I (tuition + graduate program and health and wellness fees; health insurance not included)', url: 'https://www.bumc.bu.edu/osfs/cost-of-attendance-bot/camed-coa/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Harvard Medical School (MD, Boston, MA)
  60: {
    lat: 42.34, lon: -71.1,
    driveHours: 9.6, driveMiles: 458,
    tuitionResident: 80639, tuitionNonresident: 80639,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Massachusetts T.H. Chan School of Medicine (MD, Worcester, MA)
  61: {
    lat: 42.28, lon: -71.76,
    driveHours: 8.9, driveMiles: 423,
    tuitionResident: 48556, tuitionNonresident: 80428,
    coaResident: 86984, coaNonresident: 118856,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'UMass Chan T.H. Chan School of Medicine tuition and fees AY2026-2027, first year (tuition + equipment, health, services, simulation, assessment, certification, instrument, UWorld, accident and disability fees; health insurance not included; resident = Massachusetts)', url: 'https://www.umassmed.edu/awp/finances/som/tuition-and-fees-medicine-ay2026-2027/' },
      { label: 'UMass Chan estimated cost of attendance 2026-27, Class of 2030', url: 'https://www.umassmed.edu/awp/finances/som/total-cost-of-education/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Tufts University School of Medicine (MD, Boston, MA)
  62: {
    lat: 42.35, lon: -71.06,
    driveHours: 9.6, driveMiles: 459,
    tuitionResident: 76419, tuitionNonresident: 76419,
    coaResident: 108701, coaNonresident: 108701,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'Tufts University School of Medicine 2026-27 MD cost of attendance, M30 first year (tuition + fees; cost of attendance is the off-campus budget; health insurance not included)', url: 'https://tufts.box.com/v/26-27-MD-MD-PhD-COA' },
      { label: 'Tufts School of Medicine tuition and fees page, which links the 2026-27 MD cost of attendance', url: 'https://medicine.tufts.edu/admissions-financial-aid/tuition-fees/tuition-fees' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Covenant HealthCare College of Medicine at Central Michigan University (MD, Mount Pleasant, MI)
  63: {
    lat: 43.59, lon: -84.78,
    driveHours: 12, driveMiles: 642,
    tuitionResident: 49136, tuitionNonresident: 72912,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Michigan Medical School (MD, Ann Arbor, MI)
  64: {
    lat: 42.28, lon: -83.73,
    driveHours: 9.8, driveMiles: 512,
    tuitionResident: 60495, tuitionNonresident: 81960,
    coaResident: 102431, coaNonresident: 123896,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'University of Michigan Medical School 2026-27 cost of attendance, Scientific Trunk (first year; tuition and fees as listed; resident = Michigan)', url: 'https://medschool.umich.edu/programs-admissions/md-program/tuition-financial-aid/md-program-tuition-fees' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Michigan State University College of Human Medicine (MD, East Lansing, MI)
  65: {
    lat: 42.72, lon: -84.46,
    driveHours: 10.8, driveMiles: 572,
    tuitionResident: 34492, tuitionNonresident: 62316,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Oakland University William Beaumont School of Medicine (MD, Rochester, MI)
  66: {
    lat: 42.67, lon: -83.22,
    driveHours: 10.4, driveMiles: 543,
    tuitionResident: 63636, tuitionNonresident: 63636,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Wayne State University School of Medicine (MD, Detroit, MI)
  67: {
    lat: 42.35, lon: -83.06,
    driveHours: 9.8, driveMiles: 514,
    tuitionResident: 48311, tuitionNonresident: 76901,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Western Michigan University Homer Stryker M.D. School of Medicine (MD, Kalamazoo, MI)
  68: {
    lat: 42.29, lon: -85.58,
    driveHours: 11.4, driveMiles: 603,
    tuitionResident: 72313, tuitionNonresident: 72313,
    coaResident: 104289, coaNonresident: 104289,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'WMed MD 2026-27 cost of attendance estimates, Class of 2030 M1 (tuition, which includes student fees, + textbooks billed by the school)', url: 'https://wmed.edu/node/228' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Mayo Clinic Alix School of Medicine (MD, Rochester, MN)
  69: {
    lat: 44.02, lon: -92.47,
    driveHours: 19.6, driveMiles: 1041,
    tuitionResident: 70280, tuitionNonresident: 70280,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Minnesota Medical School (MD, Minneapolis, MN)
  70: {
    lat: 44.97, lon: -93.23,
    driveHours: 20.6, driveMiles: 1098,
    tuitionResident: 46457, tuitionNonresident: 69812,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Missouri School of Medicine (MD, Columbia, MO)
  71: {
    lat: 38.94, lon: -92.33,
    driveHours: 17.9, driveMiles: 942,
    tuitionResident: 51284, tuitionNonresident: 100255,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Missouri-Kansas City School of Medicine (MD, Kansas City, MO)
  72: {
    lat: 39.1, lon: -94.58,
    driveHours: 20.2, driveMiles: 1065,
    tuitionResident: 50669, tuitionNonresident: 96483,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Saint Louis University School of Medicine (MD, St. Louis, MO)
  73: {
    lat: 38.62, lon: -90.24,
    driveHours: 15.6, driveMiles: 832,
    tuitionResident: 73764, tuitionNonresident: 73764,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Washington University School of Medicine (MD, St. Louis, MO)
  74: {
    lat: 38.64, lon: -90.26,
    driveHours: 15.6, driveMiles: 833,
    tuitionResident: 69468, tuitionNonresident: 69468,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Mississippi School of Medicine (MD, Jackson, MS)
  75: {
    lat: 32.33, lon: -90.17,
    driveHours: 17.8, driveMiles: 969,
    tuitionResident: 38478,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Creighton University School of Medicine (MD, Omaha, NE)
  76: {
    lat: 41.27, lon: -95.95,
    driveHours: 21.3, driveMiles: 1144,
    tuitionResident: 72416, tuitionNonresident: 72416,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Nebraska Medical Center College of Medicine (MD, Omaha, NE)
  77: {
    lat: 41.26, lon: -95.98,
    driveHours: 21.3, driveMiles: 1145,
    tuitionResident: 44286, tuitionNonresident: 59376,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Nevada, Reno School of Medicine (MD, Reno, NV)
  78: {
    lat: 39.55, lon: -119.81,
    driveHours: 45.2, driveMiles: 2592,
    tuitionResident: 40016, tuitionNonresident: 69582,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Nevada, Las Vegas Kirk Kerkorian School of Medicine (MD, Las Vegas, NV)
  79: {
    lat: 36.16, lon: -115.17,
    driveHours: 43, driveMiles: 2425,
    tuitionResident: 39613, tuitionNonresident: 74239,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Roseman University College of Medicine (MD, Las Vegas, NV)
  80: {
    lat: 36.18, lon: -115.33,
    driveHours: 43.3, driveMiles: 2435,
    tuitionResident: 68990, tuitionNonresident: 68990,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Geisel School of Medicine at Dartmouth College (MD, Hanover, NH)
  81: {
    lat: 43.71, lon: -72.28,
    driveHours: 10.6, driveMiles: 512,
    tuitionResident: 77784, tuitionNonresident: 77784,
    coaResident: 105580, coaNonresident: 105580,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'Geisel School of Medicine cost of attendance, MD program 2026-27, Phase 1 year 1 (tuition + activity, health access, document, student services, clinical access and disability insurance fees; health insurance not included)', url: 'https://geiselmed.dartmouth.edu/financial-aid/info/cost-of-attendance/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Cooper Medical School of Rowan University (MD, Camden, NJ)
  82: {
    lat: 39.94, lon: -75.12,
    driveHours: 3.5, driveMiles: 162,
    tuitionResident: 53321, tuitionNonresident: 80727,
    coaResident: 86799, coaNonresident: 114205,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    childrensHospital: 'Children\'s Hospital at Cooper Norcross Health',
    website: 'https://cmsru.rowan.edu/admissions/',
    sources: [
      { label: 'CMSRU 2026-27 finalized cost of attendance, standard program, Med Year 1 (tuition + student fees; resident = New Jersey)', url: 'https://cmsru.rowan.edu/documents/2627-finalized-cmsru-budget.pdf' },
      { label: 'Rowan University bursar, medical school tuition and fees 2026-27', url: 'https://sites.rowan.edu/bursar/tuitionfees/2026-27-tuition-and-fees/2026-27-medical-and-veterinary-schools-tuition-and-fees/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Children\'s Hospital at Cooper Norcross Health (the largest pediatric teaching program in South Jersey)', url: 'https://www.cooperhealth.org/center/childrens-hospital-cooper-norcross-health' },
      { label: 'Cooper pediatrics: as CMSRU\'s clinical campus, Cooper has medical students caring for its pediatric inpatients and outpatients', url: 'https://www.cooperhealth.edu/graduate-medical-education/residencies/pediatrics/curriculum/educational-experience' },
    ],
  },
  // Hackensack Meridian School of Medicine (MD, Nutley, NJ)
  83: {
    lat: 40.83, lon: -74.16,
    driveHours: 5.2, driveMiles: 248,
    tuitionResident: 78335, tuitionNonresident: 78335,
    coaResident: 128157, coaNonresident: 128157,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    childrensHospital: 'Joseph M. Sanzari Children\'s Hospital',
    website: 'https://www.hmsom.edu/en/admissions',
    sources: [
      { label: 'Hackensack Meridian School of Medicine cost of attendance 2026-27, M1 (tuition + student fees + mandatory disability insurance; health insurance not included; cost of attendance is the off-campus budget)', url: 'https://www.hmsom.edu/en/student-resources/student-financial-services/cost-of-attendance' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Joseph M. Sanzari Children\'s Hospital at Hackensack University Medical Center, principal teaching hospital for the Hackensack Meridian School of Medicine', url: 'https://www.hackensackmeridianhealth.org/en/healthcare-professionals/humc/pediatric-residency' },
    ],
  },
  // Rutgers New Jersey Medical School (MD, Newark, NJ)
  84: {
    lat: 40.74, lon: -74.19,
    driveHours: 5, driveMiles: 240,
    tuitionResident: 50532, tuitionNonresident: 79577,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    childrensHospital: 'Children\'s Hospital of New Jersey (Newark Beth Israel)',
    website: 'https://njms.rutgers.edu/admissions/index.php',
    sources: [
      { label: 'Rutgers New Jersey Medical School tuition and fee rates 2026-27 (tuition + campus fee + first-year school fee; health insurance not included; resident = New Jersey)', url: 'https://finance.rutgers.edu/sites/default/files/2026-05/NJMS%20Tuition%20and%20Fees%202026-2027.pdf' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Rutgers NJMS Department of Pediatrics: students train at University Hospital, Newark Beth Israel Medical Center (Children\'s Hospital of NJ) and Cooperman Barnabas', url: 'https://njms.rutgers.edu/departments/pediatrics/' },
    ],
  },
  // Rutgers Robert Wood Johnson Medical School (MD, Piscataway, NJ)
  85: {
    lat: 40.49, lon: -74.45,
    driveHours: 4.5, driveMiles: 219,
    tuitionResident: 50532, tuitionNonresident: 79577,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    childrensHospital: 'Bristol-Myers Squibb Children\'s Hospital',
    website: 'https://rwjms.rutgers.edu/education/admissions',
    sources: [
      { label: 'Rutgers Robert Wood Johnson Medical School tuition and fee rates 2026-27 (tuition + campus fee + first-year school fee; health insurance not included; resident = New Jersey)', url: 'https://finance.rutgers.edu/sites/default/files/2026-05/RWJMS%20Tuition%20and%20Fees%202026-2027.pdf' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'RWJMS Department of Pediatrics and the Bristol-Myers Squibb Children\'s Hospital at Robert Wood Johnson University Hospital', url: 'https://rwjms.rutgers.edu/department/pediatrics/about' },
    ],
  },
  // University of New Mexico School of Medicine (MD, Albuquerque, NM)
  86: {
    lat: 35.09, lon: -106.62,
    driveHours: 33.1, driveMiles: 1874,
    tuitionResident: 19836, tuitionNonresident: 48532,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Albany Medical College (MD, Albany, NY)
  87: {
    lat: 42.65, lon: -73.76,
    driveHours: 7.9, driveMiles: 387,
    tuitionResident: 61250, tuitionNonresident: 61250,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'Albany Medical College financial aid guide 2026-27, MD program educational costs (tuition + student health fee; no total cost of attendance published)', url: 'https://www.amc.edu/wp-content/uploads/sites/3/2026/08/AMC-26-27-Student-FA-Guide_1.7.26.pdf' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University at Buffalo Jacobs School of Medicine and Biomedical Sciences (MD, Buffalo, NY)
  88: {
    lat: 42.9, lon: -78.87,
    driveHours: 8.1, driveMiles: 374,
    tuitionResident: 50022, tuitionNonresident: 74742,
    coaResident: 83331, coaNonresident: 108051,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'Jacobs School of Medicine 2026-27 MD estimated cost of attendance, Class of 2030 (tuition + university fees + medical school direct charges; resident = New York)', url: 'https://medicine.buffalo.edu/education/md/about-the-program/tuition-and-fees.html' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // City University of New York School of Medicine (MD, New York City, NY)
  89: {
    lat: 40.82, lon: -73.95,
    driveHours: 5.4, driveMiles: 257,
    tuitionResident: 43911, tuitionNonresident: 71571,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // State University of New York Downstate Health Sciences University College of Medicine (MD, New York City, NY)
  90: {
    lat: 40.66, lon: -73.95,
    driveHours: 5.3, driveMiles: 249,
    tuitionResident: 47472, tuitionNonresident: 74332,
    coaResident: 86031, coaNonresident: 112891,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'SUNY Downstate College of Medicine cost of attendance, M1 (tuition + average fees; the page states no year, but its tuition matches the 2026-27 AAMC figure; resident = New York)', url: 'https://www.downstate.edu/education-training/student-services/financial-aid/cost/medical.html' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Columbia University Vagelos College of Physicians and Surgeons (MD, New York City, NY)
  91: {
    lat: 40.84, lon: -73.94,
    driveHours: 5.3, driveMiles: 255,
    tuitionResident: 79180, tuitionNonresident: 79180,
    coaResident: 117049, coaNonresident: 117049,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'Columbia Vagelos College of Physicians and Surgeons 2026-27 estimated budget, 1st year (tuition + health-service, disability, network, IT, program, document and activity fees; insurance premiums not included)', url: 'https://www.vagelos.columbia.edu/file/41692/download?token=u2CMIO9O' },
      { label: 'Columbia VP&S student budgets page', url: 'https://www.vagelos.columbia.edu/education/student-resources/student-financial-aid-and-planning/important-resources/student-budgets' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Weill Cornell Medical College (MD, New York City, NY)
  92: {
    lat: 40.76, lon: -73.95,
    driveHours: 5.5, driveMiles: 255,
    tuitionResident: 78526, tuitionNonresident: 78526,
    coaResident: 110316, coaNonresident: 110316,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'Weill Cornell Medicine MD cost of attendance 2026-27, Class of 2030 (tuition + fees; health insurance not included)', url: 'https://teach.weill.cornell.edu/student-services/financial-services/cost-attendance/medical-doctor' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Albert Einstein College of Medicine (MD, New York City, NY)
  93: {
    lat: 40.85, lon: -73.85,
    driveHours: 5.5, driveMiles: 260,
    tuitionResident: 0, tuitionNonresident: 0,
    costYear: '2026-27',
    costNote: 'Tuition and fees are fully covered for every MD student by the David S. and Ruth L. Gottesman Scholarship Fund.',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'Albert Einstein College of Medicine cost of attendance for M.D. students', url: 'https://einsteinmed.edu/education/student-finance/cost-attendance-md-students' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Icahn School of Medicine at Mount Sinai (MD, New York City, NY)
  94: {
    lat: 40.79, lon: -73.95,
    driveHours: 5.4, driveMiles: 254,
    tuitionResident: 80483, tuitionNonresident: 80483,
    coaResident: 105203, coaNonresident: 105203,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'Icahn School of Medicine at Mount Sinai 2026-27 cost of attendance, MD 1st year (tuition + general, activity and technology fees; optional health insurance not included)', url: 'https://icahn.mssm.edu/files/ISMMS/Assets/Education/Student%20Life%20and%20Resources/MD%20(By%20Class)%20COA.pdf' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // New York University Grossman School of Medicine (MD, New York City, NY)
  // Tuition-free: tuition and COA here are what a student pays after the automatic full-tuition scholarship (COA before it is $104,116).
  95: {
    lat: 40.74, lon: -73.97,
    driveHours: 5.3, driveMiles: 251,
    tuitionResident: 4550, tuitionNonresident: 4550,
    coaResident: 38616, coaNonresident: 38616,
    costYear: '2026-27',
    costNote: 'Every MD student receives a full-tuition scholarship and free health insurance, so the amounts shown are the school\'s figures after both.',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'NYU Grossman MD costs 2026-27, first year: every student gets a full-tuition scholarship ($65,500) and the school pays health insurance, so the figures are fees ($4,550) and the published cost after scholarship and subsidy', url: 'https://med.nyu.edu/education/md-degree/affordability-financial-aid/cost-attendance/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // New York University Grossman Long Island School of Medicine (MD, Mineola, NY)
  // Tuition-free: tuition and COA here are what a student pays after the automatic full-tuition scholarship (COA before it is $95,948).
  96: {
    lat: 40.74, lon: -73.64,
    driveHours: 5.8, driveMiles: 272,
    tuitionResident: 4550, tuitionNonresident: 4550,
    coaResident: 32396, coaNonresident: 32396,
    costYear: '2026-27',
    costNote: 'Every MD student receives a full-tuition scholarship and free health insurance, so the amounts shown are the school\'s figures after both.',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'NYU Grossman Long Island MD costs 2026-27, first year: every student gets a full-tuition scholarship ($63,552) and the school pays health insurance, so the figures are fees ($4,550) and the published cost after scholarship and subsidy', url: 'https://medli.nyu.edu/education/md-degree/financial-aid/cost-attendance' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // New York Medical College (MD, Valhalla, NY)
  97: {
    lat: 41.09, lon: -73.81,
    driveHours: 5.8, driveMiles: 276,
    tuitionResident: 71714, tuitionNonresident: 71714,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'New York Medical College School of Medicine tuition and fees 2026-27 (tuition + first-year fees, which include a mandatory meal plan)', url: 'https://www.nymc.edu/som/admissions--aid/tuition/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Stony Brook University Renaissance School of Medicine (MD, Stony Brook, NY)
  98: {
    lat: 40.91, lon: -73.12,
    driveHours: 6.6, driveMiles: 306,
    tuitionResident: 50682, tuitionNonresident: 75402,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'Renaissance School of Medicine cost of attendance, entering 2026 students, Class of 2030 (tuition + fees; the page\'s fee line includes health insurance, which is left out here; no single total published; resident = New York)', url: 'https://renaissance.stonybrookmedicine.edu/admissions/financial_info' },
      { label: 'Stony Brook University medical student billing rates, fall 2026 (activity, comprehensive and clinical skills fees per semester)', url: 'https://www.stonybrook.edu/sfs/tuition-fees/professional-program-medicine.html' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Rochester School of Medicine & Dentistry (MD, Rochester, NY)
  99: {
    lat: 43.12, lon: -77.63,
    driveHours: 8, driveMiles: 368,
    tuitionResident: 78596, tuitionNonresident: 78596,
    coaResident: 100874, coaNonresident: 100874,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'University of Rochester School of Medicine and Dentistry 2026-27 cost of attendance, first year (tuition + activity, health, infection control, disability, technology, student services and instrument fees)', url: 'https://www.urmc.rochester.edu/education/financial-aid-office/medical-students/cost-of-attendance' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // State University of New York Upstate Medical University Alan and Marlene Norton College of Medicine (MD, Syracuse, NY)
  100: {
    lat: 43.04, lon: -76.14,
    driveHours: 7.7, driveMiles: 362,
    tuitionResident: 48071, tuitionNonresident: 74931,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Donald and Barbara Zucker School of Medicine at Hofstra/Northwell (MD, Hempstead, NY)
  101: {
    lat: 40.72, lon: -73.6,
    driveHours: 5.8, driveMiles: 273,
    tuitionResident: 63875, tuitionNonresident: 63875,
    coaResident: 101206, coaNonresident: 101206,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'Zucker School of Medicine cost of attendance 2026-27, first year (tuition + fees; cost of attendance is the off-campus budget)', url: 'https://medicine.hofstra.edu/students/financialaid/cost-of-attendance/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Duke University School of Medicine (MD, Durham, NC)
  102: {
    lat: 36, lon: -78.94,
    driveHours: 5.4, driveMiles: 270,
    tuitionResident: 77172, tuitionNonresident: 77172,
    coaResident: 110892, coaNonresident: 110892,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    childrensHospital: 'Duke Children\'s Hospital',
    website: 'https://medschool.duke.edu/education/health-professions-education-programs/doctor-medicine-md-program/office-md-admissions',
    sources: [
      { label: 'Duke School of Medicine MD estimated cost of attendance 2026-27, year 1 (tuition + health, activity, lab, disability-insurance, technology and other required fees; health insurance not included)', url: 'https://medschool.duke.edu/education/health-professions-education-programs/doctor-medicine-md-program/financial-aid-doctor' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Duke Pediatrics medical student education: the second-year clerkship is at Duke Children\'s Hospital', url: 'https://pediatrics.duke.edu/education/medical-student-education' },
    ],
  },
  // East Carolina University Brody School of Medicine (MD, Greenville, NC)
  103: {
    lat: 35.61, lon: -77.4,
    driveHours: 5.6, driveMiles: 284,
    tuitionResident: 26191, tuitionNonresident: 55514,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    childrensHospital: 'James and Connie Maynard Children\'s Hospital',
    website: 'https://medicine.ecu.edu/admissions/',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'ECU Brody Department of Pediatrics: inpatient services are at Maynard Children\'s Hospital, ECU Health Medical Center', url: 'https://pediatrics.ecu.edu/residency/teaching-sites/' },
    ],
  },
  // University of North Carolina School of Medicine (MD, Chapel Hill, NC)
  104: {
    lat: 35.91, lon: -79.05,
    driveHours: 5.6, driveMiles: 279,
    tuitionResident: 35094, tuitionNonresident: 63419,
    coaResident: 69704, coaNonresident: 98029,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    childrensHospital: 'UNC Children\'s',
    website: 'https://www.med.unc.edu/md/admissions/',
    sources: [
      { label: 'UNC School of Medicine cost of attendance 2026-27 (tuition and fees line; the separate $500 iPad fee and health insurance not included; resident = North Carolina)', url: 'https://www.med.unc.edu/md/financial-aid/cost-of-attendance' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'UNC School of Medicine Department of Pediatrics', url: 'https://www.med.unc.edu/pediatrics/about-us/' },
    ],
  },
  // Wake Forest School of Medicine (MD, Winston-Salem, NC)
  105: {
    lat: 36.09, lon: -80.27,
    driveHours: 6.6, driveMiles: 309,
    tuitionResident: 66895, tuitionNonresident: 66895,
    coaResident: 107224, coaNonresident: 107224,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    childrensHospital: 'Brenner Children\'s Hospital',
    website: 'https://school.wakehealth.edu/education-and-training/enrollment-services/admissions',
    sources: [
      { label: 'Wake Forest School of Medicine MD cost of attendance 2026-27, first year in Winston-Salem (tuition; no separate fees listed)', url: 'https://school.wakehealth.edu/education-and-training/md-program/costs-and-financial-aid' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Wake Forest University School of Medicine Department of Pediatrics', url: 'https://school.wakehealth.edu/departments/pediatrics' },
    ],
  },
  // Methodist University Cape Fear Valley Health School of Medicine (MD, Fayetteville, NC)
  216: {
    lat: 35.05, lon: -78.88,
    driveHours: 6.3, driveMiles: 329,
    tuitionResident: 70554, tuitionNonresident: 70554,
    coaResident: 105248, coaNonresident: 105248,
    costYear: '2026-27',
    website: 'https://www.methodist.edu/academics/medicine/admissions/',
    sources: [
      { label: 'Methodist University Cape Fear Valley Health School of Medicine estimated cost of attendance 2026-27 (tuition + fees + disability insurance)', url: 'https://www.methodist.edu/academics/medicine/student-experience/aid/cost/' },
    ],
  },
  // University of North Dakota School of Medicine and Health Sciences (MD, Grand Forks, ND)
  106: {
    lat: 47.92, lon: -97.07,
    driveHours: 26.2, driveMiles: 1413,
    tuitionResident: 39611, tuitionNonresident: 71658,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Case Western Reserve University School of Medicine (MD, Cleveland, OH)
  107: {
    lat: 41.5, lon: -81.6,
    driveHours: 7, driveMiles: 355,
    tuitionResident: 74542, tuitionNonresident: 74542,
    coaResident: 115226, coaNonresident: 115226,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'Case Western Reserve School of Medicine 2026-27 cost of attendance, MD University Program, Class of 2030 (tuition + council, transportation, activity, disability, technology and educational materials fees; student medical plan not included)', url: 'https://case.edu/medicine/students/financial-aid/cost-attendance' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Cincinnati College of Medicine (MD, Cincinnati, OH)
  108: {
    lat: 39.14, lon: -84.5,
    driveHours: 9.8, driveMiles: 510,
    tuitionResident: 38069, tuitionNonresident: 58435,
    coaResident: 64217, coaNonresident: 84583,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'University of Cincinnati College of Medicine 2026-27 cost of attendance, first year (tuition and fees + health, disability, education resources, ultrasound and student association fees; health insurance not included; resident = Ohio)', url: 'https://med.uc.edu/education/medical-student-education/student-affairs/financial-services/cost-of-attendance/first-year' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Northeast Ohio Medical University (MD, Rootstown, OH)
  109: {
    lat: 41.1, lon: -81.24,
    driveHours: 6.3, driveMiles: 322,
    tuitionResident: 54354, tuitionNonresident: 102092,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'NEOMED tuition and fees, M1 Class of 2030, updated June 2026 (instructional fee + general, health, activity, matriculation, software, credentialing, testing and curriculum fees; the non-Ohio surcharge added for nonresidents; resident = Ohio)', url: 'https://www.neomed.edu/bursar/tuition/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Ohio State University College of Medicine (MD, Columbus, OH)
  110: {
    lat: 39.99, lon: -83.02,
    driveHours: 7.9, driveMiles: 410,
    tuitionResident: 33317, tuitionNonresident: 58237,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Toledo College of Medicine and Life Sciences (MD, Toledo, OH)
  111: {
    lat: 41.62, lon: -83.62,
    driveHours: 8.8, driveMiles: 463,
    tuitionResident: 41998, tuitionNonresident: 78544,
    coaResident: 68353, coaNonresident: 104182,
    costYear: '2026-27', coaYear: '2025-26',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'University of Toledo 2025-26 cost of attendance, year one medical student (latest published; health insurance not included; resident = Ohio)', url: 'https://www.utoledo.edu/med/md/pdfs/med-1-coa.pdf' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Wright State University Boonshoft School of Medicine (MD, Dayton, OH)
  112: {
    lat: 39.78, lon: -84.06,
    driveHours: 9, driveMiles: 473,
    tuitionResident: 50769, tuitionNonresident: 83361,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Oklahoma College of Medicine (MD, Oklahoma City, OK)
  113: {
    lat: 35.48, lon: -97.5,
    driveHours: 23.8, driveMiles: 1332,
    tuitionResident: 36668, tuitionNonresident: 70906,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Oregon Health & Science University (MD, Portland, OR)
  114: {
    lat: 45.5, lon: -122.69,
    driveHours: 49.3, driveMiles: 2800,
    tuitionResident: 52364, tuitionNonresident: 79200,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Drexel University College of Medicine (MD, Philadelphia, PA)
  // Location: University City campus (60 N. 36th St.), home of first- and second-year MD students since August 2023.
  115: {
    lat: 39.95, lon: -75.2,
    driveHours: 3.4, driveMiles: 159,
    tuitionResident: 81158, tuitionNonresident: 81158,
    coaResident: 116945, coaNonresident: 116945,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    childrensHospital: 'St. Christopher\'s Hospital for Children',
    website: 'https://drexel.edu/medicine/admissions/overview/',
    sources: [
      { label: 'Drexel Central, MD program cost of attendance 2026-27, year 1 (tuition + university, immunization, disability-insurance and AMBOSS fees)', url: 'https://drexel.edu/drexelcentral/cost/med/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Drexel Department of Pediatrics: St. Christopher\'s is a primary academic campus of the College of Medicine', url: 'https://drexel.edu/medicine/about/departments/pediatrics/' },
    ],
  },
  // Geisinger Commonwealth School of Medicine (MD, Scranton, PA)
  116: {
    lat: 41.41, lon: -75.66,
    driveHours: 5.1, driveMiles: 232,
    tuitionResident: 67458, tuitionNonresident: 74620,
    coaResident: 107910, coaNonresident: 115072,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    childrensHospital: 'Geisinger Janet Weis Children\'s Hospital',
    website: 'https://www.geisinger.edu/gchs/education/gcsom/admissions-financial-aid',
    sources: [
      { label: 'Geisinger Commonwealth MD cost of attendance 2026-27, year 1 (tuition + student services, technology and disability-insurance fees; resident = Pennsylvania)', url: 'https://www.geisinger.edu/gchs/education/departments/division-enrollment-management/financial-aid/md-program' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Geisinger Commonwealth pediatric sub-internship', url: 'https://www.geisinger.edu/gchs/education/departments/visiting-students/pediatric-sub-internship' },
    ],
  },
  // Sidney Kimmel Medical College at Thomas Jefferson University (MD, Philadelphia, PA)
  117: {
    lat: 39.95, lon: -75.16,
    driveHours: 3.5, driveMiles: 161,
    tuitionResident: 73104, tuitionNonresident: 73104,
    coaResident: 96404, coaNonresident: 96404,
    costYear: '2026-27', coaYear: '2025-26',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    childrensHospital: 'Nemours Children\'s Hospital (Wilmington, DE)',
    website: 'https://www.jefferson.edu/academics/colleges-schools-institutes/skmc/admissions.html',
    sources: [
      { label: 'Jefferson tuition and fees 2026-27, Sidney Kimmel Medical College (tuition + IT and library fees)', url: 'https://www.jefferson.edu/tuition-and-financial-aid/tuition-information.html' },
      { label: 'SKMC cost of attendance 2025-26, first year (latest published; health insurance not included)', url: 'https://www.jefferson.edu/content/dam/academic/tuition-financial-aid/resources/SKMC-2526-COA.pdf' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Department of Pediatrics for Nemours Children\'s Health and Sidney Kimmel Medical College', url: 'https://www.jefferson.edu/academics/colleges-schools-institutes/skmc/departments/pediatrics.html' },
    ],
  },
  // Penn State University College of Medicine (MD, Hershey, PA)
  118: {
    lat: 40.26, lon: -76.68,
    driveHours: 2.8, driveMiles: 119,
    tuitionResident: 62579, tuitionNonresident: 71296,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    childrensHospital: 'Penn State Health Golisano Children\'s Hospital',
    website: 'https://med.psu.edu/education/degree-programs/md-doctor-medicine/apply',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'Penn State tuition rates effective fall 2026, College of Medicine (confirms the tuition)', url: 'https://tuition.psu.edu/rates-effective-2026-fall-semester-medicine-law-great-valley-school-graduate-professional-studies' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Penn State College of Medicine Department of Pediatrics', url: 'https://med.psu.edu/departments-faculty/pediatrics' },
    ],
  },
  // Raymond and Ruth Perelman School of Medicine at the University of Pennsylvania (MD, Philadelphia, PA)
  119: {
    lat: 39.95, lon: -75.19,
    driveHours: 3.4, driveMiles: 158,
    tuitionResident: 80511, tuitionNonresident: 80511,
    coaResident: 117173, coaNonresident: 117173,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    childrensHospital: 'Children\'s Hospital of Philadelphia',
    website: 'https://www.med.upenn.edu/admissions/',
    sources: [
      { label: 'Perelman School of Medicine MD student budget 2026-27, year 1 (tuition + general, clinical, technology and disability fees)', url: 'https://www.med.upenn.edu/student/assets/user-content/documents/policies/tuition-2026-27.pdf' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Department of Pediatrics at CHOP and Penn\'s Perelman School of Medicine', url: 'https://www.chop.edu/centers-programs/department-pediatrics' },
    ],
  },
  // University of Pittsburgh School of Medicine (MD, Pittsburgh, PA)
  120: {
    lat: 40.44, lon: -79.96,
    driveHours: 4.8, driveMiles: 233,
    tuitionResident: 69256, tuitionNonresident: 76062,
    coaResident: 103135, coaNonresident: 109941,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    childrensHospital: 'UPMC Children\'s Hospital of Pittsburgh',
    website: 'https://www.medadmissions.pitt.edu/',
    sources: [
      { label: 'Pitt School of Medicine 2026-27 estimated first-year costs (resident = Pennsylvania)', url: 'https://www.medadmissions.pitt.edu/financial-aid/cost-attendance' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Pitt Department of Pediatrics', url: 'https://www.pediatrics.pitt.edu/' },
    ],
  },
  // Lewis Katz School of Medicine at Temple University (MD, Philadelphia, PA)
  121: {
    lat: 40.01, lon: -75.15,
    driveHours: 3.6, driveMiles: 165,
    tuitionResident: 62382, tuitionNonresident: 66064,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    childrensHospital: 'St. Christopher\'s Hospital for Children',
    website: 'https://medicine.temple.edu/education/md-program/how-apply',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Temple pediatrics clerkship and sub-internship', url: 'https://medicine.temple.edu/departments-centers/clinical-departments/pediatrics/clerkship-subinternship' },
    ],
  },
  // Universidad Central del Caribe School of Medicine (MD, Bayamón, PR)
  122: {
    lat: 18.37, lon: -66.15,
    tuitionResident: 41868, tuitionNonresident: 53905,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Ponce Health Sciences University School of Medicine (MD, Ponce, PR)
  123: {
    lat: 17.99, lon: -66.62,
    tuitionResident: 52472, tuitionNonresident: 79758,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Puerto Rico School of Medicine (MD, San Juan, PR)
  124: {
    lat: 18.41, lon: -66.06,
    tuitionResident: 18200, tuitionNonresident: 35700,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // San Juan Bautista School of Medicine (MD, Caguas, PR)
  125: {
    lat: 18.22, lon: -66.03,
    tuitionResident: 35000, tuitionNonresident: 45000,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Brown University Alpert Medical School (MD, Providence, RI)
  126: {
    lat: 41.82, lon: -71.41,
    driveHours: 9, driveMiles: 428,
    tuitionResident: 76762, tuitionNonresident: 76762,
    coaResident: 108047, coaNonresident: 108047,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'Alpert Medical School 2026-27 cost of attendance, 1st year MD30 (tuition + health services, activity and first-year recreation/record fees; health insurance not included)', url: 'https://finaid.med.brown.edu/sites/default/files/2026-01/MD%201%20-%202627%20Budgeting%2C%20Billing%20and%20Borrowing%20.FINAL_.pdf' },
      { label: 'Brown Student Financial Services, 2026-27 medical student tuition and fees', url: 'https://sfs.brown.edu/tuition-and-fees/medical-school' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Medical University of South Carolina (MD, Charleston, SC)
  127: {
    lat: 32.78, lon: -79.95,
    driveHours: 10.3, driveMiles: 544,
    tuitionResident: 41209, tuitionNonresident: 70324,
    coaResident: 82333, coaNonresident: 111448,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'MUSC cost of attendance 2026-27, College of Medicine, Doctor of Medicine year 1 (tuition + fees; health insurance not included; resident = South Carolina)', url: 'https://education.musc.edu/admissions-aid/cost-attendance' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // USC Kay and C. Edward Floyd, M.D. School of Medicine (MD, Columbia, SC)
  128: {
    lat: 34, lon: -81.03,
    driveHours: 9.3, driveMiles: 491,
    tuitionResident: 44932, tuitionNonresident: 89194,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of South Carolina School of Medicine Greenville (MD, Greenville, SC)
  129: {
    lat: 34.86, lon: -82.41,
    driveHours: 9.7, driveMiles: 470,
    tuitionResident: 45088, tuitionNonresident: 89350,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of South Dakota Sanford School of Medicine (MD, Sioux Falls, SD)
  // Location: Sioux Falls. Pillar 1 (first 18 months) is in Vermillion today; USD says it moves to Sioux Falls by summer 2028.
  130: {
    lat: 43.54, lon: -96.73,
    driveHours: 23.6, driveMiles: 1267,
    tuitionResident: 37048, tuitionNonresident: 84417,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // East Tennessee State University James H. Quillen College of Medicine (MD, Johnson City, TN)
  131: {
    lat: 36.3, lon: -82.37,
    driveHours: 7.5, driveMiles: 393,
    tuitionResident: 38900, tuitionNonresident: 49844,
    coaResident: 75947, coaNonresident: 86891,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'ETSU Quillen College of Medicine 2026-27 estimated student budget, TRAILS 2030 (tuition + program service fees + disability insurance; health insurance not included; resident = Tennessee)', url: 'https://www.etsu.edu/com/sa/comfinaid/links/studentbudget.php' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Meharry Medical College (MD, Nashville, TN)
  132: {
    lat: 36.17, lon: -86.81,
    driveHours: 12.1, driveMiles: 656,
    tuitionResident: 62892, tuitionNonresident: 62892,
    coaResident: 118722, coaNonresident: 118722,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'Meharry Medical College estimated budgets for financial aid, School of Medicine 2026-27, first year', url: 'https://meharry.edu/wp-content/uploads/2026/06/2026-27-School-of-Medicine-COA.pdf' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Belmont University Thomas F. Frist, Jr. College of Medicine (MD, Nashville, TN)
  133: {
    lat: 36.13, lon: -86.79,
    driveHours: 12.1, driveMiles: 655,
    tuitionResident: 72070, tuitionNonresident: 72070,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Tennessee College of Medicine (MD, Memphis, TN)
  134: {
    lat: 35.14, lon: -90.03,
    driveHours: 15.9, driveMiles: 862,
    tuitionResident: 39692, tuitionNonresident: 60242,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Vanderbilt University School of Medicine (MD, Nashville, TN)
  135: {
    lat: 36.14, lon: -86.8,
    driveHours: 12.1, driveMiles: 655,
    tuitionResident: 74975, tuitionNonresident: 74975,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Baylor College of Medicine (MD, Houston, TX)
  136: {
    lat: 29.71, lon: -95.4,
    driveHours: 25.7, driveMiles: 1401,
    tuitionResident: 24402, tuitionNonresident: 37502,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Houston Tilman J. Fertitta Family College of Medicine (MD, Houston, TX)
  137: {
    lat: 29.71, lon: -95.34,
    driveHours: 25.6, driveMiles: 1398,
    tuitionResident: 24268, tuitionNonresident: 37368,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // McGovern Medical School at UTHealth Houston (MD, Houston, TX)
  138: {
    lat: 29.71, lon: -95.4,
    driveHours: 25.7, driveMiles: 1401,
    tuitionResident: 26639, tuitionNonresident: 34294,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Texas Christian University Anne Burnett Marion School of Medicine (MD, Fort Worth, TX)
  139: {
    lat: 32.71, lon: -97.36,
    driveHours: 24.5, driveMiles: 1364,
    tuitionResident: 75700, tuitionNonresident: 75700,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Texas A&M University Naresh K. Vashisht College of Medicine (MD, Bryan, TX)
  140: {
    lat: 30.67, lon: -96.37,
    driveHours: 26, driveMiles: 1420,
    tuitionResident: 23778, tuitionNonresident: 36878,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Texas Tech University Health Sciences Center School of Medicine (MD, Lubbock, TX)
  141: {
    lat: 33.59, lon: -101.89,
    driveHours: 29.5, driveMiles: 1618,
    tuitionResident: 23983, tuitionNonresident: 37083,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Texas at Tyler School of Medicine (MD, Tyler, TX)
  142: {
    lat: 32.43, lon: -95.21,
    driveHours: 22.9, driveMiles: 1267,
    tuitionResident: 22572, tuitionNonresident: 38512,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Texas Tech University Health Sciences Center El Paso Paul L. Foster School of Medicine (MD, El Paso, TX)
  143: {
    lat: 31.77, lon: -106.43,
    driveHours: 34.3, driveMiles: 1958,
    tuitionResident: 24491, tuitionNonresident: 39703,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Texas at Austin Dell Medical School (MD, Austin, TX)
  144: {
    lat: 30.28, lon: -97.73,
    driveHours: 27, driveMiles: 1511,
    tuitionResident: 22074, tuitionNonresident: 37138,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Texas Medical Branch John Sealy School of Medicine (MD, Galveston, TX)
  145: {
    lat: 29.31, lon: -94.78,
    driveHours: 26.1, driveMiles: 1419,
    tuitionResident: 27271, tuitionNonresident: 42437,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Texas Rio Grande Valley School of Medicine (MD, Edinburg, TX)
  146: {
    lat: 26.31, lon: -98.18,
    driveHours: 31.8, driveMiles: 1733,
    tuitionResident: 22372, tuitionNonresident: 35472,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // The University of Texas at San Antonio Joe R. and Teresa Lozano Long School of Medicine (MD, San Antonio, TX)
  147: {
    lat: 29.51, lon: -98.58,
    driveHours: 28.6, driveMiles: 1593,
    tuitionResident: 26982, tuitionNonresident: 42398,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Texas Southwestern Medical Center (MD, Dallas, TX)
  148: {
    lat: 32.81, lon: -96.84,
    driveHours: 23.9, driveMiles: 1322,
    tuitionResident: 25436, tuitionNonresident: 38536,
    costYear: '2026-27',
    usNewsResearch: 'Tier 1', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Spencer Fox Eccles School of Medicine at the University of Utah (MD, Salt Lake City, UT)
  149: {
    lat: 40.77, lon: -111.84,
    driveHours: 36.8, driveMiles: 2071,
    tuitionResident: 51141, tuitionNonresident: 95366,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Brigham Young University School of Medicine (MD, Provo, UT)
  217: {
    lat: 40.23, lon: -111.66,
    driveHours: 37.2, driveMiles: 2092,
    tuitionResident: 50000, tuitionNonresident: 50000,
    coaResident: 85637, coaNonresident: 85637,
    costYear: '2027-28',
    costNote: 'Tuition is $25,000 for Latter-day Saint students and $50,000 for other students, starting with the first class in July 2027.',
    website: 'https://medicine.byu.edu/admissions',
    sources: [
      { label: 'BYU School of Medicine 1st year cost of attendance 2027-28 (tuition for students who are not Latter-day Saints, no separate fees listed; cost of attendance is the off-campus budget)', url: 'https://medicine.byu.edu/admissions/tuition-and-financial-aid' },
      { label: 'BYU School of Medicine tuition and financial aid', url: 'https://medicine.byu.edu/admissions/tuition-and-financial-aid' },
    ],
  },
  // Robert Larner, M.D. College of Medicine at the University of Vermont (MD, Burlington, VT)
  150: {
    lat: 44.48, lon: -73.2,
    driveHours: 11.5, driveMiles: 546,
    tuitionResident: 42661, tuitionNonresident: 75675,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'UVM Larner College of Medicine 2026-27 tuition and fees, first year (tuition + comprehensive, disability and first-year instrument fees; health insurance not included; resident = Vermont)', url: 'https://www.uvm.edu/studentfinancialservices/uvm-larner-college-medicine-tuition-and-fees' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Macon & Joan Brock Virginia Health Sciences Eastern Virginia Medical School at Old Dominion University (MD, Norfolk, VA)
  151: {
    lat: 36.86, lon: -76.3,
    driveHours: 4.2, driveMiles: 201,
    tuitionResident: 41409, tuitionNonresident: 64405,
    coaResident: 69907, coaNonresident: 92903,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    childrensHospital: 'Children\'s Hospital of The King\'s Daughters',
    website: 'https://www.odu.edu/eastern-virginia-medical-school/admissions-criteria',
    sources: [
      { label: 'ODU Macon & Joan Brock Virginia Health Sciences, Doctor of Medicine cost of attendance 2026-27 (MD1 tuition + mandatory fees; total with loan fees)', url: 'https://www.odu.edu/virginia-health-sciences/financial-aid/cost-of-attendance/doctor-of-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'ODU (EVMS) Department of Pediatrics: CHKD is its primary pediatric teaching hospital', url: 'https://www.odu.edu/pediatrics/about' },
    ],
  },
  // University of Virginia School of Medicine (MD, Charlottesville, VA)
  152: {
    lat: 38.03, lon: -78.5,
    driveHours: 2.5, driveMiles: 105,
    tuitionResident: 56700, tuitionNonresident: 71046,
    coaResident: 88454, coaNonresident: 102800,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    childrensHospital: 'UVA Health Children\'s',
    website: 'https://med.virginia.edu/education/md-program/admissions',
    sources: [
      { label: 'UVA School of Medicine 2026-27 cost of attendance, Charlottesville (Med 1)', url: 'https://med.virginia.edu/education/md-program/financial-aid/financing-costs' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'U.S. News 2026 profile, University of Virginia: no tier listed, and the school declined to fill out the U.S. News statistical survey', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/university-of-virginia-main-campus-04120' },
      { label: 'UVA Department of Pediatrics', url: 'https://med.virginia.edu/clinical/pediatrics' },
    ],
  },
  // Virginia Commonwealth University School of Medicine (MD, Richmond, VA)
  153: {
    lat: 37.54, lon: -77.43,
    driveHours: 2.5, driveMiles: 116,
    tuitionResident: 42359, tuitionNonresident: 68370,
    coaResident: 90301, coaNonresident: 117888,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    childrensHospital: 'Children\'s Hospital of Richmond at VCU',
    website: 'https://medschool.vcu.edu/admissions/',
    sources: [
      { label: 'VCU School of Medicine 2026-27 M.D. cost of attendance, first year (spreadsheet linked from the financial aid page)', url: 'https://medschool.vcu.edu/education/medical-education/financial-aid/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Children\'s Hospital of Richmond at VCU', url: 'https://www.chrichmond.org/' },
    ],
  },
  // Virginia Tech Carilion School of Medicine (MD, Roanoke, VA)
  154: {
    lat: 37.26, lon: -79.94,
    driveHours: 4.3, driveMiles: 230,
    tuitionResident: 50637, tuitionNonresident: 65637,
    coaResident: 82197, coaNonresident: 97197,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    childrensHospital: 'Carilion Children\'s',
    website: 'https://medicine.vtc.vt.edu/admissions.html',
    sources: [
      { label: 'VTC School of Medicine cost of attendance 2026-27 (M1 tuition + fees billed by the school)', url: 'https://medicine.vtc.vt.edu/student-life/financial-aid/cost-of-attendance.html' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'VTC Department of Pediatrics', url: 'https://medicine.vtc.vt.edu/academics/academic-departments/pediatrics.html' },
    ],
  },
  // University of Washington School of Medicine (MD, Seattle, WA)
  155: {
    lat: 47.65, lon: -122.31,
    driveHours: 49, driveMiles: 2762,
    tuitionResident: 59740, tuitionNonresident: 105421,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Washington State University Elson S. Floyd College of Medicine (MD, Spokane, WA)
  156: {
    lat: 47.66, lon: -117.41,
    driveHours: 43.9, driveMiles: 2480,
    tuitionResident: 46039,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Marshall University Joan C. Edwards School of Medicine (MD, Huntington, WV)
  157: {
    lat: 38.41, lon: -82.43,
    driveHours: 7.1, driveMiles: 374,
    tuitionResident: 35000, tuitionNonresident: 70000,
    coaResident: 68159, coaNonresident: 103159,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    childrensHospital: 'Hoops Family Children\'s Hospital',
    website: 'https://jcesom.marshall.edu/admissions/',
    sources: [
      { label: 'Marshall Joan C. Edwards School of Medicine tuition and fees 2026-27, M1 (resident = West Virginia)', url: 'https://jcesom.marshall.edu/media/64140/sfa-tf.pdf' },
      { label: 'Marshall Joan C. Edwards School of Medicine cost of attendance 2026-27, MS1', url: 'https://jcesom.marshall.edu/media/64578/2026-2027-coa.pdf' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'Marshall pediatric hospital medicine fellowship at Hoops Family Children\'s Hospital (inside Cabell Huntington Hospital)', url: 'https://jcesom.marshall.edu/phmfellowship/' },
    ],
  },
  // West Virginia University School of Medicine (MD, Morgantown, WV)
  158: {
    lat: 39.65, lon: -79.96,
    driveHours: 4, driveMiles: 199,
    tuitionResident: 37800, tuitionNonresident: 77112,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    childrensHospital: 'WVU Medicine Children\'s',
    website: 'https://medicine.hsc.wvu.edu/md-admissions/',
    sources: [
      { label: 'WVU School of Medicine MD tuition and fees 2026-27, M1 (three terms of tuition + university and program fees; resident = West Virginia)', url: 'https://medicine.hsc.wvu.edu/md-admissions/tuition-and-aid/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
      { label: 'WVU School of Medicine pediatric subinternship at WVU Children\'s Hospital, Morgantown', url: 'https://medicine.hsc.wvu.edu/ms4catalog/morgantown-rotations/pediatrics/pediatric-subinternship-sub-i/' },
    ],
  },
  // Medical College of Wisconsin (MD, Milwaukee, WI)
  159: {
    lat: 43.04, lon: -88.02,
    driveHours: 14.9, driveMiles: 782,
    tuitionResident: 69892, tuitionNonresident: 73342,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Wisconsin School of Medicine and Public Health (MD, Madison, WI)
  160: {
    lat: 43.08, lon: -89.43,
    driveHours: 16.1, driveMiles: 841,
    tuitionResident: 45500, tuitionNonresident: 64076,
    costYear: '2026-27',
    usNewsResearch: 'Tier 2', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AAMC Tuition and Student Fees report, 2026-27 (first-year tuition + fees; health insurance not included)', url: 'https://www.aamc.org/data-reports/reporting-tools/report/tuition-and-student-fees-reports' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Alabama College of Osteopathic Medicine (DO, Dothan, AL)
  161: {
    lat: 31.21, lon: -85.36,
    driveHours: 16.4, driveMiles: 819,
    tuitionResident: 62038, tuitionNonresident: 62038,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/alabama-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Edward Via College of Osteopathic Medicine Auburn (DO, Auburn, AL)
  162: {
    lat: 32.61, lon: -85.5,
    driveHours: 14.4, driveMiles: 721,
    tuitionResident: 52500, tuitionNonresident: 52500,
    coaResident: 92178, coaNonresident: 92178,
    costYear: '2026-27',
    website: 'https://www.vcom.edu/admissions',
    sources: [
      { label: 'VCOM DO program tuition and fees 2026-27 (tuition is the only fee; the same at every campus)', url: 'https://www.vcom.edu/admissions/do-program-tuition-and-fees' },
      { label: 'VCOM first-year cost of attendance 2026-27 (all four campuses)', url: 'https://www.vcom.edu/sites/default/files/inline-files/2026-27%20COA%20-%20OMS1%20-%20Class%20of%202030.pdf' },
    ],
  },
  // A.T. Still University School of Osteopathic Medicine in Arizona (DO, Mesa, AZ)
  163: {
    lat: 33.42, lon: -111.82,
    driveHours: 40.7, driveMiles: 2279,
    tuitionResident: 74234, tuitionNonresident: 74234,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/a.t.-still-university-school-of-osteopathic-medicine-in-arizona' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Midwestern University Arizona College of Osteopathic Medicine (DO, Glendale, AZ)
  164: {
    lat: 33.54, lon: -112.19,
    driveHours: 41, driveMiles: 2334,
    tuitionResident: 84222, tuitionNonresident: 84222,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'Midwestern University 2026-27 cost of attendance budget, Doctor of Osteopathic Medicine in Glendale, AZ, 1st year (tuition + student services and disability insurance fees; no single total published)', url: 'https://www.midwestern.edu/admissions/paying-college/cost-attendance/glendale-campus-budgets/costs-doctor-osteopathic-medicine-glendale' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // The Valley College of Osteopathic Medicine (DO, Phoenix, AZ)
  218: {
    lat: 33.45, lon: -112.07,
    driveHours: 40.9, driveMiles: 2291,
    tuitionResident: 58430, tuitionNonresident: 58430,
    coaResident: 100231, coaNonresident: 100231,
    costYear: '2026-27',
    website: 'https://thevalleycom.org/admissions',
    sources: [
      { label: 'The Valley College of Osteopathic Medicine cost of attendance 2026-27, first year (tuition + fees, including the registration fee; health insurance not included)', url: 'https://thevalleycom.org/admissions/financial-aid' },
    ],
  },
  // Arkansas College of Osteopathic Medicine (DO, Fort Smith, AR)
  165: {
    lat: 35.31, lon: -94.33,
    driveHours: 20.9, driveMiles: 1157,
    tuitionResident: 61165, tuitionNonresident: 61165,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/arkansas-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // California Health Sciences University College of Osteopathic Medicine (DO, Clovis, CA)
  166: {
    lat: 36.83, lon: -119.7,
    driveHours: 49.1, driveMiles: 2789,
    tuitionResident: 74050, tuitionNonresident: 74050,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/california-health-sciences-university-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Touro University California College of Osteopathic Medicine (DO, Vallejo, CA)
  167: {
    lat: 38.09, lon: -122.26,
    driveHours: 48.9, driveMiles: 2783,
    tuitionResident: 71395, tuitionNonresident: 71392,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/touro-university-california-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Western University of Health Sciences College of Osteopathic Medicine of the Pacific (DO, Pomona, CA)
  168: {
    lat: 34.06, lon: -117.74,
    driveHours: 46.1, driveMiles: 2632,
    tuitionResident: 75683, tuitionNonresident: 75683,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/western-university-of-health-sciences-college-of-osteopathic-medicine-of-the-pacific' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Rocky Vista University College of Osteopathic Medicine (DO, Parker, CO)
  169: {
    lat: 39.56, lon: -104.81,
    driveHours: 30.3, driveMiles: 1653,
    tuitionResident: 66604, tuitionNonresident: 66604,
    costYear: '2025-26',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Tier 4', usNewsEdition: '2026',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2025-26 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/rocky-vista-university-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Northern Colorado College of Osteopathic Medicine (DO, Greeley, CO)
  219: {
    lat: 40.42, lon: -104.7,
    driveHours: 30.2, driveMiles: 1671,
    tuitionResident: 57000, tuitionNonresident: 57000,
    coaResident: 91641, coaNonresident: 91641,
    costYear: '2026-27',
    website: 'https://www.unco.edu/osteopathic-medicine/admission/',
    sources: [
      { label: 'University of Northern Colorado College of Osteopathic Medicine tuition and aid (annual tuition + year 1 and 2 annual fee; cost of attendance is the off-campus year 1 budget; the page states no year)', url: 'https://www.unco.edu/osteopathic-medicine/tuition-fees/' },
      { label: 'AACOM Choose DO Explorer: the same tuition and fee for 2026-27', url: 'https://aacom.org/detail-pages/com/university-of-northern-colorado-college-of-osteopathic-medicine' },
    ],
  },
  // Lake Erie College of Osteopathic Medicine Bradenton (DO, Bradenton, FL)
  170: {
    lat: 27.45, lon: -82.43,
    driveHours: 18, driveMiles: 957,
    tuitionResident: 43745, tuitionNonresident: 44100,
    costYear: '2026-27',
    website: 'https://lecom.edu/college-of-osteopathic-medicine/com-entrance-requirements/',
    sources: [
      { label: 'LECOM Bradenton tuition and fees 2026-27 (OMS1 tuition + curriculum, technology, board-prep and student-government fees; leaves out estimated e-textbooks, age-based disability insurance and health insurance)', url: 'https://lecom.edu/college-of-osteopathic-medicine/com-tuition-and-fees/com-bradenton-tuition/' },
    ],
  },
  // Nova Southeastern University Dr. Kiran C. Patel College of Osteopathic Medicine (DO, Fort Lauderdale, FL)
  171: {
    lat: 26.08, lon: -80.24,
    driveHours: 19.3, driveMiles: 1042,
    tuitionResident: 77308, tuitionNonresident: 77308,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'NSU Dr. Kiran C. Patel College of Osteopathic Medicine 2026-27 costs, D.O. first year (tuition before scholarships + fees; no total published)', url: 'https://osteopathic.nova.edu/admissions/tuition-fees.html' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Lake Erie College of Osteopathic Medicine Jacksonville (DO, Jacksonville, FL)
  172: {
    lat: 30.33, lon: -81.66,
    driveHours: 13.4, driveMiles: 718,
    tuitionResident: 47270, tuitionNonresident: 47270,
    costYear: '2026-27',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees (Jacksonville rates); health insurance not included', url: 'https://aacom.org/detail-pages/com/lake-erie-college-of-osteopathic-medicine-at-jacksonville-university' },
    ],
  },
  // Orlando College of Osteopathic Medicine (DO, Winter Garden, FL)
  173: {
    lat: 28.46, lon: -81.64,
    driveHours: 16.4, driveMiles: 878,
    tuitionResident: 62500, tuitionNonresident: 62500,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/orlando-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Philadelphia College of Osteopathic Medicine Georgia (DO, Suwanee, GA)
  174: {
    lat: 34.05, lon: -84.07,
    driveHours: 11.8, driveMiles: 584,
    tuitionResident: 68465, tuitionNonresident: 68465,
    coaResident: 100157, coaNonresident: 100157,
    costYear: '2026-27',
    website: 'https://www.pcom.edu/do/apply.html',
    sources: [
      { label: 'PCOM cost of attendance 2026-27, DO year 1 (tuition + comprehensive fee; one DO budget for all PCOM campuses)', url: 'https://www.pcom.edu/about/departments/financial-aid/costs-of-attendance/' },
      { label: 'PCOM bursar tuition rates 2026-27', url: 'https://www.pcom.edu/about/departments/bursar/tuition-rates/' },
    ],
  },
  // Idaho College of Osteopathic Medicine (DO, Meridian, ID)
  175: {
    lat: 43.59, lon: -116.38,
    driveHours: 41.6, driveMiles: 2377,
    tuitionResident: 70090, tuitionNonresident: 70090,
    coaResident: 110825, coaNonresident: 110825,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'Idaho College of Osteopathic Medicine 2026-27 estimated cost of attendance, OMS I (tuition; no separate fees listed)', url: 'https://www.icom.edu/admission-aid/cost/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Illinois College of Osteopathic Medicine (DO, Chicago, IL)
  176: {
    lat: 41.88, lon: -87.63,
    driveHours: 13, driveMiles: 689,
    tuitionResident: 67226, tuitionNonresident: 67226,
    costYear: '2025-26',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2025-26 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/illinois-college-of-osteopathic-medicine-at-the-chicago-school' },
    ],
  },
  // Midwestern University Chicago College of Osteopathic Medicine (DO, Downers Grove, IL)
  177: {
    lat: 41.79, lon: -87.99,
    driveHours: 13.4, driveMiles: 703,
    tuitionResident: 86780, tuitionNonresident: 86780,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'Midwestern University 2026-27 cost of attendance budget, Doctor of Osteopathic Medicine in Downers Grove, IL, 1st year (tuition + student services and disability insurance fees; no single total published)', url: 'https://www.midwestern.edu/admissions/paying-college/cost-attendance/downers-grove-campus-budgets/costs-doctor-osteopathic-medicine-downers-grove' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Niazee College of Osteopathic Medicine (DO, Schaumburg, IL)
  221: {
    lat: 42.03, lon: -88.08,
    driveHours: 13.7, driveMiles: 720,
  },
  // Marian University Tom and Julie Wood College of Osteopathic Medicine (DO, Indianapolis, IN)
  178: {
    lat: 39.81, lon: -86.2,
    driveHours: 11.2, driveMiles: 584,
    tuitionResident: 65100, tuitionNonresident: 65100,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/marian-university-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Des Moines University College of Osteopathic Medicine (DO, Des Moines, IA)
  179: {
    lat: 41.54, lon: -93.82,
    driveHours: 19.1, driveMiles: 1022,
    tuitionResident: 68709, tuitionNonresident: 68709,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/des-moines-university-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Kansas Health Science University Kansas College of Osteopathic Medicine (DO, Wichita, KS)
  180: {
    lat: 37.69, lon: -97.34,
    driveHours: 23.5, driveMiles: 1259,
    tuitionResident: 64754, tuitionNonresident: 64754,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/kansas-health-science-center-kansas-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of Pikeville Kentucky College of Osteopathic Medicine (DO, Pikeville, KY)
  181: {
    lat: 37.48, lon: -82.52,
    driveHours: 8, driveMiles: 415,
    tuitionResident: 59750, tuitionNonresident: 59750,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/kentucky-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Edward Via College of Osteopathic Medicine Louisiana (DO, Monroe, LA)
  182: {
    lat: 32.51, lon: -92.12,
    driveHours: 19.9, driveMiles: 1084,
    tuitionResident: 52500, tuitionNonresident: 52500,
    coaResident: 92178, coaNonresident: 92178,
    costYear: '2026-27',
    website: 'https://www.vcom.edu/admissions',
    sources: [
      { label: 'VCOM DO program tuition and fees 2026-27 (tuition is the only fee; the same at every campus)', url: 'https://www.vcom.edu/admissions/do-program-tuition-and-fees' },
      { label: 'VCOM first-year cost of attendance 2026-27 (all four campuses)', url: 'https://www.vcom.edu/sites/default/files/inline-files/2026-27%20COA%20-%20OMS1%20-%20Class%20of%202030.pdf' },
    ],
  },
  // University of New England College of Osteopathic Medicine (DO, Biddeford, ME)
  183: {
    lat: 43.47, lon: -70.45,
    driveHours: 11.2, driveMiles: 545,
    tuitionResident: 74870, tuitionNonresident: 74870,
    costYear: '2025-26',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2025-26 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/university-of-new-england-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Meritus School of Osteopathic Medicine (DO, Hagerstown, MD)
  184: {
    lat: 39.62, lon: -77.74,
    driveHours: 1.5, driveMiles: 62,
    tuitionResident: 60600, tuitionNonresident: 60600,
    coaResident: 102707, coaNonresident: 102707,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    website: 'https://msom.org/admissions/admissions-requirements',
    sources: [
      { label: 'Meritus School of Osteopathic Medicine estimated cost of attendance 2026-27 (tuition + comprehensive fee)', url: 'https://www.msom.org/financial-aid/cost-of-attendance' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Michigan State University College of Osteopathic Medicine (DO, East Lansing, MI)
  185: {
    lat: 42.75, lon: -84.48,
    driveHours: 10.9, driveMiles: 578,
    tuitionResident: 43858, tuitionNonresident: 61920,
    costYear: '2025-26',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2025-26 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/michigan-state-university-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // William Carey University College of Osteopathic Medicine (DO, Hattiesburg, MS)
  186: {
    lat: 31.31, lon: -89.29,
    driveHours: 17.8, driveMiles: 965,
    tuitionResident: 50500, tuitionNonresident: 50500,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Tier 1', usNewsEdition: '2026',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/william-carey-university-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // A. T. Still University Kirksville College of Osteopathic Medicine (DO, Kirksville, MO)
  187: {
    lat: 40.19, lon: -92.58,
    driveHours: 18.6, driveMiles: 983,
    tuitionResident: 71644, tuitionNonresident: 71644,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/a-t-still-university-of-health-sciences---kirksville-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Kansas City University College of Osteopathic Medicine (DO, Kansas City, MO)
  188: {
    lat: 39.1, lon: -94.58,
    driveHours: 20.2, driveMiles: 1065,
    tuitionResident: 63260, tuitionNonresident: 63260,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/kansas-city-university-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Touro College of Osteopathic Medicine Montana (DO, Great Falls, MT)
  189: {
    lat: 47.49, lon: -111.29,
    driveHours: 37.5, driveMiles: 2070,
    tuitionResident: 72280, tuitionNonresident: 72280,
    costYear: '2026-27',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/tourocom-montana' },
    ],
  },
  // Rocky Vista University Montana College of Osteopathic Medicine (DO, Billings, MT)
  223: {
    lat: 45.78, lon: -108.51,
    driveHours: 34.8, driveMiles: 1940,
    tuitionResident: 72526, tuitionNonresident: 72526,
    coaResident: 121907, coaNonresident: 121907,
    costYear: '2026-27',
    website: 'https://www.rvu.edu/doctor-of-osteopathic-medicine/mcom/',
    sources: [
      { label: 'Rocky Vista University Montana College of Osteopathic Medicine cost of attendance 2026-27, OMS I (tuition; no separate year 1 fees listed)', url: 'https://www.rvu.edu/wp-content/uploads/COA-2026-27-DO-Final-MT.pdf' },
    ],
  },
  // Touro University Nevada College of Osteopathic Medicine (DO, Henderson, NV)
  190: {
    lat: 36.04, lon: -115.02,
    driveHours: 42.8, driveMiles: 2434,
    tuitionResident: 72800, tuitionNonresident: 72800,
    costYear: '2026-27',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/touro-university-nevada-college-of-osteopathic-medicine' },
    ],
  },
  // Rowan-Virtua School of Osteopathic Medicine (DO, Stratford, NJ)
  191: {
    lat: 39.83, lon: -75.01,
    driveHours: 3.5, driveMiles: 165,
    tuitionResident: 54969, tuitionNonresident: 82375,
    coaResident: 83736, coaNonresident: 111142,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    website: 'https://som.rowan.edu/education/admissions/',
    sources: [
      { label: 'Rowan-Virtua SOM 2026-27 student cost of attendance, first year on the 10-month track (tuition + university-billed fees, including the first-year computer fee and medical kit; health insurance not included; resident = New Jersey)', url: 'https://som.rowan.edu/documents/financial_aid_costofattendance.pdf' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Burrell College of Health Sciences School of Osteopathic Medicine (DO, Las Cruces, NM)
  192: {
    lat: 32.28, lon: -106.75,
    driveHours: 35.2, driveMiles: 2005,
    tuitionResident: 72597, tuitionNonresident: 72597,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees (Las Cruces fees); health insurance not included', url: 'https://aacom.org/detail-pages/com/burrell-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // D'Youville University College of Osteopathic Medicine (DO, Buffalo, NY)
  193: {
    lat: 42.9, lon: -78.89,
    driveHours: 8.1, driveMiles: 374,
    tuitionResident: 60600, tuitionNonresident: 60600,
    costYear: '2026-27',
    sources: [
      { label: 'D\'Youville University tuition and fees, Osteopathic Medicine 2026-27 (tuition + comprehensive student services fees)', url: 'https://www.dyu.edu/cost-aid/tuition-fees' },
    ],
  },
  // New York Institute of Technology College of Osteopathic Medicine (DO, Old Westbury, NY)
  194: {
    lat: 40.81, lon: -73.61,
    driveHours: 5.9, driveMiles: 277,
    tuitionResident: 72449, tuitionNonresident: 72449,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/new-york-institute-of-technology-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Touro College of Osteopathic Medicine (DO, New York City, NY)
  195: {
    lat: 40.81, lon: -73.95,
    driveHours: 5.4, driveMiles: 258,
    tuitionResident: 72280, tuitionNonresident: 72280,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/touro-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Campbell University Jerry M. Wallace School of Osteopathic Medicine (DO, Lillington, NC)
  196: {
    lat: 35.41, lon: -78.76,
    driveHours: 6.1, driveMiles: 311,
    tuitionResident: 63390, tuitionNonresident: 63390,
    coaResident: 98361, coaNonresident: 98361,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    website: 'https://medicine.campbell.edu/admissions/osteopathic-medicine-admissions/',
    sources: [
      { label: 'Campbell University School of Osteopathic Medicine estimated cost of attendance 2026-27, 1st year (tuition + fees)', url: 'https://medicine.campbell.edu/admissions/tuition-financial-aid/cost-of-attendance/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Ohio University Heritage College of Osteopathic Medicine (DO, Athens, OH)
  197: {
    lat: 39.34, lon: -82.1,
    driveHours: 6.8, driveMiles: 345,
    tuitionResident: 44196, tuitionNonresident: 68056,
    coaResident: 88726, coaNonresident: 112586,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'Ohio University Heritage College 2026-27 educational budget, year 1 (tuition + general, resource technology and SIS/network fees, plus the out-of-state fee for nonresidents; resident = Ohio)', url: 'https://catmailohio.sharepoint.com/:b:/s/HCOM-Website/EUBGoedEdugRr0QtduUsxq8BP12_pXP80oEYX9BuxVX_Pg?e=IvScY8' },
      { label: 'Heritage College cost of attendance page, which links the 2026-27 educational budget', url: 'https://www.ohio.edu/medicine/med-admissions/financing/attendance-cost' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Xavier University College of Osteopathic Medicine (DO, Cincinnati, OH)
  222: {
    lat: 39.1, lon: -84.51,
    driveHours: 9.8, driveMiles: 512,
    tuitionResident: 62545, tuitionNonresident: 62545,
    coaResident: 99011, coaNonresident: 99011,
    costYear: '2027-28',
    costNote: 'These are 2027-28 rates for the first class, which starts in 2027.',
    website: 'https://www.xavier.edu/doctor-of-osteopathic-medicine/',
    sources: [
      { label: 'Xavier University College of Osteopathic Medicine cost of attendance, OMS year 1, 2027-28 (tuition + student ID and graduate student association fees; health insurance not included)', url: 'https://www.xavier.edu/college-of-medicine/tuition/do-cost-of-attendance' },
      { label: 'Xavier University College of Osteopathic Medicine cost of attendance, effective 2027 to 2031', url: 'https://www.xavier.edu/college-of-medicine/tuition/do-cost-of-attendance' },
    ],
  },
  // Oklahoma State University Center for Health Sciences College of Osteopathic Medicine (DO, Tulsa, OK)
  198: {
    lat: 36.14, lon: -96.01,
    driveHours: 22.6, driveMiles: 1225,
    tuitionResident: 28884, tuitionNonresident: 56387,
    costYear: '2025-26',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 2', usNewsEdition: '2026',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2025-26 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/oklahoma-state-university-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Lake Erie College of Osteopathic Medicine (DO, Erie, PA)
  199: {
    lat: 42.13, lon: -80.08,
    driveHours: 7, driveMiles: 358,
    tuitionResident: 43175, tuitionNonresident: 43175,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    website: 'https://lecom.edu/college-of-osteopathic-medicine/com-entrance-requirements/',
    sources: [
      { label: 'LECOM Erie tuition and fees 2026-27 (OMS1 tuition + curriculum, technology, board-prep and student-government fees; leaves out estimated e-textbooks, age-based disability insurance and health insurance)', url: 'https://lecom.edu/college-of-osteopathic-medicine/com-tuition-and-fees/com-erie-tuition/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Philadelphia College of Osteopathic Medicine (DO, Philadelphia, PA)
  200: {
    lat: 40.01, lon: -75.22,
    driveHours: 3.6, driveMiles: 160,
    tuitionResident: 68465, tuitionNonresident: 68465,
    coaResident: 100157, coaNonresident: 100157,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    website: 'https://www.pcom.edu/do/apply.html',
    sources: [
      { label: 'PCOM cost of attendance 2026-27, DO year 1 (tuition + comprehensive fee; one DO budget for all PCOM campuses)', url: 'https://www.pcom.edu/about/departments/financial-aid/costs-of-attendance/' },
      { label: 'PCOM bursar tuition rates 2026-27', url: 'https://www.pcom.edu/about/departments/bursar/tuition-rates/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Duquesne University Nasuti College of Osteopathic Medicine (DO, Pittsburgh, PA)
  201: {
    lat: 40.44, lon: -79.99,
    driveHours: 4.8, driveMiles: 234,
    tuitionResident: 68198, tuitionNonresident: 68198,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    website: 'https://www.duq.edu/academics/colleges-and-schools/college-of-osteopathic-medicine/index.php',
    sources: [
      { label: 'Duquesne tuition and fees 2026-27, College of Osteopathic Medicine (two semesters of tuition + network, technology and administrative fee)', url: 'https://www.duq.edu/admission-and-aid/tuition-and-fees/college-of-osteopathic-medicine.php' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Indiana University of Pennsylvania College of Osteopathic Medicine (DO, Indiana, PA)
  220: {
    lat: 40.62, lon: -79.15,
    driveHours: 4.4, driveMiles: 206,
    tuitionResident: 44770, tuitionNonresident: 66720,
    costYear: '2027-28',
    costNote: 'These are 2027-28 rates for the first class, which starts in fall 2027.',
    website: 'https://www.iup.edu/com/',
    sources: [
      { label: 'IUP College of Osteopathic Medicine tuition and fees 2027-28, first year (tuition + institutional fees; IUP lists health and malpractice insurance as costs outside the bill; resident = Pennsylvania)', url: 'https://www.iup.edu/student-billing/tuitionfees/com-do-tuition.html' },
      { label: 'IUP College of Osteopathic Medicine tuition and aid: the inaugural class starts in fall 2027', url: 'https://www.iup.edu/com/tuition-and-aid.html' },
    ],
  },
  // Edward Via College of Osteopathic Medicine Carolinas (DO, Spartanburg, SC)
  202: {
    lat: 34.95, lon: -81.92,
    driveHours: 9.1, driveMiles: 442,
    tuitionResident: 52500, tuitionNonresident: 52500,
    coaResident: 92178, coaNonresident: 92178,
    costYear: '2026-27',
    website: 'https://www.vcom.edu/admissions',
    sources: [
      { label: 'VCOM DO program tuition and fees 2026-27 (tuition is the only fee; the same at every campus)', url: 'https://www.vcom.edu/admissions/do-program-tuition-and-fees' },
      { label: 'VCOM first-year cost of attendance 2026-27 (all four campuses)', url: 'https://www.vcom.edu/sites/default/files/inline-files/2026-27%20COA%20-%20OMS1%20-%20Class%20of%202030.pdf' },
    ],
  },
  // Lincoln Memorial University DeBusk College of Osteopathic Medicine (DO, Harrogate, TN)
  203: {
    lat: 36.58, lon: -83.66,
    driveHours: 8.8, driveMiles: 464,
    tuitionResident: 60206, tuitionNonresident: 60206,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/lincoln-memorial-university-debusk-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Baptist Health Sciences University College of Osteopathic Medicine (DO, Memphis, TN)
  204: {
    lat: 35.14, lon: -90.03,
    driveHours: 15.9, driveMiles: 862,
    tuitionResident: 56371, tuitionNonresident: 56371,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/baptist-health-sciences-university-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Sam Houston State University College of Osteopathic Medicine (DO, Conroe, TX)
  205: {
    lat: 30.27, lon: -95.46,
    driveHours: 25.8, driveMiles: 1373,
    tuitionResident: 26500, tuitionNonresident: 41600,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    sources: [
      { label: 'Sam Houston State University 2026-27 charges for the College of Osteopathic Medicine, fall and spring (program fee + statutory tuition; insurance not included; resident = Texas)', url: 'https://www.shsu.edu/offices-departments/student-account-services/cashiering-services/tuition-fees' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of the Incarnate Word School of Osteopathic Medicine (DO, San Antonio, TX)
  206: {
    lat: 29.35, lon: -98.45,
    driveHours: 28.6, driveMiles: 1609,
    tuitionResident: 67305, tuitionNonresident: 67305,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/university-of-the-incarnate-word-school-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // University of North Texas Health Science Center Texas College of Osteopathic Medicine (DO, Fort Worth, TX)
  207: {
    lat: 32.75, lon: -97.37,
    driveHours: 24.5, driveMiles: 1360,
    tuitionResident: 19768, tuitionNonresident: 35456,
    costYear: '2026-27',
    usNewsResearch: 'Tier 3', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2026-27 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/university-of-north-texas-health-science-center-texas-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Noorda College of Osteopathic Medicine (DO, Provo, UT)
  208: {
    lat: 40.21, lon: -111.66,
    driveHours: 37.3, driveMiles: 2094,
    tuitionResident: 73845, tuitionNonresident: 73845,
    coaResident: 119607, coaNonresident: 119607,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'Noorda College of Osteopathic Medicine 2026-27 estimated cost of attendance, DO 2030 cohort, OMS I (tuition + student fees)', url: 'https://www.noorda.edu/tuition/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Edward Via College of Osteopathic Medicine Virginia (DO, Blacksburg, VA)
  209: {
    lat: 37.2, lon: -80.41,
    driveHours: 4.9, driveMiles: 255,
    tuitionResident: 52500, tuitionNonresident: 52500,
    coaResident: 92178, coaNonresident: 92178,
    costYear: '2026-27',
    usNewsResearch: 'Tier 4', usNewsPrimaryCare: 'Tier 3', usNewsEdition: '2026',
    website: 'https://www.vcom.edu/admissions',
    sources: [
      { label: 'VCOM DO program tuition and fees 2026-27 (tuition is the only fee; the same at every campus)', url: 'https://www.vcom.edu/admissions/do-program-tuition-and-fees' },
      { label: 'VCOM first-year cost of attendance 2026-27 (all four campuses)', url: 'https://www.vcom.edu/sites/default/files/inline-files/2026-27%20COA%20-%20OMS1%20-%20Class%20of%202030.pdf' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Liberty University College of Osteopathic Medicine (DO, Lynchburg, VA)
  210: {
    lat: 37.4, lon: -79.17,
    driveHours: 3.8, driveMiles: 171,
    tuitionResident: 57805, tuitionNonresident: 57805,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    website: 'https://www.liberty.edu/lucom/admissions/',
    sources: [
      { label: 'LUCOM tuition and fees 2026-27 (tuition + Liberty and LUCOM fees, including the first-year computer/equipment fee; health insurance left out)', url: 'https://www.liberty.edu/lucom/financial-aid/tuition-and-fees/' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // Pacific Northwest University of Health Sciences College of Osteopathic Medicine (DO, Yakima, WA)
  211: {
    lat: 46.61, lon: -120.46,
    driveHours: 47.5, driveMiles: 2671,
    tuitionResident: 69795, tuitionNonresident: 69795,
    costYear: '2025-26',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    sources: [
      { label: 'AACOM Choose DO Explorer, 2025-26 tuition + annual fees; health insurance not included', url: 'https://aacom.org/detail-pages/com/pacific-northwest-university-of-health-sciences-college-of-osteopathic-medicine' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
  // West Virginia School of Osteopathic Medicine (DO, Lewisburg, WV)
  212: {
    lat: 37.81, lon: -80.44,
    driveHours: 4.7, driveMiles: 247,
    tuitionResident: 24954, tuitionNonresident: 57754,
    coaResident: 63088, coaNonresident: 95888,
    costYear: '2026-27',
    usNewsResearch: 'Unranked', usNewsPrimaryCare: 'Unranked', usNewsEdition: '2026',
    usNewsNote: 'Unranked: the school declined to fill out the U.S. News statistical survey.',
    website: 'https://www.wvsom.edu/admissions/do',
    sources: [
      { label: 'WVSOM D.O. budgets 2026-27, first year (tuition and fees + technology fee; cost of attendance is the budget maximum; resident = West Virginia)', url: 'https://www.wvsom.edu/financial-aid/cost' },
      { label: 'U.S. News 2026 Best Medical Schools: Research', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/research-rankings' },
      { label: 'U.S. News 2026 Best Medical Schools: Primary Care', url: 'https://www.usnews.com/best-graduate-schools/top-medical-schools/primary-care-rankings' },
    ],
  },
};
