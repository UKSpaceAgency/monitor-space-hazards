import { Button, Img, Section as EmailSection } from '@react-email/components';
import { useMemo } from 'react';

import { createEmailTranslator, isUksaEnhancedAnalysisProcess } from '@/emails/_utils/utils';
import { env } from '@/libs/Env';

import { Link } from './link';
import { OfficialSensitive } from './official-sensitive';
import { Section } from './section';
import { Text } from './text';

type FooterProps = {
  withPlaceholders: boolean;
  isNotification?: boolean;
  isShort?: boolean;
  isReentryWarning?: boolean;
  eventType?: 'conjunction' | 're-entry' | 'fragmentation';
  shortId?: string;
  tipExternalId?: string | null;
};

export const Footer = ({ withPlaceholders, isNotification, isShort, isReentryWarning, eventType, shortId, tipExternalId }: FooterProps) => {
  const t = createEmailTranslator({ namespace: 'Emails.Footer' });

  const key = isReentryWarning ? 'content_reentry' : isShort ? 'content_short' : isNotification ? 'content_notification' : 'content';

  const contactLink = useMemo(() => {
    switch (eventType) {
      case 're-entry':
        return `${env.NEXTAUTH_URL}/contact-analyst/reentries`;
      case 'fragmentation':
        return `${env.NEXTAUTH_URL}/contact-analyst/fragmentations`;
      default:
        return `${env.NEXTAUTH_URL}/contact-analyst/conjunctions`;
    }
  }, [eventType]);

  const contactLinkWithShortId = useMemo(() => {
    return contactLink + (shortId ? `?id=${shortId}` : '');
  }, [contactLink, shortId]);

  const eventLink = useMemo(() => {
    switch (eventType) {
      case 're-entry':
        return `${env.NEXTAUTH_URL}/re-entries/${shortId}/alert`;
      case 'fragmentation':
        return `${env.NEXTAUTH_URL}/fragmentations/${shortId}`;
      default:
        return `${env.NEXTAUTH_URL}`;
    }
  }, [eventType, shortId]);

  return (
    <Section title={t('title')} className="pb-0">
      {t.rich(key, {
        p: chunks => <Text className="text-sm mt-0">{chunks}</Text>,
        nspocemail: chunks => <Link href="mailto:NSPOCincidents@ukspaceagency.gov.uk">{chunks}</Link>,
        orbitalemail: chunks => <Link href="mailto:OrbitalAnalysts@ukspaceagency.gov.uk">{chunks}</Link>,
        link: chunks => <Link href={eventLink}>{chunks}</Link>,
        contact: chunks => <Link href={`${env.NEXTAUTH_URL}/contact`}>{chunks}</Link>,
        button: chunks => <Text className="text-sm mt-0"><Button className="bg-[#006ebb] p-2 text-white rounded" href={contactLinkWithShortId}>{chunks}</Button></Text>,
      })}
      {isReentryWarning && (
        <Text className="text-sm mt-0">
          {t.rich(
            isUksaEnhancedAnalysisProcess(tipExternalId)
              ? 'analysis_process_uksa_enhanced'
              : 'analysis_process_standard',
          )}
        </Text>
      )}
      <EmailSection className="pb-4 !w-full">
        <Img
          src={withPlaceholders ? '{{UKSA_LOGO.src}}' : 'https://www.dev.monitor-space-hazards.service.gov.uk/uksa.png'}
          alt="UK Space Agency Logo"
          width="160"
          height="45"
          className="w-[160px] h-[45px]"
        />
      </EmailSection>
      {isReentryWarning && <Text className="text-sm !mt-0">{t('service_note')}</Text>}
      <Link href="mailto:monitorspacehazards@ukspaceagency.gov.uk?subject=Unsubscribe" className="text-sm">Unsubscribe</Link>
      <OfficialSensitive />
    </Section>
  );
};
