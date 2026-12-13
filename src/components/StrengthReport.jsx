import { createElement, useMemo } from 'react';
import {
  BarChart2, Stethoscope, FlaskConical, BookOpen, Heart, Users, Eye, FileText, Award,
  TrendingUp, CheckCircle2, Circle,
} from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { computeApplicationScore, getRankedSchools } from '../utils/scoring';
import { ACTIVITY_CATEGORIES } from '../data/activities';
import { EvidenceNote, SourceLinks } from './Evidence';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, Cell, LineChart, Line, CartesianGrid, Legend,
} from 'recharts';

const MCAT_MILESTONES = [
  { score: 505, pct: '25th', label: 'DO programs' },
  { score: 508, pct: '40th', label: 'Regional MD' },
  { score: 511, pct: '58th', label: 'Mid-tier MD' },
  { score: 515, pct: '76th', label: 'Strong programs' },
  { score: 518, pct: '87th', label: 'Top 25 schools' },
  { score: 522, pct: '97th', label: 'Elite programs' },
];

const ACTIVITY_ICONS = {
  clinical_hours: Stethoscope, research_hours: FlaskConical, volunteering_hours: Heart,
  shadowing_hours: Eye, leadership: Users, teaching: BookOpen, publications: FileText, awards: Award,
};

const S = {
  page: { padding: '28px 32px', width: '100%' },
  card: { background: 'var(--navy-850)', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: '20px 22px', marginBottom: 16 },
  h2: { fontSize: 13, fontWeight: 600, color: 'var(--text-100)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 7 },
};

function StrengthBar({ label, score, color, explanation, Icon: StrengthIcon }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--text-200)' }}>
          {createElement(StrengthIcon, { size: 13, style: { color: 'var(--text-300)' } })} {label}
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color }}>{Math.round(score)}<span style={{ fontSize: 11, color: 'var(--text-400)', fontWeight: 400 }}>/100</span></span>
      </div>
      <div style={{ height: 5, background: 'var(--navy-700)', borderRadius: 3, overflow: 'hidden', marginBottom: 4 }}>
        <div style={{ height: '100%', width: `${score}%`, background: color, borderRadius: 3, transition: 'width 0.7s ease' }} />
      </div>
      <p style={{ fontSize: 11, color: 'var(--text-400)' }}>{explanation}</p>
    </div>
  );
}

