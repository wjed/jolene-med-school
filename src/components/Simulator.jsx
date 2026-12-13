import { createElement, useState, useMemo } from 'react';
import {
  FlaskConical, Stethoscope, BookOpen, Heart, Users, Eye, FileText, Award,
  TrendingUp, TrendingDown, Minus, ChevronUp, ChevronDown,
} from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { ACTIVITY_CATEGORIES } from '../data/activities';
import { computeApplicationScore, computeStatImpact, getRankedSchools } from '../utils/scoring';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { EvidenceNote, SourceLinks } from './Evidence';

const MCAT_OPTIONS = [505, 508, 510, 511, 512, 513, 514, 515, 516, 517, 518, 519, 520, 521, 522, 523];

const ACTIVITY_ICONS = {
  clinical_hours: Stethoscope, research_hours: FlaskConical, volunteering_hours: Heart,
  shadowing_hours: Eye, leadership: Users, teaching: BookOpen, publications: FileText, awards: Award,
};

const CARD = { background: '#fff', border: '1px solid var(--border-light)', borderRadius: 10, padding: '20px 22px', marginBottom: 16, boxShadow: '0 1px 3px rgba(15,30,50,0.06)' };

function DeltaChip({ delta }) {
  if (delta === 0) return <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 2 }}><Minus size={10} /> no change</span>;
  const pos = delta > 0;
  return (
    <span style={{ fontSize: 12, fontWeight: 600, color: pos ? 'var(--success)' : 'var(--error)', display: 'flex', alignItems: 'center', gap: 2 }}>
      {pos ? <ChevronUp size={12} /> : <ChevronDown size={12} />}{pos ? '+' : ''}{delta} pts
    </span>
  );
}

