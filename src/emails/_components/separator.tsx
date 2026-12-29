import { Section } from '@react-email/components';

/**
 * Horizontal rule that stays ~1px in Outlook (Word engine) and keeps its colour
 * when mobile clients force dark mode.
 *
 * The gradient is intentional: some clients leave background images alone while
 * recolouring plain background colours.
 */
export const Separator = () => {
  return (
    <Section className="py-1.5 !w-full">
      <table
        width="100%"
        border={0}
        cellPadding={0}
        cellSpacing={0}
        role="presentation"
        style={{ borderCollapse: 'collapse', borderSpacing: 0, width: '100%' }}
      >
        <tbody>
          <tr>
            <td
              width="100%"
              height={1}
              style={{
                backgroundColor: '#00b0ea',
                backgroundImage: 'linear-gradient(#00b0ea, #00b0ea)',
                width: '100%',
                height: '1px',
                maxHeight: '1px',
                fontSize: '1px',
                lineHeight: '1px',
                msoLineHeightRule: 'exactly',
                padding: 0,
              } as React.CSSProperties}
            >
              &nbsp;
            </td>
          </tr>
        </tbody>
      </table>
    </Section>
  );
};
