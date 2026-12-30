import type { Feature, FeatureCollection, Point } from 'geojson';

import { jsonRegionsMap } from '@/utils/Regions';

type MapPoint = {
  overflight?: string;
  latitude: number;
  longitude: number;
  region: string | string[] | null;
  pass: number | null;
};

type MapFragment = {
  latitude: number;
  longitude: number;
  numFrags?: number;
  region: string | string[] | null;
};

export type ReentryMapPoint = MapPoint & {
  fragments?: MapFragment[];
};

export type ReentryMapCollections = {
  overflightTime: string[];
  flightpaths: Record<number, FeatureCollection<Point>>;
  fragments: Record<number, FeatureCollection<Point>>;
};

const generateFeature = (point: MapPoint, type: 'overflight' | 'fragments' | 'flightpath'): Feature<Point> => ({
  type: 'Feature',
  geometry: {
    type: 'Point',
    coordinates: [point.longitude, point.latitude],
  },
  properties: {
    regions: Array.isArray(point.region) && point.region.length > 0
      ? point.region.map((el) => {
          const [, last] = el.split('.');
          return jsonRegionsMap[last ?? ''] ?? last;
        }).join(', ')
      : null,
    type,
    ...point,
  },
});

const emptyCollection = (): FeatureCollection<Point> => ({
  type: 'FeatureCollection',
  features: [],
});

export const buildReentryMapCollections = (
  mapPoints: ReentryMapPoint[],
  overflightTime: string[],
): ReentryMapCollections => {
  const flightpaths: Record<number, FeatureCollection<Point>> = {
    0: emptyCollection(),
  };
  const fragments: Record<number, FeatureCollection<Point>> = {
    0: emptyCollection(),
  };

  overflightTime.forEach((_, index) => {
    const number = index + 1;
    flightpaths[number] = emptyCollection();
    fragments[number] = emptyCollection();
  });

  const sortedPoints = [...mapPoints].sort((a, b) => Date.parse(b.overflight ?? '') - Date.parse(a.overflight ?? ''));

  for (const point of sortedPoints) {
    if (point.pass) {
      flightpaths[point.pass]?.features.push(generateFeature(point, 'overflight'));
    } else {
      flightpaths[0]?.features.push(generateFeature(point, 'flightpath'));
    }

    if (point.fragments && point.fragments.length > 0) {
      for (const fragment of point.fragments) {
        const fragmentPoint = {
          ...fragment,
          pass: point.pass,
          overflight: point.overflight,
        };
        if (point.pass) {
          fragments[point.pass]?.features.push(generateFeature(fragmentPoint, 'fragments'));
        } else {
          fragments[0]?.features.push(generateFeature(fragmentPoint, 'fragments'));
        }
      }
    }
  }

  return {
    overflightTime,
    flightpaths,
    fragments,
  };
};
