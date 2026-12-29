import { getLocalStorage, setLocalStorage } from './Storage';

export type CookieConsent = 'granted' | 'denied';

export const COOKIE_CONSENT_KEY = 'cookie_consent';
export const COOKIE_CONSENT_CHANGED_EVENT = 'cookie-consent-changed';

export const getStoredCookieConsent = (): CookieConsent | null => {
  if (typeof window === 'undefined') {
    return null;
  }

  const stored = getLocalStorage(COOKIE_CONSENT_KEY, null);
  return stored === 'granted' || stored === 'denied' ? stored : null;
};

const clearAnalyticsCookies = () => {
  if (typeof document === 'undefined') {
    return;
  }

  const hostname = window.location.hostname;
  const hostnameParts = hostname.split('.');
  const domains = hostnameParts.map((_, index) => {
    const domain = hostnameParts.slice(index).join('.');
    return index === 0 ? domain : `.${domain}`;
  });

  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0]?.trim();
    if (!name?.startsWith('_ga')) {
      continue;
    }

    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}`;
    }
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  }
};

const updateAnalyticsConsent = (consent: CookieConsent) => {
  if (typeof window === 'undefined') {
    return;
  }

  if (consent === 'denied') {
    clearAnalyticsCookies();
  }

  window.gtag?.('consent', 'update', {
    analytics_storage: consent,
  });
};

export const saveCookieConsent = (consent: CookieConsent) => {
  setLocalStorage(COOKIE_CONSENT_KEY, consent);
  updateAnalyticsConsent(consent);
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_CHANGED_EVENT, { detail: consent }));
};
