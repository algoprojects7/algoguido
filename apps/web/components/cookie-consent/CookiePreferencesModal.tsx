'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Lock, ShieldCheck, X } from 'lucide-react';
import { useCookieConsent } from './CookieConsentContext';

export function CookiePreferencesModal() {
  const {
    consent,
    isPreferencesOpen,
    acceptAll,
    rejectNonEssential,
    savePreferences,
    closePreferences,
  } = useCookieConsent();

  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (isPreferencesOpen) {
      setAnalytics(consent?.analytics ?? false);
      setMarketing(consent?.marketing ?? false);
    }
  }, [isPreferencesOpen, consent]);

  useEffect(() => {
    if (!isPreferencesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePreferences();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPreferencesOpen, closePreferences]);

  if (!isPreferencesOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePreferences();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-preferences-title"
        className="w-full max-w-lg rounded-2xl bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden text-slate-800 dark:text-slate-100"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200/80 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#0052cc] dark:text-blue-400" />
            <h2 id="cookie-preferences-title" className="text-base font-extrabold text-slate-900 dark:text-white">
              Cookie Preferences
            </h2>
          </div>
          <button
            type="button"
            onClick={closePreferences}
            aria-label="Close cookie preferences"
            className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-3.5 max-h-[65vh] overflow-y-auto">
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Choose which cookie categories you allow on <span className="font-semibold">algoguido.com</span>. You can update your preferences at any time from the footer. Read our{' '}
            <Link
              href="/privacy-policy#tracking-technologies"
              onClick={closePreferences}
              className="font-semibold text-[#0052cc] dark:text-blue-400 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>

          {/* Essential */}
          <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-3.5 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">Essential Cookies</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                  <Lock className="h-2.5 w-2.5" /> Always Active
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                Required for core navigation, security, and saving your cookie consent preferences.
              </p>
            </div>
          </div>

          {/* Analytics */}
          <label className="rounded-xl border border-slate-200/80 dark:border-white/10 p-3.5 flex items-start justify-between gap-4 cursor-pointer hover:border-[#0052cc]/40 transition-colors">
            <div>
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">Analytics Cookies</span>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                Helps us understand page visits and feature engagement (Vercel Analytics) so we can improve performance.
              </p>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0052cc] focus:ring-[#0052cc] accent-[#0052cc] shrink-0 cursor-pointer"
            />
          </label>

          {/* Marketing */}
          <label className="rounded-xl border border-slate-200/80 dark:border-white/10 p-3.5 flex items-start justify-between gap-4 cursor-pointer hover:border-[#0052cc]/40 transition-colors">
            <div>
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">Marketing &amp; Attribution Cookies</span>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                Used to measure campaign effectiveness and relevant product outreach when enabled.
              </p>
            </div>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0052cc] focus:ring-[#0052cc] accent-[#0052cc] shrink-0 cursor-pointer"
            />
          </label>
        </div>

        <div className="px-5 py-4 border-t border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={rejectNonEssential}
            className="rounded-xl px-3.5 py-2 text-xs font-bold border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
          >
            Reject Non-Essential
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => savePreferences({ analytics, marketing })}
              className="rounded-xl px-3.5 py-2 text-xs font-bold border border-[#0052cc]/30 text-[#0052cc] dark:text-blue-400 hover:bg-[#0052cc]/5 transition-colors"
            >
              Save Preferences
            </button>
            <button
              type="button"
              onClick={acceptAll}
              className="rounded-xl px-4 py-2 text-xs font-bold bg-[#0052cc] hover:bg-blue-700 text-white shadow-sm transition-colors"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
