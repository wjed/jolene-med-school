import { useMemo } from 'react';
import { useProfileStore } from '../store/profileStore';
import { scoreContext } from './admissions';
import { buildCatalog } from './catalog';
import { planYears } from './timeline';

export function usePlan() {
  const profile = useProfileStore((s) => s.profile);
  const scenario = useProfileStore((s) => s.scenario);
  const score = scoreContext(profile, scenario);
  const { startYear } = planYears(profile);
  const catalog = useMemo(() => buildCatalog(profile, score.value, startYear), [profile, score.value, startYear]);
  const saved = useMemo(() => catalog.filter((s) => profile.schoolShortlist.includes(s.id)), [catalog, profile.schoolShortlist]);
  return { profile, score, catalog, saved, startYear };
}
