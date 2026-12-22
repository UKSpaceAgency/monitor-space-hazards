'use server';

import { revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';

import type { TypeFragmentationEventPatch } from '@/__generated__/data-contracts';
import Api from '@/libs/Api';
import type { FragmentationAlertEditFormValues } from '@/utils/alertEditForm';
import { mapFragmentationEditFormToPatch } from '@/utils/alertEditForm';

import { REVALIDATION_TAGS } from './tags';

export async function patchFragmentationEvent(short_id: string, data: FragmentationAlertEditFormValues | Record<string, string>) {
  await Api.patchFragmentationEventsShortId(
    short_id,
    mapFragmentationEditFormToPatch(data) as TypeFragmentationEventPatch,
  );
  revalidateTag(REVALIDATION_TAGS.GET_FRAGMENTATION_EVENT);
  redirect(`/fragmentations/${short_id}`);
}
