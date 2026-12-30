import { describe, expect, it } from 'vitest';

import { buildReentryMapCollections } from './reentryMapGeojson';

describe('buildReentryMapCollections', () => {
  it('splits flightpath, overflight and fragment points by pass', () => {
    const collections = buildReentryMapCollections([
      {
        latitude: 51.5,
        longitude: -0.1,
        region: ['country.UK'],
        pass: null,
        overflight: '2026-11-21T00:20:00Z',
        fragments: [{ latitude: 51.6, longitude: -0.2, region: null }],
      },
      {
        latitude: 52,
        longitude: -1,
        region: null,
        pass: 1,
        overflight: '2026-11-21T00:10:00Z',
        fragments: [],
      },
    ], ['2026-11-21T00:10:00Z']);

    expect(collections.flightpaths[0]?.features).toHaveLength(1);
    expect(collections.flightpaths[1]?.features).toHaveLength(1);
    expect(collections.fragments[0]?.features).toHaveLength(1);
    expect(collections.overflightTime).toEqual(['2026-11-21T00:10:00Z']);
  });
});
