import { Section, Text } from '@react-email/components';

import type { TypeRisk } from '@/__generated__/data-contracts';

import { riskColours } from '../_utils/utils';

const styles = {
  closedown: {
    background: '#e5e6e7',
    text: '#282d30',
  },
  confirmed: {
    background: '#cfe4dc',
    text: '#083d29',
  },
};

type SubheaderProps = {
  risk?: TypeRisk | null;
  comment?: string | null;
  title?: string;
  tone?: keyof typeof styles;
  /** Grey handling banner shown immediately above the risk row (Level 1 alerts). */
  notice?: string | null;
};

export const Subheader = ({ risk, comment, title, tone = 'closedown', notice }: SubheaderProps) => {
  const style = risk ? riskColours[risk] : styles[tone];

  const riskTitle = risk ? risk === 'None' ? 'No risk' : `${risk} risk` : (title ?? 'Closed');

  return (
    <Section className="py-6 !w-full">
      {/* One table so Outlook keeps the notice flush above the risk bar
          and does not drop the label colour on a shaded cell. */}
      <table
        width="100%"
        cellPadding={0}
        cellSpacing={0}
        role="presentation"
        style={{ borderCollapse: 'collapse', borderSpacing: 0, width: '100%' }}
      >
        <tbody>
          {notice && (
            <tr>
              <td
                align="center"
                style={{ backgroundColor: '#f2f2f2', color: '#0b0c0c', padding: '8px 8px' }}
                {...{ bgcolor: '#f2f2f2' }}
              >
                <Text className="text-sm font-bold m-0" style={{ color: '#0b0c0c', margin: 0 }}>
                  {notice}
                </Text>
              </td>
            </tr>
          )}
          {notice && (
            <tr>
              <td height={8} style={{ fontSize: '8px', lineHeight: '8px', height: '8px' }}>
                &nbsp;
              </td>
            </tr>
          )}
          <tr>
            <td
              align="center"
              style={{ backgroundColor: style.background, color: style.text, padding: '8px 8px' }}
              {...{ bgcolor: style.background }}
            >
              <Text className="text-sm m-0" style={{ color: style.text, margin: 0 }}>
                {riskTitle}
                {comment && (
                  <>
                    {title ? ' ' : ' - '}
                    {comment}
                  </>
                )}
              </Text>
            </td>
          </tr>
        </tbody>
      </table>
    </Section>
  );
};
