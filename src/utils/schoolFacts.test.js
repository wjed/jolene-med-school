import { describe, expect, it } from 'vitest';
import {
  describeInStateShare, describeTravel, formatDriveHours, formatMoney, getCosts, getTravel, inStateShare, straightLineMiles,
} from './schoolFacts';

describe('in-state share', () => {
  const school = { state: 'CA', stateName: 'California', inStatePercent: 96.6 };

  it('flags schools that fill 90% or more of the class from their own state', () => {
    expect(inStateShare(school, 'VA')).toBe(97);
    expect(inStateShare({ ...school, inStatePercent: 89.4 }, 'VA')).toBeNull();
    expect(inStateShare({ ...school, inStatePercent: undefined }, 'VA')).toBeNull();
  });

  it('does not flag schools in the applicant\'s own state', () => {
    expect(inStateShare(school, 'CA')).toBeNull();
  });

  it('names the state', () => {
    expect(describeInStateShare(school, 97).short).toBe('97% California residents');
  });
});

const origin = { lat: 39.0, lon: -77.4 };

describe('drive times', () => {
  it('measures straight-line distance in miles', () => {
    const dc = { lat: 38.9072, lon: -77.0369 };
    const philadelphia = { lat: 39.9526, lon: -75.1652 };
    const miles = straightLineMiles(dc, philadelphia);

    expect(miles).toBeGreaterThan(115);
    expect(miles).toBeLessThan(130);
  });

  it('prefers a routed drive time over an estimate', () => {
    const travel = getTravel({ state: 'VA' }, { lat: 38.03, lon: -78.5, driveHours: 2.1, driveMiles: 118 }, origin);

    expect(travel).toEqual({ hours: 2.1, miles: 118, estimated: false });
  });

  it('estimates from coordinates when there is no routed time', () => {
    const travel = getTravel({ state: 'VA' }, { lat: 38.03, lon: -78.5 }, origin);

    expect(travel.estimated).toBe(true);
    expect(travel.hours).toBeGreaterThan(1.5);
    expect(travel.hours).toBeLessThan(3.5);
  });

  it('says to fly for schools with no road route', () => {
    expect(getTravel({ state: 'PR' }, null, origin)).toEqual({ flight: true });
    expect(describeTravel({ flight: true })).toBe("you'd need to fly");
  });

  it('writes hours the way people say them', () => {
    expect(formatDriveHours(0.5)).toBe('under an hour');
    expect(formatDriveHours(1.1)).toBe('about 1 hour');
    expect(formatDriveHours(1.4)).toBe('about an hour and a half');
    expect(formatDriveHours(2.6)).toBe('about 2 and a half hours');
    expect(formatDriveHours(3.9)).toBe('about 4 hours');
    expect(formatDriveHours(37.6)).toBe('about 38 hours');
  });
});

describe('costs', () => {
  const details = { tuitionResident: 40000, tuitionNonresident: 60000, coaResident: 70000, coaNonresident: 90000, costYear: '2025-26' };

  it('uses the in-state rate only for residents of the same state', () => {
    const school = { state: 'VA', ownership: 'Public' };

    expect(getCosts({ state: 'VA' }, school, details)).toMatchObject({ tuition: 40000, total: 70000, rate: 'in-state' });
    expect(getCosts({ state: 'PA' }, school, details)).toMatchObject({ tuition: 60000, total: 90000, rate: 'out-of-state' });
  });

  it('never shows an in-state price to an out-of-state applicant at a public school', () => {
    const school = { state: 'VA', ownership: 'Public' };

    expect(getCosts({ state: 'PA' }, school, { tuitionResident: 40000 })).toBeNull();
  });

  it('treats a single price at a private school as the price for everyone', () => {
    const school = { state: 'PA', ownership: 'Private' };

    expect(getCosts({ state: 'VA' }, school, { tuitionNonresident: 65000 })).toMatchObject({ tuition: 65000, rate: null });
  });

  it('formats dollars without cents', () => {
    expect(formatMoney(62354)).toBe('$62,354');
  });
});
