// AAMC FACTS Table A-23: MCAT and GPA Grid for Applicants and Acceptees to U.S. MD-Granting
// Medical Schools, Academic Years 2023-2024 through 2025-2026 (aggregated). The counts are
// combined totals of the three years. Copied from the AAMC's Excel file on 2026-12-12.
//
// Each cell is [acceptees, applicants, acceptance rate in percent]. null marks a cell the AAMC
// dashes out (fewer than 10 applicants) or leaves blank (no applicants).
export const AAMC_GRID_SOURCE = {
  title: 'AAMC FACTS Table A-23, applicants who applied to enter MD schools in fall 2023, 2024, and 2025',
  url: 'https://www.aamc.org/media/86721/download?attachment=',
  page: 'https://www.aamc.org/data-reports/students-residents/data/facts-applicants-and-matriculants',
};

export const MCAT_BANDS = [
  { label: 'Under 486', min: 472, max: 485 },
  { label: '486 to 489', min: 486, max: 489 },
  { label: '490 to 493', min: 490, max: 493 },
  { label: '494 to 497', min: 494, max: 497 },
  { label: '498 to 501', min: 498, max: 501 },
  { label: '502 to 505', min: 502, max: 505 },
  { label: '506 to 509', min: 506, max: 509 },
  { label: '510 to 513', min: 510, max: 513 },
  { label: '514 to 517', min: 514, max: 517 },
  { label: '518 and up', min: 518, max: 528 },
];

// Rows run from the highest GPA band to the lowest, as in the AAMC table.
export const GPA_BANDS = [
  {
    label: '3.80 and up', min: 3.8, max: 4.0,
    cells: [[9, 320, 2.8], [15, 439, 3.4], [79, 990, 8], [416, 2247, 18.5], [1264, 4125, 30.6], [3333, 7428, 44.9], [6173, 10817, 57.1], [9798, 13906, 70.5], [10355, 13406, 77.2], [11773, 14138, 83.3]],
    all: [43215, 67816, 63.7],
  },
  {
    label: '3.60 to 3.79', min: 3.6, max: 3.79,
    cells: [[11, 687, 1.6], [24, 860, 2.8], [65, 1470, 4.4], [322, 2733, 11.8], [946, 4250, 22.3], [2037, 5873, 34.7], [3212, 7069, 45.4], [4167, 6940, 60], [3165, 4744, 66.7], [1842, 2582, 71.3]],
    all: [15791, 37208, 42.4],
  },
  {
    label: '3.40 to 3.59', min: 3.4, max: 3.59,
    cells: [[5, 987, 0.5], [7, 901, 0.8], [67, 1535, 4.4], [226, 2325, 9.7], [628, 3146, 20], [1147, 3780, 30.3], [1450, 3947, 36.7], [1510, 3100, 48.7], [1046, 1851, 56.5], [574, 865, 66.4]],
    all: [6660, 22437, 29.7],
  },
  {
    label: '3.20 to 3.39', min: 3.2, max: 3.39,
    cells: [[3, 1120, 0.3], [14, 844, 1.7], [33, 1198, 2.8], [119, 1534, 7.8], [356, 2037, 17.5], [514, 2084, 24.7], [557, 1752, 31.8], [569, 1344, 42.3], [316, 694, 45.5], [215, 354, 60.7]],
    all: [2696, 12961, 20.8],
  },
  {
    label: '3.00 to 3.19', min: 3.0, max: 3.19,
    cells: [[4, 949, 0.4], [12, 708, 1.7], [19, 814, 2.3], [64, 989, 6.5], [173, 1122, 15.4], [251, 1084, 23.2], [245, 863, 28.4], [243, 649, 37.4], [138, 319, 43.3], [60, 129, 46.5]],
    all: [1209, 7626, 15.9],
  },
  {
    label: '2.80 to 2.99', min: 2.8, max: 2.99,
    cells: [[2, 776, 0.3], [6, 470, 1.3], [8, 488, 1.6], [29, 517, 5.6], [59, 544, 10.8], [110, 473, 23.3], [97, 350, 27.7], [89, 228, 39], [39, 107, 36.4], [20, 48, 41.7]],
    all: [459, 4001, 11.5],
  },
  {
    label: '2.60 to 2.79', min: 2.6, max: 2.79,
    cells: [[1, 504, 0.2], [4, 241, 1.7], [5, 262, 1.9], [11, 246, 4.5], [25, 241, 10.4], [40, 223, 17.9], [36, 163, 22.1], [27, 80, 33.8], [16, 50, 32], [5, 14, 35.7]],
    all: [170, 2024, 8.4],
  },
  {
    label: '2.40 to 2.59', min: 2.4, max: 2.59,
    cells: [[2, 368, 0.5], [0, 151, 0], [2, 113, 1.8], [2, 126, 1.6], [11, 88, 12.5], [12, 67, 17.9], [12, 56, 21.4], [12, 32, 37.5], [7, 13, 53.8], null],
    all: [62, 1022, 6.1],
  },
  {
    label: '2.20 to 2.39', min: 2.2, max: 2.39,
    cells: [[0, 235, 0], [3, 88, 3.4], [1, 61, 1.6], [2, 44, 4.5], [1, 27, 3.7], [2, 38, 5.3], [2, 14, 14.3], [1, 11, 9.1], null, null],
    all: [14, 529, 2.6],
  },
  {
    label: '2.00 to 2.19', min: 2.0, max: 2.19,
    cells: [[0, 117, 0], [0, 25, 0], [0, 19, 0], [1, 20, 5], [2, 17, 11.8], [3, 14, 21.4], null, null, null, null],
    all: [11, 228, 4.8],
  },
  {
    label: 'Under 2.00', min: 0, max: 1.99,
    cells: [[0, 53, 0], null, null, null, null, null, null, null, null, null],
    all: [2, 88, 2.3],
  },
];

export const ALL_APPLICANTS = {
  cells: [[37, 6116, 0.6], [85, 4736, 1.8], [279, 6959, 4], [1192, 10787, 11.1], [3466, 15600, 22.2], [7449, 21066, 35.4], [11786, 25042, 47.1], [16416, 26292, 62.4], [15087, 21199, 71.2], [14492, 18143, 79.9]],
  all: [70289, 155940, 45.1],
};

// GPAs are reported to two decimals, so 3.795 rounds into the 3.80 band.
export function gpaBand(gpa) {
  if (!Number.isFinite(gpa) || gpa <= 0) return null;
  const rounded = Math.round(gpa * 100) / 100;
  return GPA_BANDS.find((band) => rounded >= band.min && rounded <= band.max) ?? null;
}

export function mcatBandIndex(mcat) {
  if (!Number.isFinite(mcat)) return -1;
  return MCAT_BANDS.findIndex((band) => mcat >= band.min && mcat <= band.max);
}
