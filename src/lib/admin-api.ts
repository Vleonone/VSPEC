/**
 * Admin API Service
 *
 * Provides admin functionality for user management and analytics.
 * Uses Supabase for real data when configured, falls back to localStorage for demo mode.
 */

import { supabase } from './supabase';
import { logger } from './logger';

// ============================================
// Types
// ============================================

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  avatar: string | null;
  plan: 'Free' | 'Pro' | 'Team';
  status: 'active' | 'suspended' | 'pending';
  authMethod: 'email' | 'github' | 'google' | 'vdid' | 'wallet';
  documents: number;
  joined: string;
  lastLogin: string | null;
  ipAddress: string | null;
  country: string | null;
  device: string | null;
  userId?: string;  // Random user ID for non-VDID users
  vid?: string;     // VID for VDID users
}

export interface UserStats {
  totalUsers: number;
  activeUsers: number;
  newUsersToday: number;
  newUsersThisWeek: number;
  newUsersThisMonth: number;
  proUsers: number;
  teamUsers: number;
  freeUsers: number;
  vdidUsers: number;
  emailUsers: number;
  githubUsers: number;
  googleUsers: number;
}

export interface UserActivity {
  date: string;
  newUsers: number;
  activeUsers: number;
  pageViews: number;
}

export interface GeoStats {
  country: string;
  users: number;
  percentage: number;
}

export interface DeviceStats {
  device: string;
  users: number;
  percentage: number;
}

// ============================================
// User Activity Tracking
// ============================================

/**
 * Track user login activity
 * Call this when a user logs in to record their activity
 */
export async function trackUserLogin(userId: string, metadata: {
  authMethod: string;
  ipAddress?: string;
  userAgent?: string;
  country?: string;
}): Promise<void> {
  try {
    // Get IP address if not provided
    let ipAddress = metadata.ipAddress;
    if (!ipAddress) {
      try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        ipAddress = data.ip;
      } catch {
        ipAddress = 'unknown';
      }
    }

    // Parse user agent for device info
    const userAgent = metadata.userAgent || navigator.userAgent;
    const device = parseUserAgent(userAgent);

    // Store in Supabase if configured
    if (supabase) {
      const { error } = await supabase
        .from('user_activity')
        .upsert({
          user_id: userId,
          last_login: new Date().toISOString(),
          auth_method: metadata.authMethod,
          ip_address: ipAddress,
          country: metadata.country || await getCountryFromIP(ipAddress),
          device: device,
          login_count: 1,
        }, {
          onConflict: 'user_id',
        });

      if (error) {
        logger.warn('Failed to track user login in Supabase:', error);
        // Fall back to localStorage
        storeActivityLocally(userId, metadata.authMethod, ipAddress, device);
      }
    } else {
      // Store locally for demo mode
      storeActivityLocally(userId, metadata.authMethod, ipAddress, device);
    }
  } catch (error) {
    logger.error('Error tracking user login:', error);
  }
}

function storeActivityLocally(userId: string, authMethod: string, ipAddress: string, device: string) {
  const activities = JSON.parse(localStorage.getItem('vspec_user_activities') || '{}');
  activities[userId] = {
    last_login: new Date().toISOString(),
    auth_method: authMethod,
    ip_address: ipAddress,
    device: device,
    login_count: (activities[userId]?.login_count || 0) + 1,
  };
  localStorage.setItem('vspec_user_activities', JSON.stringify(activities));
}

function parseUserAgent(ua: string): string {
  if (ua.includes('iPhone') || ua.includes('iPad')) return 'iOS';
  if (ua.includes('Android')) return 'Android';
  if (ua.includes('Windows')) return 'Windows';
  if (ua.includes('Mac')) return 'macOS';
  if (ua.includes('Linux')) return 'Linux';
  return 'Other';
}

async function getCountryFromIP(ip: string): Promise<string> {
  try {
    const response = await fetch(`https://ipapi.co/${ip}/country_name/`);
    if (response.ok) {
      return await response.text();
    }
  } catch {
    // Ignore errors
  }
  return 'Unknown';
}

