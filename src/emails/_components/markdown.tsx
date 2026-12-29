import type { MarkdownProps } from '@react-email/components';
import { Markdown as MarkdownEmail } from '@react-email/components';

export const Markdown = (props: MarkdownProps) => {
  return (
    <MarkdownEmail
      markdownCustomStyles={{
        p: {
          color: '#0b0c0c',
          fontSize: '14px',
          lineHeight: '20px',
          marginTop: '0',
          marginBottom: '12px',
        },
      }}
      {...props}
    />
  );
};
