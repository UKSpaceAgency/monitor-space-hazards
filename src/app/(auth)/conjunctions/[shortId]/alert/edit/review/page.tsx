import { notFound, redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import getConjunctionUniqueEvent from '@/actions/getConjunctionUniqueEvent';
import { getSession } from '@/actions/getSession';
import { EventAlertReview } from '@/components/event-alert-edit/EventAlertReview';
import { dayjs, FORMAT_FULL_DATE } from '@/libs/Dayjs';
import type { ConjunctionAlertEditFormValues } from '@/utils/alertEditForm';
import { isAgencyApproverOrSuperuser } from '@/utils/Roles';

type PageProps = {
  params: Promise<{ shortId: string }>;
  searchParams: Promise<ConjunctionAlertEditFormValues>;
};

export async function generateMetadata(props: PageProps) {
  const t = await getTranslations('Conjunction_alert_edit');
  const { shortId } = await props.params;

  const event = await getConjunctionUniqueEvent(shortId);
  return {
    title: t('title', { primaryObject: event.primary_object_common_name ?? 'Unknown', secondaryObject: event.secondary_object_common_name ?? 'Unknown' }),
  };
}

export default async function ConjunctionAlertEditReview(props: PageProps) {
  const t = await getTranslations('Conjunction_alert_edit');
  const { shortId } = await props.params;
  const searchParams = await props.searchParams;

  const session = await getSession();

  if (!isAgencyApproverOrSuperuser(session?.user.role)) {
    return notFound();
  }

  if (!searchParams) {
    redirect(`/conjunctions/${shortId}/alert`);
  }
  const event = await getConjunctionUniqueEvent(shortId);
  const title = t('title', { primaryObject: event.primary_object_common_name, secondaryObject: event.secondary_object_common_name });

  const reviewValues: ConjunctionAlertEditFormValues = {
    closed_comment: searchParams.closed_comment ?? '',
    executive_summary_comment: searchParams.executive_summary_comment ?? '',
    executive_summary_comment_level_1: searchParams.executive_summary_comment_level_1 ?? '',
    executive_summary_comment_level_2: searchParams.executive_summary_comment_level_2 ?? '',
    manoeuvre_comment: searchParams.manoeuvre_comment ?? '',
    immediate_impact_comment: searchParams.immediate_impact_comment ?? '',
    short_term_impact_comment: searchParams.short_term_impact_comment ?? '',
    long_term_impact_comment: searchParams.long_term_impact_comment ?? '',
    uk_response_comment: searchParams.uk_response_comment ?? '',
    press_attention_comment: searchParams.press_attention_comment ?? '',
  };

  return (
    <div>
      <h1 className="govuk-heading-xl">
        {title}
        <span className="block text-lg">{dayjs(event.tca).format(FORMAT_FULL_DATE)}</span>
      </h1>
      <EventAlertReview shortId={shortId} values={reviewValues} description={t('review_description', { shortId })} />
    </div>
  );
}
