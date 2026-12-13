import { getSources } from '../data/sources';

export function ExternalLink({ href, children, title }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" title={title}>
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

// One quiet line of source links: "Sources: MSAR profiles, Choose DO Explorer"
export function Sources({ ids = [], label = 'Sources' }) {
  const sources = getSources(ids);
  if (!sources.length) return null;

  return (
    <p className="sources">
      {label}:{' '}
      {sources.map((source, index) => (
        <span key={source.id}>
          {index > 0 && ', '}
          <ExternalLink href={source.url} title={source.note}>{source.label}</ExternalLink>
        </span>
      ))}
    </p>
  );
}
