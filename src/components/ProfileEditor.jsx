import { useState, useRef } from 'react';
import {
  Stethoscope, FlaskConical, Users, BookOpen, Award,
  Eye, Heart, FileText, Save, RotateCcw, User, Download, Upload,
} from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { computeApplicationScore } from '../utils/scoring';
import { ACTIVITY_CATEGORIES } from '../data/activities';
import joleneHeadshot from '../images/jolene-headshot.jpg';
import { EvidenceNote, SourceLinks } from './Evidence';

const US_STATES = ['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'];
const SPECIALTIES = ['Pediatrics','Family Medicine','Internal Medicine','Emergency Medicine','Surgery','Psychiatry','OB/GYN','Neurology','Orthopedics','Radiology','Pathology','Other'];

const ACTIVITY_ICONS = {
  clinical_hours: Stethoscope, research_hours: FlaskConical, volunteering_hours: Heart,
  shadowing_hours: Eye, leadership: Users, teaching: BookOpen, publications: FileText, awards: Award,
};

const CARD = { background: '#fff', border: '1px solid var(--border-light)', borderRadius: 10, padding: '22px 24px', marginBottom: 16, boxShadow: '0 1px 3px rgba(15,30,50,0.06)' };
const SECTION_TITLE = { fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 7 };

export default function ProfileEditor() {
  const { profile, updateProfile, updateActivity, resetToDefault, saveSnapshot, importProfile } = useProfileStore();
  const [saved, setSaved] = useState(false);
  const fileRef = useRef(null);

  const { total } = computeApplicationScore(profile);

  function handleSave() {
    saveSnapshot(total);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jolene-profile-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImport(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target.result);
        importProfile(data);
      } catch {
        alert('Invalid profile file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  return (
    <div style={{ padding: '28px 32px', width: '100%' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src={joleneHeadshot} alt="Jolene" style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border-default)' }} />
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>Edit Profile</h1>
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Autosaves in this browser. Export JSON to back it up or move it to another device.</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input ref={fileRef} type="file" accept=".json" style={{ display: 'none' }} onChange={handleImport} />
          <button onClick={() => fileRef.current?.click()} className="btn-ghost" style={{ fontSize: 12 }}>
            <Upload size={13} /> Import
          </button>
          <button onClick={handleExport} className="btn-ghost" style={{ fontSize: 12 }}>
            <Download size={13} /> Export
          </button>
          <button onClick={resetToDefault} className="btn-ghost" style={{ fontSize: 12 }}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <EvidenceNote sourceIds={['aamcFacts2025', 'mcatPercentiles', 'competencies']} tone="neutral">
          Profile fields are self-entered by Jolene or Will. The app cites the external sources used to compare those fields
          against national admissions context and competency planning.
        </EvidenceNote>
      </div>

      {/* Basic info */}
      <div style={CARD}>
        <div style={SECTION_TITLE}><User size={13} /> Basic Information</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { label: 'Full Name', key: 'name', type: 'text' },
            { label: 'Undergraduate School', key: 'school', type: 'text' },
            { label: 'Major', key: 'major', type: 'text' },
          ].map(({ label, key, type }) => (
            <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label className="field-label">{label}</label>
              <input className="field-input" type={type} value={profile[key]} onChange={e => updateProfile({ [key]: e.target.value })} />
            </div>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label className="field-label">State of Residence</label>
            <select className="field-input" value={profile.state} onChange={e => updateProfile({ state: e.target.value })}>
              {US_STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label className="field-label">Target Specialty</label>
            <select className="field-input" value={profile.targetSpecialty} onChange={e => updateProfile({ targetSpecialty: e.target.value })}>
              {SPECIALTIES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label className="field-label">Expected Graduation Year</label>
            <input className="field-input" type="number" min="2024" max="2030" value={profile.gradYear} onChange={e => updateProfile({ gradYear: Number(e.target.value) })} />
          </div>
        </div>
      </div>

      {/* Academic stats */}
      <div style={CARD}>
        <div style={SECTION_TITLE}><Award size={13} /> Academic Statistics</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label className="field-label">Cumulative GPA <span style={{ color: 'var(--text-disabled)', fontSize: 10 }}>(0 – 4.00)</span></label>
            <input className="field-input" type="number" min="0" max="4" step="0.01" value={profile.gpa} onChange={e => updateProfile({ gpa: parseFloat(e.target.value) || 0 })} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label className="field-label">Science GPA (sGPA)</label>
            <input className="field-input" type="number" min="0" max="4" step="0.01" value={profile.scienceGpa} onChange={e => updateProfile({ scienceGpa: parseFloat(e.target.value) || 0 })} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label className="field-label">MCAT Score <span style={{ color: 'var(--text-disabled)', fontSize: 10 }}>(optional)</span></label>
            <input className="field-input" type="number" min="472" max="528" value={profile.mcat ?? ''} placeholder="e.g. 511" onChange={e => updateProfile({ mcat: e.target.value ? parseInt(e.target.value) : null })} />
          </div>
        </div>
        {!profile.mcat && (
          <div style={{ marginTop: 12, padding: '9px 12px', background: 'var(--warning-bg)', border: '1px solid rgba(168,96,16,0.25)', borderRadius: 7, fontSize: 12, color: 'var(--warning)', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <Award size={13} style={{ flexShrink: 0, marginTop: 1 }} />
            MCAT not entered — using a conservative estimate. Update once you have a projected or actual score.
          </div>
        )}
        <SourceLinks ids={['aamcFacts2025', 'mcatPercentiles', 'msar']} prefix="Academic context" />
      </div>

      {/* Activities */}
      <div style={CARD}>
        <div style={SECTION_TITLE}><Stethoscope size={13} /> Activities &amp; Experience</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {ACTIVITY_CATEGORIES.map(cat => {
            const Icon = ACTIVITY_ICONS[cat.id] ?? Award;
            const val = profile.activities[cat.id] ?? 0;
            const pct = Math.min((val / cat.minGreat) * 100, 100);
            const color = val >= cat.minGreat ? 'var(--success)' : val >= cat.minGood ? 'var(--blue-400)' : 'var(--warning)';
            return (
              <div key={cat.id}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon size={14} style={{ color: 'var(--text-muted)' }} />
                    <div>
                      <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{cat.label}</span>
                      <span style={{ fontSize: 11, color: 'var(--text-disabled)', marginLeft: 6 }}>({cat.unit})</span>
                    </div>
                  </div>
                  <input
                    type="number" min="0" value={val}
                    onChange={e => updateActivity(cat.id, e.target.value)}
                    className="field-input"
                    style={{ width: 80, textAlign: 'right' }}
                  />
                </div>
                <div style={{ height: 4, background: 'var(--bg-hover)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 2, transition: 'width 0.4s ease' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 3 }}>
                  <span style={{ fontSize: 10, color: 'var(--text-disabled)' }}>{cat.description}</span>
                  <span style={{ fontSize: 10, color: 'var(--text-disabled)' }}>Target: {cat.minGreat}</span>
                </div>
              </div>
            );
          })}
        </div>
        <SourceLinks ids={['competencies', 'aamc2025Enrollment']} prefix="Experience context" />
      </div>

      {/* Save */}
      <button onClick={handleSave} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '11px 0', fontSize: 14 }}>
        <Save size={15} />
        {saved ? 'Snapshot Recorded' : 'Record Progress Snapshot'}
      </button>
      <p style={{ fontSize: 11, color: 'var(--text-disabled)', textAlign: 'center', marginTop: 8 }}>
        Saving records a snapshot in your progress history — visible in the Strength Report.
      </p>
    </div>
  );
}
