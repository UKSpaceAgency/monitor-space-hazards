import { Column, Row, Section as EmailSection } from '@react-email/components';
import clsx from 'clsx';

import type { TypeOverflightProbability, TypeReentryEventReportOut } from '@/__generated__/data-contracts';
import type { ReentryLocation, ReentryLocationGroup } from '@/emails/_utils/reentry-locations';
import {
  getPotentialImpactByAirspaceAndMaritime,
  getPotentialImpactByNation,
  getPotentialImpactByOverseasTerritories,
} from '@/emails/_utils/reentry-locations';
import { createEmailTranslator } from '@/emails/_utils/utils';
import { roundedPercent } from '@/utils/Math';

import { Section } from '../section';
import { Text } from '../text';

type ReentryPotentialImpactProps = {
  report: TypeReentryEventReportOut;
  group: ReentryLocationGroup;
};

const formatProbability = (value: number | null | undefined) =>
  value ? roundedPercent(value) : '-';

/** Wide enough for labels like "South Georgia and the South Sandwich Islands". */
const FIRST_COLUMN_WIDTH = '58%';
const OTHER_COLUMN_WIDTH = '21%';

const GROUPS: Record<
  ReentryLocationGroup,
  {
    titleKey: 'by_nation_title' | 'by_airspace_and_maritime_title' | 'by_overseas_territories_title';
    descriptionKey?: 'by_overseas_territories_description';
    emptyLocations: string;
    getImpact: (report: TypeReentryEventReportOut) => Record<string, TypeOverflightProbability> | undefined | null;
    getLocations: (report: TypeReentryEventReportOut) => ReentryLocation[];
    /** OT and airspace: white header + first row, then grey/white. UK mainland: no banding. */
    striped: boolean;
  }
> = {
  uk_mainland: {
    titleKey: 'by_nation_title',
    emptyLocations: 'UK nations',
    getImpact: report => report.impact?.by_nation,
    getLocations: getPotentialImpactByNation,
    striped: false,
  },
  maritime_and_airspace: {
    titleKey: 'by_airspace_and_maritime_title',
    emptyLocations: 'Airspace and Maritime regions',
    getImpact: report => report.impact?.maritime_and_airspace,
    getLocations: getPotentialImpactByAirspaceAndMaritime,
    striped: true,
  },
  overseas_territories_and_crown_dependencies: {
    titleKey: 'by_overseas_territories_title',
    descriptionKey: 'by_overseas_territories_description',
    emptyLocations: 'Overseas Territories or Crown Dependencies',
    getImpact: report => report.impact?.overseas_territories_and_crown_dependencies,
    getLocations: getPotentialImpactByOverseasTerritories,
    striped: true,
  },
};

export const ReentryPotentialImpact = ({ report, group }: ReentryPotentialImpactProps) => {
  const t = createEmailTranslator({ namespace: 'Emails.Reentry_alert.Potential_impact' });

  const { titleKey, descriptionKey, emptyLocations, getImpact, getLocations, striped } = GROUPS[group];

  // Like the website, the section only renders when the report carries the group
  if (!getImpact(report)) {
    return null;
  }

  const locations = getLocations(report);

  return (
    <Section title={t(titleKey)}>
      {descriptionKey && <Text>{t(descriptionKey)}</Text>}
      <EmailSection className="!w-full">
        {locations.length === 0
          ? <Text className="m-0 px-2 py-1 text-sm">{t('empty', { locations: emptyLocations })}</Text>
          : (
              <>
                <Row className="!w-full">
                  <Column
                    className="px-2 py-1 text-sm font-bold align-top"
                    style={{ width: FIRST_COLUMN_WIDTH, whiteSpace: 'nowrap' }}
                  >
                    {t('location')}
                  </Column>
                  <Column
                    className="px-2 py-1 text-sm font-bold align-top"
                    style={{ width: OTHER_COLUMN_WIDTH }}
                  >
                    {t('probability_of_debris_impact')}
                  </Column>
                  <Column
                    className="px-2 py-1 text-sm font-bold align-top"
                    style={{ width: OTHER_COLUMN_WIDTH }}
                  >
                    {t('probability_of_reentry')}
                  </Column>
                </Row>
                {locations.map((location, index) => (
                  <Row
                    key={location.key}
                    className={clsx('!w-full', {
                      // Header is always white; first content row white, then grey/white
                      'bg-[#f2f2f2]': striped && index % 2 === 1,
                    })}
                  >
                    <Column
                      className="px-2 py-1 text-sm font-bold align-top"
                      style={{ width: FIRST_COLUMN_WIDTH, whiteSpace: 'nowrap' }}
                    >
                      {location.name}
                    </Column>
                    <Column
                      className="px-2 py-1 text-sm align-top"
                      style={{ width: OTHER_COLUMN_WIDTH }}
                    >
                      {formatProbability(location.fragments_probability)}
                    </Column>
                    <Column
                      className="px-2 py-1 text-sm align-top"
                      style={{ width: OTHER_COLUMN_WIDTH }}
                    >
                      {formatProbability(location.atmospheric_probability)}
                    </Column>
                  </Row>
                ))}
              </>
            )}
      </EmailSection>
    </Section>
  );
};
