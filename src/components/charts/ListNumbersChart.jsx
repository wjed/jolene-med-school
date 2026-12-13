import { useState } from 'react';

const SOURCE_LABELS = {
  school: "School's own page",
  aamc: 'AAMC',
  aacom: 'AACOM profile',
  aggregator: 'Third-party table',
  estimate: 'Not published',
};

function gpaText(value) {
  return Number(value).toFixed(2);
}

function mcatText(value) {
  return Number.isInteger(value) ? String(value) : Number(value).toFixed(1);
}

function isPlaceholder(school) {
  return school.sourceType === 'estimate';
}

// A range in whole steps around the values, kept inside the scale's limits. Works in hundredths to avoid
// floating-point drift.
function rangeFor(values, pad, step, floor, ceiling) {
  const toUnits = (value) => Math.round(value * 100);
  const unit = toUnits(step);
  const low = Math.max(toUnits(floor), Math.floor((toUnits(Math.min(...values)) - toUnits(pad)) / unit) * unit);
  const high = Math.min(toUnits(ceiling), Math.ceil((toUnits(Math.max(...values)) + toUnits(pad)) / unit) * unit);
  return { low: low / 100, high: high / 100 };
}

function ticksFor({ low, high }, step) {
  const lowUnits = Math.round(low * 100);
  const highUnits = Math.round(high * 100);
  const unit = Math.round(step * 100);
  const ticks = [];
  for (let units = Math.ceil(lowUnits / unit) * unit; units <= highUnits; units += unit) ticks.push(units / 100);
  return ticks;
}

function position({ low, high }, value) {
  return ((value - low) / (high - low)) * 100;
}

function Track({ range, ticks, value, yours, label, active, valueText, onActivate, onDeactivate }) {
  const left = position(range, value);
  return (
    <div className="dotplot-track">
      {ticks.map((tick) => (
        <span key={tick} className="gridline is-vertical" style={{ left: `${position(range, tick)}%` }} aria-hidden="true" />
      ))}
      {yours != null && <span className="dotplot-you" style={{ left: `${position(range, yours)}%` }} aria-hidden="true" />}
      <button
        type="button"
        className={`dotplot-dot${active ? ' is-active' : ''}`}
        style={{ left: `${left}%` }}
        aria-label={label}
        onMouseEnter={onActivate}
        onFocus={onActivate}
        onBlur={onDeactivate}
        onClick={onActivate}
      />
      {active && (
        <span className={`dotplot-value${left > 65 ? ' is-left' : ''}`} style={{ left: `${left}%` }} aria-hidden="true">
          {valueText}
        </span>
      )}
    </div>
  );
}

