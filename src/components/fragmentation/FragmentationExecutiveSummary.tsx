import type { RichTranslationValues } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import type { TypeFragmentationReportOut, TypeRisk } from '@/__generated__/data-contracts';
import type { FragmentationAlertEditEvent } from '@/utils/alertEditForm';
import { renderRiskTag } from '@/utils/Tags';

import { Markdown } from '../Markdown';
import { FragmentationExecutiveSummaryTable } from './tables/FragmentationExecutiveSummaryTable';

type FragmentationExecutiveSummaryProps = {
  event: FragmentationAlertEditEvent;
  report: TypeFragmentationReportOut;
  execSummaryComment?: string | null;
  /** Preview-only: Level 1 override shown with an explicit label. */
  execSummaryCommentLevel1?: string | null;
  /** Preview-only: Level 2 override shown with an explicit label. */
  execSummaryCommentLevel2?: string | null;
  /** Preview-only: label the default / L1 / L2 executive summary blocks. */
  isPreview?: boolean;
};

const FragmentationExecutiveSummary = async ({
  event,
  report,
  execSummaryComment,
  execSummaryCommentLevel1,
  execSummaryCommentLevel2,
  isPreview = false,
}: FragmentationExecutiveSummaryProps) => {
  const t = await getTranslations('Fragmentation.Executive_summary');

  const contentVariables: RichTranslationValues = {
    risk: event?.risk ?? 'Unknown',
    tag: chunks => renderRiskTag(chunks as TypeRisk),
  };

  return (
    <div data-pdf={t('title')}>
      <h2 data-anchor="event-summary" className="govuk-heading-l">{t('title')}</h2>
      {execSummaryComment && (
        isPreview
          ? (
              <div>
                <h3 className="govuk-heading-s">{t('default_label')}</h3>
                <Markdown>
                  {execSummaryComment}
                </Markdown>
              </div>
            )
          : (
              <Markdown>
                {execSummaryComment}
              </Markdown>
            )
      )}
      {execSummaryCommentLevel1 && (
        <div className="mt-4">
          <h3 className="govuk-heading-s">{t('level_1_label')}</h3>
          <Markdown>
            {execSummaryCommentLevel1}
          </Markdown>
        </div>
      )}
      {execSummaryCommentLevel2 && (
        <div className="mt-4">
          <h3 className="govuk-heading-s">{t('level_2_label')}</h3>
          <Markdown>
            {execSummaryCommentLevel2}
          </Markdown>
        </div>
      )}
      <p className="govuk-body">
        {t.rich('content', contentVariables)}
      </p>
      <FragmentationExecutiveSummaryTable report={report} />
      {t.rich('see_further_information', { link: chunks => <a href="#further_information" className="govuk-link">{chunks}</a>,
      })}
    </div>
  );
};

export { FragmentationExecutiveSummary };
