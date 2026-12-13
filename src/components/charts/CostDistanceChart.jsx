import { useState } from 'react';
import { CLASSIFICATION_LABELS } from '../../utils/scoring';
import { formatOdds } from '../../utils/summary';
import { formatHoursShort, formatMoney, formatMoneyShort } from '../../utils/schoolFacts';
import { ODDS_ORDER } from '../../utils/odds';

// Round tick steps: 1, 2, 2.5, or 5 times a power of ten.
function niceStep(range, count) {
  const raw = range / count;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const scaled = raw / magnitude;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10;
  return step * magnitude;
}

function makeTicks(min, max, count = 4) {
  const low = max - min < 1e-9 ? min - 1 : min;
  const step = niceStep(max - low, count);
  const ticks = [];
  for (let value = Math.floor(low / step) * step; value < max + step - 1e-9; value += step) {
    ticks.push(Math.round(value * 1000) / 1000);
  }
  return ticks;
}

// Her starred schools by yearly cost and drive time, colored by her odds.
export default function CostDistanceChart({ schools }) {
  const [activeId, setActiveId] = useState(null);
  const drivable = schools.filter((s) => s.travel && !s.travel.flight && Number.isFinite(s.travel.hours));
  const withTotal = drivable.filter((s) => s.costs?.total != null);
  const withTuition = drivable.filter((s) => s.costs?.tuition != null);
  const useTotal = withTotal.length >= withTuition.length;
  const points = (useTotal ? withTotal : withTuition).map((school) => ({
    school,
    x: school.travel.hours,
    y: useTotal ? school.costs.total : school.costs.tuition,
  }));

  if (points.length < 2) return null;

  const xTicks = makeTicks(0, Math.max(...points.map((p) => p.x)));
  const yValues = points.map((p) => p.y);
  const yTicks = makeTicks(Math.min(...yValues), Math.max(...yValues));
  const xMax = xTicks[xTicks.length - 1];
  const yMin = yTicks[0];
  const yMax = yTicks[yTicks.length - 1];
  const left = (x) => (x / xMax) * 100;
  const bottom = (y) => ((y - yMin) / (yMax - yMin)) * 100;
  const present = ODDS_ORDER.filter((id) => points.some((p) => p.school.classification === id));
  const active = points.find((p) => p.school.id === activeId);
  const missing = schools.length - points.length;
  const costLabel = useTotal ? 'Total Cost per Year' : 'Tuition and Fees per Year';

  function describe(point) {
    const { school } = point;
    const note = school.details?.costNote ? ` ${school.details.costNote}` : '';
    return `${school.name}: ${formatMoney(point.y)} a year, ${formatHoursShort(point.x)} by car, ${CLASSIFICATION_LABELS[school.classification].toLowerCase()} odds (${formatOdds(school.probability)}).${note}`;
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
              className={`dot odds-${point.school.classification}${point.school.id === activeId ? ' is-active' : ''}`}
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
              <span>{formatMoney(active.y)} a year</span>
              <span>{formatHoursShort(active.x)} by car</span>
              <span>{CLASSIFICATION_LABELS[active.school.classification]} odds, {formatOdds(active.school.probability)}</span>
            </div>
          )}
        </div>
        <div className="scatter-x" aria-hidden="true">
          {xTicks.map((tick) => <span key={tick} style={{ left: `${left(tick)}%` }}>{tick} hr</span>)}
        </div>
      </div>
      <p className="axis-title is-x">Hours by Car from Home</p>
      <p className="chart-readout" aria-live="polite">
        {active ? describe(active) : 'Tap or hover over a dot to see which school it is.'}
      </p>
      <ul className="chart-legend" aria-label="Your odds">
        {present.map((id) => (
          <li key={id} className={`odds-${id}`}>
            <span className="swatch" aria-hidden="true" />
            {CLASSIFICATION_LABELS[id]}
          </li>
        ))}
      </ul>
      <figcaption className="chart-caption">
        Each dot is a school on your list. Lower is cheaper and further left is closer to home.
        {useTotal ? ' Costs include tuition, housing, food, and other expenses.' : ' Costs are tuition and fees only.'}
        {missing > 0 && ` ${missing === 1 ? "1 school on your list isn't" : `${missing} schools on your list aren't`} shown: there's no ${useTotal ? 'total cost' : 'tuition'} figure yet, or you'd need to fly.`}
      </figcaption>
    </figure>
  );
}
