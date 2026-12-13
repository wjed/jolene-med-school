export const DATA_SOURCES = {
  aamcFacts2025: {
    id: 'aamcFacts2025',
    label: 'AAMC FACTS 2025',
    publisher: 'AAMC',
    url: 'https://www.aamc.org/data-reports/students-residents/data/2023-facts-applicants-and-matriculants-data',
    note: 'National MD applicant, matriculant, GPA, MCAT, residence, and demographic tables.',
  },
  aamc2025Enrollment: {
    id: 'aamc2025Enrollment',
    label: 'AAMC 2025 applicant data',
    publisher: 'AAMC',
    url: 'https://www.aamc.org/news/us-medical-schools-enroll-record-number-students-2025',
    note: 'AAMC summary reporting 2025 applicant/matriculant counts, mean GPA, mean MCAT, and service hours.',
  },
  mcatPercentiles: {
    id: 'mcatPercentiles',
    label: 'MCAT percentile ranks',
    publisher: 'AAMC',
    url: 'https://www.aamc.org/services/mcat-admissions-officers/resources/percentile-ranks',
    note: 'Current MCAT total and section score percentiles, updated annually by AAMC.',
  },
  msarReports: {
    id: 'msarReports',
    label: 'MSAR advisor reports',
    publisher: 'AAMC',
    url: 'https://students-residents.aamc.org/medical-school-admission-requirements/medical-school-admission-requirements-reports-applicants-and-advisors',
    note: 'Free MSAR reports for school policies, deadlines, mission statements, secondary info, and letters.',
  },
  msar: {
    id: 'msar',
    label: 'MSAR profiles',
    publisher: 'AAMC',
    url: 'https://store.aamc.org/the-medical-school-admission-requirementstm-msarr-for-u-s-and-canadian-medical-schools-online-2-year.html',
    note: 'School-specific MD applicant and matriculant GPA/MCAT data, coursework, deadlines, and school profiles.',
  },
  amcasDeadlines: {
    id: 'amcasDeadlines',
    label: 'AMCAS deadlines',
    publisher: 'AAMC',
    url: 'https://students-residents.aamc.org/applying-medical-school-amcas/publication-chapters/amcas-submission-and-deadlines',
    note: 'Official AMCAS submission, transcript, and deadline guidance.',
  },
  amcasProgram: {
    id: 'amcasProgram',
    label: 'AMCAS program',
    publisher: 'AAMC',
    url: 'https://students-residents.aamc.org/applying-medical-school-amcas/applying-medical-school-amcas-program',
    note: 'Centralized MD application service guidance.',
  },
  chooseDo: {
    id: 'chooseDo',
    label: 'Choose DO Explorer',
    publisher: 'AACOM',
    url: 'https://www.aacom.org/explore-med-schools/choose-do-explorer',
    note: 'Osteopathic school search and comparison data submitted by colleges of osteopathic medicine.',
  },
  aacomMcat: {
    id: 'aacomMcat',
    label: 'AACOM MCAT trends',
    publisher: 'AACOM',
    url: 'https://www.aacom.org/searches/reports/report/applicant-and-matriculant-average-mcat-2016-2023',
    note: 'Applicant and matriculant MCAT trends for U.S. colleges of osteopathic medicine.',
  },
  coca: {
    id: 'coca',
    label: 'COCA directory',
    publisher: 'AOA',
    url: 'https://osteopathic.org/accreditation/',
    note: 'Official osteopathic medical school accreditation directory and status information.',
  },
  lcme: {
    id: 'lcme',
    label: 'LCME directory',
    publisher: 'LCME',
    url: 'https://lcme.org/directory/accredited-programs/',
    note: 'Official MD-granting medical education program accreditation directory.',
  },
  competencies: {
    id: 'competencies',
    label: 'AAMC competencies',
    publisher: 'AAMC',
    url: 'https://students-residents.aamc.org/production/media/filer_public/50/74/5074e78f-3f39-401c-ae58-e071fde87ef1/aamc-anatomy-applicant-workbook_final_for_web.pdf',
    note: 'AAMC Anatomy of an Applicant workbook and competency self-assessment framework.',
  },
};

export function getSource(id) {
  return DATA_SOURCES[id];
}

export function getSources(ids = []) {
  return ids.map(getSource).filter(Boolean);
}
