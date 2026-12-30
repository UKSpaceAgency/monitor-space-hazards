'use client';

import type { TypeEventHighestImpact, TypeReentryEventReportOut } from '@/__generated__/data-contracts';
import { dayjs, FORMAT_DATE_TIME_FULL_MONTH } from '@/libs/Dayjs';
import type { TranslatedColumnDef } from '@/types';
import { formatNumber } from '@/utils/Math';
import { getReentryFragmentsRisk } from '@/utils/ReentryRisk';
import { renderRiskTag } from '@/utils/Tags';

import { ReentryAlertHistoryReportCell } from './ReentryAlertHistoryReportCell';

export const reentryAlertHistoryColumns: TranslatedColumnDef<TypeReentryEventReportOut>[] = [
  {
    header: 'Reentry_alert_history.report_number',
    id: 'report_number',
    enableSorting: false,
    cell: ({ row }) => <ReentryAlertHistoryReportCell report={row.original} />,
  },
  {
    header: 'Reentry_alert_history.report_time',
    accessorKey: 'report_time',
    enableSorting: false,
    cell: ({ getValue }) => {
      const value = getValue<string>();
      return dayjs(value).format(FORMAT_DATE_TIME_FULL_MONTH);
    },
  },
  {
    header: 'Reentry_alert_history.risk',
    accessorKey: 'highest_impact',
    enableSorting: false,
    cell: ({ getValue, row: { original: { object_name } } }) => {
      const highestImpact = getValue<TypeEventHighestImpact | null>();
      const risk = getReentryFragmentsRisk({
        fragmentsRisk: highestImpact?.highest_risk,
        objectName: object_name,
      });
      return renderRiskTag(risk);
    },
  },
  {
    header: 'Reentry_alert_history.reentry_time',
    enableSorting: false,
    accessorKey: 'decay_epoch',
    size: 70,
    cell: ({ getValue }) => {
      const value = getValue<string>();
      return value ? dayjs(value).format(FORMAT_DATE_TIME_FULL_MONTH) : '-';
    },
  },
  {
    header: 'Reentry_alert_history.uncertainty_window',
    enableSorting: false,
    accessorKey: 'uncertainty_window',
    size: 70,
    cell: ({ getValue }) => `+/- ${formatNumber(getValue<number>())}`,
  },
];
