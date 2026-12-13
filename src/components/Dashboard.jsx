import { createElement, useMemo } from 'react';
import {
  Stethoscope, FlaskConical, BookOpen, Users, Award,
  TrendingUp, AlertCircle, CheckCircle2, ChevronRight,
  Activity, GraduationCap, Heart, BarChart2, Star,
} from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { computeApplicationScore, getRankedSchools } from '../utils/scoring';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';
import joleneHeadshot from '../images/jolene-headshot.jpg';
import pennStateLogo from '../images/penn-state-logo.png';
import { EvidenceNote, SourceLinks } from './Evidence';

const PAGE = { padding: '28px 32px', width: '100%' };
const CARD = { background: '#fff', border: '1px solid var(--border-light)', borderRadius: 10, padding: '20px 22px', boxShadow: '0 1px 3px rgba(15,30,50,0.07)' };

function StatCard({ label, value, sub, good, sourceIds, sourceNote }) {
  return (
    <div style={{ ...CARD, padding: '16px 18px' }}>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color: good === false ? 'var(--warning)' : 'var(--text-primary)', lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontSize: 11, color: good ? 'var(--success)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 3 }}>
        {good !== undefined && (good ? <CheckCircle2 size={10} /> : <AlertCircle size={10} />)}
        {sub}
      </div>
      {sourceNote && <div style={{ color: 'var(--text-disabled)', fontSize: 10.5, marginTop: 7 }}>{sourceNote}</div>}
      <SourceLinks ids={sourceIds} compact />
    </div>
  );
}

function ScoreRing({ score }) {
  const r = 52, circ = 2 * Math.PI * r;
  const color = score >= 80 ? 'var(--success)' : score >= 65 ? 'var(--blue-500)' : score >= 50 ? 'var(--warning)' : 'var(--error)';
  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="128" height="128" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="64" cy="64" r={r} fill="none" stroke="var(--bg-hover)" strokeWidth="9" />
        <circle cx="64" cy="64" r={r} fill="none" stroke={color} strokeWidth="9"
          strokeDasharray={circ} strokeDashoffset={circ - (score / 100) * circ}
          strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
      </svg>
      <div style={{ position: 'absolute', textAlign: 'center' }}>
        <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>{score}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>/100</div>
      </div>
    </div>
  );
}

const CLASS_CFG = {
  safety:   { label: 'Safety',  color: 'var(--success)', bg: 'rgba(15,138,104,0.06)',  border: 'rgba(15,138,104,0.2)',  Icon: CheckCircle2 },
  target:   { label: 'Target',  color: 'var(--blue-500)', bg: 'rgba(26,120,202,0.06)', border: 'rgba(26,120,202,0.2)',  Icon: GraduationCap },
  reach:    { label: 'Reach',   color: 'var(--warning)',  bg: 'rgba(168,96,16,0.06)',   border: 'rgba(168,96,16,0.2)',   Icon: TrendingUp },
};

