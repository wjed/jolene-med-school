import { useState } from 'react';
import { useProfileStore } from '../store/profileStore';
import { MCAT_DATES } from '../data/mcatDates';
import { getDeadlines, shortDate, asLocalDate } from '../utils/applications';
import { validDate } from '../utils/profileDefaults';
import { Sources } from './Evidence';
import { DeadlineReference } from './DeadlineReference';

export function TestCalendar({ profile, updateProfile }) {
  const exam = MCAT_DATES.find(([date]) => date === profile.testDate);
  return (
    <section className="section">
      <h2>MCAT Calendar</h2>
      <div className="date-line">
        <label className="field">
          <span className="field-label">Planned Test Date</span>
          <select className="select" value={exam?.[0] ?? ''} onChange={(e) => updateProfile({ testDate: e.target.value || null })}>
            <option value="">No Date Selected</option>
            {MCAT_DATES.map(([date, , limited]) => <option key={date} value={date}>{shortDate(date)}{limited ? ' (select centers)' : ''}</option>)}
          </select>
        </label>
        <div><strong>Score Release</strong><p>{exam ? shortDate(exam[1]) : 'Select an exam date'}</p></div>
      </div>
      <p className="detail-note">U.S. registration for 2027 opened October 20 to 22, 2026 by testing location. Save a date here for planning. Registration and seat availability are with AAMC.</p>
      <Sources ids={['mcatCalendar', 'mcatRegistration']} />
    </section>
  );
}

function EditDates({ row, profile, startYear, onSave }) {
  const [message, setMessage] = useState('');
  const earliest = (startYear - 1) + '-01-01';
  const latest = startYear + '-12-31';
  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const dates = { ...profile.schoolDeadlines };
    for (const kind of ['primary', 'secondary']) {
      const value = form.get(kind);
      if (value && (!validDate(value) || value < earliest || value > latest)) {
        setMessage('Choose dates within this application cycle.');
        return;
      }
      if (value) dates[row.key + kind] = value;
      else delete dates[row.key + kind];
    }
    onSave({ schoolDeadlines: dates });
    setMessage('Saved for fall ' + startYear + ' entry.');
  }
  return (
    <form className="manual-dates" onSubmit={submit}>
      <p>Enter dates confirmed with this school for {startYear} entry. Clear a field and save to return to published dates.</p>
      <div className="date-line">
        {['primary', 'secondary'].map((kind) => (
          <label className="field" key={kind}>
            <span className="field-label">{kind === 'primary' ? 'My Primary Date' : 'My Secondary Date'}</span>
            <input type="date" name={kind} className="input" min={earliest} max={latest} defaultValue={profile.schoolDeadlines[row.key + kind] ?? ''} onChange={() => setMessage('')} />
          </label>
        ))}
        <button type="submit" className="button">Save Dates</button>
      </div>
      {message && <p className="detail-note" role="status">{message}</p>}
    </form>
  );
}

export function SchoolCalendar({ schools, profile, startYear }) {
  const update = useProfileStore((state) => state.updateProfile);
  const rows = schools.map((school) => {
    const row = getDeadlines(school, profile, startYear);
    const first = [row.primary, row.secondary].filter(Boolean).sort()[0] ?? '9999';
    return { school, row, first };
  }).sort((a, b) => a.first.localeCompare(b.first) || a.school.name.localeCompare(b.school.name));

  return (
    <section className="section">
      <h2>School Deadlines · {startYear} Entry</h2>
      <p className="section-note">{rows.length === 0 ? 'Star a program to track its dates here.' :
        'Open a school to check its sources or add confirmed dates. An invitation may set an earlier deadline.'}</p>
      {rows.map(({ school, row }) => (
        <details key={row.key} className="deadline-row">
          <summary>
            <span>{school.name}</span>
            <span className="due-pair">
              {['primary','secondary'].map((kind) => {
                const iso = row[kind];
                const custom = profile.schoolDeadlines[row.key + kind];
                const earlier = !custom && iso && row.reference[kind] && row.reference[kind] !== iso;
                const overdue = iso && asLocalDate(iso) < new Date(new Date().toDateString());
                const days = kind === 'secondary' && row.days && !custom ? row.days + ' days from invitation' : null;
                return <span key={kind}><strong>{kind === 'primary' ? 'Primary' : 'Secondary'}</strong>
                  {iso ? shortDate(iso) : !days && 'Check with school'}{overdue && ' (past)'}{custom && ' · Your date'}{earlier && ' · Earlier date'}
                  {days && (iso ? ' or earlier · ' : '') + days}
                </span>;
              })}
            </span>
          </summary>
          <DeadlineReference school={school} startYear={startYear} />
          <EditDates row={row} profile={profile} startYear={startYear} onSave={update} />
        </details>
      ))}
    </section>
  );
}
