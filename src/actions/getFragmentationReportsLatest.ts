'use server';

import { notFound } from 'next/navigation';

import Api from '@/libs/Api';

export async function getFragmentationReportsLatest(short_id: string) {
  try {
    const { data } = await Api.getFragmentationReportsFragmentationEventShortIdLatest(short_id);
    return data;
  } catch {
    notFound();
  }
}
