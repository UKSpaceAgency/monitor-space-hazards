import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import Details from '@/ui/details/details';
import { Table, TableBody, TableCell, TableCellHeader, TableHead, TableRow } from '@/ui/table/Table';
import Tag from '@/ui/tag/tag';
import { capitalized } from '@/utils/Helpers';

import type { EventAlertData, EventAlertType } from './EventAlertTypes';

type EventAlertSendCurrentStatusProps = {
  type: EventAlertType;
  detailsSummary: ReactNode;
  detailsContent: ReactNode;
  data: EventAlertData;
};

const formatRecipients = (value?: string) => {
  if (!value?.trim()) {
    return '-';
  }

  return value.split(/[,;]+/).map(email => email.trim()).filter(Boolean).join('; ') || '-';
};

const EventAlertSendCurrentStatus = ({ type, detailsSummary, detailsContent, data }: EventAlertSendCurrentStatusProps) => {
  const t = useTranslations('Forms.Send_alert.Distribution_status');
  const isReentry = type === 're-entry';

  const {
    isPriority,
    isStandard,
    isUkSatellitesOnly,
    additionalRecipients,
    additionalRecipientsLevel1,
    additionalRecipientsLevel2,
  } = data;

  return (
    <div>
      <h3 className="govuk-heading-m">{t('title')}</h3>
      <hr className="govuk-section-break govuk-section-break--m govuk-section-break--visible" />
      <Table>
        <TableHead>
          <TableRow>
            <TableCellHeader className="w-1/2">
              {t('using_distribution_lists')}
            </TableCellHeader>
            <TableCellHeader className="w-1/2">
              {t('status')}
            </TableCellHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCellHeader className="pl-10">
              {t('all_alerts', { type })}
            </TableCellHeader>
            <TableCell>
              {isStandard ? <Tag className="max-w-none">{t('sent_to_distribution_list')}</Tag> : <Tag color="grey" className="max-w-none">{t('not_sent_to_distribution_list')}</Tag>}
            </TableCell>
          </TableRow>
          {type !== 'fragmentation' && (
            <TableRow>
              <TableCellHeader className="pl-10">
                {t('priority_alert', { type })}
              </TableCellHeader>
              <TableCell>
                {isPriority ? <Tag className="max-w-none">{t('sent_to_distribution_list')}</Tag> : <Tag color="grey" className="max-w-none">{t('not_sent_to_distribution_list')}</Tag>}
              </TableCell>
            </TableRow>
          )}
          {isReentry && (
            <TableRow>
              <TableCellHeader className="pl-10">
                {t('alert_for_uk', { type: capitalized(type) })}
              </TableCellHeader>
              <TableCell>
                {isUkSatellitesOnly ? <Tag className="max-w-none">{t('sent_to_distribution_list')}</Tag> : <Tag color="grey" className="max-w-none">{t('not_sent_to_distribution_list')}</Tag>}
              </TableCell>
            </TableRow>
          )}
          <TableRow>
            <TableCellHeader colSpan={2}>
              {t('using_individual_emails')}
            </TableCellHeader>
          </TableRow>
          {isReentry
            ? (
                <>
                  <TableRow>
                    <TableCellHeader className="pl-10">
                      {t('sent_with_level_1_information')}
                    </TableCellHeader>
                    <TableCell>
                      {formatRecipients(additionalRecipientsLevel1)}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCellHeader className="pl-10">
                      {t('sent_with_level_2_information')}
                    </TableCellHeader>
                    <TableCell>
                      {formatRecipients(additionalRecipientsLevel2)}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCellHeader className="pl-10">
                      {t('sent_with_default_information')}
                    </TableCellHeader>
                    <TableCell>
                      {formatRecipients(additionalRecipients)}
                    </TableCell>
                  </TableRow>
                </>
              )
            : (
                <TableRow>
                  <TableCellHeader className="pl-10">
                    {t('individually_selected_recipients')}
                  </TableCellHeader>
                  <TableCell>
                    {formatRecipients(additionalRecipients)}
                  </TableCell>
                </TableRow>
              )}
        </TableBody>
      </Table>
      <Details summary={detailsSummary}>
        {detailsContent}
      </Details>
    </div>
  );
};

export { EventAlertSendCurrentStatus };