export default function Simulator() {
  const { profile } = useProfileStore();
  const [tab, setTab] = useState('activities');
  const [hypoActivities, setHypoActivities] = useState({ ...profile.activities });
  const [hypoMcat, setHypoMcat] = useState(profile.mcat ?? 511);
  const [hypoGpa, setHypoGpa] = useState(profile.gpa ?? 3.80);

  const realScore = useMemo(() => computeApplicationScore(profile).total, [profile]);
  const hypoProfile = useMemo(() => ({
    ...profile,
    mcat: tab === 'mcat' ? hypoMcat : profile.mcat,
    gpa: tab === 'gpa' ? hypoGpa : profile.gpa,
    activities: tab === 'activities' ? hypoActivities : profile.activities,
  }), [profile, hypoActivities, hypoMcat, hypoGpa, tab]);

  const hypoScore = useMemo(() => computeApplicationScore(hypoProfile).total, [hypoProfile]);
  const delta = hypoScore - realScore;

  const realSchools = useMemo(() => getRankedSchools(profile), [profile]);
  const hypoSchools = useMemo(() => getRankedSchools(hypoProfile), [hypoProfile]);

  const changedSchools = useMemo(() => hypoSchools
    .map(s => ({ ...s, realClass: realSchools.find(r => r.id === s.id)?.classification }))
    .filter(s => s.classification !== s.realClass)
    .slice(0, 10), [hypoSchools, realSchools]);

  const barData = ACTIVITY_CATEGORIES.map(cat => ({
    name: cat.label.split(' ')[0],
    current: profile.activities[cat.id] ?? 0,
    projected: hypoActivities[cat.id] ?? 0,
    color: cat.color,
  }));

  const tabs = [
    { id: 'activities', label: 'Activities', Icon: Stethoscope },
    { id: 'mcat',       label: 'MCAT',       Icon: FlaskConical },
    { id: 'gpa',        label: 'GPA',        Icon: TrendingUp },
  ];

  return (
    <div style={{ padding: '28px 32px', width: '100%' }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
          <FlaskConical size={18} color="var(--blue-500)" /> What-If Simulator
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Adjust projected stats to see how your score and school list change.</p>
      </div>

      {/* Score banner */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10, marginBottom: 20 }}>
        {[
          { label: 'Current Score',   value: realScore,  color: 'var(--text-primary)', bg: '#fff',                                border: 'var(--border-light)' },
          { label: 'Change',          value: `${delta > 0 ? '+' : ''}${delta}`,
            color: delta > 0 ? 'var(--success)' : delta < 0 ? 'var(--error)' : 'var(--text-muted)',
            border: delta > 0 ? 'rgba(15,138,104,0.3)' : delta < 0 ? 'rgba(184,50,40,0.3)' : 'var(--border-light)',
            bg: delta > 0 ? 'rgba(15,138,104,0.06)' : delta < 0 ? 'rgba(184,50,40,0.06)' : '#fff' },
          { label: 'Projected Score', value: hypoScore,  color: 'var(--text-primary)', bg: '#fff',                                border: 'var(--border-light)' },
        ].map(({ label, value, color, border, bg }) => (
          <div key={label} style={{ background: bg, border: `1px solid ${border}`, borderRadius: 9, padding: '16px 18px', textAlign: 'center', boxShadow: '0 1px 3px rgba(15,30,50,0.06)' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 16 }}>
        <EvidenceNote sourceIds={['aamcFacts2025', 'mcatPercentiles', 'msar', 'chooseDo']} tone="warning">
          Simulator outputs are model estimates based on the profile. Use the deltas to decide what to work on, then verify final
          school fit with official MD/DO sources.
        </EvidenceNote>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 16, borderBottom: '1px solid var(--border-light)', paddingBottom: 0 }}>
        {tabs.map(({ id, label, Icon: TabIcon }) => (
          <button key={id} onClick={() => setTab(id)}
            style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '8px 14px', fontSize: 13, fontWeight: tab === id ? 600 : 400, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", background: 'none', border: 'none', borderBottom: `2px solid ${tab === id ? 'var(--blue-500)' : 'transparent'}`, color: tab === id ? 'var(--text-primary)' : 'var(--text-muted)', marginBottom: -1 }}>
            {createElement(TabIcon, { size: 13 })} {label}
          </button>
        ))}
      </div>

      {/* Tab: Activities */}
      {tab === 'activities' && (
        <div style={CARD}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16 }}>Adjust Projected Hours</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {ACTIVITY_CATEGORIES.map(cat => {
              const Icon = ACTIVITY_ICONS[cat.id] ?? Award;
              const current = profile.activities[cat.id] ?? 0;
              const projected = hypoActivities[cat.id] ?? 0;
              return (
                <div key={cat.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', alignItems: 'center', gap: 14 }}>
                  <div>
                    <div style={{ fontSize: 13, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 7, marginBottom: 1 }}>
                      <Icon size={13} style={{ color: 'var(--text-muted)' }} /> {cat.label}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-disabled)' }}>{cat.description}</div>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'right' }}>
                    Now: <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{current}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Target:</span>
                    <input type="number" min={0} value={projected}
                      onChange={e => setHypoActivities(a => ({ ...a, [cat.id]: Math.max(0, Number(e.target.value)) }))}
                      className="field-input"
                      style={{ width: 80, textAlign: 'right' }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ height: 160, marginTop: 20 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} barCategoryGap="35%">
                <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: "'DM Sans', sans-serif" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: "'DM Sans', sans-serif" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#192334', border: 'none', borderRadius: 7, color: '#e2f0f9', fontSize: 11, fontFamily: "'DM Sans', sans-serif" }} />
                <Bar dataKey="current" name="Current" fill="var(--border-default)" radius={[3,3,0,0]} />
                <Bar dataKey="projected" name="Projected" radius={[3,3,0,0]}>
                  {barData.map((entry, i) => <Cell key={i} fill={ACTIVITY_CATEGORIES[i].color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <SourceLinks ids={['competencies', 'aamc2025Enrollment']} prefix="Activity context" />
        </div>
      )}

      {/* Tab: MCAT */}
      {tab === 'mcat' && (
        <div style={CARD}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16 }}>Simulate MCAT Score</div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Projected MCAT</span>
              <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>{hypoMcat}</span>
            </div>
            <input type="range" min="500" max="528" step="1" value={hypoMcat}
              onChange={e => setHypoMcat(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--blue-500)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-disabled)', marginTop: 4 }}>
              <span>500 (25th)</span><span>510 (50th)</span><span>515 (76th)</span><span>520 (91st)</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(92px, 1fr))', gap: 8 }}>
            {MCAT_OPTIONS.map(score => {
              const impact = computeStatImpact(profile, 'mcat', score);
              const active = hypoMcat === score;
              return (
                <button key={score} onClick={() => setHypoMcat(score)}
                  style={{ padding: '10px 8px', borderRadius: 8, border: `1px solid ${active ? 'var(--blue-500)' : 'var(--border-light)'}`, background: active ? 'rgba(26,120,202,0.08)' : 'var(--bg-raised)', cursor: 'pointer', textAlign: 'left', fontFamily: "'DM Sans', sans-serif" }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{score}</div>
                  <DeltaChip delta={impact.delta} />
                  {impact.newSchoolsUnlocked > 0 && <div style={{ fontSize: 10, color: 'var(--success)', marginTop: 2 }}>+{impact.newSchoolsUnlocked} schools</div>}
                </button>
              );
            })}
          </div>
          <SourceLinks ids={['mcatPercentiles', 'aamc2025Enrollment']} prefix="MCAT context" />
        </div>
      )}

      {/* Tab: GPA */}
      {tab === 'gpa' && (
        <div style={CARD}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16 }}>Simulate GPA Trajectory</div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Projected Cumulative GPA</span>
              <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>{hypoGpa.toFixed(2)}</span>
            </div>
            <input type="range" min="3.0" max="4.0" step="0.01" value={hypoGpa}
              onChange={e => setHypoGpa(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--blue-500)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-disabled)', marginTop: 4 }}>
              <span>3.0</span><span>3.5</span><span>3.7</span><span>4.0</span>
            </div>
          </div>
          <div style={{ background: 'var(--bg-raised)', borderRadius: 8, padding: '14px 16px', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            <div>Current GPA: <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{profile.gpa.toFixed(2)}</span></div>
            <div>Projected GPA: <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{hypoGpa.toFixed(2)}</span></div>
            {hypoGpa > profile.gpa && (
              <div style={{ color: 'var(--success)', fontSize: 12, marginTop: 6 }}>
                A +{(hypoGpa - profile.gpa).toFixed(2)} GPA increase adds <strong>{delta}</strong> pts to your application score.
              </div>
            )}
          </div>
          <SourceLinks ids={['aamcFacts2025', 'msar']} prefix="GPA context" />
        </div>
      )}

      {/* Changed schools */}
      {changedSchools.length > 0 && (
        <div style={CARD}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={14} color="var(--success)" />
            Schools That Change Category
            {changedSchools.filter(s => ['safety','target'].includes(s.classification) && !['safety','target'].includes(s.realClass)).length > 0 && (
              <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 4, background: 'rgba(15,138,104,0.1)', color: 'var(--success)', border: '1px solid rgba(15,138,104,0.25)', marginLeft: 4 }}>
                {changedSchools.filter(s => ['safety','target'].includes(s.classification) && !['safety','target'].includes(s.realClass)).length} upgrades
              </span>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {changedSchools.map(s => {
              const clsOrder = { longshot: 0, reach: 1, target: 2, safety: 3 };
              const improved = (clsOrder[s.classification] ?? 0) > (clsOrder[s.realClass] ?? 0);
              return (
                <div key={s.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid var(--border-light)' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s.name.replace(' School of Medicine','').replace(' College of Medicine','').replace(' SOM','').replace(' COM','')}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                    <span style={{ color: 'var(--text-muted)', textTransform: 'capitalize' }}>{s.realClass}</span>
                    {improved ? <TrendingUp size={13} color="var(--success)" /> : <TrendingDown size={13} color="var(--error)" />}
                    <span style={{ color: improved ? 'var(--success)' : 'var(--error)', fontWeight: 600, textTransform: 'capitalize' }}>{s.classification}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <SourceLinks ids={['msar', 'chooseDo']} prefix="School classification context" />
        </div>
      )}
    </div>
  );
}
