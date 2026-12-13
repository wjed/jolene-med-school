import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { getRankedSchools } from '../utils/scoring';
import { getNextTasks } from '../data/applicationPlan';
import { formatNumber } from '../utils/summary';
import { describePercentile } from '../data/mcatPercentiles';
import { describeWait, getNextMilestone, planYears } from '../utils/timeline';
import OddsSplit from './OddsSplit';
import { bucketSchools } from '../utils/odds';
import McatChart from './charts/McatChart';
import SchoolsByMcatChart from './charts/SchoolsByMcatChart';
import pennStateLogo from '../images/penn-state-logo.png';

function MoreLink({ children, onClick }) {
  return (
    <button type="button" className="more-link" onClick={onClick}>
      {children}
      <ArrowRight size={16} aria-hidden="true" />
    </button>
  );
}

export default function Dashboard({ onNavigate }) {
  const profile = useProfileStore((state) => state.profile);
  const ranked = useMemo(() => getRankedSchools(profile), [profile]);
  const nextTasks = useMemo(() => getNextTasks(profile), [profile]);
  const { startYear } = planYears(profile);
  const milestone = getNextMilestone(startYear);

  const buckets = bucketSchools(ranked);
  const starred = (profile.schoolShortlist ?? []).length;
  const gpa = Number(profile.gpa) || 0;
  const scienceGpa = Number(profile.scienceGpa) || 0;
  const clinicalHours = Number(profile.activities?.clinical_hours) || 0;
  const facts = [
    profile.year && profile.school ? `${profile.year} at ${profile.school}` : profile.school,
    profile.major,
    profile.targetSpecialty && profile.targetSpecialty !== 'Other' ? `Specialty interest: ${profile.targetSpecialty}` : null,
  ].filter(Boolean);

  return (
    <>
      <header className="page-head">
        <div>
          <h1 className="page-title">Overview</h1>
          <p className="page-lede intro-line">
            <img src={pennStateLogo} alt="" className="psu-mark" />
            <span>{facts.join(' · ')}</span>
          </p>
        </div>
      </header>

      <dl className="stats">
        <div className="stat">
          <dt>GPA</dt>
          <dd className="stat-value">{gpa ? gpa.toFixed(2) : 'Not set'}</dd>
          <dd className="stat-note">Cumulative</dd>
        </div>
        <div className="stat">
          <dt>Science GPA</dt>
          <dd className="stat-value">{scienceGpa ? scienceGpa.toFixed(2) : 'Not set'}</dd>
          <dd className="stat-note">Biology, chemistry, physics, math</dd>
        </div>
        <div className="stat">
          <dt>MCAT</dt>
          <dd className="stat-value">{profile.mcat ?? 'Not yet'}</dd>
          <dd className="stat-note">
            {profile.mcat ? describePercentile(profile.mcat) : (
              <button type="button" className="link-button" onClick={() => onNavigate('profile')}>Add Your Score</button>
            )}
          </dd>
        </div>
        <div className="stat">
          <dt>Clinical Hours</dt>
          <dd className="stat-value">{formatNumber(clinicalHours)}</dd>
          <dd className="stat-note">Hands-on patient care</dd>
        </div>
      </dl>

      <section className="section" aria-labelledby="overview-mcat">
        <h2 id="overview-mcat">Acceptance Rate by MCAT Score</h2>
        <McatChart gpa={profile.gpa} mcat={profile.mcat} />
      </section>

      <section className="section" aria-labelledby="overview-medians">
        <h2 id="overview-medians">Schools by Typical MCAT</h2>
        <SchoolsByMcatChart mcat={profile.mcat} />
      </section>

      <section className="section" aria-labelledby="overview-schools">
        <h2 id="overview-schools">Schools by Your Estimated Odds</h2>
        <p className="section-note">
          All {ranked.length} U.S. MD and DO schools, grouped by your estimated odds, with the school where your odds are highest in each group.
          {!profile.mcat && " Until you have an MCAT score, this assumes you'd score right at each school's median."}
        </p>
        <OddsSplit buckets={buckets} total={ranked.length} />
        <div className="section-foot">
          <p>
            {starred === 0 ? 'No schools starred yet.' : `${starred} ${starred === 1 ? 'school' : 'schools'} starred.`}
          </p>
          <div className="foot-links">
            <MoreLink onClick={() => onNavigate('schools')}>Browse Schools</MoreLink>
            {starred > 0 && <MoreLink onClick={() => onNavigate('my-list')}>Compare Your List</MoreLink>}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="overview-next">
        <h2 id="overview-next">Coming Up</h2>
        {milestone && (
          <p className="milestone-callout">
            <span className="milestone-when">{describeWait(milestone.date)}</span>
            <strong className="milestone-title">{milestone.title}</strong>
            <span className="milestone-date">{milestone.when}, for a fall {startYear} start</span>
          </p>
        )}
        {nextTasks.length > 0 ? (
          <ol className="steps">
            {nextTasks.map((item) => (
              <li key={item.id}>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="section-body">Everything on your timeline is done.</p>
        )}
        <div className="section-foot">
          <MoreLink onClick={() => onNavigate('timeline')}>See the Full Timeline</MoreLink>
        </div>
      </section>
    </>
  );
}
