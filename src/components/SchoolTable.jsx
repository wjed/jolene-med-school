import { useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { classHistory, comparableGpa } from '../utils/admissions';
import { comparisonText, sourceName } from '../utils/catalog';
import { describeUsNews, formatHoursShort, formatMoney, inStateShare } from '../utils/schoolFacts';
import { formatNumber } from '../utils/summary';
import { MED_SCHOOL_SOURCE_INFO } from '../data/medSchools';
import { RULE_REVIEW } from '../data/admissionRules';
import { ExternalLink } from './Evidence';
import { DeadlineReference } from './DeadlineReference';

const valueOrMissing = (value) => value == null ? 'Unavailable' : formatMoney(value);

function Fact({ label, children }) {
  return <div className="fact"><dt>{label}</dt><dd>{children}</dd></div>;
}

function Policy({ school }) {
  const { screen } = school;
  return (
    <div className="check-panel">
      <h3>{screen.stage}</h3>
      {screen.checks.length ? (
        <ul className="checks">
          {screen.checks.map((rule) => <li key={rule.text} className={'is-' + rule.status}>{rule.text}</li>)}
        </ul>
      ) : <p>{school.id === 84 ? 'NJMS lists no minimum GPA or MCAT.' : 'No verified numerical cutoff in this planner. Check the admissions page.'}</p>}
      {screen.links.length > 0 && <div className="inline-links">
        {screen.links.map(({ url, label }, i) => <ExternalLink key={url} href={url} title={label}>
          {label.startsWith('AAMC') ? label : screen.links.length === 1 ? 'Check Requirements' : 'Policy ' + (i + 1)}
        </ExternalLink>)}
      </div>}
      <p className="detail-note">Reviewed {RULE_REVIEW}. Only the listed screens are checked. Verify prerequisites, test dates, residency and exceptions for your entry year.</p>
    </div>
  );
}

function AcademicFacts({ school, profile, score }) {
  const reference = comparableGpa(school, profile);
  const science = school.gpaType === 'science';
  const mixed = school.gpaSourceType || school.mcatSourceType;
  const type = { median: 'Median', mean: 'Mean', unspecified: 'Reported' }[school.statsType];
  const gpaLabel = school.gpaSourceType ? 'Reported' : type;
  const testLabel = school.mcatSourceType ? 'Reported' : type;
  const available = school.gpa != null && school.mcat != null;
  return (
    <div>
      <h3>Academic Comparison</h3>
      {available && <>
        <dl className="facts">
          <Fact label={gpaLabel + (science ? ' Science GPA' : ' GPA')}>
            {school.gpa.toFixed(2)}
            <span className="fact-note">{reference == null ? 'Confirm science GPA in Profile.' :
              'Profile ' + reference.toFixed(2) + ', ' + comparisonText(reference, school.gpa, 2)}</span>
          </Fact>
          <Fact label={testLabel + ' MCAT'}>
            {school.mcat}
            <span className="fact-note">{score.value == null ? 'MCAT pending' :
              score.label + ' ' + score.value + ', ' + comparisonText(score.value, school.mcat, 1)}</span>
          </Fact>
        </dl>
        <p className="detail-note">{school.asOf.replace(/\.$/, '')}. {school.sourceType === 'aggregator' && 'Third-party data. Confirm the cohort and statistic with the school.'}</p>
      </>}
      {[...new Set([school.statsNote, school.gpaNote, school.mcatNote].filter(Boolean))].map((note) =>
        <p key={note} className="detail-note">{note}</p>)}
      <div className="inline-links">
        <ExternalLink href={school.sourceUrl} title={school.source}>
          {mixed ? 'School ' + (school.gpaSourceType ? 'MCAT' : 'GPA') : available ? sourceName(school) + ' Data' : 'School Information'}
        </ExternalLink>
        {mixed && <ExternalLink href={school.otherSources.find((s) => s.url.includes('shemmassian')).url}>
          Third-Party {school.gpaSourceType ? 'GPA' : 'MCAT'}
        </ExternalLink>}
      </div>
    </div>
  );
}

function History({ school }) {
  const data = classHistory(school);
  const md = school.degree === 'MD';
  if (!data && school.matriculants == null && school.inStatePercent == null) return null;
  return (
    <div className="detail-block">
      <h3>Admissions History</h3>
      {data && <>
        <p className="detail-note"><ExternalLink href={school.historyUrl ?? school.sourceUrl}>School Report</ExternalLink> · {data.asOf}</p>
        <dl className="facts">
          {data.applications != null && <Fact label="Applications">{formatNumber(data.applications)}</Fact>}
          {data.interviews != null && <Fact label="Interviews">{formatNumber(data.interviews)}
            {data.interviewRate != null && <span className="fact-note">{data.interviewRate.toFixed(2)}% of applications</span>}</Fact>}
          {data.matriculants != null && <Fact label="Enrolled">{formatNumber(data.matriculants)}</Fact>}
          {data.offerRate != null && <Fact label="Schoolwide Offer Rate">
            {data.offerRate.toFixed(2)}%
            <span className="fact-note">{data.offers != null ? formatNumber(data.offers) + ' offers' : 'School-reported rate'}</span>
          </Fact>}
        </dl>
      </>}
      {data?.offerRate != null && <p className="detail-note">This rate covers the full applicant pool in the school report. It does not measure an individual’s chances.</p>}
      {data?.offerRate == null && <p className="detail-note">Offer rate unavailable. Interview and enrollment counts measure different stages.</p>}
      {school.inStatePercent != null && <p className="detail-note">
        {md ? <ExternalLink href={MED_SCHOOL_SOURCE_INFO.aamcTableA1Url}>AAMC 2025-26</ExternalLink> : 'AACOM enrollment data'}
        {' · '}{school.inStatePercent}% of entering students
        {school.inStateApplicantPercent != null && ' and ' + school.inStateApplicantPercent + '% of applications'} from {school.stateName}.
      </p>}
    </div>
  );
}

function ProgramFacts({ school }) {
  const { details, costs, travel } = school;
  const ranking = describeUsNews(details);
  return (
    <div className="detail-block">
      <h3>Costs and Location</h3>
      <dl className="facts">
        <Fact label="First-Year Tuition and Fees">
          {valueOrMissing(costs?.tuition)}
          <span className="fact-note">{[costs?.year, costs?.rate].filter(Boolean).join(', ')}</span>
        </Fact>
        <Fact label="First-Year Cost of Attendance">
          {valueOrMissing(costs?.total)}
          {costs?.total != null && <span className="fact-note">{costs.totalYear || costs.year}, including living costs</span>}
        </Fact>
        <Fact label="From Northern Virginia">
          {travel?.flight ? 'Flight required' : travel ? formatHoursShort(travel.hours) + (travel.miles ? ', ' + travel.miles + ' miles' : '') : 'Unavailable'}
          {travel?.hours != null && <span className="fact-note">{travel.estimated ? 'Straight-line estimate' : 'Estimated drive without traffic'}</span>}
        </Fact>
        {ranking && <Fact label={'U.S. News ' + details.usNewsEdition}>
          {ranking.lines.join(', ')}
          <span className="fact-note">{ranking.note}</span>
        </Fact>}
        {details?.childrensHospital && <Fact label="Pediatric Training">{details.childrensHospital}</Fact>}
        <Fact label="Institution">{school.ownership}{school.established ? ', founded ' + school.established : ''}</Fact>
      </dl>
      {details?.costNote && <p className="cost-note">{details.costNote}</p>}
    </div>
  );
}

function Details({ school, profile, score, startYear }) {
  const allLinks = [...(school.otherSources ?? []), ...(school.details?.sources ?? [])];
  const links = [...new Map(allLinks.map((item) => [item.url, item])).values()];
  return (
    <div className="details-body" id={'facts-' + school.id}>
      <div className="detail-pair">
        <Policy school={school} />
        <AcademicFacts school={school} profile={profile} score={score} />
      </div>
      <div className="detail-block">
        <h3>Application Requirements</h3>
        {school.residencyNote && <p>{school.residencyNote}</p>}
        {school.accreditation && <p>Accreditation · {school.accreditation}</p>}
        {school.requirements && <p><strong>2027 entry reference · </strong>{school.requirements}</p>}
        <DeadlineReference school={school} startYear={startYear} />
      </div>
      <History school={school} />
      <ProgramFacts school={school} />
      <div className="detail-block references">
        <h3>Sources</h3>
        <ul>
          {school.details?.website && <li><ExternalLink href={school.details.website}>School Admissions</ExternalLink></li>}
          <li><ExternalLink href={school.sourceUrl}>{school.source}</ExternalLink></li>
          {links.map(({ label, url }) => <li key={url}><ExternalLink href={url}>{label}</ExternalLink></li>)}
        </ul>
      </div>
    </div>
  );
}

function Row({ school, profile, score, startYear, years }) {
  const [open, setOpen] = useState(false);
  const toggle = useProfileStore((s) => s.toggleSchoolShortlist);
  const starred = profile.schoolShortlist.includes(school.id);
  const { costs, travel, screen } = school;
  const inState = inStateShare(school, profile.state);
  const science = school.gpaType === 'science';
  const metric = school.statsType === 'unspecified' || school.mcatSourceType || school.gpaSourceType ? null : school.statsType;
  const tuition = costs?.tuition;
  const hint = screen.checks[0]?.text ?? (school.id === 84 ? 'No minimum specified by NJMS.' :
    school.id === 24 ? 'GW publishes advisory scores. See requirements.' : 'Check with the school.');
  return (
    <li className={'result' + (open ? ' expanded' : '')}>
      <div className="result-grid">
        <button type="button" className="star" aria-label={'Star ' + school.name} aria-pressed={starred} onClick={() => toggle(school.id)}>
          <Star size={20} fill={starred ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
        <div className="campus">
          <button type="button" className="name-button" aria-expanded={open} aria-controls={open ? 'facts-' + school.id : undefined} onClick={() => setOpen(!open)}>
            <span>{school.name}</span><ChevronDown size={17} className="chevron" aria-hidden="true" />
          </button>
          <p>{school.degree} · {school.city}, {school.state} · {travel?.flight ? 'Flight' : travel ? formatHoursShort(travel.hours) + ' drive' : 'Travel unknown'}</p>
          <p>{sourceName(school)}{metric && ' ' + metric}{school.statsType === 'unspecified' && ' · Year unknown'}{inState ? ' · ' + inState + '% in-state class' : profile.state === school.state ? ' · In state' : ''}</p>
        </div>
        <div className="metric gpa-cell">
          <span className={science ? 'science-label' : 'narrow-label'}>{science ? 'Science GPA' : 'GPA'}</span>
          <strong>{school.gpa?.toFixed(2) ?? 'N/A'}</strong>
          <small>{comparisonText(comparableGpa(school, profile), school.gpa, 2) || (science ? 'Unconfirmed' : '')}</small>
        </div>
        <div className="metric mcat-cell">
          <span className="narrow-label">MCAT</span>
          <strong>{school.mcat ?? 'N/A'}</strong>
          <small>{comparisonText(score.value, school.mcat, 1) || (school.mcat && !score.value ? 'Pending' : '')}</small>
        </div>
        <div className="metric price-cell">
          <span className="narrow-label">{years === 4 ? '4-Year Est.' : 'Tuition + Fees'}</span>
          <strong>{tuition == null ? 'N/A' : formatMoney(tuition * years)}</strong>
          <small>{costs?.year}{school.details?.costNote ? '*' : ''}</small>
        </div>
        <div className={'screen-cell is-' + screen.status}>
          <span>{screen.label}</span>
          <small>{screen.stage.startsWith('2027') && startYear !== 2027 && '2027 reference · '}{hint}</small>
        </div>
      </div>
      {school.details?.costNote && <p className="row-cost">* {school.details.costNote}</p>}
      {open && <Details school={school} profile={profile} score={score} startYear={startYear} />}
    </li>
  );
}

export default function SchoolTable({ schools, plan, years = 1 }) {
  return (
    <div className="result-box">
      <div className="result-grid result-head" aria-hidden="true">
        <span /><span>School</span><span>Class GPA</span><span>Class MCAT</span>
        <span>{years === 4 ? '4-Year Est.' : 'Tuition + Fees'}</span><span>Requirements</span>
      </div>
      <ul>{schools.map((school) => <Row key={school.id} school={school} {...plan} years={years} />)}</ul>
    </div>
  );
}
