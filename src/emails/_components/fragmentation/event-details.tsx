import { Column, Row, Section } from '@react-email/components';
import type { ComponentProps } from 'react';

import type { TypeFragmentationReportOut } from '@/__generated__/data-contracts';
import { createEmailTranslator } from '@/emails/_utils/utils';

type FragmentationEventDetailsProps = {
  report: TypeFragmentationReportOut;
} & ComponentProps<'table'>;

/** Wide enough for labels like "Object and orbit details". */
const FIRST_COLUMN_WIDTH = '50%';
const OTHER_COLUMN_WIDTH = '50%';
const WITH_SECONDARY_OBJECT_COLUMN_WIDTH = '25%';

export const FragmentationEventDetails = ({ report, ...props }: FragmentationEventDetailsProps) => {
  const t = createEmailTranslator({ namespace: 'Emails.Fragmentation.Event_details' });

  const haveSecondaryObject = Boolean(
    report.secondary_object_common_name && report.secondary_object_common_name !== null,
  );

  const firstColumnWidth = FIRST_COLUMN_WIDTH;
  const otherColumnWidth = haveSecondaryObject
    ? WITH_SECONDARY_OBJECT_COLUMN_WIDTH
    : OTHER_COLUMN_WIDTH;

  const data = [
    [t('object'), report.primary_object_common_name, report.secondary_object_common_name],
    [t('object_type'), report.primary_object_type, report.secondary_object_type],
    [t('norad_id'), report.primary_object_norad_id, report.secondary_object_norad_id],
    [t('licensing_country'), report.primary_object_licensing_country, report.secondary_object_licensing_country],
    [t('estimated_mass'), `${report.primary_object_mass ?? 'Unknown'} kg`, `${report.secondary_object_mass ?? 'Unknown'} kg`],
    [t('launch_date'), report.primary_object_launching_year, report.secondary_object_launching_year],
    [t('apogee'), `${report.primary_object_apogee ?? 'Unknown'} km`, `${report.secondary_object_apogee ?? 'Unknown'} km`],
    [t('perigee'), `${report.primary_object_perigee ?? 'Unknown'} km`, `${report.secondary_object_perigee ?? 'Unknown'} km`],
    [t('inclination'), `${report.primary_object_inclination ?? 'Unknown'}°`, `${report.secondary_object_inclination ?? 'Unknown'}°`],
  ];
  return (
    <Section {...props}>
      <Row
        className="text-sm !w-full"
      >
        <Column
          className="px-2 py-1 text-sm font-bold align-top"
          style={{ width: firstColumnWidth }}
        >
          {t('object_and_orbit_details')}
        </Column>
        <Column
          className="px-2 py-1 text-sm font-bold align-top"
          style={{ width: otherColumnWidth }}
        >
          {t('primary')}
        </Column>
        {haveSecondaryObject && (
          <Column
            className="px-2 py-1 text-sm font-bold align-top"
            style={{ width: otherColumnWidth }}
          >
            {t('secondary')}
          </Column>
        )}
      </Row>
      {data.map(([header, primary, secondary]) => {
        return (
          <Row
            key={header}
            className="text-sm !w-full"
          >
            <Column
              className="px-2 py-1 text-sm font-bold align-top"
              style={{ width: firstColumnWidth }}
            >
              {header}
            </Column>
            <Column
              className="px-2 py-1 text-sm align-top"
              style={{ width: otherColumnWidth }}
            >
              {primary}
            </Column>
            {haveSecondaryObject && (
              <Column
                className="px-2 py-1 text-sm align-top"
                style={{ width: otherColumnWidth }}
              >
                {secondary}
              </Column>
            )}
          </Row>
        );
      })}
    </Section>
  );
};
