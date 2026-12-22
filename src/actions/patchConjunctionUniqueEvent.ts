'use server';

import { revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';

import type { TypeUniqueEventUpdateTextFieldsIn } from '@/__generated__/data-contracts';
import Api from '@/libs/Api';
import type { ConjunctionAlertEditFormValues } from '@/utils/alertEditForm';
import { mapConjunctionEditFormToPatch } from '@/utils/alertEditForm';

import { REVALIDATION_TAGS } from './tags';

export async function patchConjunctionUniqueEvent(short_id: string, data: ConjunctionAlertEditFormValues | Record<string, string>) {
  await Api.patchConjunctionEventsUniqueEventShortId(
    short_id,
    mapConjunctionEditFormToPatch(data) as TypeUniqueEventUpdateTextFieldsIn,
  );
  revalidateTag(REVALIDATION_TAGS.GET_CONJUNCTION_UNIQUE_EVENT);
  redirect(`/conjunctions/${short_id}/alert`);
}
