/**
 * Unified LocalStorage Management
 *
 * Central management for all localStorage keys used in VSPEC.
 * Use this module instead of direct localStorage access.
 */

import { logger } from './logger';

// ============================================
// Storage Keys - Single Source of Truth
// ============================================

export const STORAGE_KEYS = {
  // Authentication
  AUTH_METHOD: 'auth_method',
  VDID_USER: 'vdid_user',
  VSPEC_USER: 'vspec_user',

  // User Profile
  USER_PROFILE: 'vspec_user_profile',
  NOTIFICATIONS: 'vspec_notifications',

  // Subscription
  SUBSCRIPTION: 'vspec_subscription',
  PAYMENT_METHOD: 'vspec_payment_method',

  // Security
  TWO_FA_ENABLED: 'vspec_2fa_enabled',

  // Documents (Zustand persisted)
  DOCUMENTS: 'vspec-documents',

  // i18n (Zustand persisted)
  I18N: 'vspec-i18n',

  // Onboarding
  ONBOARDING_COMPLETED: 'vspec-onboarding-completed',

  // PWA
  PWA_MODE: 'vspec_pwa_mode',

  // Theme
  THEME: 'vspec-theme',

  // Feature Flags
  COOKIE_CONSENT: 'vspec_cookie_consent',
  DEMO_COMPLETED: 'vspec_demo_completed',
  WELCOME_DISMISSED: 'vspec_welcome_dismissed',
} as const;

export type StorageKey = typeof STORAGE_KEYS[keyof typeof STORAGE_KEYS];

// ============================================
// Type-safe Storage Operations
// ============================================

/**
 * Get a value from localStorage with type safety
 */
export function getStorageItem<T>(key: StorageKey, defaultValue: T | null = null): T | null {
  try {
    const item = localStorage.getItem(key);
    if (item === null) return defaultValue;
    return JSON.parse(item) as T;
  } catch {
    // If JSON parse fails, return raw string or default
    const raw = localStorage.getItem(key);
    return (raw as unknown as T) ?? defaultValue;
  }
}

/**
 * Get a string value from localStorage
 */
export function getStorageString(key: StorageKey, defaultValue: string = ''): string {
  return localStorage.getItem(key) ?? defaultValue;
}

/**
 * Set a value in localStorage
 */
export function setStorageItem<T>(key: StorageKey, value: T): void {
  try {
    if (typeof value === 'string') {
      localStorage.setItem(key, value);
    } else {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (error) {
    logger.error(`Failed to save to localStorage [${key}]:`, error);
  }
}

/**
 * Remove a value from localStorage
 */
export function removeStorageItem(key: StorageKey): void {
  localStorage.removeItem(key);
}

/**
 * Check if a key exists in localStorage
 */
export function hasStorageItem(key: StorageKey): boolean {
  return localStorage.getItem(key) !== null;
}

// ============================================
// Typed Accessors for Common Data
// ============================================

export interface VDIDUser {
  vid: string;
  did?: string;
  username?: string;
  display_name?: string;
  name?: string;
  email?: string;
  avatar?: string;
  created_at?: string;
}

export interface UserProfile {
  username: string;
  email: string;
  avatar: string | null;
  vid?: string;
  did?: string;
  userId?: string;
  createdAt?: string;
}

export interface Subscription {
  tier: 'personal' | 'pro' | 'team';
  expiresAt?: string;
}

/**
 * Get VDID user data
 */
export function getVDIDUser(): VDIDUser | null {
  return getStorageItem<VDIDUser>(STORAGE_KEYS.VDID_USER);
}

/**
 * Set VDID user data
 */
export function setVDIDUser(user: VDIDUser): void {
  setStorageItem(STORAGE_KEYS.VDID_USER, user);
}

/**
 * Get user profile
 */
export function getUserProfile(): UserProfile | null {
  return getStorageItem<UserProfile>(STORAGE_KEYS.USER_PROFILE);
}

/**
 * Set user profile
 */
export function setUserProfile(profile: UserProfile): void {
  setStorageItem(STORAGE_KEYS.USER_PROFILE, profile);
}

/**
 * Get subscription data
 */
export function getSubscription(): Subscription | null {
  return getStorageItem<Subscription>(STORAGE_KEYS.SUBSCRIPTION);
}

/**
 * Set subscription data
 */
export function setSubscription(subscription: Subscription): void {
  setStorageItem(STORAGE_KEYS.SUBSCRIPTION, subscription);
}

/**
 * Get authentication method
 */
export function getAuthMethod(): string | null {
  return localStorage.getItem(STORAGE_KEYS.AUTH_METHOD);
}

/**
 * Set authentication method
 */
export function setAuthMethod(method: 'email' | 'github' | 'google' | 'vdid'): void {
  localStorage.setItem(STORAGE_KEYS.AUTH_METHOD, method);
}

/**
 * Check if user is logged in
 */
export function isLoggedIn(): boolean {
  return hasStorageItem(STORAGE_KEYS.AUTH_METHOD) ||
         hasStorageItem(STORAGE_KEYS.VDID_USER) ||
         hasStorageItem(STORAGE_KEYS.USER_PROFILE);
}

// ============================================
// Session Management
// ============================================

/**
 * Clear all auth-related storage (logout)
 */
export function clearAuthStorage(): void {
  removeStorageItem(STORAGE_KEYS.AUTH_METHOD);
  removeStorageItem(STORAGE_KEYS.VDID_USER);
  removeStorageItem(STORAGE_KEYS.VSPEC_USER);
  removeStorageItem(STORAGE_KEYS.USER_PROFILE);
  removeStorageItem(STORAGE_KEYS.SUBSCRIPTION);
  removeStorageItem(STORAGE_KEYS.NOTIFICATIONS);
  removeStorageItem(STORAGE_KEYS.PAYMENT_METHOD);
  sessionStorage.clear();
}

/**
 * Clear all VSPEC storage (full reset)
 */
export function clearAllStorage(): void {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
  sessionStorage.clear();
}

// ============================================
// Onboarding
// ============================================

export function hasCompletedOnboarding(): boolean {
  return localStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETED) === 'true';
}

export function setOnboardingCompleted(): void {
  localStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETED, 'true');
}

// ============================================
// 2FA
// ============================================

export function is2FAEnabled(): boolean {
  return localStorage.getItem(STORAGE_KEYS.TWO_FA_ENABLED) === 'true';
}

export function set2FAEnabled(enabled: boolean): void {
  localStorage.setItem(STORAGE_KEYS.TWO_FA_ENABLED, String(enabled));
}
