'use client';

export interface MarketingAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  referrer?: string;
  landingPath?: string;
  capturedAt: string;
}

const ATTRIBUTION_STORAGE_KEY = 'algoguido_attribution_v1';
const TRACKED_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'fbclid',
] as const;

export function syncAttributionWithConsent(marketingConsented: boolean): void {
  if (typeof window === 'undefined') return;

  if (!marketingConsented) {
    try {
      window.localStorage.removeItem(ATTRIBUTION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    return;
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const incoming: Partial<MarketingAttribution> = {};
    let hasUrlParams = false;

    for (const key of TRACKED_PARAMS) {
      const val = params.get(key);
      if (val) {
        incoming[key] = val;
        hasUrlParams = true;
      }
    }

    const existingRaw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (hasUrlParams || !existingRaw) {
      const referrer = document.referrer && !document.referrer.includes(window.location.hostname)
        ? document.referrer
        : undefined;

      const record: MarketingAttribution = {
        ...incoming,
        referrer,
        landingPath: window.location.pathname,
        capturedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(record));
    }
  } catch {
    // Ignore storage errors
  }
}

export function getMarketingAttribution(): MarketingAttribution | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as MarketingAttribution;
  } catch {
    return null;
  }
}

export function formatAttributionNote(attr: MarketingAttribution | null): string {
  if (!attr) return '';
  const parts: string[] = [];
  if (attr.utm_source || attr.utm_medium || attr.utm_campaign) {
    parts.push(
      `UTM: ${attr.utm_source || '-'} / ${attr.utm_medium || '-'} (${attr.utm_campaign || '-'})`
    );
  }
  if (attr.gclid) parts.push(`gclid=${attr.gclid}`);
  if (attr.fbclid) parts.push(`fbclid=${attr.fbclid}`);
  if (attr.referrer) parts.push(`Ref: ${attr.referrer}`);
  return parts.length > 0 ? ` | ${parts.join(' | ')}` : '';
}
