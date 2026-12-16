import { Section } from '@react-email/components';

/**
 * Horizontal rule that stays ~1px in Outlook (Word engine).
 * Prefer border over background + &nbsp; height, which Outlook expands.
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
        style={{ borderCollapse: 'collapse', borderSpacing: 0 }}
      >
        <tbody>
          <tr>
            <td
              height={1}
              style={{
                borderBottom: '1px solid #00b0ea',
                fontSize: '1px',
                lineHeight: '1px',
                height: '1px',
                // Outlook/Word: keep the cell at the declared line-height
                msoLineHeightRule: 'exactly',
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
