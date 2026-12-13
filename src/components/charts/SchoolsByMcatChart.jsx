import { useState } from 'react';
import { MED_SCHOOLS } from '../../data/medSchools';
import { mcatCoverage, mcatRange, steepestStretch } from '../../utils/mcatCoverage';
import { makeTicks } from './ticks';

const { low: LOW, high: HIGH } = mcatRange(MED_SCHOOLS);
const { scores: SCORES, series: SERIES } = mcatCoverage(MED_SCHOOLS, LOW, HIGH);
const Y_TICKS = makeTicks(0, Math.max(...SERIES.map((s) => s.total)), 4);
const Y_MAX = Y_TICKS[Y_TICKS.length - 1];
const X_TICKS = SCORES.filter((score) => score % 5 === 0);
const MD = SERIES.find((s) => s.degree === 'MD');
const DO = SERIES.find((s) => s.degree === 'DO');
const PLACEHOLDERS = MED_SCHOOLS.filter((s) => s.sourceType === 'estimate').length;
const THIRD_PARTY_MD = MED_SCHOOLS.filter((s) => s.degree === 'MD' && s.sourceType === 'aggregator').length;
const MIDDLE = Math.round((LOW + HIGH) / 2);

const left = (score) => ((Math.min(HIGH, Math.max(LOW, score)) - LOW) / (HIGH - LOW)) * 100;
const bottom = (count) => (count / Y_MAX) * 100;
const round = (value) => Math.round(value * 100) / 100;

// A step line in a 100 x 100 box: each count holds until the next score.
function stepPath(counts) {
  return counts.map((count, i) => {
    const x = round(left(SCORES[i]));
    const y = round(100 - bottom(count));
    return i === 0 ? `M${x} ${y}` : `H${x} V${y}`;
  }).join(' ');
}

const PATHS = Object.fromEntries(SERIES.map((s) => [s.degree, stepPath(s.counts)]));

function countAt(series, score) {
  if (score < LOW) return 0;
  if (score > HIGH) return series.total;
  return series.counts[score - LOW];
}

function describe(score) {
  return `At ${score}: ${countAt(MD, score)} of ${MD.total} MD schools and ${countAt(DO, score)} of ${DO.total} DO schools have a typical MCAT at or below ${score}.`;
}

