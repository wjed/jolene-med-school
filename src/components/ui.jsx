import { HardDrive } from 'lucide-react';

export function Card({ children, className = '', style }) {
  return (
    <section className={`app-card ${className}`.trim()} style={style}>
      {children}
    </section>
  );
}

export function Button({ children, variant = 'primary', className = '', ...props }) {
  return (
    <button className={`btn-${variant} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}

export function Badge({ children, tone = 'blue' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export function PageHeader({ icon, title, eyebrow, children, actions }) {
  return (
    <div className="page-header">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>
          {icon}
          {title}
        </h1>
        {children && <p>{children}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}

export function SectionTitle({ icon, children }) {
  return (
    <div className="section-title">
      {icon}
      {children}
    </div>
  );
}

export function MetricCard({ label, value, sub, tone = 'neutral' }) {
  return (
    <Card className={`metric-card metric-${tone}`}>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      {sub && <div className="metric-sub">{sub}</div>}
    </Card>
  );
}

export function Tabs({ tabs, activeTab, onChange }) {
  return (
    <div className="tabs">
      {tabs.map(({ id, label, Icon }) => {
        const TabIcon = Icon;
        return (
          <button key={id} className={activeTab === id ? 'active' : ''} onClick={() => onChange(id)}>
            {TabIcon && <TabIcon size={13} />}
            {label}
          </button>
        );
      })}
    </div>
  );
}

export function SaveStatus() {
  return (
    <div
      className="save-status"
      title="Everything is saved automatically in this browser. Use Export on the Profile tab to back it up or move it to another device."
    >
      <HardDrive size={12} />
      <span>Saved in this browser</span>
    </div>
  );
}