// Her GPA and MCAT against each starred school's typical numbers: one dot plot per measure.
export default function ListNumbersChart({ schools, gpa, mcat }) {
  const [activeId, setActiveId] = useState(null);
  const yourGpa = Number(gpa) || null;
  const yourMcat = Number(mcat) || null;
  const published = schools.filter((s) => !isPlaceholder(s));
  const placeholders = schools.length - published.length;

  const rows = [...schools].sort((a, b) => {
    if (isPlaceholder(a) !== isPlaceholder(b)) return isPlaceholder(a) ? 1 : -1;
    return b.mcat - a.mcat || b.gpa - a.gpa;
  });

  const gpaValues = [...published.map((s) => s.gpa), ...(yourGpa ? [yourGpa] : [])];
  const mcatValues = [...published.map((s) => s.mcat), ...(yourMcat ? [yourMcat] : [])];
  const gpaRange = gpaValues.length ? rangeFor(gpaValues, 0.05, 0.1, 2, 4) : { low: 3.4, high: 4 };
  const mcatRange = mcatValues.length ? rangeFor(mcatValues, 1, 5, 472, 528) : { low: 500, high: 525 };
  const gpaTicks = ticksFor(gpaRange, Math.round((gpaRange.high - gpaRange.low) * 100) >= 50 ? 0.2 : 0.1);
  const mcatTicks = ticksFor(mcatRange, mcatRange.high - mcatRange.low >= 20 ? 10 : 5);
  const active = rows.find((s) => s.id === activeId);

  function describe(school) {
    if (isPlaceholder(school)) return `${school.name} hasn't published a typical GPA or MCAT.`;
    const yours = [yourGpa && `GPA ${gpaText(yourGpa)}`, yourMcat ? `MCAT ${yourMcat}` : 'no MCAT yet'].filter(Boolean);
    return `${school.name}: typical GPA ${gpaText(school.gpa)} and MCAT ${mcatText(school.mcat)}. Yours: ${yours.join(', ')}.`;
  }

  return (
    <figure className="chart">
      <div className="dotplot">
        <div className="dotplot-head" aria-hidden="true">
          <span className="dotplot-head-name">School</span>
          <div className="dotplot-axis">
            <span className="dotplot-axis-title">
              GPA{yourGpa && <span className="dotplot-axis-yours"> · yours {gpaText(yourGpa)}</span>}
            </span>
            <div className="dotplot-ticks">
              {gpaTicks.map((tick) => <span key={tick} style={{ left: `${position(gpaRange, tick)}%` }}>{tick.toFixed(1)}</span>)}
            </div>
          </div>
          <div className="dotplot-axis">
            <span className="dotplot-axis-title">
              MCAT<span className="dotplot-axis-yours"> · {yourMcat ? `yours ${yourMcat}` : 'no score yet'}</span>
            </span>
            <div className="dotplot-ticks">
              {mcatTicks.map((tick) => <span key={tick} style={{ left: `${position(mcatRange, tick)}%` }}>{tick}</span>)}
            </div>
          </div>
        </div>
        <ol className="dotplot-rows" onMouseLeave={() => setActiveId(null)}>
          {rows.map((school) => (
            <li key={school.id} className={`dotplot-row${school.id === activeId ? ' is-active' : ''}`}>
              <span className="dotplot-name">{school.name}</span>
              {isPlaceholder(school) ? (
                <span className="dotplot-missing">No published GPA or MCAT</span>
              ) : (
                <>
                  <Track
                    range={gpaRange}
                    ticks={gpaTicks}
                    value={school.gpa}
                    yours={yourGpa}
                    label={`${school.name}, typical GPA ${gpaText(school.gpa)}`}
                    valueText={gpaText(school.gpa)}
                    active={school.id === activeId}
                    onActivate={() => setActiveId(school.id)}
                    onDeactivate={() => setActiveId(null)}
                  />
                  <Track
                    range={mcatRange}
                    ticks={mcatTicks}
                    value={school.mcat}
                    yours={yourMcat}
                    label={`${school.name}, typical MCAT ${mcatText(school.mcat)}`}
                    valueText={mcatText(school.mcat)}
                    active={school.id === activeId}
                    onActivate={() => setActiveId(school.id)}
                    onDeactivate={() => setActiveId(null)}
                  />
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
      <ul className="chart-legend">
        <li><span className="dotplot-key-dot" aria-hidden="true" />School's typical number</li>
        <li><span className="dotplot-key-line" aria-hidden="true" />Yours</li>
      </ul>
      <p className="chart-readout" aria-live="polite">
        {active ? describe(active) : 'Tap or hover over a dot to see the numbers.'}
      </p>
      <figcaption className="chart-caption">
        Each dot is the typical GPA or MCAT (median or average) of a school's entering class. Sorted by typical MCAT, highest first.
        {!yourMcat && ' Add your MCAT on the Profile tab to see your line in the MCAT column.'}
        {placeholders > 0 && ` ${placeholders === 1 ? "1 school on your list hasn't" : `${placeholders} schools on your list haven't`} published these numbers.`}
        {published.some((s) => s.sourceType === 'aggregator') && ' Numbers from a third-party table are marked in the table below.'}
      </figcaption>
      <details className="chart-table">
        <summary>Show the Numbers as a Table</summary>
        <table>
          <thead>
            <tr><th scope="col">School</th><th scope="col">GPA</th><th scope="col">MCAT</th><th scope="col">From</th></tr>
          </thead>
          <tbody>
            {rows.map((school) => (
              <tr key={school.id}>
                <th scope="row">{school.name}</th>
                <td>{isPlaceholder(school) ? 'None' : gpaText(school.gpa)}</td>
                <td>{isPlaceholder(school) ? 'None' : mcatText(school.mcat)}</td>
                <td>{SOURCE_LABELS[school.sourceType] ?? 'Not listed'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
