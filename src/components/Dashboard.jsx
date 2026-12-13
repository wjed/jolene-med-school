import { useMemo } from 'react';
import { useProfileStore } from '../store/profileStore';
import { CLASSIFICATION_LABELS, computeApplicationScore, getRankedSchools } from '../utils/scoring';
import { getNextTasks } from '../data/applicationPlan';
import { describeStanding, specialtyText } from '../utils/summary';
import { describePercentile } from '../data/mcatPercentiles';
import pennStateLogo from '../images/penn-state-logo.png';

const ODDS_ORDER = ['safety', 'target', 'reach', 'longshot'];

function OddsSplit({ buckets, total }) {
  const summary = buckets.map((b) => `${b.label} ${b.count}`).join(', ');
  return (
    <>
      <div className="split-bar" role="img" aria-label={`Schools by your odds: ${summary}, out of ${total}.`}>
        {buckets.filter((b) => b.count > 0).map((b) => (
          <span key={b.id} className={`odds-${b.id}`} style={{ flexGrow: b.count }} title={`${b.label}: ${b.count}`} />
        ))}
      </div>
      <ul className="split-legend">
        {buckets.map((b) => (
          <li key={b.id} className={`odds-${b.id}`}>
            <span className="swatch-label"><span className="swatch" aria-hidden="true" />{b.label}</span>
            <span className="split-count">{b.count || 'None'}</span>
            {b.example && <span className="split-example">{b.example.name}</span>}
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Dashboard({ onNavigate }) {
  const profile = useProfileStore((state) => state.profile);
  const { total } = useMemo(() => computeApplicationScore(profile), [profile]);
  const ranked = useMemo(() => getRankedSchools(profile), [profile]);
  const nextTasks = useMemo(() => getNextTasks(profile), [profile]);
  const statement = useMemo(() => describeStanding(profile, total), [profile, total]);

  const buckets = ODDS_ORDER.map((id) => {
    const schools = ranked.filter((school) => school.classification === id);
    return { id, label: CLASSIFICATION_LABELS[id], count: schools.length, example: schools[0] };
  });
  const starred = (profile.schoolShortlist ?? []).length;
  const specialty = specialtyText(profile.targetSpecialty);
  const gpa = Number(profile.gpa) || 0;
  const scienceGpa = Number(profile.scienceGpa) || 0;

  return (
    <>
      <p className="intro-line">
        <img src={pennStateLogo} alt="" className="psu-mark" />
        <span>
          {profile.year} at {profile.school}, studying {profile.major}.
          {specialty && ` Hoping to go into ${specialty}.`}
        </span>
      </p>

      <h1 className="statement">{statement}</h1>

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
          <dd className="stat-note">{profile.mcat ? describePercentile(profile.mcat) : 'Add it on the Profile tab'}</dd>
        </div>
      </dl>

      <section className="section" aria-labelledby="overview-schools">
        <h2 id="overview-schools">Where your schools stand</h2>
        <p className="section-note">
          All {ranked.length} U.S. MD and DO schools, grouped by your estimated odds, with the school where your odds are best in each group.
          {!profile.mcat && " Until you have an MCAT score, this assumes you'd score right at each school's median."}
        </p>
        <OddsSplit buckets={buckets} total={ranked.length} />
        <p className="section-body">
          You've starred {starred} {starred === 1 ? 'school' : 'schools'}.{' '}
          {starred < 15 ? 'Aim for 15 to 25. ' : starred <= 25 ? "That's in the 15 to 25 range. " : "That's more than the usual 15 to 25. "}
          <button type="button" className="link-button" onClick={() => onNavigate('schools')}>Go to the school list</button>
        </p>
      </section>

      <section className="section" aria-labelledby="overview-next">
        <h2 id="overview-next">What to do next</h2>
        {nextTasks.length > 0 ? (
          <ol className="steps section-body">
            {nextTasks.map((item) => (
              <li key={item.id}>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="section-body">Everything on the checklist is done.</p>
        )}
        <p className="section-body">
          <button type="button" className="link-button" onClick={() => onNavigate('plan')}>See the whole checklist</button>
        </p>
      </section>
    </>
  );
}
