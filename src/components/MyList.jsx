import { useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { CLASSIFICATION_LABELS, getRankedSchools } from '../utils/scoring';
import { formatNumber, formatOdds } from '../utils/summary';
import { describeUsNews, formatHoursShort, formatMoney, withSchoolFacts } from '../utils/schoolFacts';
import { AACOMAS_FEES, AMCAS_FEES, FEE_ASSISTANCE_SCHOOLS, applicationFees } from '../data/cycle';
import { PageHeader, Meter } from './ui';
import OddsSplit from './OddsSplit';
import { bucketSchools } from '../utils/odds';
import CostDistanceChart from './charts/CostDistanceChart';
import { Sources } from './Evidence';

const SORTS = [
  { id: 'odds', label: 'Best odds' },
  { id: 'cost', label: 'Lowest cost' },
  { id: 'distance', label: 'Closest to home' },
];

function yearlyCost(school) {
  return school.costs?.total ?? school.costs?.tuition ?? null;
}

function sortKey(school, sortBy) {
  if (sortBy === 'cost') return yearlyCost(school) ?? Number.MAX_VALUE;
  if (sortBy === 'distance') {
    if (school.travel?.flight) return Number.MAX_VALUE / 2;
    return school.travel?.hours ?? Number.MAX_VALUE;
  }
  return -school.probability;
}

function balanceAdvice(buckets, total) {
  const count = Object.fromEntries(buckets.map((b) => [b.id, b.count]));
  const reaches = count.reach + count.longshot;
  if (count.safety + count.target === 0) {
    return 'None of these are safety or target schools yet. Add a few where your odds are better, so you have a real chance somewhere.';
  }
  if (reaches > total * 0.75) return 'Most of these are reaches. Add a few more target schools to balance the list.';
  if (reaches === 0) return "Every school here is a likely admit. There's room for a few reaches you'd love to attend.";
  return 'A good mix: a few reaches, with safer schools to fall back on.';
}

function CompareRow({ school, onRemove }) {
  const cost = yearlyCost(school);
  const { travel } = school;
  const usNews = describeUsNews(school.details);
  const ranking = usNews && usNews.lines.some((line) => line.startsWith('Tier'))
    ? `U.S. News: ${usNews.lines.filter((line) => line.startsWith('Tier')).join(', ')}`
    : null;
  let costNote = '';
  if (school.costs?.total != null) costNote = 'Tuition plus living costs';
  else if (school.costs?.tuition != null) costNote = 'Tuition and fees only';
  if (school.costs?.rate) costNote += `, ${school.costs.rate}`;
  if (school.details?.costNote) costNote = school.details.costNote;

  let distance = 'Not listed';
  let distanceNote = '';
  if (travel?.flight) {
    distance = 'Fly';
    distanceNote = 'No drive from home';
  } else if (travel) {
    distance = formatHoursShort(travel.hours);
    distanceNote = travel.miles ? `${formatNumber(travel.miles)} miles${travel.estimated ? ', estimated' : ''}` : '';
  }

  return (
    <li className={`compare-row odds-${school.classification}`}>
      <button type="button" className="star" aria-pressed="true" aria-label={`Remove ${school.name} from your list`} onClick={onRemove}>
        <Star size={20} fill="currentColor" aria-hidden="true" />
      </button>
      <div className="compare-name">
        <span className="name">{school.name}</span>
        <span className="where">{school.degree}, {school.city}, {school.state}</span>
        {ranking && <span className="ranking">{ranking}</span>}
      </div>
      <div className="compare-cell compare-odds">
        <span className="compare-label">Your odds</span>
        <span className="compare-value">{formatOdds(school.probability)}</span>
        <span className="compare-note">{CLASSIFICATION_LABELS[school.classification]}</span>
        <Meter value={Math.max(school.probability, 1)} className="meter-odds" />
      </div>
      <div className="compare-cell compare-cost">
        <span className="compare-label">Per year</span>
        <span className={`compare-value${cost == null ? ' is-missing' : ''}`}>{cost != null ? formatMoney(cost) : 'Not listed'}</span>
        <span className="compare-note">{costNote}</span>
      </div>
      <div className="compare-cell compare-distance">
        <span className="compare-label">From home</span>
        <span className={`compare-value${travel ? '' : ' is-missing'}`}>{distance}</span>
        <span className="compare-note">{distanceNote}</span>
      </div>
    </li>
  );
}

export default function MyList({ onNavigate }) {
  const profile = useProfileStore((state) => state.profile);
  const toggleSchoolShortlist = useProfileStore((state) => state.toggleSchoolShortlist);
  const clearSchoolShortlist = useProfileStore((state) => state.clearSchoolShortlist);
  const [sortBy, setSortBy] = useState('odds');

  const schools = useMemo(() => {
    const starred = new Set(profile.schoolShortlist ?? []);
    return withSchoolFacts(getRankedSchools(profile).filter((school) => starred.has(school.id)), profile);
  }, [profile]);

  if (schools.length === 0) {
    return (
      <>
        <PageHeader title="My list" />
        <div className="empty-card">
          <Star size={28} aria-hidden="true" />
          <h2>No schools on your list yet</h2>
          <p>Star schools on the Schools tab and they'll show up here, side by side, with your odds, the cost, and how far each one is from home.</p>
          <button type="button" className="button button-primary" onClick={() => onNavigate('schools')}>Find schools</button>
        </div>
      </>
    );
  }

  const buckets = bucketSchools(schools);
  const sorted = sortBy === 'odds' ? schools : [...schools].sort((a, b) => sortKey(a, sortBy) - sortKey(b, sortBy));
  const mdCount = schools.filter((s) => s.degree === 'MD' && s.state !== 'TX').length;
  const doCount = schools.filter((s) => s.degree === 'DO' && s.state !== 'TX').length;
  const texasCount = schools.filter((s) => s.state === 'TX').length;
  const fees = applicationFees(mdCount, doCount);
  const counted = mdCount + doCount;

  function clearAll() {
    if (window.confirm(`Remove all ${schools.length} schools from your list?`)) clearSchoolShortlist();
  }

  return (
    <>
      <PageHeader title="My list">
        {schools.length} {schools.length === 1 ? 'school' : 'schools'} you've starred, side by side.
        {schools.length < 15 ? ' Most people apply to 15 to 25.' : ''}
      </PageHeader>

      <section className="section" aria-labelledby="list-balance">
        <h2 id="list-balance">Balance</h2>
        <p className="section-note">{balanceAdvice(buckets, schools.length)}</p>
        <OddsSplit buckets={buckets} total={schools.length} showExamples={false} />
      </section>

      <section className="section" aria-labelledby="list-compare">
        <div className="section-head">
          <h2 id="list-compare">Side by side</h2>
          <div className="field field-inline">
            <label htmlFor="list-sort">Sort by</label>
            <select id="list-sort" className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              {SORTS.map((sort) => <option key={sort.id} value={sort.id}>{sort.label}</option>)}
            </select>
          </div>
        </div>
        <ol className="compare-list">
          {sorted.map((school) => (
            <CompareRow key={school.id} school={school} onRemove={() => toggleSchoolShortlist(school.id)} />
          ))}
        </ol>
        <p className="fine-print section-body">
          Open a school on the Schools tab for its sources and more detail.{' '}
          <button type="button" className="link-button" onClick={clearAll}>Remove all</button>
        </p>
      </section>

      <section className="section" aria-labelledby="list-map">
        <h2 id="list-map">Cost and distance</h2>
        <CostDistanceChart schools={schools} />
        {!schools.some((s) => yearlyCost(s) != null) && (
          <p className="section-note">Costs and drive times will show up here as they're added for each school.</p>
        )}
      </section>

      <section className="section" aria-labelledby="list-fees">
        <h2 id="list-fees">What applying will cost</h2>
        <p className="fee-total">
          <span className="fee-amount">{formatMoney(fees.total)}</span>
          <span>in primary application fees for {counted} {counted === 1 ? 'school' : 'schools'}</span>
        </p>
        <dl className="fee-lines">
          {mdCount > 0 && (
            <div>
              <dt>AMCAS, {mdCount} MD {mdCount === 1 ? 'school' : 'schools'}</dt>
              <dd>{formatMoney(fees.amcas)}</dd>
            </div>
          )}
          {doCount > 0 && (
            <div>
              <dt>AACOMAS, {doCount} DO {doCount === 1 ? 'school' : 'schools'}</dt>
              <dd>{formatMoney(fees.aacomas)}</dd>
            </div>
          )}
        </dl>
        <p className="section-note">
          AMCAS charges {formatMoney(AMCAS_FEES.first)} for the first school and {formatMoney(AMCAS_FEES.additional)} for each one after,
          in {AMCAS_FEES.cycle}. AACOMAS charges {formatMoney(AACOMAS_FEES.first)} and {formatMoney(AACOMAS_FEES.additional)}, in {AACOMAS_FEES.cycle}.
          Fees can change each year. Most schools also send a secondary application with its own fee.
          {texasCount > 0 && ` Not counted: ${texasCount} Texas ${texasCount === 1 ? 'school' : 'schools'}, since most Texas schools use their own application, TMDSAS.`}
          {mdCount > 0 && ` If you qualify for the AAMC Fee Assistance Program, it waives the AMCAS fees for up to ${FEE_ASSISTANCE_SCHOOLS} schools.`}
        </p>
        <Sources ids={['applyCost', 'aacomasFees', 'feeAssistance']} />
      </section>
    </>
  );
}
