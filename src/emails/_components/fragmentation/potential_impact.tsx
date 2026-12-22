import { Column, Row, Section } from '@react-email/components';
import clsx from 'clsx';
import type { ComponentProps } from 'react';

import type { ScreeningResults } from '@/actions/getFragmentationEventScreeningResults';
import { createEmailTranslator } from '@/emails/_utils/utils';

type FragmentationPotentialImpactProps = {
  data: ScreeningResults[];
} & ComponentProps<'table'>;

/** Match the other email tables with a 50% first column. */
const COLUMN_WIDTHS = ['50%', '12.5%', '12.5%', '12.5%', '12.5%'] as const;

export const FragmentationPotentialImpact = ({ data, ...props }: FragmentationPotentialImpactProps) => {
  const t = createEmailTranslator({ namespace: 'Emails.Fragmentation.Potential_impact' });

  return (
    <Section {...props}>
      <Row
        className="text-sm !w-full"
      >
        <Column
          className="px-2 py-1 text-sm font-bold align-top"
          style={{ width: COLUMN_WIDTHS[0] }}
        >
          {t('object')}
        </Column>
        <Column
          className="px-2 py-1 text-sm font-bold align-top"
          style={{ width: COLUMN_WIDTHS[1] }}
        >
          {t('norad_id')}
        </Column>
        <Column
          className="px-2 py-1 text-sm font-bold align-top"
          style={{ width: COLUMN_WIDTHS[2] }}
        >
          {t('estimated_mass')}
        </Column>
        <Column
          className="px-2 py-1 text-sm font-bold align-top"
          style={{ width: COLUMN_WIDTHS[3] }}
        >
          {t('current')}
        </Column>
        <Column
          className="px-2 py-1 text-sm font-bold align-top"
          style={{ width: COLUMN_WIDTHS[4] }}
        >
          {t('predicted')}
        </Column>
      </Row>
      {data.map(({ object_name, norad_id, mass, current_tally, fragments_tally }, index) => {
        return (
          <Row
            key={norad_id}
            className={clsx('text-sm !w-full', {
              'bg-[#f2f2f2]': index % 2 === 1,
            })}
          >
            <Column
              className="px-2 py-1 text-sm font-bold align-top"
              style={{ width: COLUMN_WIDTHS[0] }}
            >
              {object_name}
            </Column>
            <Column
              className="px-2 py-1 text-sm align-top"
              style={{ width: COLUMN_WIDTHS[1] }}
            >
              {norad_id}
            </Column>
            <Column
              className="px-2 py-1 text-sm align-top"
              style={{ width: COLUMN_WIDTHS[2] }}
            >
              {mass
                ? `${mass} kg`
                : 'Unknown'}
            </Column>
            <Column
              className="px-2 py-1 text-sm align-top"
              style={{ width: COLUMN_WIDTHS[3] }}
            >
              {current_tally}
            </Column>
            <Column
              className="px-2 py-1 text-sm align-top"
              style={{ width: COLUMN_WIDTHS[4] }}
            >
              {fragments_tally}
            </Column>
          </Row>
        );
      })}
    </Section>
  );
};
