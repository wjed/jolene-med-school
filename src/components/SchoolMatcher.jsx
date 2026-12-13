import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Star } from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { CLASSIFICATION_LABELS, getRankedSchools } from '../utils/scoring';
import { formatNumber, formatOdds } from '../utils/summary';
import { describePercentile, mcatPercentile, ordinal } from '../data/mcatPercentiles';
import { MED_SCHOOL_SOURCE_INFO } from '../data/medSchools';
import {
  describeInStateShare, describeTravel, describeUsNews, formatDriveHours, formatMoney, hasAnyDetails, inStateShare, withSchoolFacts,
} from '../utils/schoolFacts';
import { PageHeader, Meter } from './ui';
import { ODDS_ORDER } from '../utils/odds';
import { ExternalLink, Sources } from './Evidence';

const MCAT_CHOICES = Array.from({ length: 29 }, (_, i) => 500 + i);
const SORTS = [
  { id: 'odds', label: 'Best Odds' },
  { id: 'distance', label: 'Closest to Home' },
  { id: 'cost', label: 'Lowest Tuition' },
];
const LAST = Number.MAX_VALUE;

function formatRate(rate) {
  return `${Number(rate.toFixed(1))}%`;
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// "Class entering 2025" -> "class entering 2025", but "AACOM profile" and "GPA: ..." stay as written.
function lowerFirst(text) {
  return /^[A-Z][a-z]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;
}

function sortValue(school, sortBy) {
  if (sortBy === 'distance') return school.travel?.hours ?? LAST;
  if (sortBy === 'cost') return school.costs?.tuition ?? LAST;
  return -school.probability;
}

function hasMoreToShow(school) {
  return Boolean(school.details)
    || school.sourceType === 'estimate'
    || school.inStatePercent != null
    || school.mcatMin != null
    || school.gpaMin != null
    || Boolean(school.requirements);
}

function Fact({ label, children }) {
  return (
    <div className="fact">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function classStatsLine(stats) {
  const parts = [
    stats.applications && `${formatNumber(stats.applications)} applied`,
    stats.interviews && `${formatNumber(stats.interviews)} interviewed`,
    stats.offers && `${formatNumber(stats.offers)} got offers`,
    stats.matriculants && `${formatNumber(stats.matriculants)} enrolled`,
  ].filter(Boolean);
  return parts.join(', ');
}

function SchoolDetails({ school }) {
  const { details, travel, costs } = school;
  const usNews = describeUsNews(details);
  const classLine = school.classStats ? classStatsLine(school.classStats) : '';
  const minimums = [
    school.mcatMin != null && `MCAT ${school.mcatMin}`,
    school.gpaMin != null && `GPA ${Number(school.gpaMin).toFixed(2)}`,
  ].filter(Boolean);
  const sources = [
    ...(details?.sources ?? []),
    ...(school.dataQuality === 'curated' && school.sourceUrl ? [{ label: school.source, url: school.sourceUrl }] : []),
    ...(school.otherSources ?? []),
  ].filter((source, index, all) => all.findIndex((other) => other.url === source.url) === index);
  const statNotes = [school.statsNote, school.gpaNote, school.mcatNote].filter(Boolean);
  const placeholder = school.sourceType === 'estimate';

  return (
    <div id={`school-${school.id}-details`} className="school-details">
      <dl className="facts">
        {placeholder && (
          <Fact label="GPA and MCAT">
            <span className="fact-line">The numbers shown are placeholders, not published class numbers.</span>
            {statNotes.map((note) => <span key={note} className="fact-line">{note}</span>)}
            {school.sourceUrl && (
              <span className="fact-note"><ExternalLink href={school.sourceUrl}>Source</ExternalLink></span>
            )}
          </Fact>
        )}
        {(costs || details?.costNote) && (
          <Fact label="Cost per Year">
            {costs?.tuition != null && (
              <span className="fact-line">
                {formatMoney(costs.tuition)} tuition and fees{costs.rate ? `, at the ${costs.rate} rate` : ''}
              </span>
            )}
            {costs?.total != null && (
              <span className="fact-line">
                {formatMoney(costs.total)} with housing, food, and other costs{costs.totalYear ? ` (${costs.totalYear} figure)` : ''}
              </span>
            )}
            {details.costNote && <span className="fact-line">{details.costNote}</span>}
            {costs?.year && <span className="fact-note">{costs.year} figures</span>}
          </Fact>
        )}
        {travel && (
          <Fact label="From Home">
            {travel.flight ? (
              <span className="fact-line">You'd need to fly.</span>
            ) : (
              <>
                <span className="fact-line">
                  {capitalize(formatDriveHours(travel.hours))} by car{travel.miles ? `, ${formatNumber(travel.miles)} miles` : ''}
                </span>
                {travel.estimated && <span className="fact-note">Estimated from the straight-line distance</span>}
              </>
            )}
          </Fact>
        )}
        {usNews && (
          <Fact label={`U.S. News${details.usNewsEdition ? ` ${details.usNewsEdition}` : ''}`}>
            {usNews.lines.map((line) => <span key={line} className="fact-line">{line}</span>)}
            {usNews.note && <span className="fact-note">{usNews.note}</span>}
          </Fact>
        )}
        {details?.childrensHospital && <Fact label="Pediatric Training">{details.childrensHospital}</Fact>}
        {classLine && (
          <Fact label="Applicants">
            <span className="fact-line">{classLine}</span>
            {school.classStats.asOf && <span className="fact-note">{school.classStats.asOf}</span>}
          </Fact>
        )}
        {school.inStatePercent != null && (
          <Fact label={`From ${school.stateName ?? 'in state'}`}>
            <span className="fact-line">{Math.round(school.inStatePercent)}% of the entering class</span>
            {school.inStateApplicantPercent != null && (
              <span className="fact-note">but only {Math.round(school.inStateApplicantPercent)}% of applicants</span>
            )}
          </Fact>
        )}
        {school.residencyNote && <Fact label="Residency">{school.residencyNote}</Fact>}
        {school.accreditation && <Fact label="Accreditation">{school.accreditation}</Fact>}
        {minimums.length > 0 && <Fact label="Minimums">{minimums.join(', ')}</Fact>}
        {school.requirements && <Fact label="Also Required">{school.requirements}</Fact>}
        {['Public', 'Private', 'State-related', 'Federal'].includes(school.ownership) && (
          <Fact label="Type">
            {school.ownership}{school.established ? `, opened in ${school.established}` : ''}
          </Fact>
        )}
      </dl>
      <p className="fine-print">
        {school.asOf && `GPA and MCAT: ${school.statsType ? `${school.statsType}s, ` : ''}${lowerFirst(school.asOf).replace(/\.$/, '')}. `}
        {!placeholder && statNotes.map((note) => `${note} `).join('')}
        {school.sourceType === 'aggregator' && 'The school does not publish these, so they come from a third-party compilation. '}
        {details?.website && (
          <>
            <ExternalLink href={details.website}>Admissions page</ExternalLink>
            {'. '}
          </>
        )}
        {sources.length > 0 && (
          <>
            Sources:{' '}
            {sources.map((source, index) => (
              <span key={source.url}>
                {index > 0 && ', '}
                <ExternalLink href={source.url}>{source.label}</ExternalLink>
              </span>
            ))}
            .
          </>
        )}
      </p>
    </div>
  );
}

function SchoolRow({ school, starred, inState, homeState, open, onToggleStar, onToggleOpen }) {
  const residentShare = inStateShare(school, homeState);
  const residentText = residentShare ? describeInStateShare(school, residentShare) : null;
  const estimated = school.dataQuality !== 'curated';
  const acceptEstimated = school.acceptRateSource ? /^estimate/i.test(school.acceptRateSource) : estimated;
  const numClass = `num${estimated ? ' est' : ''}`;
  const estTitle = estimated ? 'Placeholder: the school has not published this' : undefined;
  const travelText = describeTravel(school.travel);
  const expandable = hasMoreToShow(school);

  return (
    <li className={`school-row odds-${school.classification}${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="star"
        aria-pressed={starred}
        aria-label={`Star ${school.name}`}
        onClick={onToggleStar}
      >
        <Star size={20} fill={starred ? 'currentColor' : 'none'} aria-hidden="true" />
      </button>
      <div className="school-name">
        {expandable ? (
          <button
            type="button"
            className="name name-button"
            aria-expanded={open}
            aria-controls={`school-${school.id}-details`}
            onClick={onToggleOpen}
          >
            {school.name}
            <ChevronDown size={16} aria-hidden="true" className="chevron" />
          </button>
        ) : (
          <span className="name">{school.name}</span>
        )}
        <span className="where">
          {school.degree}, {school.city}, {school.state}{travelText ? `, ${travelText}` : ''}
        </span>
        {(inState || residentText || school.pediatricsFocus >= 4) && (
          <span className="tags">
            {inState && <span className="tag">In-state for you</span>}
            {residentText && <span className="tag" title={residentText.long}>{residentText.short}</span>}
            {school.pediatricsFocus >= 4 && <span className="tag">Pediatrics focus</span>}
          </span>
        )}
      </div>
      <span className={`${numClass} cell-gpa`} title={estTitle}>
        <span className="cell-label">GPA</span> {school.gpa.toFixed(2)}
      </span>
      <span className={`${numClass} cell-mcat`} title={estTitle}>
        <span className="cell-label">MCAT</span> {school.mcat}
      </span>
      <span
        className={`num cell-accept${acceptEstimated ? ' est' : ''}`}
        title={acceptEstimated ? 'Estimated: most schools do not publish how many offers they make' : undefined}
      >
        <span className="cell-label">Accepts</span> {formatRate(school.acceptRate)}
      </span>
      <div className="odds">
        <span className="odds-text">
          <span>{CLASSIFICATION_LABELS[school.classification]}</span>
          <strong>{formatOdds(school.probability)}</strong>
        </span>
        <Meter value={Math.max(school.probability, 1)} className="meter-odds" />
      </div>
      {open && expandable && <SchoolDetails school={school} />}
    </li>
  );
}

export default function SchoolMatcher({ onNavigate }) {
  const profile = useProfileStore((state) => state.profile);
  const toggleSchoolShortlist = useProfileStore((state) => state.toggleSchoolShortlist);
  const [mcatChoice, setMcatChoice] = useState('');
  const [query, setQuery] = useState('');
  const [odds, setOdds] = useState('all');
  const [degree, setDegree] = useState('all');
  const [sortBy, setSortBy] = useState('odds');
  const [openId, setOpenId] = useState(null);

  const showSort = hasAnyDetails();
  const oddsProfile = useMemo(
    () => (mcatChoice ? { ...profile, mcat: Number(mcatChoice) } : profile),
    [profile, mcatChoice]
  );
  const ranked = useMemo(() => withSchoolFacts(getRankedSchools(oddsProfile), profile), [oddsProfile, profile]);
  const starredIds = useMemo(() => new Set(profile.schoolShortlist ?? []), [profile.schoolShortlist]);
  const starredCount = starredIds.size;

  const counts = Object.fromEntries(ODDS_ORDER.map((id) => [id, ranked.filter((s) => s.classification === id).length]));
  const degreeCounts = { MD: ranked.filter((s) => s.degree === 'MD').length, DO: ranked.filter((s) => s.degree === 'DO').length };

  const needle = query.trim().toLowerCase();
  const filtered = ranked.filter((school) => {
    if (odds !== 'all' && school.classification !== odds) return false;
    if (degree !== 'all' && school.degree !== degree) return false;
    if (needle) {
      const haystack = `${school.name} ${school.city} ${school.state} ${school.stateName}`.toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
    return true;
  });
  const activeSort = showSort ? sortBy : 'odds';
  const shown = activeSort === 'odds'
    ? filtered
    : [...filtered].sort((a, b) => sortValue(a, activeSort) - sortValue(b, activeSort));

  let mcatNote;
  if (mcatChoice) {
    mcatNote = `Showing odds as if you scored ${mcatChoice}, ${describePercentile(Number(mcatChoice))}. Your profile stays the same.`;
  } else if (profile.mcat) {
    mcatNote = `Using your ${profile.mcat}. Pick another score to see how the list would change.`;
  } else {
    mcatNote = "With no score yet, the odds assume you'd score right at each school's median. Pick a score to see the odds at that score.";
  }

  function resetFilters() {
    setQuery('');
    setOdds('all');
    setDegree('all');
  }

  return (
    <>
      <PageHeader title="Schools">
        All {ranked.length} U.S. MD and DO schools, sorted by your estimated odds. Star the ones you might apply to.
      </PageHeader>

      <div className="mcat-pick">
        <div className="field">
          <label htmlFor="odds-mcat">MCAT Score for These Odds</label>
          <select id="odds-mcat" className="select" value={mcatChoice} onChange={(e) => setMcatChoice(e.target.value)}>
            <option value="">{profile.mcat ? `Your Score (${profile.mcat})` : 'Not Taken Yet'}</option>
            {MCAT_CHOICES.map((score) => (
              <option key={score} value={score}>{score} ({ordinal(mcatPercentile(score))} percentile)</option>
            ))}
          </select>
        </div>
        <p className="mcat-note" role="status">{mcatNote}</p>
      </div>

      <div className="filters" role="search" aria-label="Filter schools">
        <div className="field field-grow">
          <label htmlFor="school-search">Search</label>
          <input id="school-search" className="input" type="search" placeholder="School, city, or state" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="school-odds">Your Odds</label>
          <select id="school-odds" className="select" value={odds} onChange={(e) => setOdds(e.target.value)}>
            <option value="all">Any</option>
            {ODDS_ORDER.map((id) => <option key={id} value={id}>{CLASSIFICATION_LABELS[id]} ({counts[id]})</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="school-degree">Degree</label>
          <select id="school-degree" className="select" value={degree} onChange={(e) => setDegree(e.target.value)}>
            <option value="all">MD and DO</option>
            <option value="MD">MD ({degreeCounts.MD})</option>
            <option value="DO">DO ({degreeCounts.DO})</option>
          </select>
        </div>
        {showSort && (
          <div className="field">
            <label htmlFor="school-sort">Sort By</label>
            <select id="school-sort" className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              {SORTS.map((sort) => <option key={sort.id} value={sort.id}>{sort.label}</option>)}
            </select>
          </div>
        )}
      </div>

      <div className="list-bar">
        <p>
          <strong>Showing {shown.length} of {ranked.length}.</strong>{' '}
          {starredCount === 0 ? 'Tap the star to add a school to your list.' : `${starredCount} on your list.`}
        </p>
        {starredCount > 0 && (
          <button type="button" className="more-link" onClick={() => onNavigate('my-list')}>
            Compare Your List
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
      </div>
      <p className="fine-print">
        GPA and MCAT are typical scores for each school's entering class, and Accepts is its acceptance rate.
        Numbers in italics are estimates, so look those schools up in MSAR or Choose DO before you count on them.
        {showSort && ' Tap a school name for cost, distance, and more.'}
      </p>

      <div className="school-table">
        <div className="school-row school-head" aria-hidden="true">
          <span />
          <span>School</span>
          <span className="num">GPA</span>
          <span className="num">MCAT</span>
          <span className="num">Accepts</span>
          <span>Your Odds</span>
        </div>
        {shown.length === 0 ? (
          <div className="empty-state">
            <p>No schools match these filters.</p>
            <p className="section-body">
              <button type="button" className="button" onClick={resetFilters}>Clear Filters</button>
            </p>
          </div>
        ) : (
          <ul className="school-list" aria-label="Schools">
            {shown.map((school) => (
              <SchoolRow
                key={school.id}
                school={school}
                starred={starredIds.has(school.id)}
                inState={school.inStateBonus && profile.state === school.state}
                homeState={profile.state}
                open={openId === school.id}
                onToggleStar={() => toggleSchoolShortlist(school.id)}
                onToggleOpen={() => setOpenId((current) => (current === school.id ? null : school.id))}
              />
            ))}
          </ul>
        )}
      </div>

      <p className="fine-print section-body">
        School list checked against the{' '}
        <ExternalLink href={MED_SCHOOL_SOURCE_INFO.lcmeUrl}>LCME directory</ExternalLink> of MD programs and the{' '}
        <ExternalLink href={MED_SCHOOL_SOURCE_INFO.aoaUrl}>COCA directory</ExternalLink> of DO schools
        {MED_SCHOOL_SOURCE_INFO.generatedAt ? ` (${MED_SCHOOL_SOURCE_INFO.generatedAt})` : ''}. {MED_SCHOOL_SOURCE_INFO.note}
      </p>
      <Sources ids={['msar', 'chooseDo', 'lcme', 'coca', 'mcatPercentiles']} />
    </>
  );
}
