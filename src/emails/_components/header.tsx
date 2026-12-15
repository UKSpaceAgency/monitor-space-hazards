import { Heading, Img, Section, Text } from '@react-email/components';

import { OfficialSensitive } from './official-sensitive';
import { Separator } from './separator';

type HeaderProps = {
  title?: string;
  subtitle?: string;
  banner?: string;
  withPlaceholders: boolean;
};

export const Header = ({ title, subtitle, banner, withPlaceholders }: HeaderProps) => {
  return (
    <Section className="!w-full">
      <OfficialSensitive />
      <Section className="pb-4 !w-full">
        <Img
          src={withPlaceholders ? '{{NSPOC_LOGO.src}}' : 'https://www.dev.monitor-space-hazards.service.gov.uk/nspoclogo2.png'}
          width="160"
          height="74"
          className="w-[160px] h-[74px]"
        />
      </Section>
      {banner && (
        <Section className="text-center p-2 !w-full bg-[#e5e6e7]">
          <Text className="text-sm font-bold m-0 text-[#282d30]">{banner}</Text>
        </Section>
      )}
      {title && (
        <>
          {title.split('\n').map(line => (
            <Heading key={line} className="text-sm m-0">
              {line}
            </Heading>
          ))}
          <Separator />
        </>
      )}
      {subtitle && (
        <>
          <Heading className="text-sm m-0">
            {subtitle}
          </Heading>
          <Separator />
        </>
      )}
    </Section>
  );
};
