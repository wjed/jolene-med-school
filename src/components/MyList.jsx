import { useState } from 'react';
import { Star } from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { usePlan } from '../utils/usePlan';
import { sortSchools, SORT_LABELS } from '../utils/catalog';
import { applicationBudget } from '../utils/applications';
import { formatMoney } from '../utils/schoolFacts';
import { AMCAS_FEES, AACOMAS_FEES, FEE_ASSISTANCE_SCHOOLS } from '../data/cycle';
import { PageHeader } from './ui';
import { Sources, ExternalLink } from './Evidence';
import Scenario from './Scenario';
import SchoolTable from './SchoolTable';
import CostDistanceChart from './charts/CostDistanceChart';
import ListNumbersChart from './charts/ListNumbersChart';
import CampusMap from './charts/CampusMap';

function Fees({ saved }) {
  const { counts, total, amcas, aacomas, texas, excluded } = applicationBudget(saved);
  const services = [
    ['AMCAS', amcas, AMCAS_FEES], ['AACOMAS', aacomas, AACOMAS_FEES], ['TMDSAS', texas, null],
  ];
  const combined = saved.length - excluded > Object.values(counts).reduce((a, b) => a + b, 0);
  return (
    <section className="section">
      <div className="section-head"><h2>Primary Application Fees</h2><strong className="fee-amount">{formatMoney(total)}</strong></div>
      <p className="section-note">Estimate at 2027 entry rates, before fee assistance. Secondary fees, exams and travel are separate.</p>
      <dl className="fee-lines">
        {services.map(([name, fee, rate]) => fee > 0 && (
          <div key={name}><dt>{name} · {counts[name]} {counts[name] === 1 ? 'application' : 'applications'}
            <span className="fact-note">{rate ? formatMoney(rate.first) + ' first, ' + formatMoney(rate.additional) + ' each additional' : 'One flat fee'}</span>
          </dt><dd>{formatMoney(fee)}</dd></div>
        ))}
      </dl>
      {excluded > 0 && <p className="detail-note">{excluded} excluded due to a separate or unverified pathway.</p>}
      {combined && <p className="detail-note">Shared designations count once. Check the campus choices in AACOMAS.</p>}
      {amcas > 0 && <p className="detail-note">AAMC Fee Assistance can cover up to {FEE_ASSISTANCE_SCHOOLS} AMCAS designations.</p>}
      <Sources ids={[...(amcas ? ['applyCost','feeAssistance'] : []), ...(aacomas ? ['aacomasFees'] : []), ...(texas ? ['tmdsasFees'] : [])]} />
      {combined && <p className="sources">Campus policies · <ExternalLink href="https://www.vcom.edu/admissions/applying">VCOM</ExternalLink>, <ExternalLink href="https://lecom.edu/content/uploads/2025/11/College-of-Medicine-Catalog-2025-2026.pdf#page=31">LECOM</ExternalLink>, <ExternalLink href="https://tourocom.touro.edu/admissions--aid/do-admissions/">TouroCOM</ExternalLink></p>}
    </section>
  );
}

export default function MyList({ onNavigate }) {
  const plan = usePlan();
  const { saved, profile, score } = plan;
  const clear = useProfileStore((s) => s.clearSchoolShortlist);
  const [sort, setSort] = useState('distance');
  const [years, setYears] = useState(1);
  const programs = sortSchools(saved, sort);
  const md = saved.filter((s) => s.degree === 'MD').length;
  const comparable = programs.filter((s) => s.gpaType !== 'science' && s.gpa != null && s.mcat != null);
  return (
    <>
      <PageHeader title="My List" actions={saved.length ? <button className="button" type="button" onClick={() => onNavigate('schools')}>Add Schools</button> : null}>
        {saved.length ? saved.length + ' saved · ' + md + ' MD · ' + (saved.length - md) + ' DO' : ''}
      </PageHeader>
      <Scenario />
      {!saved.length ? (
        <section className="section empty-card">
          <Star size={28} aria-hidden="true" />
          <h2>No Saved Schools</h2>
          <p>Star a program to compare requirements, cost and distance here.</p>
          <button type="button" className="button button-primary" onClick={() => onNavigate('schools')}>Find Schools</button>
        </section>
      ) : <>
        <section className="side-by-side">
          <div className="section-head">
            <h2>Side by Side</h2>
            <div className="compare-controls">
              <label>Sort By<select className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
                {Object.entries(SORT_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select></label>
              <label>Tuition and Fees<select className="select" value={years} onChange={(e) => setYears(Number(e.target.value))}>
                <option value="1">First Year</option><option value="4">Four-Year Estimate</option>
              </select></label>
            </div>
          </div>
          <p className="result-hint">Open a program for sources, costs and deadlines. Differences compare your scores with the reported figures.</p>
          {years === 4 && <p className="notice">Four times the listed first-year tuition and fees. Actual costs depend on program length, fee changes, residency and aid. Living costs are separate.</p>}
          <SchoolTable schools={programs} plan={plan} years={years} />
        </section>
        {comparable.length > 0 && <section className="section">
          <h2>GPA and MCAT Comparison</h2>
          {comparable.length !== saved.length && <p className="section-note">{saved.length - comparable.length} excluded because a comparable GPA or MCAT is missing.</p>}
          <ListNumbersChart schools={comparable} gpa={profile.gpa} mcat={score.value} scoreLabel={score.label} />
        </section>}
        <section className="section">
          <h2>Campus Locations</h2>
          <CampusMap schools={programs} />
        </section>
        <section className="section">
          <h2>Cost and Distance</h2>
          <CostDistanceChart schools={programs} years={years} />
        </section>
        <Fees saved={programs} />
        <div className="section-foot">
          <button type="button" className="button" onClick={() => onNavigate('timeline')}>Check Deadlines</button>
          <button type="button" className="link-button" onClick={() => { if (window.confirm('Remove all saved schools from this browser?')) clear(); }}>Remove All</button>
        </div>
      </>}
    </>
  );
}
