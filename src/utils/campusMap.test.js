import { expect, it } from 'vitest';
import { campusViewport, origin, project, shapes } from './campusMap';
import { buildCatalog } from './catalog';
import { mergeProfile } from './profileDefaults';

it('uses local state outlines for every program including Hawaii and Puerto Rico', () => {
  const catalog = buildCatalog(mergeProfile(), null, 2028);
  const codes = new Set(shapes.map((shape) => shape.code));
  for (const { path } of shapes) expect(path).not.toMatch(/NaN|undefined|Infinity/);
  for (const school of catalog) {
    expect(codes.has(school.state), school.name).toBe(true);
    expect(school.details.lat).toBeTypeOf('number');
    expect(school.details.lon).toBeTypeOf('number');
    expect(Boolean(school.travel.flight)).toBe(['HI','PR'].includes(school.state));
  }
});

it('keeps each school and the home region inside the frame at mobile and desktop widths', () => {
  const schools = buildCatalog(mergeProfile(), null, 2028);
  const points = schools.map((school) => project(school.details));
  for (const [width,height] of [[246,288],[910,425]]) {
    for (const group of [points, [origin], ...points.map((point) => [point])]) {
      const view = campusViewport(group, width, height);
      expect(view.box).not.toMatch(/NaN|undefined|Infinity/);
      for (const point of [origin,...group]) {
        const position = view.position(point);
        for (const pct of [position.top, position.left]) {
          expect(parseFloat(pct)).toBeGreaterThan(0);
          expect(parseFloat(pct)).toBeLessThan(100);
        }
      }
    }
  }
});
