'use client';

import React from 'react';
import { Analytics } from '@vercel/analytics/next';
import { useCookieConsent } from './CookieConsentContext';

export function ConsentGatedAnalytics() {
  const { consent } = useCookieConsent();

  if (!consent?.analytics) {
    return null;
  }

  return <Analytics />;
}
