import { Minus, Plus } from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { scoreContext } from '../utils/admissions';
import { describePercentile } from '../data/mcatPercentiles';
import { DATA_SOURCES } from '../data/sources';
import { ExternalLink } from './Evidence';

const SCORES = Array.from({ length: 57 }, (_, index) => 472 + index);

export default function Scenario({ expanded = false }) {
  const { profile, scenario, setScenario } = useProfileStore();
  const saved = scoreContext(profile);
  const { value } = scoreContext(profile, scenario);
  const comparing = scenario != null;
  const savedLabel = saved.value != null ? saved.label + ' ' + saved.value : saved.label;
  return (
    <div className={'scenario' + (comparing ? ' comparing' : '')}>
      <div className="scenario-row">
        <label htmlFor="scenario-score">MCAT</label>
        <div className="score-picker">
          {value != null && <button className="adjust" type="button" aria-label="Lower scenario by one point" disabled={value <= 472} onClick={() => setScenario(value - 1)}><Minus size={16} /></button>}
          <select id="scenario-score" className="select" value={scenario ?? ''}
            onChange={(e) => setScenario(e.target.value ? Number(e.target.value) : null)}>
            <option value="">{savedLabel}</option>
            <optgroup label="Try an MCAT Score">
              {SCORES.map((n) => <option key={n} value={n}>Scenario {n}</option>)}
            </optgroup>
          </select>
          {value != null && <button className="adjust" type="button" aria-label="Raise scenario by one point" disabled={value >= 528} onClick={() => setScenario(value + 1)}><Plus size={16} /></button>}
        </div>
        {comparing && <button type="button" className="link-button" onClick={() => setScenario(null)}>Reset</button>}
      </div>
      <div className="scenario-caption" aria-live="polite">
        {value == null ? 'Choose a score to compare schools without changing your profile.' : <>
          <ExternalLink href={DATA_SOURCES.mcatPercentiles.url}>{describePercentile(value)}</ExternalLink>
          {' in the May 2026 AAMC table. '}
          {comparing ? 'Scenario in comparisons. Profile MCAT ' + savedLabel.toLowerCase() + '.' : 'Adjust to try a scenario.'}
        </>}
      </div>
      {expanded && comparing && <input className="score-slider" type="range" min="472" max="528" aria-label="MCAT scenario" value={scenario} onChange={(e) => setScenario(Number(e.target.value))} />}
    </div>
  );
}
