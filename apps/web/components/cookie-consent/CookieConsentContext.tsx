'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface CookieConsentState {
  version: number;
  updatedAt: string;
  essential: true;
  analytics: boolean;
  marketing: boolean;
}

export interface CookiePreferencesInput {
  analytics: boolean;
  marketing: boolean;
}

interface CookieConsentContextValue {
  consent: CookieConsentState | null;
  hasHydrated: boolean;
  hasResponded: boolean;
  isPreferencesOpen: boolean;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (prefs: CookiePreferencesInput) => void;
  openPreferences: () => void;
  closePreferences: () => void;
}

const STORAGE_KEY = 'algoguido_cookie_consent_v1';
const COOKIE_NAME = 'algoguido_consent';
const CONSENT_VERSION = 1;
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days

const CookieConsentContext = createContext<CookieConsentContextValue | undefined>(undefined);

function readStoredConsent(): CookieConsentState | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
      if (
        parsed &&
        parsed.version === CONSENT_VERSION &&
        typeof parsed.analytics === 'boolean' &&
        typeof parsed.marketing === 'boolean'
      ) {
        return {
          version: CONSENT_VERSION,
          updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
          essential: true,
          analytics: parsed.analytics,
          marketing: parsed.marketing,
        };
      }
    }
  } catch {
    // Ignore storage read errors (e.g. private browsing restrictions)
  }

  return null;
}

function persistConsent(state: CookieConsentState): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage write errors
  }

  try {
    const cookieValue = encodeURIComponent(
      JSON.stringify({
        v: state.version,
        a: state.analytics ? 1 : 0,
        m: state.marketing ? 1 : 0,
      })
    );
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${COOKIE_NAME}=${cookieValue}; Path=/; Max-Age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore cookie write errors
  }
}

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<CookieConsentState | null>(null);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  useEffect(() => {
    setConsent(readStoredConsent());
    setHasHydrated(true);
  }, []);

  const commitConsent = useCallback((prefs: CookiePreferencesInput) => {
    const next: CookieConsentState = {
      version: CONSENT_VERSION,
      updatedAt: new Date().toISOString(),
      essential: true,
      analytics: prefs.analytics,
      marketing: prefs.marketing,
    };
    persistConsent(next);
    setConsent(next);
    setIsPreferencesOpen(false);
  }, []);

  const acceptAll = useCallback(() => {
    commitConsent({ analytics: true, marketing: true });
  }, [commitConsent]);

  const rejectNonEssential = useCallback(() => {
    commitConsent({ analytics: false, marketing: false });
  }, [commitConsent]);

  const savePreferences = useCallback(
    (prefs: CookiePreferencesInput) => {
      commitConsent(prefs);
    },
    [commitConsent]
  );

  const openPreferences = useCallback(() => {
    setIsPreferencesOpen(true);
  }, []);

  const closePreferences = useCallback(() => {
    setIsPreferencesOpen(false);
  }, []);

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        hasHydrated,
        hasResponded: consent !== null,
        isPreferencesOpen,
        acceptAll,
        rejectNonEssential,
        savePreferences,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent(): CookieConsentContextValue {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error('useCookieConsent must be used within a CookieConsentProvider');
  }
  return ctx;
}
