'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

import type { TypeReentryEventReportOut } from '@/__generated__/data-contracts';
import Tag from '@/ui/tag/tag';
import { isClosedownAlertType } from '@/utils/AlertType';
import { reentryReportSnapshotPath } from '@/utils/reentryReportSnapshot';

import { ReentryReportDownloadButton } from './ReentryReportDownloadButton';

const ReentryAlertHistoryReportCell = ({ report }: { report: TypeReentryEventReportOut }) => {
  const t = useTranslations('Reentry_alert');
  const { id, report_number, short_id, download_url, file_name } = report;
  const reportLabel = `Report ${report_number}`;
  const isClosed = isClosedownAlertType(report.alert_type);
  const snapshotHref = reentryReportSnapshotPath(short_id, report_number);

  return (
    <>
      {download_url && id
        ? (
            <ReentryReportDownloadButton
              id={id}
              fileName={file_name ?? `${short_id}-report-${report_number}.json`}
              shortId={short_id}
              report={reportLabel}
            />
          )
        : reportLabel}
      <div className="mt-2">
        <Link className="govuk-link" href={snapshotHref}>
          {reportLabel}
        </Link>
      </div>
      <div className="mt-2">
        <Link
          className="govuk-link"
          href={snapshotHref}
          aria-label={t('download_report_pdf_label', { shortId: short_id, number: report_number.toString() })}
        >
          {t('download_report_pdf')}
        </Link>
      </div>
      {isClosed && <Tag className="text-sm mt-2">Closed</Tag>}
    </>
  );
};

export { ReentryAlertHistoryReportCell };
