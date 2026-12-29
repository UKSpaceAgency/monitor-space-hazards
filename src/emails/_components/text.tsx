import { Text as EmailText } from '@react-email/components';
import clsx from 'clsx';
import type { ComponentPropsWithoutRef } from 'react';

export const Text = ({ className, style, ...props }: ComponentPropsWithoutRef<'p'>) => {
  return <EmailText className={clsx('text-sm mt-0 mb-3', className)} style={{ color: '#0b0c0c', ...style }} {...props} />;
};
