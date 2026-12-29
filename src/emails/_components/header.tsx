import { Img, Section, Text } from '@react-email/components';

import { OfficialSensitive } from './official-sensitive';
import { Separator } from './separator';

type HeaderProps = {
  title?: string;
  subtitle?: string;
  withPlaceholders: boolean;
};

export const Header = ({ title, subtitle, withPlaceholders }: HeaderProps) => {
  return (
    <Section className="!w-full">
      <OfficialSensitive />
      <Section className="pb-4 !w-full">
        <Img
          src={withPlaceholders ? '{{NSPOC_LOGO.src}}' : 'https://www.dev.monitor-space-hazards.service.gov.uk/nspoclogo-email.png'}
          alt="National Space Operations Centre"
          width="160"
          height="74"
          className="w-[160px] h-[74px]"
        />
      </Section>
      {title && (
        <>
          {title.split('\n').map(line => (
            <Text key={line} className="text-sm font-bold m-0">
              {line}
            </Text>
          ))}
          <Separator />
        </>
      )}
      {subtitle && (
        <>
          <Text className="text-sm font-bold m-0">
            {subtitle}
          </Text>
          <Separator />
        </>
      )}
    </Section>
  );
};
