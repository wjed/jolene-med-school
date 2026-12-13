export default function OddsSplit({ buckets, total, showExamples = true }) {
  const summary = buckets.map((b) => `${b.label} ${b.count}`).join(', ');
  return (
    <>
      <div className="split-bar" role="img" aria-label={`Schools by your odds: ${summary}, out of ${total}.`}>
        {buckets.filter((b) => b.count > 0).map((b) => (
          <span key={b.id} className={`odds-${b.id}`} style={{ flexGrow: b.count }} title={`${b.label}: ${b.count}`} />
        ))}
      </div>
      <ul className="split-legend">
        {buckets.map((b) => (
          <li key={b.id} className={`odds-${b.id}`}>
            <span className="swatch-label"><span className="swatch" aria-hidden="true" />{b.label}</span>
            <span className="split-count">{b.count || 'None'}</span>
            {showExamples && b.example && <span className="split-example">{b.example.name}</span>}
          </li>
        ))}
      </ul>
    </>
  );
}
