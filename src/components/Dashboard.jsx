import { ArrowRight } from 'lucide-react';
import { usePlan } from '../utils/usePlan';
import { getNextTasks, getPlanProgress } from '../data/applicationPlan';
import { formatNumber } from '../utils/summary';
import { getNextMilestone, describeWait } from '../utils/timeline';
import { scoreContext } from '../utils/admissions';
import { Meter } from './ui';
import McatChart from './charts/McatChart';
import SchoolsByMcatChart from './charts/SchoolsByMcatChart';
import Scenario from './Scenario';
import pennStateLogo from '../images/penn-state-logo.png';

function Stat({ label, value, children }) {
  return (
    <div className="stat">
      <dt>{label}</dt>
      <dd className="stat-value">{value}</dd>
      <dd className="stat-note">{children}</dd>
    </div>
  );
}

export default function Dashboard({ onNavigate }) {
  const { profile, score, startYear, saved, catalog } = usePlan();
  const { year, school, major, targetSpecialty, gpa, scienceGpa, activities, verifiedActivities } = profile;
  const facts = [[year, school].filter(Boolean).join(' at '), major, targetSpecialty].filter(Boolean);
  const next = getNextMilestone(startYear, new Date(), saved, profile);
  const tasks = getNextTasks(profile);
  const progress = getPlanProgress(profile);
  const baseline = scoreContext(profile);
  const compare = saved.length ? saved : catalog.filter((s) => s.state === profile.state);
  const count = (...states) => compare.filter((s) => states.includes(s.screen.status)).length;
  const counts = [
    ['Listed Minimums Met', count('met')],
    ['Below Minimum or Restricted', count('below', 'restricted')],
    ['Needs Review or Input', count('review', 'pending')],
    ['No Verified Cutoff', count('unknown')],
  ];
  return (
    <>
      <header className="page-head">
        <div>
          <h1 className="page-title">Overview</h1>
          <p className="page-lede intro-line">
            {school.includes('Penn State') && <img src={pennStateLogo} alt="" className="psu-mark" />}
            <span>{facts.join(' · ')}</span>
          </p>
        </div>
        <button type="button" className="link-button" onClick={() => onNavigate('profile')}>Edit Profile</button>
      </header>
      <dl className="stats">
        <Stat label="Cumulative GPA" value={gpa.toFixed(2)}>Undergraduate</Stat>
        <Stat label="AMCAS Science GPA" value={scienceGpa.toFixed(2)}>{profile.scienceConfirmed ? 'Confirmed' : 'Unconfirmed'}</Stat>
        <Stat label="Profile MCAT" value={profile.mcat ?? 'Pending'}>
          {profile.mcat ? baseline.label : <button type="button" className="link-button" onClick={() => onNavigate('profile')}>Add Score</button>}
        </Stat>
        <Stat label="Clinical Hours" value={formatNumber(activities.clinical_hours)}>{verifiedActivities.clinical_hours ? 'Confirmed' : 'Estimated'}</Stat>
      </dl>
      <section className="section overview-checks">
        <div className="section-head">
          <h2>{saved.length ? 'My List' : profile.state + ' Schools'} · Requirements</h2>
          <button type="button" className="more-link" onClick={() => saved.length ? onNavigate('my-list') : onNavigate('schools', compare.length ? profile.state : '')}>
            {saved.length ? 'Compare Schools' : compare.length ? 'View ' + profile.state + ' Schools' : 'Browse Schools'} <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
        <Scenario expanded />
        {compare.length ? <>
          <dl className="status-breakdown">
            {counts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
          </dl>
          <p className="detail-note">Based on {compare.length} {saved.length ? 'saved' : 'in-state'} {compare.length === 1 ? 'program' : 'programs'}. Checks cover listed requirements only. Open a school to verify rules for {startYear} entry.</p>
        </> : <p>Star schools to see their requirements here.</p>}
      </section>
      <section className="section">
        <h2>Accepted to at Least One U.S. MD School</h2>
        <McatChart gpa={gpa} mcat={score.value} scoreLabel={score.label} />
      </section>
      <section className="section">
        <h2>Class MCATs by Degree</h2>
        <SchoolsByMcatChart mcat={score.value} />
      </section>
      <section className="section">
        <div className="section-head">
          <h2>Coming Up</h2>
          <button type="button" className="more-link" onClick={() => onNavigate('timeline')}>Full Timeline <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
        {next && <div className="milestone-callout">
          <span className="milestone-when">{describeWait(next.date)}</span>
          <strong className="milestone-title">{next.title}</strong>
          <span className="milestone-date">{next.projected && 'Projected · '}{next.when} for fall {startYear} entry</span>
        </div>}
        <div className="progress">
          <span>{progress.completed} of {progress.total} tasks done</span><Meter value={progress.percent} />
        </div>
        <ol className="steps">{tasks.map((task) => <li key={task.id}><strong>{task.title}</strong><p>{task.detail}</p></li>)}</ol>
      </section>
    </>
  );
}
