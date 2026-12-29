import { notFound } from 'next/navigation';

import type { RequestParams } from '@/__generated__/http-client';
import Api from '@/libs/Api';
import type { FragmentationAlertEditEvent } from '@/utils/alertEditForm';

import { REVALIDATION_TAGS } from './tags';

export async function getFragmentationEvent(
  short_id: string,
  params: RequestParams = {},
): Promise<FragmentationAlertEditEvent> {
  try {
    const { data } = await Api.getFragmentationEventsShortId(short_id, {
      next: { tags: [REVALIDATION_TAGS.GET_FRAGMENTATION_EVENT] },
      ...params,
    });
    return data as FragmentationAlertEditEvent;
  } catch {
    notFound();
  }
}
