import dayjs from 'dayjs';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { type ReactNode, Suspense } from 'react';

import { getReentryEvent } from '@/actions/getReentryEvent';
import { getReentryReportMapData } from '@/actions/getReentryReportMapData';
import { getReentryReports } from '@/actions/getReentryReports';
import { getTips } from '@/actions/getTips';
import { FORMAT_DATE_TIME_FULL_MONTH, FORMAT_FULL_DATE } from '@/libs/Dayjs';
import NotificationBanner from '@/ui/notification-banner/notification-banner';
import Spinner from '@/ui/spinner/spinner';
import Tag from '@/ui/tag/tag';
import { isClosedownAlertType } from '@/utils/AlertType';
import { getCommentString, type ReentryAlertEditFormValues } from '@/utils/reentryEditForm';
import { applyReentryReportSnapshot, findReentryReportByNumber } from '@/utils/reentryReportSnapshot';

import { ContentNavigation } from '../ContentNavigation';
import { ReentryAlertMapContainer } from './map/ReentryAlertMapContainer';
import { ReentryAlertAccordion } from './ReentryAlertAccordion';
import { ReentryAlertButtons } from './ReentryAlertButtons';
import { ReentryAlertExecutiveSummary } from './ReentryAlertExecutiveSummary';
import { ReentryAlertNextUpdate } from './ReentryAlertNextUpdate';

type ReentryAlertPageProps = {
  shortId: string;
  reportNumber?: number;
  searchParams?: ReentryAlertEditFormValues;
  footer?: ReactNode;
  autoDownloadPdf?: boolean;
};

const ReentryAlertPage = async ({ shortId, reportNumber, searchParams, footer, autoDownloadPdf = false }: ReentryAlertPageProps) => {
  const t = await getTranslations('Reentry_alert');
  const event = await getReentryEvent(shortId);
  const reports = await getReentryReports({ shortId });
  const tips = await getTips(event.norad_id);
  const isSnapshot = reportNumber != null;

  const lastReport = reports[reports.length - 1];
  const selectedReport = isSnapshot
    ? findReentryReportByNumber(reports, reportNumber)
    : lastReport;

  if (!lastReport) {
    return redirect(`/re-entries/${shortId}`);
  }

  if (!selectedReport) {
    notFound();
  }

  const displayEvent = isSnapshot
    ? applyReentryReportSnapshot(event, selectedReport)
    : event;
  const title = t('title', { objectName: displayEvent.object_name ?? 'Unknown object' });
  const lastTip = tips[0];
  const isClosed = isClosedownAlertType(selectedReport.alert_type);
  const closedComment = getCommentString(
    isSnapshot
      ? selectedReport.closed_comment
      : (searchParams?.closed_comment ?? event.closed_comment),
  );

  // Preview-only: show default + Level 1 / Level 2 overrides with labels.
  // Everywhere else (alert page, email) uses the shared executive_summary_comment.
  const isPreview = Boolean(searchParams) && !isSnapshot;
  const executiveSummaryComment = isPreview
    ? getCommentString(
        searchParams?.executive_summary_comment
        ?? event.executive_summary_comment_levels
        ?? event.executive_summary_comment,
      )
    : displayEvent.executive_summary_comment;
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

  const pdfTitle = t(isClosed ? 'pdf_title_closed' : 'pdf_title', {
    objectName: displayEvent.object_name ?? 'Unknown object',
    reportNumber: (isSnapshot ? selectedReport.report_number : event.reentry_report_number)?.toString(),
  });

  const mapCollections = isSnapshot && selectedReport.id
    ? await getReentryReportMapData(selectedReport.id)
    : null;

  return (
    <div>
      {isSnapshot && (
        <NotificationBanner heading={t.rich('report_snapshot_banner', {
          number: selectedReport.report_number.toString(),
          current: chunks => <Link className="govuk-link" href={`/re-entries/${shortId}/alert`}>{chunks}</Link>,
        })}
        />
      )}
      <div className="mb-8">
        <h1 className="govuk-heading-xl mb-0">
          {title}
          <span className="block text-lg">{dayjs(displayEvent.decay_epoch).format(FORMAT_FULL_DATE)}</span>
        </h1>
        {isClosed
        && (
          <div className="flex items-center gap-4 mt-4">
            <Tag>{t('closed')}</Tag>
            {closedComment && (
              <span>{closedComment}</span>
            )}
          </div>
        )}
      </div>
      <ContentNavigation />
      <hr className="govuk-section-break govuk-section-break--l govuk-section-break--visible" />
      {t.rich('report_info', {
        number: (isSnapshot ? selectedReport.report_number : event.reentry_report_number)?.toString(),
        time: dayjs(isSnapshot ? selectedReport.report_time : event.updated_at).format(FORMAT_DATE_TIME_FULL_MONTH),
      })}
      <Suspense fallback={<Spinner />}>
        <ReentryAlertExecutiveSummary
          event={displayEvent}
          report={selectedReport}
          executiveSummaryComment={executiveSummaryComment}
          executiveSummaryCommentLevel1={previewLevel1}
          executiveSummaryCommentLevel2={previewLevel2}
          isPreview={isPreview}
          isClosed={isClosed}
        />
      </Suspense>
      <Suspense fallback={<Spinner />}>
        {selectedReport.id && (
          <ReentryAlertMapContainer
            reentryId={shortId}
            reportId={selectedReport.report_number.toString().padStart(3, '0')}
            overflightTime={(isSnapshot ? selectedReport.overflight_time : event.overflight_time) ?? []}
            tip={lastTip}
            isClosed={isClosed}
            mapCollections={mapCollections}
          />
        )}
      </Suspense>
      <ReentryAlertNextUpdate shortId={shortId} />
      <ReentryAlertAccordion
        event={displayEvent}
        reports={reports}
        lastReport={selectedReport}
        searchParams={isSnapshot ? undefined : searchParams}
        isClosed={isClosed}
      />
      {footer || <ReentryAlertButtons pdfTitle={pdfTitle} pdfSubtitle={closedComment ?? undefined} autoDownloadPdf={autoDownloadPdf} />}
    </div>
  );
};

export { ReentryAlertPage };
