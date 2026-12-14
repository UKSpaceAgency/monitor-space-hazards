import { Section } from '@react-email/components';

export const Separator = () => {
  return (
    <Section className="py-1.5 !w-full">
      <table
        width="100%"
        cellPadding={0}
        cellSpacing={0}
        role="presentation"
        style={{ borderCollapse: 'collapse', borderSpacing: 0 }}
      >
        <tr>
          <td
            style={{
              backgroundColor: '#00b0ea',
              height: 1,
              fontSize: 0,
              lineHeight: 0,
            }}
          >
            &nbsp;
          </td>
        </tr>
      </table>
    </Section>
  );
};