// ============================================
// Admin Data Fetching
// ============================================

/**
 * Get all users for admin panel
 */
export async function getAdminUsers(): Promise<AdminUser[]> {
  try {
    if (supabase) {
      // Try to get users from Supabase auth
      // Note: This requires admin privileges or a custom endpoint
      const { data: authUsers, error: authError } = await supabase.auth.admin.listUsers();

      if (!authError && authUsers?.users) {
        // Get additional activity data
        const { data: activities } = await supabase
          .from('user_activity')
          .select('*');

        const activityMap = new Map(activities?.map(a => [a.user_id, a]) || []);

        return authUsers.users.map(user => {
          const activity = activityMap.get(user.id);
          const metadata = user.user_metadata || {};

          return {
            id: user.id,
            email: user.email || '',
            name: metadata.name || metadata.full_name || user.email?.split('@')[0] || 'User',
            avatar: metadata.avatar_url || null,
            plan: getPlanFromMetadata(metadata),
            status: user.banned ? 'suspended' : (user.email_confirmed_at ? 'active' : 'pending'),
            authMethod: getAuthMethod(user.app_metadata?.provider),
            documents: metadata.documents_count || 0,
            joined: user.created_at,
            lastLogin: user.last_sign_in_at || null,
            ipAddress: activity?.ip_address || null,
            country: activity?.country || null,
            device: activity?.device || null,
            userId: metadata.user_id,
            vid: metadata.vid,
          };
        });
      }
    }

    // Fall back to localStorage for demo mode
    return getLocalUsers();
  } catch (error) {
    logger.warn('Error fetching admin users:', error);
    return getLocalUsers();
  }
}

function getLocalUsers(): AdminUser[] {
  const users: AdminUser[] = [];
  const activities = JSON.parse(localStorage.getItem('vspec_user_activities') || '{}');

  // Get VDID user if exists
  const vdidUser = localStorage.getItem('vdid_user');
  if (vdidUser) {
    try {
      const userData = JSON.parse(vdidUser);
      const activity = activities[userData.sub] || {};
      users.push({
        id: userData.sub || '1',
        email: userData.email || '',
        name: userData.display_name || userData.name || 'VDID User',
        avatar: userData.avatar || null,
        plan: 'Pro', // VDID users get Pro
        status: 'active',
        authMethod: 'vdid',
        documents: 0,
        joined: userData.created_at || new Date().toISOString(),
        lastLogin: activity.last_login || new Date().toISOString(),
        ipAddress: activity.ip_address || null,
        country: activity.country || null,
        device: activity.device || null,
        vid: userData.vid,
      });
    } catch {
      // Ignore parse errors
    }
  }

  // Get regular user ID if exists
  const userId = localStorage.getItem('vspec_user_id');
  const authMethod = localStorage.getItem('auth_method');
  if (userId && authMethod && !vdidUser) {
    const activity = activities[userId] || {};
    users.push({
      id: userId,
      email: 'demo@example.com',
      name: 'Demo User',
      avatar: null,
      plan: 'Free',
      status: 'active',
      authMethod: authMethod as AdminUser['authMethod'],
      documents: 0,
      joined: new Date().toISOString(),
      lastLogin: activity.last_login || new Date().toISOString(),
      ipAddress: activity.ip_address || null,
      country: activity.country || null,
      device: activity.device || null,
      userId: userId,
    });
  }

  return users;
}

function getPlanFromMetadata(metadata: Record<string, unknown>): 'Free' | 'Pro' | 'Team' {
  const plan = metadata.plan || metadata.subscription_tier;
  if (plan === 'pro' || plan === 'Pro') return 'Pro';
  if (plan === 'team' || plan === 'Team') return 'Team';
  return 'Free';
}

