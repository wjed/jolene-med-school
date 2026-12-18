import { useRef, useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { ACTIVITY_CATEGORIES } from '../data/activities';
import { PageHeader } from './ui';
import { Sources } from './Evidence';

import { US_STATES } from '../data/states';
import { importBackup, validGpa, validCount } from '../utils/profileDefaults';
import { validMcat } from '../utils/admissions';

function NumberField({ id, value, valid, onSave, min, max, step = 1, hint, optional = false }) {
  const [draft, setDraft] = useState(null);
  const text = draft ?? String(value ?? '');
  const empty = text.trim() === '';
  const error = text === ' ' || (empty ? !optional : !valid(Number(text)) || /[eE]/.test(text));
  function commit() {
    if (draft == null || error) return;
    const next = empty ? null : Number(text);
    if (value !== next) onSave(next);
    setDraft(null);
  }
  return (
    <div>
      <input id={id} className="input" type="number" inputMode={step === 1 ? 'numeric' : 'decimal'}
        value={text} min={min} max={max} step={step} placeholder={optional ? 'Pending' : undefined}
        aria-invalid={error} aria-describedby={error ? id + '-error' : undefined}
        onChange={(e) => setDraft(e.target.validity.badInput ? ' ' : e.target.value)}
        onBlur={commit} onKeyDown={(e) => {
          if (e.key === 'Enter') e.target.blur();
          if (e.key === 'Escape') setDraft(null);
        }} />
      {error && <span className="field-error" role="alert" id={id + '-error'}>{hint} Previous value retained.</span>}
    </div>
  );
}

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
  const { profile, updateProfile, updateActivity, resetToDefault, importProfile, scenario, setScenario } = useProfileStore();
  const [revision, setRevision] = useState(0);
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
        const backup = importBackup(data);
        if (!window.confirm('Replace this browser’s profile, saved schools and timeline with the selected backup?')) return;
        importProfile(backup);
        setRevision((n) => n + 1);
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
      'Reset to the starting profile? This replaces the grades, hours, starred schools, start year, and timeline progress saved in this browser. Export first if you want a copy.'
    );
    if (ok) {
      resetToDefault();
      setRevision((n) => n + 1);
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
        Valid entries save in this browser when you leave the field. Export a copy to back up your work or move it to another device.
      </PageHeader>

      {importMessage && (
        <p className={`notice${importMessage.error ? ' is-error' : ''}`} role="status">{importMessage.text}</p>
      )}

      <div key={revision}>
      <section className="form-section" aria-labelledby="about">
        <h2 id="about">About You</h2>
        <div className="form-grid">
          <TextField id="name" label="Full Name" value={profile.name} onChange={(name) => updateProfile({ name })} />
          <TextField id="school" label="College" value={profile.school} onChange={(school) => updateProfile({ school })} />
          <TextField id="major" label="Major" value={profile.major} onChange={(major) => updateProfile({ major })} />
          <div className="field">
            <label htmlFor="class-year">Class Year</label>
            <select id="class-year" className="select" value={profile.year ?? ''} onChange={(e) => updateProfile({ year: e.target.value })}>
              {!CLASS_YEARS.includes(profile.year) && <option value={profile.year ?? ''}>{profile.year || 'Choose one'}</option>}
              {CLASS_YEARS.map((year) => <option key={year} value={year}>{year}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="grad-year">Graduation Year</label>
            <NumberField id="grad-year" value={profile.gradYear} min={2000} max={2100}
              valid={(year) => Number.isInteger(year) && year >= 2000 && year <= 2100}
              hint="Enter a year from 2000 to 2100." onSave={(gradYear) => updateProfile({ gradYear })} />
          </div>
          <div className="field">
            <label htmlFor="state">State of Residence</label>
            <select id="state" className="select" value={profile.state} onChange={(e) => updateProfile({ state: e.target.value })}>
              {US_STATES.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
            </select>
            <span className="field-hint">Used for residency checks and tuition. Drive times start in Northern Virginia.</span>
          </div>
          <div className="field">
            <label htmlFor="specialty">Intended Specialty</label>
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
            <NumberField id="gpa" min={0} max={4} step={0.01} value={profile.gpa} valid={validGpa}
              hint="Use 0 to 4.00 with up to two decimals." onSave={(gpa) => updateProfile({ gpa })} />
            <span className="field-hint">Undergraduate, on a 4.00 scale</span>
          </div>
          <div className="field">
            <label htmlFor="sgpa">AMCAS Science GPA</label>
            <NumberField id="sgpa" min={0} max={4} step={0.01} value={profile.scienceGpa} valid={validGpa}
              hint="Use 0 to 4.00 with up to two decimals." onSave={(scienceGpa) => updateProfile({ scienceGpa, scienceConfirmed: false })} />
            <span className="field-hint">Biology, chemistry, physics and math</span>
            <label className="check"><input type="checkbox" checked={profile.scienceConfirmed}
              onChange={(e) => updateProfile({ scienceConfirmed: e.target.checked })} /> Confirm Science GPA</label>
          </div>
          <div className="field">
            <label htmlFor="do-science">AACOMAS Science GPA</label>
            <NumberField id="do-science" optional min={0} max={4} step={0.01} value={profile.aacomasScienceGpa} valid={validGpa}
              hint="Use 0 to 4.00 with up to two decimals." onSave={(aacomasScienceGpa) => updateProfile({ aacomasScienceGpa })} />
            <span className="field-hint">Optional for DO schools. AACOMAS excludes math from science GPA.</span>
          </div>
          <div className="field">
            <label htmlFor="mcat">MCAT Score</label>
            <NumberField id="mcat" optional min={472} max={528} valid={validMcat} value={profile.mcat}
              hint="Enter a whole score from 472 to 528." onSave={(mcat) => updateProfile({ mcat, mcatType: 'unconfirmed' })} />
            <span className="field-hint">Leave blank until you have a result.</span>
          </div>
          <div className="field">
            <label htmlFor="score-type">Score Type</label>
            <select id="score-type" className="select" value={profile.mcatType} disabled={profile.mcat == null}
              onChange={(e) => updateProfile({ mcatType: e.target.value })}>
              <option value="unconfirmed">Choose Type</option>
              <option value="official">Official</option>
              <option value="practice">Practice</option>
            </select>
            <span className="field-hint">Only official scores complete the exam task automatically.</span>
          </div>
        </div>
        {!profile.scienceConfirmed && <p className="notice">AMCAS science GPA is excluded until you confirm it.</p>}
        {profile.mcat && profile.mcatType === 'unconfirmed' && <p className="notice">Select the score type to use this MCAT in comparisons.</p>}
        {scenario != null && <p className="notice">Comparisons currently use scenario {scenario}. <button type="button" className="link-button" onClick={() => setScenario(null)}>Use Profile Instead</button></p>}
        <Sources ids={['amcasGpa', 'aacomasGpa', 'mcatPercentiles']} />
      </section>

      <section className="form-section" aria-labelledby="experience">
        <h2 id="experience">Experience</h2>
        <p className="section-note">Starting hour totals are estimates. Confirm each total against your own log.</p>
        <ul>
          {ACTIVITY_CATEGORIES.map((category) => {
            const inputId = `activity-${category.id}`;
            return (
              <li key={category.id} className="activity-row">
                <div>
                  <label htmlFor={inputId} className="field-label">{category.label}</label>
                  <p className="activity-desc">{category.description}</p>
                  {category.unit === 'hours' && <label className="check">
                    <input type="checkbox" aria-label={'Confirm ' + category.label} checked={!!profile.verifiedActivities[category.id]}
                      onChange={(e) => updateProfile({ verifiedActivities: { ...profile.verifiedActivities, [category.id]: e.target.checked } })} />
                    {profile.verifiedActivities[category.id] ? 'Confirmed' : 'Estimated · Confirm Total'}
                  </label>}
                </div>
                <NumberField id={inputId} min={0} value={profile.activities[category.id]}
                  valid={validCount} hint="Use a nonnegative whole number." onSave={(value) => updateActivity(category.id, value)} />
              </li>
            );
          })}
        </ul>
        <Sources ids={['competencies', 'aamc2025Enrollment']} />
      </section>
      </div>
    </>
  );
}
