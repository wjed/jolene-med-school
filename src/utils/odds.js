import { CLASSIFICATION_LABELS } from './scoring';

export const ODDS_ORDER = ['safety', 'target', 'reach', 'longshot'];

// Counts schools in each odds group, keeping the best-odds school of each as an example.
export function bucketSchools(schools) {
  return ODDS_ORDER.map((id) => {
    const inBucket = schools.filter((school) => school.classification === id);
    return { id, label: CLASSIFICATION_LABELS[id], count: inBucket.length, example: inBucket[0] };
  });
}
