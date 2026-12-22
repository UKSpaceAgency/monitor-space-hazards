import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

import { getConjunctionReports } from '@/actions/getConjunctionReports';
import getConjunctionUniqueEvent from '@/actions/getConjunctionUniqueEvent';
import { getSession } from '@/actions/getSession';
import { dayjs, FORMAT_DATE_TIME_FULL_MONTH, FORMAT_FULL_DATE } from '@/libs/Dayjs';
import Tag from '@/ui/tag/tag';
import type { ConjunctionAlertEditFormValues } from '@/utils/alertEditForm';
import { getCommentString, getExecutiveSummaryForDisplay } from '@/utils/alertEditForm';
import { isClosedownAlertType } from '@/utils/AlertType';
import { isAgencyApprover } from '@/utils/Roles';

import { ContentNavigation } from '../ContentNavigation';
import { ConjunctionAlertAccordion } from './ConjunctionAlertAccordion';
import { ConjunctionAlertExecutiveSummary } from './ConjunctionAlertExecutiveSummary';
import { ConjunctionAlertNextUpdate } from './ConjunctionAlertNextUpdate';
import { ConjunctionAlertPageButtons } from './ConjunctionAlertPageButtons';

type ConjunctionAlertPageProps = {
  shortId: string;
  searchParams?: ConjunctionAlertEditFormValues;
  footer?: ReactNode;
};

const ConjunctionAlertPage = async ({ shortId, searchParams, footer }: ConjunctionAlertPageProps) => {
  const t = await getTranslations('Conjunction_alert');
  const event = await getConjunctionUniqueEvent(shortId);
  const reports = await getConjunctionReports({ shortId, show_only_active: false });
  const session = await getSession();
  const title = t('title', { primaryObject: event.primary_object_common_name, secondaryObject: event.secondary_object_common_name });

  const lastReport = reports[reports.length - 1];
  const isClosed = isClosedownAlertType(lastReport?.alert_type);
  const closedComment = searchParams?.closed_comment ?? event.closed_comment;

  // Preview-only: show default + Level 1 / Level 2 overrides with labels.
  // Everywhere else (alert page, email) uses the shared executive_summary_comment.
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

  const pdfTitle = t(isClosed ? 'pdf_title_closed' : 'pdf_title', { primaryObject: event.primary_object_common_name, secondaryObject: event.secondary_object_common_name, reportNumber: event.report_number });

  if (!lastReport) {
    notFound();
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="govuk-heading-xl">
          {title}
          <span className="block text-lg">{dayjs(event.tca).format(FORMAT_FULL_DATE)}</span>
        </h1>
        {isClosed
        && (
          <div className="flex items-center gap-4 mb-4">
            <Tag>{t('closed')}</Tag>
            {closedComment && (
              <span>{closedComment}</span>
            )}
          </div>
        )}
      </div>
      <ContentNavigation />
      <hr className="govuk-section-break govuk-section-break--l govuk-section-break--visible" />
      <div>
        {t.rich('report_info', { number: lastReport.report_number.toString(), time: dayjs(lastReport.report_time).format(FORMAT_DATE_TIME_FULL_MONTH) })}
        <ConjunctionAlertExecutiveSummary
          report={lastReport}
          executiveSummaryComment={executiveSummaryComment}
          executiveSummaryCommentLevel1={previewLevel1}
          executiveSummaryCommentLevel2={previewLevel2}
          manoeuvreComment={searchParams?.manoeuvre_comment ?? event.manoeuvre_comment}
          isPreview={isPreview}
          isClosed={isClosed}
        />
        <ConjunctionAlertNextUpdate shortId={shortId} />
        <ConjunctionAlertAccordion event={event} report={lastReport} reports={reports} searchParams={searchParams} />
        {footer || <ConjunctionAlertPageButtons pdfTitle={pdfTitle} pdfSubtitle={closedComment ?? undefined} />}
      </div>
    </div>
  );
};

export { ConjunctionAlertPage };
