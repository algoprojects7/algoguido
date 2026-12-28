'use client';

import React from 'react';
import Link from 'next/link';
import { Cookie, Settings2 } from 'lucide-react';
import { useCookieConsent } from './CookieConsentContext';

export function CookieBanner() {
  const {
    hasHydrated,
    hasResponded,
    isPreferencesOpen,
    acceptAll,
    rejectNonEssential,
    openPreferences,
  } = useCookieConsent();

  if (!hasHydrated || hasResponded || isPreferencesOpen) {
    return null;
  }

  return (
    <aside
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 sm:max-w-md rounded-2xl bg-white/95 dark:bg-navy-950/95 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 shadow-2xl p-4 sm:p-5 text-slate-800 dark:text-slate-100"
    >
      <div className="flex items-start gap-3">
        <div className="h-9 w-9 rounded-xl bg-[#0052cc]/10 dark:bg-blue-500/15 border border-[#0052cc]/20 flex items-center justify-center shrink-0 mt-0.5">
          <Cookie className="h-4 w-4 text-[#0052cc] dark:text-blue-400" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
            Your Privacy &amp; Cookies
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
            We use essential cookies to keep this site reliable, and optional analytics cookies to understand traffic and improve our AI &amp; SaaS experience.{' '}
            <Link
              href="/privacy-policy#tracking-technologies"
              className="font-semibold text-[#0052cc] dark:text-blue-400 hover:underline"
            >
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={openPreferences}
          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
        >
          <Settings2 className="h-3.5 w-3.5" />
          Customize
        </button>
        <button
          type="button"
          onClick={rejectNonEssential}
          className="rounded-xl px-3.5 py-2 text-xs font-bold border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors"
        >
          Reject Non-Essential
        </button>
        <button
          type="button"
          onClick={acceptAll}
          className="rounded-xl px-4 py-2 text-xs font-bold bg-[#0052cc] hover:bg-blue-700 text-white shadow-sm transition-colors"
        >
          Accept All
        </button>
      </div>
    </aside>
  );
}
