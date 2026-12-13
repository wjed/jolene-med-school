import { createElement, useMemo, useState } from 'react';
import { AlertTriangle, BarChart2, BookOpen, Brain, CheckCircle2, Database, Search, Stethoscope } from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { MED_SCHOOL_SOURCE_INFO } from '../data/medSchools';
import { getRankedSchools } from '../utils/scoring';
import { getAdvisorTopics, getPriorityActions, getSchoolGuidance } from '../utils/guidance';
import { EvidenceNote, SourceLinks } from './Evidence';

const TOPIC_ICONS = {
  strategy: Brain,
  mcat: BookOpen,
  pediatrics: Stethoscope,
  'pa-schools': Search,
  data: Database,
};

function TopicCard({ topic, active, onClick }) {
  const Icon = TOPIC_ICONS[topic.id] ?? Brain;
  return (
    <button className={`guided-topic ${active ? 'active' : ''}`} onClick={onClick}>
      {createElement(Icon, { size: 15 })}
      <span>
        <strong>{topic.title}</strong>
        <small>{topic.eyebrow}</small>
      </span>
    </button>
  );
}

export default function AIAdvisor() {
  const { profile } = useProfileStore();
  const [activeTopic, setActiveTopic] = useState('strategy');
  const [selectedSchoolId, setSelectedSchoolId] = useState(null);

  const topics = useMemo(() => getAdvisorTopics(profile), [profile]);
  const ranked = useMemo(() => getRankedSchools(profile), [profile]);
  const shortlisted = useMemo(() => new Set(profile.schoolShortlist ?? []), [profile.schoolShortlist]);
  const schoolOptions = useMemo(() => {
    const saved = ranked.filter((school) => shortlisted.has(school.id));
    const rest = ranked.filter((school) => !shortlisted.has(school.id));
    return saved.length ? [...saved, ...rest] : ranked;
  }, [ranked, shortlisted]);
  const priorityActions = useMemo(() => getPriorityActions(profile), [profile]);
  const selectedTopic = topics.find((topic) => topic.id === activeTopic) ?? topics[0];
  const selectedSchool = schoolOptions.find((school) => school.id === selectedSchoolId) ?? schoolOptions[0];
  const schoolGuidance = selectedSchool ? getSchoolGuidance(profile, selectedSchool) : null;

  const curatedCount = ranked.filter((school) => school.dataQuality === 'curated').length;
  const estimatedCount = ranked.length - curatedCount;

  return (
    <div className="advisor-page">
      <div className="page-header">
        <div>
          <div className="eyebrow">Guided planning</div>
          <h1>
            <Brain size={18} color="var(--teal-400)" /> Guided Advisor
          </h1>
          <p>
            Advising playbooks, school-fit logic, and source-aware school data for the application process.
          </p>
        </div>
        <div className="page-actions">
          <span className="badge badge-success">{ranked.length} school entries</span>
          <span className="badge badge-warning">{shortlisted.size} saved</span>
          <span className="badge badge-blue">{curatedCount} curated stats</span>
          <span className="badge badge-warning">{estimatedCount} estimated</span>
        </div>
      </div>

      <div className="advisor-data-note">
        <AlertTriangle size={14} />
        This tool is for planning. Verify final school medians, prerequisites, residency preference, and deadlines from
        MSAR, Choose DO, and official school pages before applying.
      </div>

      <div style={{ marginBottom: 16 }}>
        <EvidenceNote sourceIds={['msar', 'chooseDo', 'competencies']} tone="warning">
          Advisor responses are deterministic playbooks built from Jolene's profile and the cited data sources. There is no LLM
          or hidden chatbot making unsupported claims.
        </EvidenceNote>
      </div>

      <div className="guided-layout">
        <section className="guided-panel">
          <div className="mini-heading">Pick a guidance topic</div>
          <div className="guided-topic-list">
            {topics.map((topic) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                active={activeTopic === topic.id}
                onClick={() => setActiveTopic(topic.id)}
              />
            ))}
          </div>
        </section>

        <section className="guided-answer">
          <div className="mini-heading teal">{selectedTopic.eyebrow}</div>
          <h2>{selectedTopic.title}</h2>
          <p>{selectedTopic.body}</p>
          <SourceLinks ids={selectedTopic.sourceIds} prefix="Guidance sources" />
          <div className="guided-bullets">
            {selectedTopic.bullets.map((bullet) => (
              <div key={bullet}>
                <CheckCircle2 size={14} />
                <span>{bullet}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="guided-priorities">
        <div className="mini-heading">
          <BarChart2 size={12} /> Current action plan
        </div>
        <div className="priority-grid">
          {priorityActions.map((action) => (
            <article key={action.id}>
              <span>{action.priority}</span>
              <h3>{action.title}</h3>
              <p>{action.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="guided-school-tool">
        <div className="school-tool-header">
          <div>
            <div className="mini-heading">School-specific guidance</div>
            <h2>Explore any loaded U.S. MD/DO school</h2>
          </div>
          <select className="field-input" value={selectedSchool?.id ?? ''} onChange={(event) => setSelectedSchoolId(Number(event.target.value))}>
            {schoolOptions.map((school) => (
              <option key={school.id} value={school.id}>
                {shortlisted.has(school.id) ? 'Saved - ' : ''}{school.name} ({school.degree}, {school.state})
              </option>
            ))}
          </select>
        </div>

        {schoolGuidance && (
          <div className="school-guidance-card">
            <div>
              <span className={`badge ${selectedSchool.dataQuality === 'curated' ? 'badge-success' : 'badge-warning'}`}>
                {selectedSchool.dataQuality}
              </span>
              <span className="badge badge-blue">{selectedSchool.degree}</span>
            </div>
            <h3>{schoolGuidance.title}</h3>
            <p>{schoolGuidance.summary}</p>
            <div className="school-guidance-grid">
              <div>
                <strong>Strengths</strong>
                {schoolGuidance.strengths.map((item) => <span key={item}>{item}</span>)}
              </div>
              <div>
                <strong>Watch-outs</strong>
                {schoolGuidance.risks.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
            <p className="next-step">{schoolGuidance.nextStep}</p>
            <SourceLinks ids={selectedSchool.degree === 'MD' ? ['msar', 'msarReports'] : ['chooseDo', 'coca']} prefix="Verify" />
          </div>
        )}
      </section>

      <section className="guided-sources">
        <div className="mini-heading">Data sources</div>
        <p>{MED_SCHOOL_SOURCE_INFO.note}</p>
        <div>
          <a href={MED_SCHOOL_SOURCE_INFO.schoolListUrl} target="_blank" rel="noopener noreferrer">School list source</a>
          <a href={MED_SCHOOL_SOURCE_INFO.lcmeUrl} target="_blank" rel="noopener noreferrer">LCME directory</a>
          <a href={MED_SCHOOL_SOURCE_INFO.aoaUrl} target="_blank" rel="noopener noreferrer">AOA osteopathic schools</a>
          <a href={MED_SCHOOL_SOURCE_INFO.aamcFactsUrl} target="_blank" rel="noopener noreferrer">AAMC FACTS</a>
        </div>
      </section>
    </div>
  );
}
