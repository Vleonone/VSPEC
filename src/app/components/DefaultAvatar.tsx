/**
 * DefaultAvatar - Consistent avatar display across the application
 *
 * Usage:
 * <DefaultAvatar user={user} size={40} />
 *
 * Shows:
 * - User's avatar image if available
 * - VID number for VDID login users (e.g., "@vspec_demo")
 * - First letter of username/email as fallback
 */

import React from 'react';

export interface UserForAvatar {
  avatar?: string | null;
  username?: string;
  email?: string;
  vid?: string;  // VDID number like "@vspec_demo"
  name?: string;
}

interface DefaultAvatarProps {
  user: UserForAvatar | null;
  size?: number;
  className?: string;
  showBorder?: boolean;
  borderColor?: string;
}

/**
 * Get display name for user
 * Priority: username > name > vid > email prefix > 'U'
 */
export function getDisplayName(user: UserForAvatar | null): string {
  if (!user) return 'User';

  if (user.username && user.username !== 'User') {
    return user.username;
  }
  if (user.name && user.name !== 'User') {
    return user.name;
  }
  if (user.vid) {
    // For VDID users, show VID as display name (e.g., "@vspec_demo")
    return user.vid;
  }
  if (user.email) {
    // Extract name from email
    const emailName = user.email.split('@')[0];
    // Capitalize first letter
    return emailName.charAt(0).toUpperCase() + emailName.slice(1);
  }
  return 'User';
}

/**
 * Get initials for avatar fallback
 * Shows first letter or first 2 characters of VID
 */
export function getAvatarInitials(user: UserForAvatar | null): string {
  if (!user) return 'U';

  // For VDID users without avatar, show first 2 chars of VID (without @)
  if (user.vid && !user.avatar) {
    const vidName = user.vid.startsWith('@') ? user.vid.slice(1) : user.vid;
    return vidName.substring(0, 2).toUpperCase();
  }

  if (user.username && user.username !== 'User') {
    return user.username.charAt(0).toUpperCase();
  }
  if (user.name && user.name !== 'User') {
    return user.name.charAt(0).toUpperCase();
  }
  if (user.email) {
    return user.email.charAt(0).toUpperCase();
  }
  return 'U';
}

/**
 * DefaultAvatar Component
 */
export function DefaultAvatar({
  user,
  size = 40,
  className = '',
  showBorder = false,
  borderColor = '#7C85ED'
}: DefaultAvatarProps) {
  const initials = getAvatarInitials(user);
  const hasAvatar = user?.avatar;

  // Calculate font size based on avatar size
  const fontSize = Math.max(12, Math.floor(size * 0.4));

  // Adjust font size for 2-character initials (VID)
  const adjustedFontSize = initials.length > 1 ? Math.floor(fontSize * 0.85) : fontSize;

  const containerStyle: React.CSSProperties = {
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '50%',
    overflow: 'hidden',
    flexShrink: 0,
    ...(showBorder && {
      border: `2px solid ${borderColor}`
    })
  };

  const fallbackStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #7C85ED 0%, #5B63C4 100%)',
    color: '#FFFFFF',
    fontSize: `${adjustedFontSize}px`,
    fontWeight: 600,
    fontFamily: 'Inter, system-ui, sans-serif',
    letterSpacing: initials.length > 1 ? '0.02em' : '0'
  };

  const imageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  };

  return (
    <div className={className} style={containerStyle}>
      {hasAvatar ? (
        <img
          src={user.avatar!}
          alt={getDisplayName(user)}
          style={imageStyle}
        />
      ) : (
        <div style={fallbackStyle}>
          {initials}
        </div>
      )}
    </div>
  );
}

/**
 * Hook to get current user from localStorage
 * Priority: saved profile > vdid_user > defaults
 */
export function useCurrentUser(): UserForAvatar | null {
  // FIRST: Check for saved profile (user's edited data)
  const savedProfile = localStorage.getItem('vspec_user_profile');
  if (savedProfile) {
    try {
      const profileData = JSON.parse(savedProfile);
      return {
        avatar: profileData.avatar || null,
        username: profileData.username,
        name: profileData.username,
        email: profileData.email,
        vid: profileData.vid
      };
    } catch {
      // Continue to fallback
    }
  }

  // FALLBACK: Check vdid_user
  const vdidUser = localStorage.getItem('vdid_user');
  if (vdidUser) {
    try {
      const userData = JSON.parse(vdidUser);
      return {
        avatar: userData.avatar || null,
        username: userData.display_name || userData.username || userData.name,
        name: userData.name,
        email: userData.email,
        vid: userData.vid
      };
    } catch {
      return null;
    }
  }

  const authMethod = localStorage.getItem('auth_method');
  if (authMethod === 'email') {
    // Email login fallback
    return {
      username: 'User',
      email: 'user@example.com'
    };
  }

  return null;
}

export default DefaultAvatar;
