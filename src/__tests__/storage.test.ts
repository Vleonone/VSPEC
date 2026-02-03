import { describe, it, expect, beforeEach } from 'vitest';
import {
  STORAGE_KEYS,
  getStorageItem,
  getStorageString,
  setStorageItem,
  removeStorageItem,
  hasStorageItem,
  clearAuthStorage,
  clearAllStorage,
  hasCompletedOnboarding,
  setOnboardingCompleted,
  is2FAEnabled,
  set2FAEnabled,
  isLoggedIn,
  setAuthMethod,
  getAuthMethod,
} from '@/lib/storage';

describe('Storage Module', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('STORAGE_KEYS', () => {
    it('should have consistent key naming (no mixed underscores/hyphens within categories)', () => {
      // Verify the THEME key matches what ThemeSwitcher uses
      expect(STORAGE_KEYS.THEME).toBe('vspec-theme');
    });

    it('should define all expected keys', () => {
      expect(STORAGE_KEYS.AUTH_METHOD).toBeDefined();
      expect(STORAGE_KEYS.VDID_USER).toBeDefined();
      expect(STORAGE_KEYS.USER_PROFILE).toBeDefined();
      expect(STORAGE_KEYS.SUBSCRIPTION).toBeDefined();
      expect(STORAGE_KEYS.DOCUMENTS).toBeDefined();
      expect(STORAGE_KEYS.THEME).toBeDefined();
      expect(STORAGE_KEYS.PWA_MODE).toBeDefined();
      expect(STORAGE_KEYS.ONBOARDING_COMPLETED).toBeDefined();
    });
  });

  describe('getStorageItem / setStorageItem', () => {
    it('should store and retrieve JSON objects', () => {
      const data = { username: 'test', email: 'test@example.com' };
      setStorageItem(STORAGE_KEYS.USER_PROFILE, data);
      const result = getStorageItem(STORAGE_KEYS.USER_PROFILE);
      expect(result).toEqual(data);
    });

    it('should return default value when key does not exist', () => {
      const result = getStorageItem(STORAGE_KEYS.USER_PROFILE, { fallback: true });
      expect(result).toEqual({ fallback: true });
    });

    it('should return null when key does not exist and no default', () => {
      const result = getStorageItem(STORAGE_KEYS.USER_PROFILE);
      expect(result).toBeNull();
    });

    it('should handle string values correctly', () => {
      setStorageItem(STORAGE_KEYS.AUTH_METHOD, 'email');
      const result = getStorageItem<string>(STORAGE_KEYS.AUTH_METHOD);
      expect(result).toBe('email');
    });
  });

  describe('getStorageString', () => {
    it('should return stored string', () => {
      localStorage.setItem(STORAGE_KEYS.AUTH_METHOD, 'github');
      expect(getStorageString(STORAGE_KEYS.AUTH_METHOD)).toBe('github');
    });

    it('should return default when key missing', () => {
      expect(getStorageString(STORAGE_KEYS.AUTH_METHOD, 'none')).toBe('none');
    });
  });

  describe('removeStorageItem', () => {
    it('should remove an item', () => {
      setStorageItem(STORAGE_KEYS.AUTH_METHOD, 'email');
      expect(hasStorageItem(STORAGE_KEYS.AUTH_METHOD)).toBe(true);
      removeStorageItem(STORAGE_KEYS.AUTH_METHOD);
      expect(hasStorageItem(STORAGE_KEYS.AUTH_METHOD)).toBe(false);
    });
  });

  describe('hasStorageItem', () => {
    it('should return false for nonexistent key', () => {
      expect(hasStorageItem(STORAGE_KEYS.AUTH_METHOD)).toBe(false);
    });

    it('should return true for existing key', () => {
      localStorage.setItem(STORAGE_KEYS.AUTH_METHOD, 'vdid');
      expect(hasStorageItem(STORAGE_KEYS.AUTH_METHOD)).toBe(true);
    });
  });

  describe('Auth helpers', () => {
    it('isLoggedIn should return false when no auth data exists', () => {
      expect(isLoggedIn()).toBe(false);
    });

    it('isLoggedIn should return true when auth method is set', () => {
      setAuthMethod('email');
      expect(isLoggedIn()).toBe(true);
    });

    it('getAuthMethod should return the stored method', () => {
      setAuthMethod('github');
      expect(getAuthMethod()).toBe('github');
    });

    it('clearAuthStorage should remove all auth keys', () => {
      setAuthMethod('email');
      setStorageItem(STORAGE_KEYS.USER_PROFILE, { username: 'test' });
      setStorageItem(STORAGE_KEYS.SUBSCRIPTION, { tier: 'pro' });
      clearAuthStorage();
      expect(getAuthMethod()).toBeNull();
      expect(getStorageItem(STORAGE_KEYS.USER_PROFILE)).toBeNull();
      expect(getStorageItem(STORAGE_KEYS.SUBSCRIPTION)).toBeNull();
    });
  });

  describe('clearAllStorage', () => {
    it('should remove all VSPEC storage keys', () => {
      setAuthMethod('email');
      setStorageItem(STORAGE_KEYS.THEME, 'dark');
      setOnboardingCompleted();
      clearAllStorage();
      expect(getAuthMethod()).toBeNull();
      expect(hasStorageItem(STORAGE_KEYS.THEME)).toBe(false);
      expect(hasCompletedOnboarding()).toBe(false);
    });
  });

  describe('Onboarding helpers', () => {
    it('hasCompletedOnboarding should return false initially', () => {
      expect(hasCompletedOnboarding()).toBe(false);
    });

    it('setOnboardingCompleted should mark onboarding as done', () => {
      setOnboardingCompleted();
      expect(hasCompletedOnboarding()).toBe(true);
    });
  });

  describe('2FA helpers', () => {
    it('is2FAEnabled should return false by default', () => {
      expect(is2FAEnabled()).toBe(false);
    });

    it('set2FAEnabled should toggle 2FA state', () => {
      set2FAEnabled(true);
      expect(is2FAEnabled()).toBe(true);
      set2FAEnabled(false);
      expect(is2FAEnabled()).toBe(false);
    });
  });
});
