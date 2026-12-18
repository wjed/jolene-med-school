import { useEffect, useRef, useState } from 'react';
import { House } from 'lucide-react';
import { campusViewport, origin, project, shapes } from '../../utils/campusMap';
import { formatHoursShort, formatMoney } from '../../utils/schoolFacts';
import { ExternalLink } from '../Evidence';

export default function CampusMap({ schools }) {
  const [id, setId] = useState(null);
  const [focus, setFocus] = useState(false);
  const [size, setSize] = useState({ width: 830, height: 385 });
  const frame = useRef(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 100 && height > 100) setSize({ width, height });
    });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);
  const points = schools.map((school) => ({ school, ...project(school.details) }));
  const active = points.find((p) => p.school.id === id) ?? points[0];
  const { school } = active;
  const view = campusViewport(focus ? [active] : points, size.width, size.height);
  const label = view.position(active);
  const states = new Set(schools.map((s) => s.state));
  return (
    <figure className="campus-map">
      <div className="map-controls">
        <select aria-label="Locate a School" className="select" value={school.id} onChange={(e) => setId(Number(e.target.value))}>
          {schools.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <button className="button" type="button" aria-pressed={focus} onClick={() => setFocus(!focus)}>{focus ? 'Fit List' : 'Focus on School'}</button>
      </div>
      <div className="map-frame" ref={frame}>
        <svg className="map-shapes" viewBox={view.box} aria-hidden="true">
          {shapes.map(({ code, path }) => <path key={code} d={path} vectorEffect="non-scaling-stroke"
            fillRule="evenodd" className={states.has(code) ? 'has-schools' : ''} />)}
        </svg>
        <div className="home-marker" style={view.position(origin)} title="Northern Virginia"><House size={14} aria-hidden="true" /></div>
        {(focus ? [active] : points).map((p) => (
          <button className={'campus-marker degree-' + p.school.degree} key={p.school.id}
            type="button" aria-pressed={p === active} aria-label={'Locate ' + p.school.name}
            title={p.school.name} style={view.position(p)} onClick={() => setId(p.school.id)}
            onFocus={() => setId(p.school.id)} />
        ))}
        <span className="map-label" style={{ top: label.top, left: `clamp(5rem, ${label.left}, 100% - 5rem)` }}>{school.city}, {school.state}</span>
      </div>
      <div className="map-legend">
        <span><House size={15} /> Northern Virginia</span>
        <span className="degree-MD"><i className="swatch" /> MD</span>
        <span className="degree-DO"><i className="swatch" /> DO</span>
      </div>
      <div className="map-readout" aria-live="polite">
        <strong>{school.name}</strong>
        <p>{school.city}, {school.state} · {school.travel.flight ? 'Flight required' : formatHoursShort(school.travel.hours) + ' drive'}
          {school.costs?.tuition != null && ' · ' + formatMoney(school.costs.tuition) + ' first-year tuition and fees (' + school.costs.year + ')'}</p>
      </div>
      <figcaption className="chart-caption">Select a marker or choose any campus from the list. Locations are approximate. Drive times exclude traffic. State outlines from <ExternalLink href="https://github.com/topojson/us-atlas">US Atlas</ExternalLink> (<ExternalLink href={import.meta.env.BASE_URL + 'us-atlas-LICENSE.txt'}>license</ExternalLink>).</figcaption>
    </figure>
  );
}
