/* eslint-disable react/no-array-index-key */
import { Column, Row, Section } from '@react-email/components';
import clsx from 'clsx';
import type { ComponentProps, ReactNode } from 'react';

import { riskColours } from '../_utils/utils';

type TableProps = {
  data: ReactNode[][];
  striped?: boolean;
} & ComponentProps<'table'>;

/** Wide enough for labels like "Overseas Territories and Crown Dependencies". */
const FIRST_COLUMN_WIDTH = '58%';
const OTHER_COLUMN_WIDTH = '42%';

export const Table = ({ data, striped, ...props }: TableProps) => {
  const cellsLength = data[0]?.length ?? 2;
  return (
    <Section className="!w-full" {...props}>
      {data.map((row, index) => (
        <Row
          key={index}
          className={clsx('!w-full', {
            'bg-[#f2f2f2]': striped && index % 2 === 0,
          })}
        >
          {row.map((cell, cellIndex) => {
            const isFirstColumn = cellIndex === 0;
            const isRisk = typeof cell === 'string' && cell in riskColours;

            const riskStyle = isRisk
              ? {
                  backgroundColor: riskColours[cell as keyof typeof riskColours].background,
                  color: riskColours[cell as keyof typeof riskColours].text,
                }
              : {};

            return (
              <Column
                key={cellIndex}
                className={clsx('px-2 py-1 text-sm', {
                  'font-bold': isFirstColumn,
                  'align-top': !isFirstColumn,
                  'text-center': isRisk,
                  'text-left': !isRisk,
                })}
                style={{
                  ...riskStyle,
                  ...(cellsLength === 2
                    ? {
                        width: isFirstColumn ? FIRST_COLUMN_WIDTH : OTHER_COLUMN_WIDTH,
                        whiteSpace: isFirstColumn ? 'nowrap' : undefined,
                      }
                    : undefined),
                }}
              >
                {cell ?? 'Unknown'}
              </Column>
            );
          })}
        </Row>
      ))}
    </Section>
  );
};
