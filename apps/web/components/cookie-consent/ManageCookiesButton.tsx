'use client';

import React from 'react';
import { Settings2 } from 'lucide-react';
import { useCookieConsent } from './CookieConsentContext';

export function ManageCookiesButton() {
  const { openPreferences } = useCookieConsent();

  return (
    <button
      type="button"
      onClick={openPreferences}
      className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold bg-[#0052cc] hover:bg-blue-700 text-white shadow-sm transition-colors"
    >
      <Settings2 className="h-3.5 w-3.5" />
      Manage Cookie Preferences
    </button>
  );
}
