import { ExternalLink, Info } from 'lucide-react';
import { getSources } from '../data/sources';

export function SourceLinks({ ids = [], prefix = 'Sources', compact = false }) {
  const sources = getSources(ids);
  if (!sources.length) return null;

  return (
    <div className={`source-links ${compact ? 'compact' : ''}`}>
      <span>{prefix}:</span>
      {sources.map((source) => (
        <a key={source.id} href={source.url} target="_blank" rel="noopener noreferrer" title={source.note}>
          {source.label}
          <ExternalLink size={10} />
        </a>
      ))}
    </div>
  );
}

export function EvidenceNote({ children, sourceIds = [], tone = 'neutral' }) {
  return (
    <div className={`evidence-note evidence-${tone}`}>
      <Info size={13} />
      <div>
        <p>{children}</p>
        <SourceLinks ids={sourceIds} prefix="Check" compact />
      </div>
    </div>
  );
}

export function DataQuality({ quality }) {
  const curated = quality === 'curated';
  return (
    <span className={`data-quality ${curated ? 'curated' : 'estimated'}`}>
      {curated ? 'Curated project stat' : 'Planning estimate'}
    </span>
  );
}
