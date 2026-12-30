import { notFound, redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { getReentryEvent } from '@/actions/getReentryEvent';
import { getSession } from '@/actions/getSession';
import { ReentryAlertPage } from '@/components/re-entry-alert/ReentryAlertPage';
import { isSatteliteUser } from '@/utils/Roles';

type PageProps = {
  params: Promise<{ shortId: string; reportNumber: string }>;
  searchParams?: Promise<{ download?: string }>;
};

const parseReportNumber = (value: string) => {
  if (!/^\d+$/.test(value)) {
    return null;
  }

  const reportNumber = Number(value);
  return Number.isInteger(reportNumber) && reportNumber > 0 ? reportNumber : null;
};

export async function generateMetadata({
  params,
}: PageProps) {
  const t = await getTranslations('Reentry_alert');
  const { shortId, reportNumber: reportNumberParam } = await params;
  const reportNumber = parseReportNumber(reportNumberParam);
  const event = await getReentryEvent(shortId);

  return {
    title: t('pdf_title', {
      objectName: event.object_name ?? 'Unknown object',
      reportNumber: reportNumber?.toString() ?? reportNumberParam,
    }),
  };
}

export default async function ReentryAlertReportSnapshot({
  params,
  searchParams,
}: PageProps) {
  const session = await getSession();
  const role = session?.user.role;
  const { shortId, reportNumber: reportNumberParam } = await params;
  const reportNumber = parseReportNumber(reportNumberParam);
  const download = (await searchParams)?.download;

  if (isSatteliteUser(role)) {
    return redirect(`/re-entries/${shortId}`);
  }

  if (reportNumber == null) {
    notFound();
  }

  return (
    <ReentryAlertPage
      shortId={shortId}
      reportNumber={reportNumber}
      autoDownloadPdf={download === 'pdf'}
    />
  );
}
