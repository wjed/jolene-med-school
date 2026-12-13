import { useState } from 'react';
import { ALL_APPLICANTS, MCAT_BANDS, gpaBand, mcatBandIndex } from '../../data/aamcGrid';
import { formatNumber } from '../../utils/summary';
import { Sources } from '../Evidence';

const TICKS = [0, 25, 50, 75, 100];

function shortLabel(band, index) {
  if (index === 0) return `<${MCAT_BANDS[1].min}`;
  if (index === MCAT_BANDS.length - 1) return `${band.min}+`;
  return String(band.min);
}

function rateText(cell) {
  return `${Math.round(cell[2])}%`;
}

// Share of MD applicants accepted somewhere, by MCAT score, for applicants in her GPA range.
export default function McatChart({ gpa, mcat }) {
  const [active, setActive] = useState(null);
  const band = gpaBand(Number(gpa));
  const cells = band ? band.cells : ALL_APPLICANTS.cells;
  const group = band ? `a GPA of ${band.label}` : 'any GPA';
  const yours = mcatBandIndex(Number(mcat) || NaN);
  const firstOverHalf = cells.findIndex((cell) => cell && cell[2] >= 50);
  const shownIndex = active ?? (yours >= 0 ? yours : null);
  const shownCell = shownIndex != null ? cells[shownIndex] : null;

  let takeaway;
  if (yours >= 0 && cells[yours]) {
    takeaway = `Your ${mcat} falls in the ${MCAT_BANDS[yours].label} range. ${rateText(cells[yours])} of applicants with ${group} who scored there got in somewhere.`;
  } else if (firstOverHalf > 0) {
    const below = cells[firstOverHalf - 1];
    takeaway = `With ${group}, applicants got in more often than not once they scored ${MCAT_BANDS[firstOverHalf].min} or higher: ${rateText(cells[firstOverHalf])} at ${MCAT_BANDS[firstOverHalf].label}, against ${rateText(below)} at ${MCAT_BANDS[firstOverHalf - 1].label}.`;
  }

  return (
    <figure className="chart">
      <p className="chart-takeaway">{takeaway}</p>
      <div className="col-chart">
        <div className="col-y" aria-hidden="true">
          {TICKS.map((tick) => <span key={tick} style={{ bottom: `${tick}%` }}>{tick}%</span>)}
        </div>
        <div className="col-plot" onMouseLeave={() => setActive(null)}>
          {TICKS.map((tick) => <span key={tick} className="gridline" style={{ bottom: `${tick}%` }} aria-hidden="true" />)}
          {cells.map((cell, index) => {
            const label = MCAT_BANDS[index].label;
            if (!cell) return <span key={label} className="col is-empty" aria-hidden="true" />;
            return (
              <button
                key={label}
                type="button"
                className={`col${index === yours ? ' is-yours' : ''}${index === shownIndex ? ' is-active' : ''}`}
                aria-label={`MCAT ${label}: ${rateText(cell)} accepted, ${formatNumber(cell[0])} of ${formatNumber(cell[1])} applicants`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(index)}
              >
                <span className="col-bar" style={{ height: `${cell[2]}%` }}>
                  {index === yours && <span className="col-you">You</span>}
                </span>
              </button>
            );
          })}
          {shownCell && (
            <div
              className={`chart-tip${shownIndex > 6 ? ' is-left' : ''}${shownIndex < 2 ? ' is-right' : ''}`}
              style={{ left: `${(shownIndex + 0.5) * 10}%`, bottom: `calc(${shownCell[2]}% + 0.75rem)` }}
              aria-hidden="true"
            >
              <strong>{rateText(shownCell)} got in</strong>
              <span>MCAT {MCAT_BANDS[shownIndex].label}</span>
              <span>{formatNumber(shownCell[0])} of {formatNumber(shownCell[1])} applicants</span>
            </div>
          )}
        </div>
        <div className="col-x" aria-hidden="true">
          {MCAT_BANDS.map((b, index) => <span key={b.label}>{shortLabel(b, index)}</span>)}
        </div>
      </div>
      <figcaption className="chart-caption">
        Share of MD applicants with {group} who were accepted to at least one U.S. MD school, by MCAT score.
        Applicants for fall 2023, 2024, and 2025, combined. Tap or hover over a bar for the counts.
      </figcaption>
      <details className="chart-table">
        <summary>Show the Numbers as a Table</summary>
        <table>
          <thead>
            <tr><th scope="col">MCAT</th><th scope="col">Applicants</th><th scope="col">Accepted</th><th scope="col">Rate</th></tr>
          </thead>
          <tbody>
            {cells.map((cell, index) => (
              <tr key={MCAT_BANDS[index].label}>
                <th scope="row">{MCAT_BANDS[index].label}</th>
                {cell ? (
                  <>
                    <td>{formatNumber(cell[1])}</td>
                    <td>{formatNumber(cell[0])}</td>
                    <td>{cell[2].toFixed(1)}%</td>
                  </>
                ) : (
                  <td colSpan={3}>Fewer than 10 applicants</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <Sources ids={['aamcGrid']} />
    </figure>
  );
}
