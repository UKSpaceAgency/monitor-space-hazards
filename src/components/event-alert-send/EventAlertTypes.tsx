export type EventAlertType = 're-entry' | 'conjunction' | 'fragmentation';

export type EventAlertData = {
  isPriority: boolean;
  isStandard: boolean;
  isUkSatellitesOnly?: boolean;
  /** Default / untyped additional recipients (also used by conjunction & fragmentation). */
  additionalRecipients: string;
  /** Re-entry only: recipients for Level 1 (alert) comments. */
  additionalRecipientsLevel1?: string;
  /** Re-entry only: recipients for Level 2 (warning) comments. */
  additionalRecipientsLevel2?: string;
};

export type EventAlertSearchParams = {
  isPriority: 'true' | 'false';
  isStandard: 'true' | 'false';
  isUkSatellitesOnly?: 'true' | 'false';
  additionalRecipients?: string;
  additionalRecipientsLevel1?: string;
  additionalRecipientsLevel2?: string;
};

export const parseAdditionalEmails = (value?: string): string[] => {
  if (!value?.trim()) {
    return [];
  }

  return value
    .replaceAll(' ', '')
    .split(/[,;]+/)
    .map(email => email.trim())
    .filter(Boolean);
};
