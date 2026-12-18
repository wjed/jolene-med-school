import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { MED_SCHOOL_SOURCE_INFO } from '../data/medSchools';
import { US_STATES } from '../data/states';
import { SCREEN_LABELS } from '../data/admissionRules';
import { usePlan } from '../utils/usePlan';
import { EMPTY_FILTERS, filterSchools, SORT_LABELS } from '../utils/catalog';
import SchoolTable from './SchoolTable';
import Scenario from './Scenario';
import { PageHeader } from './ui';
import { ExternalLink, Sources } from './Evidence';

const SOURCES = { direct: 'School or AACOM Only', school: 'School', aacom: 'AACOM', aggregator: 'Includes Third-Party Data', unavailable: 'No Class Figures' };
const DEGREES = { MD: 'MD', DO: 'DO' };

export default function SchoolMatcher({ onNavigate, initialState = '' }) {
  const plan = usePlan();
  const { catalog, saved, profile } = plan;
  const [filters, setFilters] = useState({ ...EMPTY_FILTERS, state: initialState });
  const [expanded, setExpanded] = useState(false);
  const [limit, setLimit] = useState(30);
  const results = filterSchools(catalog, filters, profile.schoolShortlist);
  const applied = Object.keys(filters).filter((key) => key !== 'query' && filters[key] !== EMPTY_FILTERS[key]);
  function update(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
    setLimit(30);
  }
  function select(key, title, options) {
    return (
      <label className="field"><span className="field-label">{title}</span>
        <select className="select" value={filters[key]} onChange={(e) => update(key, e.target.value)}>
          {key !== 'sort' && <option value="">All</option>}
          {Object.entries(options).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
    );
  }

  return (
    <>
      <PageHeader title="Schools" actions={<button type="button" className="button" onClick={() => onNavigate('my-list')}>My List ({saved.length})</button>} />
      <Scenario />
      <div className="catalog-controls">
        <div className="search-line">
          <label className="catalog-search">
            <Search aria-hidden="true" size={18} />
            <input type="search" className="input" aria-label="Search Schools" placeholder="School, city or state" value={filters.query} onChange={(e) => update('query', e.target.value)} />
          </label>
          <button type="button" className="button" aria-expanded={expanded} aria-controls="school-filters" onClick={() => setExpanded(!expanded)}>
            <SlidersHorizontal size={16} aria-hidden="true" /> Filters{applied.length > 0 && ' (' + applied.length + ')'}
          </button>
        </div>
        <div className="catalog-filters" id="school-filters" hidden={!expanded}>
          {select('state', 'State', Object.fromEntries(US_STATES))}
          {select('degree', 'Degree', DEGREES)}
          {select('screen', 'Requirements', SCREEN_LABELS)}
          {select('source', 'Class Data Source', SOURCES)}
          <label className="field"><span className="field-label">Tuition + Fees Cap ($)</span>
            <input type="number" className="input" min="0" inputMode="numeric" placeholder="No limit" value={filters.budget}
              onChange={(e) => update('budget', e.target.value === '' ? '' : String(Math.max(0, Number(e.target.value))))} />
          </label>
          <label className="field"><span className="field-label">Drive Time Cap (Hours)</span>
            <input type="number" className="input" min="0" step="0.5" inputMode="decimal" placeholder="No limit" value={filters.hours}
              onChange={(e) => update('hours', e.target.value === '' ? '' : String(Math.max(0, Number(e.target.value))))} />
          </label>
          {select('sort', 'Sort By', SORT_LABELS)}
          <div className="check-stack">
            <label className="check"><input type="checkbox" checked={filters.starred} onChange={(e) => update('starred', e.target.checked)} /> Starred Only</label>
            <label className="check"><input type="checkbox" checked={filters.pediatric} onChange={(e) => update('pediatric', e.target.checked)} /> Pediatric Site Listed</label>
          </div>
          <p className="filter-hint">Caps exclude missing prices and travel times. Drive estimates start in Northern Virginia.</p>
        </div>
      </div>
      <div className="results-meta">
        <span role="status">{results.length} of {catalog.length} schools{filters.state && ' · ' + filters.state} · {SORT_LABELS[filters.sort]}</span>
        {(applied.length > 0 || filters.query) && <button type="button" className="link-button" onClick={() => { setFilters(EMPTY_FILTERS); setLimit(30); }}>Clear Filters</button>}
      </div>
      <p className="result-hint">Differences compare your scores with class figures. Open a school to see the requirements, year and sources.</p>
      {results.length > 0 ? <>
        <SchoolTable schools={results.slice(0, limit)} plan={plan} />
        {limit < results.length && <div className="more-results">
          <button type="button" className="button" onClick={() => setLimit(limit + 30)}>Show {Math.min(results.length - limit, 30)} More</button>
          <button type="button" className="link-button" onClick={() => setLimit(results.length)}>Show All {results.length}</button>
        </div>}
      </> : <p className="empty-state">No matching programs. Try a different search or clear the filters.</p>}
      <div className="fine-print">
        <p>MD programs checked against the <ExternalLink href={MED_SCHOOL_SOURCE_INFO.lcmeUrl}>LCME directory</ExternalLink> and DO programs against the <ExternalLink href={MED_SCHOOL_SOURCE_INFO.aoaUrl}>COCA directory</ExternalLink> in December 2026. {MED_SCHOOL_SOURCE_INFO.note}</p>
        <Sources ids={['msarReports', 'msar', 'chooseDo']} />
      </div>
    </>
  );
}
