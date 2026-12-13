import { HardDrive } from 'lucide-react';

export function PageHeader({ title, children, actions }) {
  return (
    <header className="page-head">
      <div>
        <h1 className="page-title">{title}</h1>
        {children && <p className="page-lede">{children}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </header>
  );
}

export function Meter({ value, max = 100, className = '' }) {
  const pct = max > 0 ? Math.min(Math.max(value / max, 0), 1) * 100 : 0;
  return (
    <span className={`meter ${className}`.trim()} aria-hidden="true">
      <span style={{ width: `${pct}%` }} />
    </span>
  );
}

export function SaveStatus() {
  return (
    <p
      className="save-status"
      title="Everything saves automatically in this browser. Use Export on the Profile tab to back it up or move it to another device."
    >
      <HardDrive size={14} aria-hidden="true" />
      <span>Saved in this browser</span>
    </p>
  );
}
