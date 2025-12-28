/**
 * VDID (Velon Decentralized Identity) Integration
 *
 * Configuration and utilities for VDID OAuth 2.0 authentication
 * Documentation: https://docs.vdid.io
 */

// VDID Configuration from environment variables
export const VDID_CONFIG = {
  // API endpoints
  apiBaseUrl: import.meta.env.VITE_VDID_API_URL || 'https://api.vdid.io',

  // OAuth 2.0 credentials
  clientId: import.meta.env.VITE_VDID_CLIENT_ID || '',
  redirectUri: import.meta.env.VITE_VDID_REDIRECT_URI || `${window.location.origin}/auth/vdid/callback`,

  // OAuth scopes
  scopes: ['openid', 'profile', 'did', 'vscore', 'email', 'wallet'],
};

// VDID User interface matching API response
export interface VDIDUser {
  sub: string;
  vid: string;                    // VID-XXXX-XXXX-XXXX format
  did: string | null;             // did:vdid:base:xxxxx format
  display_name: string;
  avatar: string | null;
  email: string | null;
  email_verified: boolean;
  wallet_address: string | null;
  wallet_verified: boolean;
  vscore: {
    total: number;                // 0-1000
    level: 'Beginner' | 'Verified' | 'Trusted' | 'VIP';
    trust?: number;
    activity?: number;
    verification?: number;
  } | null;
  created_at: string;
}

// V-Score levels
export const VSCORE_LEVELS = {
  Beginner: { min: 0, max: 99 },
  Verified: { min: 100, max: 299 },
  Trusted: { min: 300, max: 599 },
  VIP: { min: 600, max: 1000 },
} as const;

/**
 * Generate OAuth state for CSRF protection
 */
export function generateOAuthState(): string {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Build VDID OAuth authorization URL
 */
export function buildAuthorizationUrl(isSignup: boolean = false): string {
  const state = generateOAuthState();

  // Store state for CSRF validation
  sessionStorage.setItem('vdid_oauth_state', state);

  const params = new URLSearchParams({
    client_id: VDID_CONFIG.clientId,
    redirect_uri: VDID_CONFIG.redirectUri,
    response_type: 'code',
    scope: VDID_CONFIG.scopes.join(' '),
    state: state,
  });

  // Add signup hint if registering
  if (isSignup) {
    params.append('prompt', 'create');
  }

  return `${VDID_CONFIG.apiBaseUrl}/v1/oauth/authorize?${params.toString()}`;
}

/**
 * Exchange authorization code for access token
 * NOTE: In production, this should be done server-side to protect client_secret
 */
export async function exchangeCodeForToken(code: string): Promise<{
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token: string;
  scope: string;
}> {
  // For client-side apps, we use a server proxy endpoint
  const response = await fetch('/api/vdid/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      code,
      redirect_uri: VDID_CONFIG.redirectUri,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Token exchange failed');
  }

  return response.json();
}

/**
 * Get user info from VDID
 */
export async function getUserInfo(accessToken: string): Promise<VDIDUser> {
  const response = await fetch(`${VDID_CONFIG.apiBaseUrl}/v1/oauth/userinfo`, {
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to get user info');
  }

  return response.json();
}

/**
 * Validate OAuth state to prevent CSRF attacks
 */
export function validateOAuthState(returnedState: string): boolean {
  const savedState = sessionStorage.getItem('vdid_oauth_state');
  sessionStorage.removeItem('vdid_oauth_state'); // Clear used state
  return savedState === returnedState;
}

/**
 * Store VDID access token
 */
export function storeVDIDToken(accessToken: string): void {
  localStorage.setItem('vdid_access_token', accessToken);
}

/**
 * Get stored VDID access token
 */
export function getVDIDToken(): string | null {
  return localStorage.getItem('vdid_access_token');
}

/**
 * Store VDID user data in localStorage
 */
export function storeVDIDUser(user: VDIDUser): void {
  localStorage.setItem('vdid_user', JSON.stringify(user));
  localStorage.setItem('auth_method', 'vdid');
}

/**
 * Get stored VDID user data
 */
export function getStoredVDIDUser(): VDIDUser | null {
  const stored = localStorage.getItem('vdid_user');
  if (!stored) return null;

  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

/**
 * Clear VDID auth data
 */
export function clearVDIDAuth(): void {
  localStorage.removeItem('vdid_user');
  localStorage.removeItem('vdid_access_token');
  localStorage.removeItem('auth_method');
  sessionStorage.removeItem('vdid_oauth_state');
}

/**
 * Check if VDID is configured
 */
export function isVDIDConfigured(): boolean {
  return Boolean(VDID_CONFIG.clientId);
}

/**
 * Initiate VDID login
 */
export function initiateVDIDLogin(isSignup: boolean = false): void {
  if (!isVDIDConfigured()) {
    console.warn('VDID is not configured. Please set VITE_VDID_CLIENT_ID environment variable.');
    return;
  }

  const authUrl = buildAuthorizationUrl(isSignup);
  window.location.href = authUrl;
}