export default function StrengthReport() {
  const { profile } = useProfileStore();
  const { total, breakdown } = useMemo(() => computeApplicationScore(profile), [profile]);
  const ranked = useMemo(() => getRankedSchools(profile), [profile]);

  const gpaTrajectory = useMemo(() => Array.from({ length: 7 }, (_, i) => {
    const gpa = Math.min(4.0, profile.gpa + i * 0.02);
    const { total: s } = computeApplicationScore({ ...profile, gpa });
    return { label: `+${i}s`, gpa: gpa.toFixed(2), score: s };
  }), [profile]);

  const catScores = ACTIVITY_CATEGORIES.map(cat => {
    const key = cat.id.replace('_hours','');
    return { ...cat, score: Math.round(breakdown[key] ?? 0), Icon: ACTIVITY_ICONS[cat.id] ?? Award };
  });

  const radarData = [
    { s: 'GPA', v: Math.round(breakdown.gpa ?? 0) },
    { s: 'MCAT', v: Math.round(breakdown.mcat ?? 0) },
    { s: 'Clinical', v: Math.round(breakdown.clinical ?? 0) },
    { s: 'Research', v: Math.round(breakdown.research ?? 0) },
    { s: 'Teaching', v: Math.round(breakdown.teaching ?? 0) },
    { s: 'Leadership', v: Math.round(breakdown.leadership ?? 0) },
    { s: 'Volunteer', v: Math.round(breakdown.volunteering ?? 0) },
    { s: 'Shadowing', v: Math.round(breakdown.shadowing ?? 0) },
  ];

  const topSchools = ranked.filter(s => s.classification !== 'longshot').slice(0, 5);
  const gradeColor = total >= 80 ? '#0c9e72' : total >= 65 ? 'var(--blue-400)' : total >= 50 ? 'var(--amber-500)' : 'var(--red-500)';
  const gradeLabel = total >= 80 ? 'Outstanding' : total >= 65 ? 'Strong Applicant' : total >= 50 ? 'Developing' : 'Early Stage';

  return (
    <div style={S.page}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-100)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
          <BarChart2 size={18} color="var(--blue-400)" /> Strength Report
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text-300)' }}>A full analysis of every dimension of {profile.name.split(' ')[0]}'s application.</p>
      </div>

      {/* Overall */}
      <div style={{ borderRadius: 10, border: `1px solid rgba(${total >= 65 ? '26,120,204' : '196,122,16'},0.3)`, background: `rgba(${total >= 65 ? '26,120,204' : '196,122,16'},0.06)`, padding: '24px', textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 56, fontWeight: 800, color: gradeColor, lineHeight: 1 }}>{total}<span style={{ fontSize: 22, color: 'var(--text-400)', fontWeight: 400 }}>/100</span></div>
        <div style={{ fontSize: 16, fontWeight: 600, color: gradeColor, margin: '6px 0 8px' }}>{gradeLabel}</div>
        <p style={{ fontSize: 12, color: 'var(--text-300)', maxWidth: 500, margin: '0 auto', lineHeight: 1.6 }}>
          {total >= 80 ? "Competitive at Top 25 programs. Your clinical, research, and teaching background are exceptional differentiators."
            : total >= 65 ? "Solid foundation. Competitive at mid-tier to strong programs. MCAT and a publication will open Top 25 doors."
            : "Great activities already — your score will jump significantly once MCAT is entered. A 511+ transforms your entire school list."}
        </p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <SourceLinks ids={['aamcFacts2025', 'aamc2025Enrollment', 'competencies']} prefix="Score context" compact />
        </div>
      </div>

      {/* Radar + bar side by side */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 16 }}>
        <div style={S.card}>
          <div style={S.h2}><TrendingUp size={14} color="var(--blue-400)" /> Profile Shape</div>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="var(--border-default)" />
              <PolarAngleAxis dataKey="s" tick={{ fill: 'var(--text-300)', fontSize: 10, fontFamily: "'DM Sans', sans-serif" }} />
              <Radar dataKey="v" stroke="var(--blue-400)" fill="var(--blue-500)" fillOpacity={0.18} strokeWidth={1.5} />
              <Tooltip contentStyle={{ background: 'var(--navy-800)', border: '1px solid var(--border-default)', borderRadius: 7, color: 'var(--text-100)', fontSize: 11, fontFamily: "'DM Sans', sans-serif" }} formatter={v => [`${v}/100`]} />
            </RadarChart>
          </ResponsiveContainer>
          <SourceLinks ids={['competencies']} prefix="Framework" compact />
        </div>
        <div style={S.card}>
          <div style={S.h2}><BarChart2 size={14} color="var(--blue-400)" /> Category Scores</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={catScores} layout="vertical" margin={{ left: 70 }}>
              <XAxis type="number" domain={[0,100]} tick={{ fill: 'var(--text-400)', fontSize: 10, fontFamily: "'DM Sans', sans-serif" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="label" tick={{ fill: 'var(--text-300)', fontSize: 10, fontFamily: "'DM Sans', sans-serif" }} width={68} axisLine={false} tickLine={false} tickFormatter={v => v.split(' ')[0]} />
              <Tooltip contentStyle={{ background: 'var(--navy-800)', border: '1px solid var(--border-default)', borderRadius: 7, color: 'var(--text-100)', fontSize: 11, fontFamily: "'DM Sans', sans-serif" }} formatter={(v, n, p) => [`${v}/100`, p.payload.label]} />
              <Bar dataKey="score" radius={[0,3,3,0]}>
                {catScores.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <SourceLinks ids={['competencies', 'aamcFacts2025']} prefix="Score context" compact />
        </div>
      </div>

      {/* Activity detail bars */}
      <div style={S.card}>
        <div style={S.h2}><Stethoscope size={14} color="var(--teal-400)" /> Activity Breakdown</div>
        {catScores.map(cat => (
          <StrengthBar key={cat.id} label={cat.label} score={cat.score} color={cat.color} explanation={cat.explanation} Icon={cat.Icon} />
        ))}
        <SourceLinks ids={['competencies', 'aamc2025Enrollment']} prefix="Activity context" />
      </div>

      {/* MCAT milestones */}
      <div style={S.card}>
        <div style={S.h2}><FlaskConical size={14} color="var(--blue-400)" /> MCAT Milestones</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
          {MCAT_MILESTONES.map(m => {
            const achieved = profile.mcat && profile.mcat >= m.score;
            return (
              <div key={m.score} style={{ padding: '12px 14px', borderRadius: 8, border: `1px solid ${achieved ? 'rgba(12,158,114,0.3)' : 'var(--border-subtle)'}`, background: achieved ? 'rgba(12,158,114,0.07)' : 'var(--navy-900)' }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: achieved ? '#0c9e72' : 'var(--text-100)', marginBottom: 2 }}>{m.score}</div>
                <div style={{ fontSize: 10, color: 'var(--text-400)', marginBottom: 3 }}>{m.pct} percentile</div>
                <div style={{ fontSize: 11, color: achieved ? '#0c9e72' : 'var(--text-300)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  {achieved ? <CheckCircle2 size={11} /> : <Circle size={11} />} {m.label}
                </div>
              </div>
            );
          })}
        </div>
        {!profile.mcat && (
          <div style={{ marginTop: 12, padding: '10px 12px', background: 'rgba(196,122,16,0.07)', border: '1px solid rgba(196,122,16,0.2)', borderRadius: 7, fontSize: 12, color: 'var(--amber-500)' }}>
            Target <strong>511+</strong> to make Penn State COM, Jefferson, and Temple safeties. Scoring <strong>515+</strong> opens Georgetown and Pitt as targets.
          </div>
        )}
        <SourceLinks ids={['mcatPercentiles', 'aamc2025Enrollment']} prefix="MCAT context" />
      </div>

      {/* GPA trajectory */}
      <div style={S.card}>
        <div style={S.h2}><TrendingUp size={14} color="var(--blue-400)" /> GPA Score Impact (Semester Projection)</div>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={gpaTrajectory}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
            <XAxis dataKey="label" tick={{ fill: 'var(--text-400)', fontSize: 10, fontFamily: "'DM Sans', sans-serif" }} axisLine={false} />
            <YAxis yAxisId="l" domain={[50, 100]} tick={{ fill: 'var(--text-400)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="r" orientation="right" domain={[profile.gpa - 0.05, 4.0]} tick={{ fill: 'var(--text-400)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: 'var(--navy-800)', border: '1px solid var(--border-default)', borderRadius: 7, color: 'var(--text-100)', fontSize: 11, fontFamily: "'DM Sans', sans-serif" }} />
            <Legend wrapperStyle={{ fontSize: 11, fontFamily: "'DM Sans', sans-serif", color: 'var(--text-300)' }} />
            <Line yAxisId="l" dataKey="score" stroke="var(--blue-400)" strokeWidth={2} dot={{ fill: 'var(--blue-400)', r: 3 }} name="App Score" />
            <Line yAxisId="r" dataKey="gpa" stroke="var(--teal-400)" strokeWidth={2} dot={{ fill: 'var(--teal-400)', r: 3 }} name="GPA" />
          </LineChart>
        </ResponsiveContainer>
        <SourceLinks ids={['aamcFacts2025', 'msar']} prefix="GPA context" />
      </div>

      {/* Top reachable schools */}
      <div style={S.card}>
        <div style={S.h2}><Award size={14} color="var(--blue-400)" /> Top Reachable Schools</div>
        {topSchools.map(s => (
          <div key={s.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid var(--border-subtle)' }}>
            <div>
              <div style={{ fontSize: 13, color: 'var(--text-200)', marginBottom: 2 }}>{s.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-400)' }}>{s.state} · GPA {s.gpa} · MCAT {s.mcat}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-100)' }}>~{s.probability.toFixed(0)}%</div>
              <div style={{ fontSize: 11, textTransform: 'capitalize', color: s.classification === 'safety' ? '#0c9e72' : s.classification === 'target' ? 'var(--blue-400)' : 'var(--amber-500)' }}>{s.classification}</div>
            </div>
          </div>
        ))}
        <SourceLinks ids={['msar', 'chooseDo']} prefix="Verify school stats" />
      </div>

      <EvidenceNote sourceIds={['msar', 'chooseDo', 'amcasDeadlines']} tone="warning">
        The report is strongest as a planning dashboard. Final GPA/MCAT medians, deadlines, letter rules, and residency policies
        should be verified against official school sources before submission.
      </EvidenceNote>
    </div>
  );
}
