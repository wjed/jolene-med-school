import { createElement, useMemo } from 'react';
import {
  BookOpen, CalendarCheck2, CheckCircle2, Circle, ClipboardCheck, Compass,
  FileText, GraduationCap, ShieldCheck, Target, TrendingUp,
} from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { computeApplicationScore, getRankedSchools } from '../utils/scoring';
import { getApplicationTasks, getCompetencyCoverage, getPlanProgress } from '../data/applicationPlan';
import { EvidenceNote, SourceLinks } from './Evidence';

const CARD = { background: '#fff', border: '1px solid var(--border-light)', borderRadius: 10, padding: '18px 20px', boxShadow: '0 1px 3px rgba(15,30,50,0.06)' };

const PHASE_ICONS = {
  Now: Target,
  Next: ClipboardCheck,
  Later: CalendarCheck2,
};

const STATUS_CFG = {
  strong: { label: 'Strong', color: 'var(--success)', bg: 'rgba(15,138,104,0.08)' },
  developing: { label: 'Developing', color: 'var(--blue-500)', bg: 'rgba(26,120,202,0.08)' },
  gap: { label: 'Gap', color: 'var(--warning)', bg: 'rgba(168,96,16,0.08)' },
};

function Metric({ label, value, detail, Icon, sourceIds }) {
  return (
    <div style={CARD}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: 11, marginBottom: 5 }}>
        {createElement(Icon, { size: 13, color: 'var(--blue-500)' })}
        {label}
      </div>
      <div style={{ color: 'var(--text-primary)', fontSize: 28, fontWeight: 800, lineHeight: 1.1 }}>{value}</div>
      <div style={{ color: 'var(--text-muted)', fontSize: 11, marginTop: 4 }}>{detail}</div>
      <SourceLinks ids={sourceIds} compact />
    </div>
  );
}

function TaskCard({ task, done, onToggle }) {
  const Icon = done ? CheckCircle2 : Circle;

  return (
    <article
      style={{
        display: 'block',
        width: '100%',
        textAlign: 'left',
        background: done ? 'rgba(15,138,104,0.06)' : 'var(--bg-raised)',
        border: `1px solid ${done ? 'rgba(15,138,104,0.22)' : 'var(--border-light)'}`,
        borderRadius: 8,
        padding: '12px 13px',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={done}
          title={done ? 'Mark incomplete' : 'Mark complete'}
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 0, padding: 0, cursor: 'pointer', marginTop: 1, flexShrink: 0 }}
        >
          <Icon size={16} color={done ? 'var(--success)' : 'var(--text-disabled)'} />
        </button>
        <div style={{ minWidth: 0 }}>
          <div style={{ color: 'var(--text-primary)', fontSize: 13, fontWeight: 700, lineHeight: 1.3 }}>{task.title}</div>
          <p style={{ color: 'var(--text-muted)', fontSize: 12, lineHeight: 1.55, marginTop: 4 }}>{task.detail}</p>
          <div style={{ color: done ? 'var(--success)' : 'var(--blue-500)', fontSize: 11, fontWeight: 700, marginTop: 6 }}>
            Target: {task.target}
          </div>
          <SourceLinks ids={task.sourceIds} compact />
        </div>
      </div>
    </article>
  );
}

