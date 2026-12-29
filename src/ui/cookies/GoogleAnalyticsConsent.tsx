'use client';

import { GoogleAnalytics } from '@next/third-parties/google';
import { useEffect, useState } from 'react';

import type { CookieConsent } from '@/utils/CookieConsent';
import { COOKIE_CONSENT_CHANGED_EVENT, getStoredCookieConsent } from '@/utils/CookieConsent';

type GoogleAnalyticsConsentProps = {
  gaId: string;
};

export const GoogleAnalyticsConsent = ({ gaId }: GoogleAnalyticsConsentProps) => {
  const [consent, setConsent] = useState<CookieConsent | null>(null);

  useEffect(() => {
    const syncConsent = () => setConsent(getStoredCookieConsent());

    syncConsent();
    window.addEventListener(COOKIE_CONSENT_CHANGED_EVENT, syncConsent);
    window.addEventListener('storage', syncConsent);

    return () => {
      window.removeEventListener(COOKIE_CONSENT_CHANGED_EVENT, syncConsent);
      window.removeEventListener('storage', syncConsent);
    };
  }, []);

  if (consent !== 'granted') {
    return null;
  }

  return <GoogleAnalytics gaId={gaId} />;
};
