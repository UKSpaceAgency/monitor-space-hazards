import { Heading, Img, Section, Text } from '@react-email/components';

import { Separator } from './separator';

type HeaderProps = {
  title?: string;
  subtitle?: string;
  banner?: string;
  official?: boolean;
  withPlaceholders: boolean;
};

export const Header = ({ title, subtitle, banner, withPlaceholders }: HeaderProps) => {
  return (
    <Section className="!w-full">
      <Section className="pb-4 !w-full">
        <Img
          src={withPlaceholders ? '{{NSPOC_LOGO.src}}' : 'https://www.dev.monitor-space-hazards.service.gov.uk/nspoclogo2.png'}
          width="200"
          height="93"
          className="w-[200px] h-[93px]"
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
            <Heading key={line} className="text-base m-0">
              {line}
            </Heading>
          ))}
          <Separator />
        </>
      )}
      {subtitle && (
        <>
          <Heading className="text-base m-0">
            {subtitle}
          </Heading>
          <Separator />
        </>
      )}
    </Section>
  );
};
