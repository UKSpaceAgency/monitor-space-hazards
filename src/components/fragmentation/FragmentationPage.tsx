import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

import { getFragmentationEvent } from '@/actions/getFragmentationEvent';
import { getFragmentationReportsLatest } from '@/actions/getFragmentationReportsLatest';
import { getSession } from '@/actions/getSession';
import { dayjs, FORMAT_DATE_TIME_FULL_MONTH, FORMAT_FULL_DATE_TIME } from '@/libs/Dayjs';
import type { FragmentationAlertEditFormValues } from '@/utils/alertEditForm';
import { getCommentString, getExecutiveSummaryForDisplay } from '@/utils/alertEditForm';
import { isAgencyApprover } from '@/utils/Roles';

import { ContentNavigation } from '../ContentNavigation';
import { FragmentationAccordion } from './FragmentationAccordion';
import { FragmentationButtons } from './FragmentationButtons';
import { FragmentationExecutiveSummary } from './FragmentationExecutiveSummary';
import { FragmentationNextUpdate } from './FragmentationNextUpdate';

type FragmentationPageProps = {
  shortId: string;
  searchParams?: FragmentationAlertEditFormValues;
  footer?: ReactNode;
};

const FragmentationPage = async ({ shortId, searchParams, footer }: FragmentationPageProps) => {
  const t = await getTranslations('Fragmentation');
  const event = await getFragmentationEvent(shortId);
  const report = await getFragmentationReportsLatest(shortId);
  const session = await getSession();

  if (!event || !report) {
    notFound();
  }

  // Preview-only: show default + Level 1 / Level 2 overrides with labels.
  // Everywhere else show the levelled comments visible to the current user.
  const isPreview = Boolean(searchParams);
  const executiveSummaryComment = isPreview
    ? getCommentString(
        searchParams?.executive_summary_comment
        ?? event.executive_summary_comment_levels
        ?? event.executive_summary_comment,
      )
    : getExecutiveSummaryForDisplay({
        comment: event.executive_summary_comment,
        levels: event.executive_summary_comment_levels,
        showAllLevels: isAgencyApprover(session?.user.role),
      });
  const previewLevel1 = isPreview
    ? (searchParams?.executive_summary_comment_level_1?.trim()
      || event.executive_summary_comment_levels?.level_1
      || null)
    : null;
  const previewLevel2 = isPreview
    ? (searchParams?.executive_summary_comment_level_2?.trim()
      || event.executive_summary_comment_levels?.level_2
      || null)
    : null;

  return (
    <div>
      <h1 className="govuk-heading-xl">
        {t('title', { object: `${event.primary_object_common_name} ${event.secondary_object_common_name ? `vs ${event.secondary_object_common_name}` : ''}` })}
        <span className="block text-lg">{dayjs(event.event_epoch).format(FORMAT_FULL_DATE_TIME)}</span>
      </h1>
      <ContentNavigation className="mb-8" />
      {t.rich('report_info', { number: event.report_number?.toString(), time: dayjs(event.created_at).format(FORMAT_DATE_TIME_FULL_MONTH) })}
      <FragmentationExecutiveSummary
        event={event}
        report={report}
        execSummaryComment={executiveSummaryComment}
        execSummaryCommentLevel1={previewLevel1}
        execSummaryCommentLevel2={previewLevel2}
        isPreview={isPreview}
      />
      <FragmentationNextUpdate shortId={shortId} />
      <FragmentationAccordion event={event} report={report} searchParams={searchParams} />
      {footer || <FragmentationButtons title={t('title', { object: `${event.primary_object_common_name} ${event.secondary_object_common_name ? `vs ${event.secondary_object_common_name}` : ''}` })} />}
    </div>
  );
};

export { FragmentationPage };
