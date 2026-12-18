import { useState } from 'react';

import { formatHoursShort, formatMoney, formatMoneyShort } from '../../utils/schoolFacts';

import { makeTicks } from './ticks';

// Keep the same cost basis regardless of which schools are selected.
export default function CostDistanceChart({ schools, years = 1 }) {
  const [activeId, setActiveId] = useState(null);
  const drivable = schools.filter((s) => s.travel && !s.travel.flight && Number.isFinite(s.travel.hours));

  const withTuition = drivable.filter((s) => s.costs?.tuition != null);

  const points = withTuition.map((school) => ({
    school,
    x: school.travel.hours,
    y: school.costs.tuition * years,
  }));

  if (points.length < 2) return <p className="section-note">Save two schools with a drive time and tuition to compare costs by distance.</p>;

  const xTicks = makeTicks(0, Math.max(...points.map((p) => p.x)));
  const yValues = points.map((p) => p.y);
  const yTicks = makeTicks(0, Math.max(10000, ...yValues));
  const xMax = xTicks[xTicks.length - 1];
  const yMin = yTicks[0];
  const yMax = yTicks[yTicks.length - 1];
  const left = (x) => (x / xMax) * 100;
  const bottom = (y) => ((y - yMin) / (yMax - yMin)) * 100;
  const present = ['MD', 'DO'].filter((id) => points.some((p) => p.school.degree === id));
  const active = points.find((p) => p.school.id === activeId);
  const missing = schools.length - points.length;
  const costLabel = years === 4 ? 'Four-Year Tuition and Fees Estimate' : 'First-Year Tuition and Fees';

  function describe(point) {
    const { school } = point;
    const note = school.details?.costNote ? ` ${school.details.costNote}` : '';
    return [school.name, school.degree, formatMoney(point.y), school.costs.year + ' rates', formatHoursShort(point.x) + ' by car'].join(' · ') + note;
  }

  return (
    <figure className="chart">
      <p className="axis-title">{costLabel}</p>
      <div className="scatter">
        <div className="scatter-y" aria-hidden="true">
          {yTicks.map((tick) => <span key={tick} style={{ bottom: `${bottom(tick)}%` }}>{formatMoneyShort(tick)}</span>)}
        </div>
        <div className="scatter-plot" onMouseLeave={() => setActiveId(null)}>
          {yTicks.map((tick) => <span key={`y${tick}`} className="gridline" style={{ bottom: `${bottom(tick)}%` }} aria-hidden="true" />)}
          {xTicks.map((tick) => <span key={`x${tick}`} className="gridline is-vertical" style={{ left: `${left(tick)}%` }} aria-hidden="true" />)}
          {points.map((point) => (
            <button
              key={point.school.id}
              type="button"
              className={'dot degree-' + point.school.degree + (point.school.id === activeId ? ' is-active' : '')}
              style={{ left: `${left(point.x)}%`, bottom: `${bottom(point.y)}%` }}
              aria-label={describe(point)}
              onMouseEnter={() => setActiveId(point.school.id)}
              onFocus={() => setActiveId(point.school.id)}
              onBlur={() => setActiveId(null)}
              onClick={() => setActiveId(point.school.id)}
            />
          ))}
          {active && (
            <div
              className={`chart-tip is-point${left(active.x) > 55 ? ' is-left' : ' is-right'}${bottom(active.y) > 60 ? ' is-below' : ''}`}
              style={{ left: `${left(active.x)}%`, bottom: `${bottom(active.y)}%` }}
              aria-hidden="true"
            >
              <strong>{active.school.name}</strong>
              <span>{formatMoney(active.y)} · {active.school.costs.year} rates</span>
              <span>{formatHoursShort(active.x)} by car</span>

            </div>
          )}
        </div>
        <div className="scatter-x" aria-hidden="true">
          {xTicks.map((tick) => <span key={tick} style={{ left: `${left(tick)}%` }}>{tick} hr</span>)}
        </div>
      </div>
      <p className="axis-title is-x">Drive Hours from Northern Virginia</p>
      <p className="chart-readout" aria-live="polite">
        {active ? describe(active) : 'Tap or hover over a dot to see which school it is.'}
      </p>
      <ul className="chart-legend" aria-label="Degree">
        {present.map((id) => (
          <li key={id} className={'degree-' + id}>
            <span className="swatch" aria-hidden="true" />
            {id}
          </li>
        ))}
      </ul>
      <figcaption className="chart-caption">
        Tuition and fees only. Each dot uses the school’s listed first-year rate{years === 4 ? ' multiplied by four' : ''}.

        {missing > 0 && ' Omitted for missing tuition or no road route · ' + missing + '.'}
      </figcaption>
    </figure>
  );
}