// How many schools have a typical entering MCAT at or below each score, MD and DO.
export default function SchoolsByMcatChart({ mcat }) {
  const [active, setActive] = useState(null);
  const yours = Number(mcat) || null;
  const base = yours ?? MIDDLE;
  const shown = active ?? yours;

  let takeaway;
  if (yours) {
    takeaway = `Your ${yours} is at or above the typical MCAT at ${countAt(MD, yours)} of ${MD.total} MD schools and ${countAt(DO, yours)} of ${DO.total} DO schools.`;
  } else {
    const stretch = steepestStretch(SCORES, MD.counts);
    takeaway = `From ${stretch.from} to ${stretch.to}, the number of MD schools with a typical MCAT at or below the score goes from ${stretch.fromCount} to ${stretch.toCount} of ${MD.total}.`;
  }

  function scoreAt(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = rect.width > 0 ? (event.clientX - rect.left) / rect.width : 0;
    return Math.round(LOW + Math.min(1, Math.max(0, ratio)) * (HIGH - LOW));
  }

  function onKeyDown(event) {
    const current = active ?? base;
    const moves = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -5, PageUp: 5 };
    let next = null;
    if (event.key in moves) next = current + moves[event.key];
    else if (event.key === 'Home') next = LOW;
    else if (event.key === 'End') next = HIGH;
    if (next == null) return;
    event.preventDefault();
    setActive(Math.min(HIGH, Math.max(LOW, next)));
  }

  const tipSide = active != null && left(active) > 60 ? ' is-left' : active != null && left(active) < 40 ? ' is-right' : '';

  return (
    <figure className="chart">
      <p className="chart-takeaway">{takeaway}</p>
      <p className="axis-title">Schools With a Typical MCAT at or Below the Score</p>
      <div className={`line-chart${yours ? ' has-ref' : ''}`}>
        <div className="scatter-y" aria-hidden="true">
          {Y_TICKS.map((tick) => <span key={tick} style={{ bottom: `${bottom(tick)}%` }}>{tick}</span>)}
        </div>
        <div
          className="line-plot"
          role="slider"
          tabIndex={0}
          aria-label="MCAT score"
          aria-valuemin={LOW}
          aria-valuemax={HIGH}
          aria-valuenow={shown ?? base}
          aria-valuetext={describe(shown ?? base)}
          onPointerMove={(event) => setActive(scoreAt(event))}
          onPointerDown={(event) => setActive(scoreAt(event))}
          onPointerLeave={(event) => { if (event.pointerType === 'mouse') setActive(null); }}
          onFocus={() => setActive((current) => current ?? base)}
          onBlur={() => setActive(null)}
          onKeyDown={onKeyDown}
        >
          {Y_TICKS.map((tick) => <span key={`y${tick}`} className="gridline" style={{ bottom: `${bottom(tick)}%` }} aria-hidden="true" />)}
          {X_TICKS.map((tick) => <span key={`x${tick}`} className="gridline is-vertical" style={{ left: `${left(tick)}%` }} aria-hidden="true" />)}
          <svg className="line-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {SERIES.map((s) => <path key={s.degree} className={`series-${s.degree.toLowerCase()}`} d={PATHS[s.degree]} />)}
          </svg>
          {yours && (
            <span className="ref-line" style={{ left: `${left(yours)}%` }} aria-hidden="true">
              <span className="ref-label">You: {yours}</span>
            </span>
          )}
          {shown != null && SERIES.map((s) => (
            <span
              key={s.degree}
              className={`line-point series-${s.degree.toLowerCase()}`}
              style={{ left: `${left(shown)}%`, bottom: `${bottom(countAt(s, shown))}%` }}
              aria-hidden="true"
            />
          ))}
          {active != null && (
            <>
              <span className="crosshair" style={{ left: `${left(active)}%` }} aria-hidden="true" />
              <div className={`chart-tip${tipSide}`} style={{ left: `${left(active)}%`, top: '0.5rem' }} aria-hidden="true">
                <strong>MCAT {active}</strong>
                {SERIES.map((s) => (
                  <span key={s.degree} className={`tip-line series-${s.degree.toLowerCase()}`}>
                    <span className="line-key" />
                    {s.degree}: {countAt(s, active)} of {s.total} schools
                  </span>
                ))}
              </div>
            </>
          )}
          {SERIES.map((s) => (
            <span
              key={s.degree}
              className={`line-end series-${s.degree.toLowerCase()}`}
              style={{ bottom: `${bottom(s.total)}%` }}
              aria-hidden="true"
            >
              <span className="line-key" />
              {s.degree}
            </span>
          ))}
        </div>
        <div className="scatter-x" aria-hidden="true">
          {X_TICKS.map((tick) => <span key={tick} style={{ left: `${left(tick)}%` }}>{tick}</span>)}
        </div>
      </div>
      <p className="axis-title is-x">MCAT Score</p>
      <p className="chart-readout" aria-live="polite">
        {active != null ? describe(active) : 'Tap or hover over the chart to read any score.'}
      </p>
      <figcaption className="chart-caption">
        Each line counts the schools whose entering class has a typical MCAT (median or average) at or below each score:
        {` ${MD.total} MD and ${DO.total} DO schools.`}
        {PLACEHOLDERS > 0 && ` It leaves out ${PLACEHOLDERS} ${PLACEHOLDERS === 1 ? 'school that hasn\'t' : 'schools that haven\'t'} published one.`}
        {THIRD_PARTY_MD > 0 && ` ${THIRD_PARTY_MD} of the MD numbers come from a third-party table, because most schools don't publish their own.`}
        {' '}Each school's source is on the Schools tab.
      </figcaption>
      <details className="chart-table">
        <summary>Show the Numbers as a Table</summary>
        <table>
          <thead>
            <tr><th scope="col">MCAT</th><th scope="col">MD Schools</th><th scope="col">DO Schools</th></tr>
          </thead>
          <tbody>
            {SCORES.map((score) => (
              <tr key={score}>
                <th scope="row">{score}</th>
                <td>{countAt(MD, score)} of {MD.total}</td>
                <td>{countAt(DO, score)} of {DO.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
