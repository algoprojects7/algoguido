const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

const KEYS = {
  session: 'algoguido_admin_session',
  token: 'algoguido_admin_token',
  refreshToken: 'algoguido_admin_refresh_token',
  role: 'algoguido_admin_role',
  name: 'algoguido_admin_name',
} as const;

let inFlightRefresh: Promise<string | null> | null = null;

export function getAdminToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(KEYS.token);
  } catch {
    return null;
  }
}

export function getAdminRefreshToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(KEYS.refreshToken);
  } catch {
    return null;
  }
}

export function getAdminSessionMeta(): { isAuthenticated: boolean; role: string; name: string } {
  if (typeof window === 'undefined') {
    return { isAuthenticated: false, role: 'ADMIN', name: 'Administrator' };
  }
  try {
    return {
      isAuthenticated: window.localStorage.getItem(KEYS.session) === 'authenticated',
      role: window.localStorage.getItem(KEYS.role) || 'ADMIN',
      name: window.localStorage.getItem(KEYS.name) || 'Administrator',
    };
  } catch {
    return { isAuthenticated: false, role: 'ADMIN', name: 'Administrator' };
  }
}

export function saveAdminSession(params: {
  accessToken?: string;
  refreshToken?: string;
  role?: string;
  name?: string;
}): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEYS.session, 'authenticated');
    if (params.accessToken) window.localStorage.setItem(KEYS.token, params.accessToken);
    if (params.refreshToken) window.localStorage.setItem(KEYS.refreshToken, params.refreshToken);
    if (params.role) window.localStorage.setItem(KEYS.role, params.role);
    if (params.name !== undefined) window.localStorage.setItem(KEYS.name, params.name);
  } catch {
    // Ignore storage errors
  }
}

export function clearAdminSession(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(KEYS.session);
    window.localStorage.removeItem(KEYS.token);
    window.localStorage.removeItem(KEYS.refreshToken);
    window.localStorage.removeItem(KEYS.role);
    window.localStorage.removeItem(KEYS.name);
  } catch {
    // Ignore storage errors
  }
}

export async function logoutAdminSession(): Promise<void> {
  const refreshToken = getAdminRefreshToken();
  clearAdminSession();

  if (!refreshToken) return;
  try {
    await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });
  } catch {
    // Best-effort backend revocation
  }
}

export async function refreshAdminAccessToken(): Promise<string | null> {
  if (inFlightRefresh) {
    return inFlightRefresh;
  }

  const refreshToken = getAdminRefreshToken();
  if (!refreshToken) {
    return null;
  }

  inFlightRefresh = (async () => {
    try {
      const res = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });

      if (!res.ok) {
        return null;
      }

      const data = await res.json();
      if (data?.accessToken) {
        window.localStorage.setItem(KEYS.token, data.accessToken);
        return data.accessToken as string;
      }
      return null;
    } catch {
      return null;
    } finally {
      inFlightRefresh = null;
    }
  })();

  return inFlightRefresh;
}

export async function adminFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const token = getAdminToken();
  const headers = new Headers(init.headers);
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(input, { ...init, headers });
  if (response.status !== 401) {
    return response;
  }

  const newToken = await refreshAdminAccessToken();
  if (!newToken) {
    return response;
  }

  const retryHeaders = new Headers(init.headers);
  retryHeaders.set('Authorization', `Bearer ${newToken}`);
  return fetch(input, { ...init, headers: retryHeaders });
}
