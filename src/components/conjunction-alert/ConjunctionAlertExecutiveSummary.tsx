import Link from 'next/link';
import type { RichTranslationValues } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import type { TypeConjunctionReportOut, TypeRisk } from '@/__generated__/data-contracts';
import { dayjs, FORMAT_FULL_DATE_TIME } from '@/libs/Dayjs';
import InsetText from '@/ui/inset-text/inset-text';
import { roundedPercent } from '@/utils/Math';
import { renderRiskTag } from '@/utils/Tags';

import { Markdown } from '../Markdown';
import { ConjunctionAlertExecutiveSummaryTable } from './tables/ConjunctionAlertExecutiveSummaryTable';

type ConjunctionAlertExecutiveSummaryProps = {
  report: TypeConjunctionReportOut;
  executiveSummaryComment?: string | null;
  /** Preview-only: Level 1 override shown with an explicit label. */
  executiveSummaryCommentLevel1?: string | null;
  /** Preview-only: Level 2 override shown with an explicit label. */
  executiveSummaryCommentLevel2?: string | null;
  manoeuvreComment?: string | null;
  /** Preview-only: label the default / L1 / L2 executive summary blocks. */
  isPreview?: boolean;
  isClosed?: boolean;
};

const ConjunctionAlertExecutiveSummary = async ({
  report,
  executiveSummaryComment,
  executiveSummaryCommentLevel1,
  executiveSummaryCommentLevel2,
  manoeuvreComment,
  isPreview = false,
  isClosed,
}: ConjunctionAlertExecutiveSummaryProps) => {
  const t = await getTranslations('Conjunction_alert.Executive_summary');

  const contentVariables: RichTranslationValues = {
    primaryObject: report.primary_object_common_name,
    secondaryObject: report.secondary_object_common_name,
    primaryObjectUrl: chunks => <Link href={`/satellites/${report.primary_object_norad_id}`}>{chunks}</Link>,
    secondaryObjectUrl: chunks => <Link href={`/satellites/${report.secondary_object_norad_id}`}>{chunks}</Link>,
    risk: report.risk,
    collisionProbability: roundedPercent(report.collision_probability),
    tag: chunks => renderRiskTag(chunks as TypeRisk),
    date: dayjs(report.tca_time).format(FORMAT_FULL_DATE_TIME),
  };

  return (
    <div data-pdf={t('title')}>
      <h2 data-anchor="event-summary" className="govuk-heading-l">{t('title')}</h2>
      {isClosed
        ? (
            <InsetText>
              {t.rich('closed_report', contentVariables)}
            </InsetText>
          )
        : (
            <p className="govuk-body">
              {t.rich('content', contentVariables)}
            </p>
          )}
      {executiveSummaryComment && (
        isPreview
          ? (
              <div>
                <h3 className="govuk-heading-s">{t('default_label')}</h3>
                <Markdown>
                  {executiveSummaryComment}
                </Markdown>
              </div>
            )
          : (
              <Markdown>
                {executiveSummaryComment}
              </Markdown>
            )
      )}
      {executiveSummaryCommentLevel1 && (
        <div className="mt-4">
          <h3 className="govuk-heading-s">{t('level_1_label')}</h3>
          <Markdown>
            {executiveSummaryCommentLevel1}
          </Markdown>
        </div>
      )}
      {executiveSummaryCommentLevel2 && (
        <div className="mt-4">
          <h3 className="govuk-heading-s">{t('level_2_label')}</h3>
          <Markdown>
            {executiveSummaryCommentLevel2}
          </Markdown>
        </div>
      )}
      <ConjunctionAlertExecutiveSummaryTable report={report} manoeuvreComment={manoeuvreComment} />
      {t.rich('see_further_information', { link: chunks => <a href="#further_information" className="govuk-link">{chunks}</a> })}
    </div>
  );
};

export { ConjunctionAlertExecutiveSummary };