export default function Dashboard() {
  const { profile } = useProfileStore();
  const { total, breakdown } = useMemo(() => computeApplicationScore(profile), [profile]);
  const ranked = useMemo(() => getRankedSchools(profile), [profile]);

  const safeties = ranked.filter(s => s.classification === 'safety');
  const targets  = ranked.filter(s => s.classification === 'target');
  const reaches  = ranked.filter(s => s.classification === 'reach');
  const shortlistedCount = (profile.schoolShortlist ?? []).length;

  const radarData = [
    { s: 'GPA',       v: Math.round(breakdown.gpa ?? 0) },
    { s: 'MCAT',      v: Math.round(breakdown.mcat ?? 0) },
    { s: 'Clinical',  v: Math.round(breakdown.clinical ?? 0) },
    { s: 'Research',  v: Math.round(breakdown.research ?? 0) },
    { s: 'Teaching',  v: Math.round(breakdown.teaching ?? 0) },
    { s: 'Leadership',v: Math.round(breakdown.leadership ?? 0) },
    { s: 'Volunteer', v: Math.round(breakdown.volunteering ?? 0) },
  ];

  const tips = [
    !profile.mcat && { Icon: AlertCircle, color: 'var(--warning)', bg: 'rgba(168,96,16,0.06)', border: 'rgba(168,96,16,0.18)', text: 'Schedule your MCAT — aim 511+ to unlock PA target schools. 515+ opens Top 25 doors.' },
    (profile.activities.publications ?? 0) === 0 && { Icon: FlaskConical, color: 'var(--green-500)', bg: 'rgba(20,140,112,0.06)', border: 'rgba(20,140,112,0.18)', text: 'Target a conference abstract from the Depression & Anxiety Lab — even a poster is a major differentiator.' },
    (profile.activities.shadowing_hours ?? 0) < 100 && { Icon: Stethoscope, color: 'var(--blue-500)', bg: 'rgba(26,120,202,0.06)', border: 'rgba(26,120,202,0.18)', text: 'Add pediatric-specific shadowing. Directly supports your stated specialty goal on your primary application.' },
    (profile.activities.research_hours ?? 0) < 300 && { Icon: BookOpen, color: 'var(--blue-400)', bg: 'rgba(68,152,217,0.06)', border: 'rgba(68,152,217,0.18)', text: 'Log your lab hours — you likely have more than you realize. 300+ hours is competitive; track sessions weekly.' },
    shortlistedCount < 15 && { Icon: Star, color: 'var(--warning)', bg: 'rgba(168,96,16,0.06)', border: 'rgba(168,96,16,0.18)', text: `Build the school shortlist toward 15-25 programs. You have ${shortlistedCount} saved so far.` },
    { Icon: Heart, color: 'var(--success)', bg: 'rgba(15,138,104,0.06)', border: 'rgba(15,138,104,0.18)', text: 'Your EMT clinical experience is exceptional. Maintain shifts through the application cycle.' },
  ].filter(Boolean);

  return (
    <div style={PAGE}>
      {/* Profile header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid var(--border-light)' }}>
        <img src={joleneHeadshot} alt="Jolene" style={{ width: 58, height: 58, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border-default)' }} />
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4, lineHeight: 1 }}>{profile.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <img src={pennStateLogo} alt="Penn State" style={{ height: 13 }} />
            <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{profile.major}</span>
            <span style={{ color: 'var(--border-default)' }}>·</span>
            <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{profile.year}</span>
            <span style={{ color: 'var(--border-default)' }}>·</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--green-500)', fontWeight: 500 }}>
              <Stethoscope size={11} /> Goal: {profile.targetSpecialty}
            </div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12, marginBottom: 20 }}>
        <StatCard label="Cumulative GPA" value={profile.gpa?.toFixed(2) ?? '—'} sub="Compared with national MD matriculants" good={profile.gpa >= 3.7} sourceIds={['aamc2025Enrollment']} />
        <StatCard label="Science GPA" value={profile.scienceGpa?.toFixed(2) ?? '—'} sub="Self-entered academic stat" good={profile.scienceGpa >= 3.6} sourceIds={['msar']} />
        <StatCard label="MCAT" value={profile.mcat ?? 'Not taken'} sub={profile.mcat ? (profile.mcat >= 515 ? 'Strong percentile range' : profile.mcat >= 510 ? 'Competitive range' : 'Below many MD medians') : 'Enter when ready'} good={profile.mcat ? profile.mcat >= 510 : undefined} sourceIds={['mcatPercentiles', 'aamc2025Enrollment']} />
        <StatCard label="Residence" value={profile.state} sub="Used for state preference modeling" good sourceIds={['aamcFacts2025', 'msar']} />
        <StatCard label="Shortlist" value={shortlistedCount} sub="Saved schools in profile" good={shortlistedCount >= 15} sourceIds={['msarReports', 'chooseDo']} />
      </div>

      {/* Score ring + radar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 20 }}>
        <div style={CARD}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Activity size={13} color="var(--blue-500)" /> Application Score
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <ScoreRing score={total} />
            <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', maxWidth: 260, lineHeight: 1.5 }}>
              {total >= 80 ? 'Outstanding — competitive at Top 25 programs.'
                : total >= 65 ? 'Strong applicant. MCAT + publication will unlock top-tier schools.'
                : 'Solid foundation. Score will jump significantly once MCAT is entered.'}
            </p>
            <SourceLinks ids={['aamcFacts2025', 'aamc2025Enrollment', 'competencies']} prefix="Score context" compact />
          </div>
        </div>
        <div style={CARD}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
            <BarChart2 size={13} color="var(--blue-500)" /> Activity Profile
          </div>
          <ResponsiveContainer width="100%" height={210}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="var(--border-light)" />
              <PolarAngleAxis dataKey="s" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: "'DM Sans', sans-serif" }} />
              <Radar dataKey="v" stroke="var(--blue-500)" fill="var(--blue-500)" fillOpacity={0.12} strokeWidth={1.5} />
              <Tooltip contentStyle={{ background: '#192334', border: 'none', borderRadius: 7, color: '#e2f0f9', fontSize: 12, fontFamily: "'DM Sans', sans-serif" }} formatter={v => [`${v}/100`]} />
            </RadarChart>
          </ResponsiveContainer>
          <SourceLinks ids={['competencies']} prefix="Activity framework" compact />
        </div>
      </div>

      {/* School buckets */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 20 }}>
        {[
          { ...CLASS_CFG.safety, count: safeties.length, schools: safeties.slice(0,3) },
          { ...CLASS_CFG.target, count: targets.length,  schools: targets.slice(0,3) },
          { ...CLASS_CFG.reach,  count: reaches.length,  schools: reaches.slice(0,3) },
        ].map(({ label, color, bg, border, Icon: BucketIcon, count, schools }) => (
          <div key={label} style={{ borderRadius: 10, border: `1px solid ${border}`, background: bg, padding: '16px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color, display: 'flex', alignItems: 'center', gap: 5 }}>
                {createElement(BucketIcon, { size: 13 })} {label}
              </span>
              <span style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-primary)' }}>{count}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {schools.map(s => (
                <div key={s.id} style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <ChevronRight size={10} style={{ flexShrink: 0 }} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {s.name.replace(' School of Medicine','').replace(' College of Medicine','').replace(' SOM','').replace(' COM','')}
                  </span>
                </div>
              ))}
              {count > 3 && <div style={{ fontSize: 11, color: 'var(--text-disabled)' }}>+{count - 3} more</div>}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: -12, marginBottom: 18 }}>
        <SourceLinks ids={['msar', 'chooseDo', 'aamcFacts2025']} prefix="School bucket context" compact />
      </div>

      {/* Application plan */}
      <div style={{ ...CARD, background: 'rgba(26,120,202,0.03)', border: '1px solid rgba(26,120,202,0.12)' }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
          <TrendingUp size={13} color="var(--blue-500)" /> Application Plan
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 10 }}>
          {tips.map(({ Icon: TipIcon, color, bg, border, text }, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 12px', background: bg, border: `1px solid ${border}`, borderRadius: 8 }}>
              {createElement(TipIcon, { size: 13, style: { color, flexShrink: 0, marginTop: 1 } })}
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{text}</p>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 10.5, color: 'var(--text-disabled)', lineHeight: 1.5, marginTop: 12 }}>
          School probabilities are planning estimates. Use them to shape a balanced list, not as admissions guarantees.
        </p>
        <SourceLinks ids={['msar', 'chooseDo', 'amcasDeadlines', 'competencies']} prefix="Plan sources" />
      </div>

      <div style={{ marginTop: 16 }}>
        <EvidenceNote sourceIds={['aamcFacts2025', 'msar', 'chooseDo']} tone="warning">
          User-entered GPA, MCAT, hours, and shortlist choices are stored in the profile. National context and school verification
          links are cited; model probabilities are planning estimates rather than admissions guarantees.
        </EvidenceNote>
      </div>
    </div>
  );
}
