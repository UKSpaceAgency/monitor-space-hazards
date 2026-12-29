import { Body, Container, Head, Html, Tailwind } from '@react-email/components';
import type { ComponentProps, ReactNode } from 'react';

import { Footer } from './footer';
import { Header } from './header';

export type LayoutProps = {
  title?: string;
  subtitle?: string;
  withPlaceholders: boolean;
  isNotification?: boolean;
  isShort?: boolean;
  isReentryWarning?: boolean;
  eventType?: 'conjunction' | 're-entry' | 'fragmentation';
  shortId?: string;
  tipExternalId?: string | null;
  afterFooter?: ReactNode;
} & ComponentProps<'div'>;

export function Layout({ title, subtitle, withPlaceholders, children, isNotification, isShort, isReentryWarning, eventType, shortId, tipExternalId, afterFooter }: LayoutProps) {
  return (
    <Tailwind config={{
      theme: {
        fontFamily: {
          sans: ['Calibri', 'Arial', 'sans-serif'],
        },
        fontSize: {
          '2xs': ['10px', { lineHeight: '14px' }],
          'xs': ['12px', { lineHeight: '16px' }],
          'sm': ['14px', { lineHeight: '20px' }],
          'base': ['16px', { lineHeight: '20px' }],
          'lg': ['18px', { lineHeight: '28px' }],
          'xl': ['20px', { lineHeight: '28px' }],
          '2xl': ['24px', { lineHeight: '32px' }],
          '3xl': ['30px', { lineHeight: '36px' }],
          '4xl': ['36px', { lineHeight: '36px' }],
          '5xl': ['48px', { lineHeight: '1' }],
          '6xl': ['60px', { lineHeight: '1' }],
          '7xl': ['72px', { lineHeight: '1' }],
          '8xl': ['96px', { lineHeight: '1' }],
          '9xl': ['144px', { lineHeight: '1' }],
        },
        spacing: {
          px: '1px',
          0: '0',
          0.5: '2px',
          1: '4px',
          1.5: '6px',
          2: '8px',
          2.5: '10px',
          3: '12px',
          3.5: '14px',
          4: '16px',
          5: '20px',
          6: '24px',
          7: '28px',
          8: '32px',
          9: '36px',
          10: '40px',
          11: '44px',
          12: '48px',
          14: '56px',
          16: '64px',
          20: '80px',
          24: '96px',
          28: '112px',
          32: '128px',
          36: '144px',
          40: '160px',
          44: '176px',
          48: '192px',
          52: '208px',
          56: '224px',
          60: '240px',
          64: '256px',
          72: '288px',
          80: '320px',
          96: '384px',
        },
      },
    }}
    >
      <Html>
        <Head>
          <meta name="color-scheme" content="light only" />
          <meta name="supported-color-schemes" content="light only" />
          <meta name="format-detection" content="telephone=no, date=no, address=no, email=no, url=no" />
        </Head>
        <Body
          className="bg-white font-sans p-2"
          style={{ backgroundColor: '#ffffff', color: '#0b0c0c' }}
        >
          <Container
            className="mx-auto"
            width="680"
            style={{ width: '680px', maxWidth: '680px', backgroundColor: '#ffffff', color: '#0b0c0c' }}
          >
            <Header
              title={title}
              subtitle={subtitle}
              withPlaceholders={withPlaceholders}
            />
            {children}
            <Footer withPlaceholders={withPlaceholders} isNotification={isNotification} isShort={isShort} isReentryWarning={isReentryWarning} eventType={eventType} shortId={shortId} tipExternalId={tipExternalId} />
            {afterFooter}
          </Container>
        </Body>
      </Html>
    </Tailwind>
  );
}
