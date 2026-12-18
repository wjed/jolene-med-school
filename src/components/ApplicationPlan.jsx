import { useMemo } from 'react';
import { useProfileStore } from '../store/profileStore';
import { getApplicationTasks, getPlanProgress, isTaskDone } from '../data/applicationPlan';
import { usePlan } from '../utils/usePlan';
import { SchoolCalendar, TestCalendar } from './SchoolCalendar';
import { PUBLISHED_CYCLE } from '../data/cycle';
import { describeWait, programMilestones, monthName, planYears } from '../utils/timeline';
import { PageHeader, Meter } from './ui';
import { Sources } from './Evidence';

function TaskItem({ task, done, onToggle }) {
  const inputId = `task-${task.id}`;
  return (
    <li className={`task${task.autoComplete ? ' is-auto' : ''}${done ? ' is-done' : ''}`}>
      <input
        id={inputId}
        type="checkbox"
        className="checkbox"
        checked={done}
        disabled={task.autoComplete}
        onChange={onToggle}
      />
      <div>
        <label htmlFor={inputId} className="task-title">{task.title}</label>
        <p className="task-detail">{task.detail}</p>
        <p className="task-meta">
          {task.autoComplete && <span className="task-done-note">Done, based on your profile. </span>}
          {task.target}.
        </p>
      </div>
    </li>
  );
}

function gapNote(year, gradYear) {
  const gap = year - (Number(gradYear) || year);
  if (gap < 0) return 'Before graduation';
  if (gap === 0) return 'Right after you graduate';
  return `After ${gap} gap ${gap === 1 ? 'year' : 'years'}`;
}

export default function Timeline() {
  const { profile, saved } = usePlan();
  const updateProfile = useProfileStore((state) => state.updateProfile);
  const toggleTaskStatus = useProfileStore((state) => state.toggleTaskStatus);
  const tasks = useMemo(() => getApplicationTasks(profile), [profile]);
  const progress = useMemo(() => getPlanProgress(profile, profile.taskStatus), [profile]);
  const { startYear, applyYear, options } = planYears(profile);
  const milestones = programMilestones(startYear, saved, profile.testDate);
  const taskStatus = profile.taskStatus ?? {};
  const today = new Date();

  const phase = (id, title, when, note) => ({ kind: 'phase', id, title, when, note });
  const late = new Date(applyYear, 6, 1);
  const entries = [
    phase('Now', 'Now', `${monthName(today.getMonth())} ${today.getFullYear()}`, ''),
    phase('Next', 'Before Applications Open', `Through April ${applyYear}`, ''),
    ...milestones.filter((m) => m.date < late),
    phase('Later', 'While You Apply', `Summer ${applyYear}`, 'Secondary applications arrive once schools have your application.'),
    ...milestones.filter((m) => m.date >= late),
  ];
  const sourceIds = [...new Set([...tasks.flatMap((task) => task.sourceIds), ...milestones.flatMap((m) => m.sourceIds)])];

  return (
    <>
      <PageHeader title="Timeline">
        Select your entry year. Deadlines depend on the application service and the school.
      </PageHeader>

      <fieldset className="start-picker">
        <legend>Start Year</legend>
        <div className="segmented">
          {options.map((year) => (
            <label key={year} className="segment">
              <input
                type="radio"
                name="start-year"
                value={year}
                checked={year === startYear}
                onChange={() => updateProfile({ startYear: year })}
              />
              <span className="segment-year">Fall {year}</span>
              <span className="segment-note">{gapNote(year, profile.gradYear)}</span>
            </label>
          ))}
        </div>
        <p className="start-note">
          Apply in {applyYear} for fall {startYear} entry. {startYear !== PUBLISHED_CYCLE.startYear &&
            'Service dates are projections based on the 2027 cycle. School deadlines stay blank until confirmed for this year.'}
          {startYear < profile.gradYear && ' Check your graduation year. This start date precedes graduation.'}
        </p>
      </fieldset>
      <SchoolCalendar schools={saved} profile={profile} startYear={startYear} />
      <TestCalendar profile={profile} updateProfile={updateProfile} />

      <div className="progress">
        <p className="progress-text"><strong>{progress.completed} of {progress.total}</strong> tasks done</p>
        <Meter value={progress.completed} max={progress.total} />
      </div>

      <ol className="timeline">
        {entries.map((entry) => {
          if (entry.kind === 'phase') {
            const phaseTasks = tasks.filter((task) => task.phase === entry.id);
            return (
              <li key={entry.id} className={`tl-item tl-phase${entry.id === 'Now' ? ' is-now' : ''}`}>
                <span className="tl-marker" aria-hidden="true" />
                <div className="tl-body">
                  <p className="tl-when">{entry.when}</p>
                  <h2 className="tl-title">{entry.title}</h2>
                  {entry.note && <p className="tl-note">{entry.note}</p>}
                  <ul className="task-list">
                    {phaseTasks.map((task) => (
                      <TaskItem
                        key={task.id}
                        task={task}
                        done={isTaskDone(task, taskStatus)}
                        onToggle={() => toggleTaskStatus(task.id)}
                      />
                    ))}
                  </ul>
                </div>
              </li>
            );
          }
          const past = entry.date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
          return (
            <li key={entry.id} className={`tl-item tl-milestone${past ? ' is-past' : ''}${entry.id === 'start' ? ' is-goal' : ''}`}>
              <span className="tl-marker" aria-hidden="true" />
              <div className="tl-body">
                <p className="tl-when">
                  {entry.projected && 'Projected · '}{entry.when}
                  <span className="tl-wait">{describeWait(entry.date)}</span>
                </p>
                <h3 className="tl-title">{entry.title}</h3>
                {entry.detail && <p className="tl-note">{entry.detail}</p>}
              </div>
            </li>
          );
        })}
      </ol>

      <Sources ids={sourceIds} />
    </>
  );
}
