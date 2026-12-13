import { useMemo } from 'react';
import { useProfileStore } from '../store/profileStore';
import { getApplicationTasks, getPlanProgress, isTaskDone } from '../data/applicationPlan';
import { PageHeader, Meter } from './ui';
import { Sources } from './Evidence';

const PHASES = [
  { id: 'Now', note: 'Worth starting this semester.' },
  { id: 'Next', note: 'Before application season opens.' },
  { id: 'Later', note: 'While you apply.' },
];

function TaskItem({ task, done, onToggle }) {
  const inputId = `task-${task.id}`;
  return (
    <li className={`task${task.autoComplete ? ' is-auto' : ''}`}>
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
          Goal: {task.target}.
        </p>
      </div>
    </li>
  );
}

export default function ApplicationPlan() {
  const profile = useProfileStore((state) => state.profile);
  const toggleTaskStatus = useProfileStore((state) => state.toggleTaskStatus);
  const tasks = useMemo(() => getApplicationTasks(profile), [profile]);
  const progress = useMemo(() => getPlanProgress(profile, profile.taskStatus), [profile]);
  const sourceIds = useMemo(() => [...new Set(tasks.flatMap((task) => task.sourceIds))], [tasks]);
  const taskStatus = profile.taskStatus ?? {};

  return (
    <>
      <PageHeader title="Checklist">
        What to get done before you apply, roughly in order. Items tied to your profile check themselves off once the numbers get there.
      </PageHeader>

      <div className="progress">
        <p className="progress-text"><strong>{progress.completed} of {progress.total}</strong> done</p>
        <Meter value={progress.completed} max={progress.total} />
      </div>

      {PHASES.map((phase) => (
        <section key={phase.id} className="section" aria-labelledby={`phase-${phase.id}`}>
          <h2 id={`phase-${phase.id}`}>{phase.id}</h2>
          <p className="phase-note">{phase.note}</p>
          <ul className="task-list">
            {tasks.filter((task) => task.phase === phase.id).map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                done={isTaskDone(task, taskStatus)}
                onToggle={() => toggleTaskStatus(task.id)}
              />
            ))}
          </ul>
        </section>
      ))}

      <div className="section">
        <Sources ids={sourceIds} />
      </div>
    </>
  );
}
