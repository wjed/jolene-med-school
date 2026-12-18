// US Census 1:10m boundaries from us-atlas 3.0.1, distributed under the
// accompanying ISC license. https://github.com/topojson/us-atlas
import atlas from '../data/states-10m.json';
import { US_STATES } from '../data/states';
import { SCHOOL_DETAILS_META } from '../data/schoolDetails';

// Spherical Albers projection. Project campus and state coordinates together.
const radians = Math.PI / 180;
const south = Math.sin(29.5 * radians);
const north = Math.sin(45.5 * radians);
const n = (north + south) / 2;
const c = 1 + south * north;
export function project({ lat, lon }) {
  const radius = 6371 * Math.sqrt(c - 2 * n * Math.sin(lat * radians)) / n;
  const angle = (lon + 96) * radians * n;
  return { x: radius * Math.sin(angle), y: radius * Math.cos(angle) };
}
export const origin = project(SCHOOL_DETAILS_META.origin);

const { translate, scale } = atlas.transform;
const arcs = atlas.arcs.map((arc) => {
  let x = 0;
  let y = 0;
  return arc.map(([dx, dy]) => {
    x += dx;
    y += dy;
    const point = project({ lon: translate[0] + x * scale[0], lat: translate[1] + y * scale[1] });
    return [Math.round(point.x * 10) / 10, Math.round(point.y * 10) / 10];
  });
});

function polygonPath(ring) {
  const coordinates = ring.flatMap((i) => i < 0 ? [...arcs[~i]].reverse() : arcs[i]);
  return 'M' + coordinates.join('L') + 'Z';
}

export const shapes = atlas.objects.states.geometries.flatMap((shape) => {
  const name = shape.properties.name;
  const code = US_STATES.find(([, state]) => name === state)?.[0];
  if (!code || code === 'AK') return [];
  const polygons = shape.type === 'Polygon' ? [shape.arcs] : shape.arcs;
  return [{ code, path: polygons.flat().map(polygonPath).join('') }];
});

export function campusViewport(points, width, height) {
  const positions = [origin, ...points];
  const xs = positions.map((p) => p.x);
  const ys = positions.map((p) => p.y);
  const x1 = Math.min(...xs), x2 = Math.max(...xs);
  const y1 = Math.min(...ys), y2 = Math.max(...ys);
  const unit = Math.max((x2 - x1) / (width - 80), (y2 - y1) / (height - 80), 170 / height);
  const w = width * unit, h = height * unit;
  const x = (x1 + x2 - w) / 2, y = (y1 + y2 - h) / 2;
  return {
    box: [x, y, w, h].join(' '),
    position: (p) => ({ left: (p.x - x) / w * 100 + '%', top: (p.y - y) / h * 100 + '%' }),
  };
}
