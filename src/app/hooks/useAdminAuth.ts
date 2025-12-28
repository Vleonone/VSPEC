/**
 * useAdminAuth - Admin authentication hook
 * Checks if the current user has admin privileges
 */

import { useState, useEffect } from 'react';

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  avatar?: string;
}

interface UseAdminAuthReturn {
  isAdmin: boolean;
  isLoading: boolean;
  user: AdminUser | null;
  checkAdminStatus: () => boolean;
}

// Admin email domains and specific admin emails
const ADMIN_DOMAINS = ['vspec.app', 'vspec.io'];
const ADMIN_EMAILS = ['admin@vspec.app', 'support@vspec.app'];

export function useAdminAuth(): UseAdminAuthReturn {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const checkAdminStatus = (): boolean => {
    try {
      // Check localStorage for user data
      const vdidUserStr = localStorage.getItem('vdid_user');
      const authMethod = localStorage.getItem('auth_method');

      if (!vdidUserStr && !authMethod) {
        return false;
      }

      let userData: AdminUser | null = null;

      if (vdidUserStr) {
        const parsedUser = JSON.parse(vdidUserStr);
        userData = {
          id: parsedUser.id || parsedUser.sub || '',
          email: parsedUser.email || '',
          name: parsedUser.name || parsedUser.display_name || '',
          role: parsedUser.role || 'user',
          avatar: parsedUser.avatar || parsedUser.picture,
        };
      }

      if (!userData) {
        return false;
      }

      // Check admin status
      const hasAdminRole = userData.role === 'admin';
      const hasAdminEmail = ADMIN_EMAILS.includes(userData.email.toLowerCase());
      const hasAdminDomain = ADMIN_DOMAINS.some(domain =>
        userData!.email.toLowerCase().endsWith(`@${domain}`)
      );

      return hasAdminRole || hasAdminEmail || hasAdminDomain;
    } catch {
      return false;
    }
  };

  useEffect(() => {
    const loadAuthState = () => {
      setIsLoading(true);
      try {
        const vdidUserStr = localStorage.getItem('vdid_user');

        if (vdidUserStr) {
          const parsedUser = JSON.parse(vdidUserStr);
          const userData: AdminUser = {
            id: parsedUser.id || parsedUser.sub || '',
            email: parsedUser.email || '',
            name: parsedUser.name || parsedUser.display_name || '',
            role: parsedUser.role || 'user',
            avatar: parsedUser.avatar || parsedUser.picture,
          };
          setUser(userData);
          setIsAdmin(checkAdminStatus());
        } else {
          setUser(null);
          setIsAdmin(false);
        }
      } catch {
        setUser(null);
        setIsAdmin(false);
      } finally {
        setIsLoading(false);
      }
    };

    loadAuthState();

    // Listen for storage changes (cross-tab sync)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'vdid_user') {
        loadAuthState();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return { isAdmin, isLoading, user, checkAdminStatus };
}

export default useAdminAuth;
