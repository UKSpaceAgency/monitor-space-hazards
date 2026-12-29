import { Heading, Section as EmailSection } from '@react-email/components';
import clsx from 'clsx';
import type { ComponentPropsWithRef } from 'react';

import { Separator } from './separator';

type SectionProps = {
  title: string;
} & ComponentPropsWithRef<'div'>;

export const Section = ({ children, className, style, title }: SectionProps) => {
  return (
    <EmailSection className={clsx('pb-6', className)} style={style}>
      <Heading className="text-sm m-0" style={{ color: '#0b0c0c', margin: 0 }}>
        {title}
      </Heading>
      <Separator />
      <EmailSection className="!w-full mt-2">
        {children}
      </EmailSection>
    </EmailSection>
  );
};
