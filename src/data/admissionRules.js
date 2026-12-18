// General MD / DO pathways. Every rule must specify a primary source or use
// the admissions source attached to the school. Review before the next cycle.
export const RULE_REVIEW = 'December 2026';
export const MSAR_RESIDENCY = 'https://students-residents.aamc.org/media/6996/download?attachment=';
export const MSAR_SECONDARY = 'https://students-residents.aamc.org/media/7011/download?attachment=';

export function msarSource(report, page) {
  const residency = report === 'residency';
  return {
    label: 'AAMC MSAR 2027 ' + (residency ? 'residency rules' : 'secondary policies') + ', p. ' + page,
    url: (residency ? MSAR_RESIDENCY : MSAR_SECONDARY) + '#page=' + page,
  };
}

// AAMC MSAR, 2027 entry. Numbers describe the secondary invitation stage only.
// [page, MCAT, cumulative GPA, science GPA]. A missing value means unchecked.
export const SECONDARY_SCREENS = {
  2: [2, 495], 4: [2, 506, 3.6, 3.6], 11: [2, 506], 20: [3, 507],
  28: [4, 500], 45: [5, 500], 49: [5, 500], 65: [6, 498, null, 2.5],
  68: [6, 499, 3], 73: [7, 502], 76: [7, 500], 81: [8, 503],
  107: [10, 502], 130: [12, 496], 160: [14, 500, 3],
};

// AACOM college profiles, 2027 entry. These are invitation criteria, not a
// school's entering-class averages. [MCAT, cumulative GPA, science GPA].
// The source for each row is the program's AACOM URL in medSchools.js.
export const DO_SUPPLEMENTAL_SCREENS = {
  163: [null, 2.8, 2.8],
  178: [494, 3],
  183: [null, 2.8, 2.8],
  187: [null, 2.8, 2.8],
  189: [498, 3, 3],
  195: [498, 3, 3],
  198: [492, 3, 2.75],
  201: [500, 3.2, 3.2],
  212: [490, null, 3],
};

export const NONRESIDENT_CHECKS = {
  6: [2, 'Check Arkansas connections and the rules for neighboring states.'],
  16: [4, 'UC Riverside requires strong ties to inland Southern California for out-of-state consideration.'],
  51: [9, 'Nonresidents should document very strong Kentucky ties.'],
  52: [9, 'Review academic, personal or family ties to Kentucky.'],
  78: [16, 'Check the eligible states and exceptions for nonresidents of Nevada.'],
  124: [21, 'The first screen requires at least two strong Puerto Rico ties.'],
  128: [21, 'Check the requirement for close South Carolina ties.'],
  130: [21, 'Nonresidents need qualifying ties to South Dakota.'],
  155: [25, 'Non-WWAMI applicants need regional ties and must meet mission criteria.'],
};

export const POLICIES = {
  3: 'https://medicine.arizona.edu/education/degree-programs/md-program/admissions',
  71: 'https://medicine.missouri.edu/offices-programs/admissions/medical-school-application-requirements',
  79: 'https://www.unlv.edu/medicine/admissions/faq',
  122: 'https://www.uccaribe.edu/som/medicine/admission-requirements/',
  130: 'https://www.usd.edu/Admissions-and-Aid/Medical-School-Admissions/How-to-Apply',
  149: 'https://medicine.utah.edu/programs/md/admissions/requirements',
  37: 'https://medicine.mercer.edu/admissions/doctor-of-medicine/admissions-process/',
  47: 'https://www.siumed.edu/sites/default/files/2024-11/24-25%20Catalog.pdf#page=14',
  75: 'https://www.umc.edu/som/Departments%20and%20Offices/SOM%20Administrative%20Offices/Office%20of%20Medical%20Education/newsletters/2025/August/articles/Educational-Program-Medical-Students.html',
  86: 'https://hsc.unm.edu/medicine/education/md/admissions/apply/residency-requirements.html',
  102: 'https://medschool.duke.edu/education/health-professions-education-programs/doctor-medicine-md-program/admissions/admissions-0',
  103: 'https://medicine.ecu.edu/admissions/admission-requirements/',
  153: 'https://medschool.vcu.edu/admissions/prospective/',
  154: 'https://medicine.vtc.vt.edu/content/medicine_vtc_vt_edu/en/admissions/admissions-overview.html',
  156: 'https://medicine.wsu.edu/md/apply/requirements/',
  163: 'https://www.atsu.edu/school-of-osteopathic-medicine-arizona/academics/doctor-of-osteopathic-medicine',
  178: 'https://www.marian.edu/osteopathic-medical-school/admissions/admission-to-the-doctor-of-osteopathic-medicine-program',
  183: 'https://www.une.edu/com/admissions/criteria-procedures',
  197: 'https://www.ohio.edu/medicine/med-admissions',
  198: 'https://medicine.okstate.edu/com/admissions/requirements',
  201: 'https://www.duq.edu/academics/colleges-and-schools/college-of-osteopathic-medicine/do-program/admissions.php',
  204: 'https://www.baptistu.edu/medicine/AdmissionsRequirements',
  212: 'https://wvsom.edu/admissions/do/application-requirements',
  210: 'https://www.liberty.edu/lucom/admissions/requirements/',
};

export const VCOM_CAMPUSES = [162, 182, 202, 209];
export const VCOM_POLICY = 'https://www.vcom.edu/admissions/applying/requirements';
export const VCOM_FAQ = 'https://www.vcom.edu/admissions/applying/faq';

// Supplement the explicitly sourced cutoffs in medSchools.js. Science GPA
// is separate from cumulative GPA. A preferred score never belongs here.
export const SCIENCE_FLOORS = {
  26: 3, 79: 3.2, 103: 3, 105: 3.2, 177: 2.75, 210: 3,
  214: 3, 215: 3, 218: 2.8, 223: 3,
};

export const SCREEN_LABELS = {
  restricted: 'Pathway Restricted',
  below: 'Below Listed Minimum',
  review: 'Review Needed',
  pending: 'Missing Input',
  met: 'Listed Minimums Met',
  unknown: 'No Verified Cutoff',
};

export const SCHOOL_ALIASES = {
  24: 'GW GWU', 25: 'Georgetown GU', 56: 'JHU Hopkins', 57: 'UMD UMSOM',
  58: 'USU USUHS', 84: 'NJMS', 85: 'RWJMS Rutgers', 89: 'CUNY Sophie Davis',
  91: 'Columbia VP&S', 95: 'NYU Grossman', 103: 'ECU', 104: 'UNC Chapel Hill', 118: 'PSU Penn State',
  115: 'Drexel DUCOM', 116: 'Geisinger GCSOM', 117: 'Jefferson SKMC',
  119: 'UPenn Perelman', 120: 'Pitt', 121: 'Temple LKSOM', 151: 'ODU EVMS',
  152: 'UVA', 153: 'VCU MCV', 154: 'VTC VTCSOM Virginia Tech',
  157: 'Marshall JCESOM', 158: 'WVU', 184: 'Meritus MSOM',
  199: 'LECOM', 200: 'PCOM', 209: 'VCOM VA', 210: 'LUCOM', 213: 'ASU',
};
