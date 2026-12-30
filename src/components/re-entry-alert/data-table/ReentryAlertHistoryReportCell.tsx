'use client';

import { Download04Icon } from 'hugeicons-react';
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
  const pdfHref = reentryReportSnapshotPath(short_id, report_number, { downloadPdf: true });

  return (
    <>
      <Link
        className="govuk-link flex items-center gap-2"
        href={pdfHref}
        aria-label={t('download_report_pdf_label', { shortId: short_id, number: report_number.toString() })}
      >
        <Download04Icon />
        <span>
          {short_id}
          <br />
          {reportLabel}
        </span>
      </Link>
      <div className="mt-2">
        <Link className="govuk-link" href={snapshotHref}>
          {t('view_report')}
        </Link>
      </div>
      {download_url && id && (
        <div className="mt-2">
          <ReentryReportDownloadButton
            id={id}
            fileName={file_name ?? `${short_id}-report-${report_number}.json`}
            shortId={short_id}
            report={reportLabel}
            label={t('download_report_json')}
          />
        </div>
      )}
      {isClosed && <Tag className="text-sm mt-2">Closed</Tag>}
    </>
  );
};

export { ReentryAlertHistoryReportCell };
