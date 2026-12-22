import { useTranslations } from 'next-intl';

import type { FragmentationAlertEditEvent } from '@/utils/alertEditForm';
import { getCommentLevel, getCommentString } from '@/utils/alertEditForm';

import type { EventAlertFormField } from '../event-alert-edit/EventAlertEditForm';
import { EventAlertEditForm } from '../event-alert-edit/EventAlertEditForm';

type FragmentationAlertEditFormProps = {
  event: FragmentationAlertEditEvent;
};

const FragmentationAlertEditForm = ({ event }: FragmentationAlertEditFormProps) => {
  const tForm = useTranslations('Forms.Edit_alert');

  const executiveSummaryLevels = event.executive_summary_comment_levels;

  const formFields: EventAlertFormField[] = [{
    id: 'closed_comment',
    ariaLabel: tForm('type.closed_comment'),
    name: tForm('type.closed_comment'),
    defaultValue: getCommentString(event.closed_comment) ?? '',
    type: 'text',
    labelMode: 'edit',
    help: tForm('hint_replace_closed_comment'),
  }, {
    id: 'executive_summary_comment',
    ariaLabel: tForm('type.executive_summary_comment'),
    name: tForm('type.executive_summary_comment'),
    defaultValue: getCommentString(executiveSummaryLevels) ?? getCommentString(event.executive_summary_comment) ?? '',
    type: 'text',
    labelMode: 'edit',
    help: tForm('hint_executive_summary_default'),
  }, {
    id: 'executive_summary_comment_level_1',
    ariaLabel: tForm('type.executive_summary_comment_level_1'),
    name: tForm('type.executive_summary_comment_level_1'),
    defaultValue: getCommentLevel(executiveSummaryLevels, 'level_1'),
    type: 'text',
    labelMode: 'edit',
    help: tForm('hint_executive_summary_level_1'),
  }, {
    id: 'executive_summary_comment_level_2',
    ariaLabel: tForm('type.executive_summary_comment_level_2'),
    name: tForm('type.executive_summary_comment_level_2'),
    defaultValue: getCommentLevel(executiveSummaryLevels, 'level_2'),
    type: 'text',
    labelMode: 'edit',
    help: tForm('hint_executive_summary_level_2'),
  }, {
    id: 'spaceflight_risk_comment',
    ariaLabel: tForm('type.spaceflight_risk_comment'),
    name: tForm('type.spaceflight_risk_comment'),
    defaultValue: event.spaceflight_risk_comment || '',
    type: 'text',
    labelMode: 'edit',
    help: tForm('hint_replace_json_field', { field: 'spaceflight_risk_comment' }),
  }, {
    id: 'orbital_analyst_comment',
    ariaLabel: tForm('type.orbital_analyst_comment'),
    name: tForm('type.orbital_analyst_comment'),
    defaultValue: event.orbital_analyst_comment || '',
    type: 'text',
    labelMode: 'edit',
    help: tForm('hint_replace_json_field', { field: 'orbital_analyst_comment' }),
  }, {
    id: 'uk_response_comment',
    ariaLabel: tForm('type.uk_response_comment'),
    name: tForm('type.uk_response_comment'),
    defaultValue: event.uk_response_comment || '',
    type: 'text',
    labelMode: 'add_to',
    help: tForm('hint_add_uk_response'),
  }, {
    id: 'press_attention_comment',
    ariaLabel: tForm('type.press_attention_comment'),
    name: tForm('type.press_attention_comment'),
    defaultValue: event.press_attention_comment || '',
    type: 'text',
    labelMode: 'edit',
    help: tForm('hint_replace_json_field', { field: 'press_attention_comment' }),
  }];

  return (
    <EventAlertEditForm fields={formFields} />
  );
};

export { FragmentationAlertEditForm };
