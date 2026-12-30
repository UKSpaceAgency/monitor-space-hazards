'use client';

import Link from 'next/link';

import type { TypeReentryEventReportOut } from '@/__generated__/data-contracts';
import Tag from '@/ui/tag/tag';
import { isClosedownAlertType } from '@/utils/AlertType';
import { reentryReportSnapshotPath } from '@/utils/reentryReportSnapshot';

const ReentryAlertHistoryReportCell = ({ report }: { report: TypeReentryEventReportOut }) => {
  const { report_number, short_id } = report;
  const reportLabel = `Report ${report_number}`;
  const isClosed = isClosedownAlertType(report.alert_type);
  const snapshotHref = reentryReportSnapshotPath(short_id, report_number);

  return (
    <>
      <Link className="govuk-link" href={snapshotHref}>
        {short_id}
        <br />
        {reportLabel}
      </Link>
      {isClosed && <Tag className="text-sm mt-2">Closed</Tag>}
    </>
  );
};

export { ReentryAlertHistoryReportCell };
