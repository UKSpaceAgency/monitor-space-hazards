'use server';

import Api from '@/libs/Api';
import { buildReentryMapCollections, type ReentryMapCollections, type ReentryMapPoint } from '@/utils/reentryMapGeojson';

export async function getReentryReportMapData(reportId: string): Promise<ReentryMapCollections | null> {
  try {
    const { data } = await Api.getReentryEventReportsReentryEventReportIdMapData(reportId);
    if (!data) {
      return null;
    }

    return buildReentryMapCollections(
      (data.map_points ?? []) as ReentryMapPoint[],
      data.overflight_time ?? [],
    );
  } catch {
    return null;
  }
};
