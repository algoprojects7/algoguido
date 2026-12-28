'use client';

import React, { useEffect } from 'react';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { useCookieConsent } from './CookieConsentContext';
import { syncAttributionWithConsent } from './attribution';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export function ConsentGatedAnalytics() {
  const { consent, hasHydrated } = useCookieConsent();

  // Initialize Google Consent Mode v2 defaults before any GA script runs
  useEffect(() => {
    if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return;
    window.dataLayer = window.dataLayer || [];
    if (!window.gtag) {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
    }
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      wait_for_update: 500,
    });
  }, []);

  // Update Google Consent Mode & marketing attribution whenever consent changes
  useEffect(() => {
    if (!hasHydrated) return;

    syncAttributionWithConsent(Boolean(consent?.marketing));

    if (!GA_MEASUREMENT_ID || typeof window === 'undefined' || !window.gtag || !consent) {
      return;
    }

    window.gtag('consent', 'update', {
      analytics_storage: consent.analytics ? 'granted' : 'denied',
      ad_storage: consent.marketing ? 'granted' : 'denied',
      ad_user_data: consent.marketing ? 'granted' : 'denied',
      ad_personalization: consent.marketing ? 'granted' : 'denied',
    });
  }, [consent, hasHydrated]);

  const allowAnalytics = Boolean(consent?.analytics);
  const allowAnyTracking = Boolean(consent?.analytics || consent?.marketing);

  return (
    <>
      {allowAnalytics && <Analytics />}
      {GA_MEASUREMENT_ID && allowAnyTracking && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="algoguido-ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}
    </>
  );
}