function PhaseColumn({ phase, tasks, taskStatus, onToggle }) {
  const Icon = PHASE_ICONS[phase] ?? Target;

  return (
    <section style={CARD}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 12 }}>
        <Icon size={14} color="var(--blue-500)" />
        <h2 style={{ color: 'var(--text-primary)', fontSize: 14, fontWeight: 800 }}>{phase}</h2>
        <span style={{ color: 'var(--text-disabled)', fontSize: 11, marginLeft: 'auto' }}>{tasks.length} tasks</span>
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            done={task.autoComplete || Boolean(taskStatus[task.id])}
            onToggle={() => onToggle(task.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default function ApplicationPlan() {
  const { profile, toggleTaskStatus } = useProfileStore();
  const score = useMemo(() => computeApplicationScore(profile).total, [profile]);
  const ranked = useMemo(() => getRankedSchools(profile), [profile]);
  const tasks = useMemo(() => getApplicationTasks(profile), [profile]);
  const progress = useMemo(() => getPlanProgress(profile, profile.taskStatus), [profile]);
  const competencies = useMemo(() => getCompetencyCoverage(profile), [profile]);

  const reachable = ranked.filter((school) => school.classification !== 'longshot').length;
  const shortlistCount = (profile.schoolShortlist ?? []).length;
  const phases = ['Now', 'Next', 'Later'];
  const strongCompetencies = competencies.filter((competency) => competency.status === 'strong').length;

  return (
    <div style={{ padding: '28px 32px', width: '100%' }}>
      <div className="page-header">
        <div>
          <div className="eyebrow">Application command center</div>
          <h1>
            <Compass size={18} color="var(--blue-500)" /> Application Plan
          </h1>
          <p>
            A source-backed checklist for turning Jolene's profile into an application strategy, not just a score.
          </p>
        </div>
        <div className="page-actions">
          <span className="badge badge-success">{progress.percent}% plan complete</span>
          <span className="badge badge-blue">{strongCompetencies}/{competencies.length} competencies strong</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 16 }}>
        <Metric label="Application score" value={`${score}/100`} detail="Internal planning score" Icon={TrendingUp} sourceIds={['aamcFacts2025', 'aamc2025Enrollment']} />
        <Metric label="Reachable schools" value={reachable} detail="Safety, target, or reach by model" Icon={GraduationCap} sourceIds={['msar', 'chooseDo']} />
        <Metric label="Shortlist" value={shortlistCount} detail="Starred schools saved to profile" Icon={Target} sourceIds={['msarReports', 'chooseDo']} />
        <Metric label="Checklist" value={`${progress.completed}/${progress.total}`} detail="Auto-complete plus manual progress" Icon={ClipboardCheck} sourceIds={['amcasDeadlines', 'competencies']} />
      </div>

      <div style={{ marginBottom: 16 }}>
        <EvidenceNote sourceIds={['msarReports', 'msar', 'chooseDo', 'amcasDeadlines']} tone="warning">
          The app can organize the work, but final school decisions should be checked against MSAR, Choose DO, AMCAS deadlines,
          and each school's official page before she applies.
        </EvidenceNote>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14, marginBottom: 16 }}>
        {phases.map((phase) => (
          <PhaseColumn
            key={phase}
            phase={phase}
            tasks={tasks.filter((task) => task.phase === phase)}
            taskStatus={profile.taskStatus ?? {}}
            onToggle={toggleTaskStatus}
          />
        ))}
      </div>

      <section style={{ ...CARD, marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 12 }}>
          <ShieldCheck size={15} color="var(--green-500)" />
          <h2 style={{ color: 'var(--text-primary)', fontSize: 15, fontWeight: 800 }}>AAMC Competency Coverage</h2>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: 12, lineHeight: 1.6, marginBottom: 13 }}>
          This maps her experiences to the AAMC competency framework so essays and interviews can prove readiness with evidence.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 9 }}>
          {competencies.map((competency) => {
            const cfg = STATUS_CFG[competency.status];
            return (
              <article key={competency.id} style={{ border: '1px solid var(--border-light)', background: 'var(--bg-raised)', borderRadius: 8, padding: '11px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 5 }}>
                  <span style={{ color: cfg.color, background: cfg.bg, borderRadius: 4, padding: '1px 6px', fontSize: 10, fontWeight: 800 }}>{cfg.label}</span>
                  <span style={{ color: 'var(--text-disabled)', fontSize: 10 }}>{competency.group}</span>
                </div>
                <h3 style={{ color: 'var(--text-primary)', fontSize: 13, fontWeight: 800, marginBottom: 4 }}>{competency.label}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 11.5, lineHeight: 1.55 }}>{competency.description}</p>
              </article>
            );
          })}
        </div>
        <SourceLinks ids={['competencies']} prefix="Framework" />
      </section>

      <section style={CARD}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
          <FileText size={15} color="var(--blue-500)" />
          <h2 style={{ color: 'var(--text-primary)', fontSize: 15, fontWeight: 800 }}>How To Use This</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          {[
            ['Weekly', 'Update hours, shortlist schools, and mark checklist items when something actually happens.'],
            ['Monthly', 'Review the competency grid and write one evidence note from EMT, research, teaching, or service.'],
            ['Before applying', 'Verify each shortlisted school in MSAR, Choose DO, and the school website before paying fees.'],
          ].map(([cadence, detail]) => (
            <div key={cadence} style={{ border: '1px solid var(--border-light)', borderRadius: 8, background: 'var(--bg-raised)', padding: '12px' }}>
              <div style={{ color: 'var(--blue-500)', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', marginBottom: 4 }}>{cadence}</div>
              <p style={{ color: 'var(--text-muted)', fontSize: 12, lineHeight: 1.55 }}>{detail}</p>
            </div>
          ))}
        </div>
        <SourceLinks ids={['amcasProgram', 'amcasDeadlines', 'msarReports']} prefix="Process sources" />
      </section>
    </div>
  );
}
