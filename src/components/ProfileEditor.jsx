import { useRef, useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { ACTIVITY_CATEGORIES } from '../data/activities';
import { activityStanding } from '../utils/summary';
import { PageHeader, Meter } from './ui';
import { Sources } from './Evidence';

const US_STATES = [
  ['AL', 'Alabama'], ['AK', 'Alaska'], ['AZ', 'Arizona'], ['AR', 'Arkansas'], ['CA', 'California'], ['CO', 'Colorado'],
  ['CT', 'Connecticut'], ['DE', 'Delaware'], ['DC', 'District of Columbia'], ['FL', 'Florida'], ['GA', 'Georgia'],
  ['HI', 'Hawaii'], ['ID', 'Idaho'], ['IL', 'Illinois'], ['IN', 'Indiana'], ['IA', 'Iowa'], ['KS', 'Kansas'],
  ['KY', 'Kentucky'], ['LA', 'Louisiana'], ['ME', 'Maine'], ['MD', 'Maryland'], ['MA', 'Massachusetts'],
  ['MI', 'Michigan'], ['MN', 'Minnesota'], ['MS', 'Mississippi'], ['MO', 'Missouri'], ['MT', 'Montana'],
  ['NE', 'Nebraska'], ['NV', 'Nevada'], ['NH', 'New Hampshire'], ['NJ', 'New Jersey'], ['NM', 'New Mexico'],
  ['NY', 'New York'], ['NC', 'North Carolina'], ['ND', 'North Dakota'], ['OH', 'Ohio'], ['OK', 'Oklahoma'],
  ['OR', 'Oregon'], ['PA', 'Pennsylvania'], ['RI', 'Rhode Island'], ['SC', 'South Carolina'], ['SD', 'South Dakota'],
  ['TN', 'Tennessee'], ['TX', 'Texas'], ['UT', 'Utah'], ['VT', 'Vermont'], ['VA', 'Virginia'], ['WA', 'Washington'],
  ['WV', 'West Virginia'], ['WI', 'Wisconsin'], ['WY', 'Wyoming'],
];

const SPECIALTIES = ['Pediatrics', 'Family Medicine', 'Internal Medicine', 'Emergency Medicine', 'Surgery', 'Psychiatry', 'OB/GYN', 'Neurology', 'Orthopedics', 'Radiology', 'Pathology', 'Other'];
const CLASS_YEARS = ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Graduate', 'Post-bacc'];

function TextField({ id, label, value, onChange }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className="input" type="text" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export default function ProfileEditor() {
  const { profile, updateProfile, updateActivity, resetToDefault, importProfile } = useProfileStore();
  const [importMessage, setImportMessage] = useState(null);
  const fileRef = useRef(null);

  function handleExport() {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `jolene-profile-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleImport(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (loaded) => {
      try {
        const data = JSON.parse(loaded.target.result);
        if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('not a profile');
        importProfile(data);
        setImportMessage({ error: false, text: `Loaded ${file.name}.` });
      } catch {
        setImportMessage({ error: true, text: `${file.name} isn't a profile export. Choose a .json file made with the Export button.` });
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  }

  function handleReset() {
    const ok = window.confirm(
      'Reset to the starting profile? This replaces the grades, hours, starred schools, and checklist progress saved in this browser. Snapshots are kept. Export first if you want a copy.'
    );
    if (ok) {
      resetToDefault();
      setImportMessage(null);
    }
  }

  return (
    <>
      <PageHeader
        title="Profile"
        actions={(
          <>
            <input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={handleImport} />
            <button type="button" className="button" onClick={() => fileRef.current?.click()}>
              <Upload size={16} aria-hidden="true" /> Import
            </button>
            <button type="button" className="button" onClick={handleExport}>
              <Download size={16} aria-hidden="true" /> Export
            </button>
            <button type="button" className="button" onClick={handleReset}>
              <RotateCcw size={16} aria-hidden="true" /> Reset
            </button>
          </>
        )}
      >
        Your numbers drive the school odds and the checklist. Changes save on their own in this browser; export a copy to back it up or move it to another device.
      </PageHeader>

      {importMessage && (
        <p className={`notice${importMessage.error ? ' is-error' : ''}`} role="status">{importMessage.text}</p>
      )}

      <section className="form-section" aria-labelledby="about">
        <h2 id="about">About you</h2>
        <div className="form-grid">
          <TextField id="name" label="Full name" value={profile.name} onChange={(name) => updateProfile({ name })} />
          <TextField id="school" label="College" value={profile.school} onChange={(school) => updateProfile({ school })} />
          <TextField id="major" label="Major" value={profile.major} onChange={(major) => updateProfile({ major })} />
          <div className="field">
            <label htmlFor="class-year">Class year</label>
            <select id="class-year" className="select" value={profile.year ?? ''} onChange={(e) => updateProfile({ year: e.target.value })}>
              {!CLASS_YEARS.includes(profile.year) && <option value={profile.year ?? ''}>{profile.year || 'Choose one'}</option>}
              {CLASS_YEARS.map((year) => <option key={year} value={year}>{year}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="grad-year">Graduation year</label>
            <input
              id="grad-year"
              className="input"
              type="number"
              min="2024"
              max="2032"
              value={profile.gradYear ?? ''}
              onChange={(e) => updateProfile({ gradYear: Number(e.target.value) || null })}
            />
          </div>
          <div className="field">
            <label htmlFor="state">State you're a resident of</label>
            <select id="state" className="select" value={profile.state} onChange={(e) => updateProfile({ state: e.target.value })}>
              {US_STATES.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
            </select>
            <span className="field-hint">Public schools favor their own state's residents.</span>
          </div>
          <div className="field">
            <label htmlFor="specialty">Specialty you're aiming for</label>
            <select id="specialty" className="select" value={profile.targetSpecialty} onChange={(e) => updateProfile({ targetSpecialty: e.target.value })}>
              {SPECIALTIES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </section>

      <section className="form-section" aria-labelledby="grades">
        <h2 id="grades">Grades and MCAT</h2>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="gpa">Cumulative GPA</label>
            <input id="gpa" className="input" type="number" min="0" max="4" step="0.01" value={profile.gpa}
              onChange={(e) => updateProfile({ gpa: parseFloat(e.target.value) || 0 })} />
            <span className="field-hint">0 to 4.00</span>
          </div>
          <div className="field">
            <label htmlFor="sgpa">Science GPA</label>
            <input id="sgpa" className="input" type="number" min="0" max="4" step="0.01" value={profile.scienceGpa}
              onChange={(e) => updateProfile({ scienceGpa: parseFloat(e.target.value) || 0 })} />
            <span className="field-hint">Biology, chemistry, physics, and math</span>
          </div>
          <div className="field">
            <label htmlFor="mcat">MCAT score</label>
            <input id="mcat" className="input" type="number" min="472" max="528" value={profile.mcat ?? ''} placeholder="Not taken yet"
              onChange={(e) => updateProfile({ mcat: e.target.value ? parseInt(e.target.value, 10) : null })} />
            <span className="field-hint">472 to 528. A practice score works too.</span>
          </div>
        </div>
        {!profile.mcat && (
          <p className="notice">
            With no MCAT score, the school odds assume you'd score right at each school's median, and the application score uses a placeholder.
            Add a practice score to see a more realistic list.
          </p>
        )}
        <Sources ids={['aamcFacts2025', 'mcatPercentiles', 'msar']} />
      </section>

      <section className="form-section" aria-labelledby="experience">
        <h2 id="experience">Experience</h2>
        <ul>
          {ACTIVITY_CATEGORIES.map((category) => {
            const value = Number(profile.activities[category.id]) || 0;
            const inputId = `activity-${category.id}`;
            return (
              <li key={category.id} className="activity-row">
                <div>
                  <label htmlFor={inputId} className="field-label">{category.label}</label>
                  <p className="activity-desc">{category.description}</p>
                </div>
                <input
                  id={inputId}
                  className="input"
                  type="number"
                  min="0"
                  value={profile.activities[category.id] ?? 0}
                  onChange={(e) => updateActivity(category.id, e.target.value)}
                />
                <Meter value={value} max={category.minGreat} />
                <p className="activity-mark">{activityStanding(category, value)}</p>
              </li>
            );
          })}
        </ul>
        <Sources ids={['competencies', 'aamc2025Enrollment']} />
      </section>

    </>
  );
}
