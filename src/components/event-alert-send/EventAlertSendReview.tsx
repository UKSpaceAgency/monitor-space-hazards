'use client';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';

import Button from '@/ui/button/button';
import ButtonGroup from '@/ui/button-group/button-group';
import { Table, TableBody, TableCell, TableCellHeader, TableRow } from '@/ui/table/Table';
import { getBackUrl } from '@/utils/Helpers';

import type { EventAlertSearchParams, EventAlertType } from './EventAlertTypes';
import { parseAdditionalEmails } from './EventAlertTypes';

type EventAlertSendReviewProps = {
  type: EventAlertType;
  shortId: string;
  data: EventAlertSearchParams;
  action: (id: string, data: {
    alert_type: ('alert' | 'warning' | 'uk-licensed')[];
    additional_emails: string[];
    additional_emails_level_1?: string[];
    additional_emails_level_2?: string[];
  }) => Promise<void>;
};

const EventAlertSendReview = ({ type, shortId, data, action }: EventAlertSendReviewProps) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const t = useTranslations('Forms.Send_alert.Review');
  const isReentry = type === 're-entry';

  const prevPageUrl = getBackUrl(pathname, 1, searchParams);

  const handleSubmit = () => {
    setLoading(true);

    const alertType = [
      data.isStandard === 'true' ? 'alert' : null,
      data.isUkSatellitesOnly === 'true' ? 'uk-licensed' : null,
      data.isPriority === 'true' ? 'warning' : null,
    ].filter(Boolean) as ('alert' | 'warning' | 'uk-licensed')[];

    action(shortId, {
      alert_type: alertType,
      additional_emails: parseAdditionalEmails(data.additionalRecipients),
      ...(isReentry
        ? {
            additional_emails_level_1: parseAdditionalEmails(data.additionalRecipientsLevel1),
            additional_emails_level_2: parseAdditionalEmails(data.additionalRecipientsLevel2),
          }
        : {}),
    });
  };

  return (
    <div>
      <h1 className="govuk-heading-xl mb-6">
        {t('title')}
      </h1>
      <Table>
        <TableBody>
          <TableRow>
            <TableCellHeader className="w-1/3">{t('make_this_standard', { type })}</TableCellHeader>
            <TableCell>{data.isStandard === 'true' ? 'Yes' : 'No'}</TableCell>
            <TableCell className="w-20 text-right"><Link className="govuk-link" href={prevPageUrl}>{t('change')}</Link></TableCell>
          </TableRow>
          {type !== 'fragmentation' && (
            <TableRow>
              <TableCellHeader className="w-1/3">{t('make_this_priority', { type })}</TableCellHeader>
              <TableCell>{data.isPriority === 'true' ? 'Yes' : 'No'}</TableCell>
              <TableCell className="w-20 text-right"><Link className="govuk-link" href={prevPageUrl}>{t('change')}</Link></TableCell>
            </TableRow>
          )}
          {isReentry && (
            <TableRow>
              <TableCellHeader className="w-1/3">{t('make_this_uk_satellites_only', { type })}</TableCellHeader>
              <TableCell>{data.isUkSatellitesOnly === 'true' ? 'Yes' : 'No'}</TableCell>
              <TableCell className="w-20 text-right"><Link className="govuk-link" href={prevPageUrl}>{t('change')}</Link></TableCell>
            </TableRow>
          )}
          {isReentry
            ? (
                <>
                  <TableRow>
                    <TableCellHeader className="w-1/3">{t('send_with_level_1_comments')}</TableCellHeader>
                    <TableCell className="text-ellipsis">{parseAdditionalEmails(data.additionalRecipientsLevel1).join('; ') || '-'}</TableCell>
                    <TableCell className="w-20 text-right"><Link className="govuk-link" href={prevPageUrl}>{t('change')}</Link></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCellHeader className="w-1/3">{t('send_with_level_2_comments')}</TableCellHeader>
                    <TableCell className="text-ellipsis">{parseAdditionalEmails(data.additionalRecipientsLevel2).join('; ') || '-'}</TableCell>
                    <TableCell className="w-20 text-right"><Link className="govuk-link" href={prevPageUrl}>{t('change')}</Link></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCellHeader className="w-1/3">{t('send_with_default_comments')}</TableCellHeader>
                    <TableCell className="text-ellipsis">{parseAdditionalEmails(data.additionalRecipients).join('; ') || '-'}</TableCell>
                    <TableCell className="w-20 text-right"><Link className="govuk-link" href={prevPageUrl}>{t('change')}</Link></TableCell>
                  </TableRow>
                </>
              )
            : (
                <TableRow>
                  <TableCellHeader className="w-1/3">{t('send_alerts_to_selected_users')}</TableCellHeader>
                  <TableCell className="text-ellipsis">{parseAdditionalEmails(data.additionalRecipients).join('; ') || '-'}</TableCell>
                  <TableCell className="w-20 text-right"><Link className="govuk-link" href={prevPageUrl}>{t('change')}</Link></TableCell>
                </TableRow>
              )}
        </TableBody>
      </Table>
      <p className="govuk-body">{t('hint')}</p>
      <ButtonGroup>
        <Button onClick={handleSubmit} disabled={loading} aria-label={t('send_alerts')}>{t('send_alerts')}</Button>
        <Button as="link" href={prevPageUrl} variant="secondary" aria-label={t('return')}>{t('return')}</Button>
      </ButtonGroup>
    </div>
  );
};

export { EventAlertSendReview };
