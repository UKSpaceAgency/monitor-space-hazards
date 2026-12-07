'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import Button from '@/ui/button/button';
import ButtonGroup from '@/ui/button-group/button-group';
import Checkbox from '@/ui/checkbox/checkbox';
import Checkboxes from '@/ui/checkboxes/checkboxes';
import TextArea from '@/ui/text-area/text-area';
import { capitalized } from '@/utils/Helpers';

import type { EventAlertData, EventAlertType } from './EventAlertTypes';

type FormData = {
  isPriority: boolean;
  isStandard: boolean;
  isUkSatellitesOnly: boolean;
  additionalRecipients: string;
  haveAdditionalRecipients: boolean;
  additionalRecipientsLevel1: string;
  haveAdditionalRecipientsLevel1: boolean;
  additionalRecipientsLevel2: string;
  haveAdditionalRecipientsLevel2: boolean;
};

type EventAlertSendFormProps = {
  type: EventAlertType;
  defaultValues: EventAlertData;
};

const EventAlertSendForm = ({ type, defaultValues }: EventAlertSendFormProps) => {
  const t = useTranslations('Forms.Send_alert');

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isReentry = type === 're-entry';

  const { handleSubmit, register, reset, watch } = useForm<FormData>({
    defaultValues: {
      isPriority: defaultValues.isPriority,
      isStandard: defaultValues.isStandard,
      isUkSatellitesOnly: defaultValues.isUkSatellitesOnly,
      additionalRecipients: defaultValues.additionalRecipients || '',
      haveAdditionalRecipients: !!defaultValues.additionalRecipients?.length,
      additionalRecipientsLevel1: defaultValues.additionalRecipientsLevel1 || '',
      haveAdditionalRecipientsLevel1: !!defaultValues.additionalRecipientsLevel1?.length,
      additionalRecipientsLevel2: defaultValues.additionalRecipientsLevel2 || '',
      haveAdditionalRecipientsLevel2: !!defaultValues.additionalRecipientsLevel2?.length,
    },
    reValidateMode: 'onSubmit',
  });

  const haveAdditionalRecipients = watch('haveAdditionalRecipients');
  const haveAdditionalRecipientsLevel1 = watch('haveAdditionalRecipientsLevel1');
  const haveAdditionalRecipientsLevel2 = watch('haveAdditionalRecipientsLevel2');

  const onSubmit = async (data: FormData) => {
    const nextSearchParams = new URLSearchParams();
    if (type !== 'fragmentation') {
      nextSearchParams.set('isPriority', data.isPriority.toString());
    }
    nextSearchParams.set('isStandard', data.isStandard.toString());
    if (isReentry) {
      nextSearchParams.set('isUkSatellitesOnly', data.isUkSatellitesOnly.toString());
      nextSearchParams.set(
        'additionalRecipientsLevel1',
        data.haveAdditionalRecipientsLevel1 && data.additionalRecipientsLevel1
          ? data.additionalRecipientsLevel1.replaceAll(' ', '').split(/[,;]+/).filter(Boolean).join(';')
          : '',
      );
      nextSearchParams.set(
        'additionalRecipientsLevel2',
        data.haveAdditionalRecipientsLevel2 && data.additionalRecipientsLevel2
          ? data.additionalRecipientsLevel2.replaceAll(' ', '').split(/[,;]+/).filter(Boolean).join(';')
          : '',
      );
      nextSearchParams.set(
        'additionalRecipients',
        data.haveAdditionalRecipients && data.additionalRecipients
          ? data.additionalRecipients.replaceAll(' ', '').split(/[,;]+/).filter(Boolean).join(';')
          : '',
      );
    } else {
      nextSearchParams.set(
        'additionalRecipients',
        data.haveAdditionalRecipients && data.additionalRecipients
          ? data.additionalRecipients.replaceAll(' ', '').split(/[,;]+/).filter(Boolean).toString()
          : '',
      );
    }
    router.push(`${pathname}/review?${nextSearchParams.toString()}`);
  };

  useEffect(() => {
    if (searchParams.size > 0) {
      const values = Object.fromEntries(searchParams);
      reset({
        isStandard: values.isStandard === 'true',
        isPriority: values.isPriority === 'true',
        isUkSatellitesOnly: values.isUkSatellitesOnly === 'true',
        additionalRecipients: values.additionalRecipients || '',
        haveAdditionalRecipients: !!values.additionalRecipients?.length,
        additionalRecipientsLevel1: values.additionalRecipientsLevel1 || '',
        haveAdditionalRecipientsLevel1: !!values.additionalRecipientsLevel1?.length,
        additionalRecipientsLevel2: values.additionalRecipientsLevel2 || '',
        haveAdditionalRecipientsLevel2: !!values.additionalRecipientsLevel2?.length,
      });
    }
  }, [searchParams, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3 className="govuk-heading-m">{t('Change_distribution.title')}</h3>
      <hr className="govuk-section-break govuk-section-break--m govuk-section-break--visible" />
      <p className="govuk-body">
        {t.rich('Change_distribution.hint', {
          link: chunks => <Link className="govuk-link" href="/account/distribution-list">{chunks}</Link>,
        })}
      </p>
      <h4 className="govuk-heading-s">{t('Distribution_status.using_distribution_lists')}</h4>
      <Checkbox {...register('isStandard')}>{t('Distribution_status.all_alerts', { type })}</Checkbox>
      {type !== 'fragmentation' && <Checkbox {...register('isPriority')}>{t('Distribution_status.priority_alert', { type })}</Checkbox>}
      {isReentry && (
        <Checkbox {...register('isUkSatellitesOnly')}>{t('Distribution_status.alert_for_uk', { type: capitalized(type) })}</Checkbox>
      )}
      <h4 className="govuk-heading-s mt-6">{t('Distribution_status.using_individual_emails')}</h4>
      {isReentry
        ? (
            <Checkboxes items={[
              {
                ...register('haveAdditionalRecipientsLevel1'),
                children: t('Distribution_status.send_with_level_1_comments'),
                conditional: haveAdditionalRecipientsLevel1
                  ? (
                      <TextArea
                        className="mt-4"
                        label={t('Change_distribution.level_1_recipients_label')}
                        {...register('additionalRecipientsLevel1')}
                      />
                    )
                  : null,
              },
              {
                ...register('haveAdditionalRecipientsLevel2'),
                children: t('Distribution_status.send_with_level_2_comments'),
                conditional: haveAdditionalRecipientsLevel2
                  ? (
                      <TextArea
                        className="mt-4"
                        label={t('Change_distribution.level_2_recipients_label')}
                        {...register('additionalRecipientsLevel2')}
                      />
                    )
                  : null,
              },
              {
                ...register('haveAdditionalRecipients'),
                children: t('Distribution_status.send_with_default_comments'),
                conditional: haveAdditionalRecipients
                  ? (
                      <TextArea
                        className="mt-4"
                        label={t('Change_distribution.default_recipients_label')}
                        {...register('additionalRecipients')}
                      />
                    )
                  : null,
              },
            ]}
            />
          )
        : (
            <Checkboxes items={[{
              ...register('haveAdditionalRecipients'),
              children: t('Distribution_status.individually_selected_recipients', { type }),
              hint: t('Change_distribution.individually_selected_recipients_hint'),
              conditional: haveAdditionalRecipients
                ? <TextArea className="mt-4" label={t('Change_distribution.individually_selected_recipients_label')} {...register('additionalRecipients')} />
                : null,
            }]}
            />
          )}
      <ButtonGroup>
        <Button type="submit" aria-label={t('review_button')}>{t('review_button')}</Button>
      </ButtonGroup>
    </form>

  );
};

export { EventAlertSendForm };
