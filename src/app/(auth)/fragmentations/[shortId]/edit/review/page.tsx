import { notFound, redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { getFragmentationEvent } from '@/actions/getFragmentationEvent';
import { getSession } from '@/actions/getSession';
import { EventAlertReview } from '@/components/event-alert-edit/EventAlertReview';
import { dayjs, FORMAT_FULL_DATE_TIME } from '@/libs/Dayjs';
import type { FragmentationAlertEditFormValues } from '@/utils/alertEditForm';
import { isAgencyApproverOrSuperuser } from '@/utils/Roles';

type PageProps = {
  params: Promise<{ shortId: string }>;
  searchParams: Promise<FragmentationAlertEditFormValues>;
};

export async function generateMetadata(props: PageProps) {
  const t = await getTranslations('Fragmentation_alert_edit');
  const { shortId } = await props.params;

  const event = await getFragmentationEvent(shortId);

  return {
    title: t('title', { object: `${event.primary_object_common_name} ${event.secondary_object_common_name ? `vs ${event.secondary_object_common_name}` : ''}` }),
  };
}

export default async function FragmentationAlertEditReview(props: PageProps) {
  const t = await getTranslations('Fragmentation_alert_edit');
  const { shortId } = await props.params;
  const searchParams = await props.searchParams;

  const session = await getSession();

  if (!isAgencyApproverOrSuperuser(session?.user.role)) {
    return notFound();
  }

  if (!searchParams) {
    redirect(`/fragmentations/${shortId}`);
  }
  const event = await getFragmentationEvent(shortId);

  const reviewValues: FragmentationAlertEditFormValues = {
    closed_comment: searchParams.closed_comment ?? '',
    executive_summary_comment: searchParams.executive_summary_comment ?? '',
    executive_summary_comment_level_1: searchParams.executive_summary_comment_level_1 ?? '',
    executive_summary_comment_level_2: searchParams.executive_summary_comment_level_2 ?? '',
    spaceflight_risk_comment: searchParams.spaceflight_risk_comment ?? '',
    orbital_analyst_comment: searchParams.orbital_analyst_comment ?? '',
    uk_response_comment: searchParams.uk_response_comment ?? '',
    press_attention_comment: searchParams.press_attention_comment ?? '',
  };

  return (
    <div>
      <h1 className="govuk-heading-xl">
        {t('title', { object: `${event.primary_object_common_name} ${event.secondary_object_common_name ? `vs ${event.secondary_object_common_name}` : ''}` })}
        <span className="block text-lg">{dayjs(event.event_epoch).format(FORMAT_FULL_DATE_TIME)}</span>
      </h1>
      <EventAlertReview shortId={shortId} values={reviewValues} description={t('review_description', { shortId })} />
    </div>
  );
}