function getAuthMethod(provider?: string): AdminUser['authMethod'] {
  switch (provider) {
    case 'github': return 'github';
    case 'google': return 'google';
    case 'vdid': return 'vdid';
    case 'wallet': return 'wallet';
    default: return 'email';
  }
}

/**
 * Get user statistics for admin dashboard
 */
export async function getUserStats(): Promise<UserStats> {
  const users = await getAdminUsers();
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

  return {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    newUsersToday: users.filter(u => new Date(u.joined) >= today).length,
    newUsersThisWeek: users.filter(u => new Date(u.joined) >= weekAgo).length,
    newUsersThisMonth: users.filter(u => new Date(u.joined) >= monthAgo).length,
    proUsers: users.filter(u => u.plan === 'Pro').length,
    teamUsers: users.filter(u => u.plan === 'Team').length,
    freeUsers: users.filter(u => u.plan === 'Free').length,
    vdidUsers: users.filter(u => u.authMethod === 'vdid').length,
    emailUsers: users.filter(u => u.authMethod === 'email').length,
    githubUsers: users.filter(u => u.authMethod === 'github').length,
    googleUsers: users.filter(u => u.authMethod === 'google').length,
  };
}

/**
 * Get user activity over time
 */
export async function getUserActivity(days: number = 30): Promise<UserActivity[]> {
  const activities: UserActivity[] = [];
  const users = await getAdminUsers();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    const newUsers = users.filter(u => {
      const joinDate = u.joined.split('T')[0];
      return joinDate === dateStr;
    }).length;

    const activeUsers = users.filter(u => {
      if (!u.lastLogin) return false;
      const loginDate = u.lastLogin.split('T')[0];
      return loginDate === dateStr;
    }).length;

    activities.push({
      date: dateStr,
      newUsers,
      activeUsers: Math.max(activeUsers, newUsers), // At least new users are active
      pageViews: Math.floor(Math.random() * 100) + activeUsers * 5, // Estimated
    });
  }

  return activities;
}

/**
 * Get geographic distribution of users
 */
export async function getGeoStats(): Promise<GeoStats[]> {
  const users = await getAdminUsers();
  const countryMap = new Map<string, number>();

  users.forEach(user => {
    const country = user.country || 'Unknown';
    countryMap.set(country, (countryMap.get(country) || 0) + 1);
  });

  const total = users.length || 1;
  const stats: GeoStats[] = [];

  countryMap.forEach((count, country) => {
    stats.push({
      country,
      users: count,
      percentage: Math.round((count / total) * 100),
    });
  });

  return stats.sort((a, b) => b.users - a.users);
}

/**
 * Get device distribution of users
 */
export async function getDeviceStats(): Promise<DeviceStats[]> {
  const users = await getAdminUsers();
  const deviceMap = new Map<string, number>();

  users.forEach(user => {
    const device = user.device || 'Unknown';
    deviceMap.set(device, (deviceMap.get(device) || 0) + 1);
  });

  const total = users.length || 1;
  const stats: DeviceStats[] = [];

  deviceMap.forEach((count, device) => {
    stats.push({
      device,
      users: count,
      percentage: Math.round((count / total) * 100),
    });
  });

  return stats.sort((a, b) => b.users - a.users);
}

/**
 * Suspend a user
 */
export async function suspendUser(userId: string): Promise<boolean> {
  try {
    if (supabase) {
      const { error } = await supabase.auth.admin.updateUserById(userId, {
        ban_duration: '876000h', // ~100 years
      });
      return !error;
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * Unsuspend a user
 */
export async function unsuspendUser(userId: string): Promise<boolean> {
  try {
    if (supabase) {
      const { error } = await supabase.auth.admin.updateUserById(userId, {
        ban_duration: 'none',
      });
      return !error;
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * Delete a user
 */
export async function deleteUser(userId: string): Promise<boolean> {
  try {
    if (supabase) {
      const { error } = await supabase.auth.admin.deleteUser(userId);
      return !error;
    }
    return false;
  } catch {
    return false;
  }
}
