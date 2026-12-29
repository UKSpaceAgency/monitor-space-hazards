import '@/styles/globals.scss';

import pick from 'lodash/pick';
import type { Metadata } from 'next';
import { SessionProvider } from 'next-auth/react';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';
import type { ReactNode } from 'react';

import type { TypeBannerMessagesBroadcastedOut } from '@/__generated__/data-contracts';
import { getIncidentBanners } from '@/actions/getIncidentBanners';
import { getSession } from '@/actions/getSession';
import { AuthSessionGuard } from '@/components/AuthSessionGuard';
import { BaseTemplate } from '@/templates/BaseTemplate';
import { GoogleAnalyticsConsent } from '@/ui/cookies/GoogleAnalyticsConsent';
import { AppConfig } from '@/utils/AppConfig';

export const metadata: Metadata = {
  title: {
    template: `%s | ${AppConfig.name} - GOV.UK`,
    default: `${AppConfig.name} - GOV.UK`,
  },
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

export default async function RootLayout({
  breadcrumb,
  children,
}: { breadcrumb: ReactNode; children: ReactNode }) {
  const locale = await getLocale();

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
  const session = await getSession();

  let incidentBanners: TypeBannerMessagesBroadcastedOut[] = [];

  if (session) {
    incidentBanners = await getIncidentBanners();
  }

  return (
    <html lang={locale} className="font-sans govuk-template--rebranded">
      <body className="govuk-template__body" suppressHydrationWarning>
        {process.env.NEXT_PUBLIC_PUBLIC_GA && <GoogleAnalyticsConsent gaId={process.env.NEXT_PUBLIC_PUBLIC_GA} />}
        <NextIntlClientProvider messages={pick(messages, ['Tables', 'Template', 'Forms', 'Common', 'OverflightMap', 'Charts'])}>
          <SessionProvider refetchInterval={5 * 60} refetchOnWindowFocus>
            <AuthSessionGuard />
            <BaseTemplate showNavigation={!!session} breadcrumb={breadcrumb} incidentBanners={incidentBanners}>
              {children}
            </BaseTemplate>
          </SessionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
