/**
 * SettingsPage - User Settings and Account Management
 */

import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  User,
  Shield,
  Bell,
  CreditCard,
  LogOut,
  Camera,
  Mail,
  Key,
  Smartphone,
  Globe,
  Check,
  AlertTriangle,
  Settings,
  Loader2,
  Eye,
  EyeOff,
  X,
  Monitor,
  MapPin,
  Clock
} from 'lucide-react';
import VspecLogo from '../components/VspecLogo';
import { DefaultAvatar, getDisplayName, type UserForAvatar } from '../components/DefaultAvatar';
import { useSubscription } from '../hooks/useSubscription';
import { supabase } from '../../lib/supabase';
import { getOrCreateUserId } from '../../lib/user-id';
import { getStoredVDIDUser } from '../../lib/vdid';
import { logger } from '../../lib/logger';

interface UserProfile {
  username: string;
  email: string;
  avatar: string | null;
  createdAt: string;
  vid?: string;  // VDID identity (VID-XXXX-XXXX-XXXX format)
  did?: string;  // Decentralized Identity (did:vdid:base:xxxxx format)
  userId?: string;  // User ID for admin tracking (non-VDID users)
}

type SettingsTab = 'profile' | 'security' | 'notifications' | 'billing';

export default function SettingsPage() {
  const navigate = useNavigate();
  const subscription = useSubscription();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [profile, setProfile] = useState<UserProfile>({
    username: '',
    email: '',
    avatar: null,
    createdAt: new Date().toISOString()
  });
  const [notifications, setNotifications] = useState({
    email: true,
    browser: false,
    updates: true,
    marketing: false
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showToast, setShowToast] = useState<string | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // Avatar upload state
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  // Email validation state
  const [emailError, setEmailError] = useState<string | null>(null);

  // Password change state
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // Security features state
  const [is2FAEnabled, setIs2FAEnabled] = useState(() => {
    return localStorage.getItem('vspec_2fa_enabled') === 'true';
  });
  const [showSessionsModal, setShowSessionsModal] = useState(false);

  // Payment method state
  const [paymentMethod, setPaymentMethod] = useState<{
    type: 'card' | 'paypal' | null;
    last4?: string;
    expiry?: string;
  } | null>(() => {
    const saved = localStorage.getItem('vspec_payment_method');
    return saved ? JSON.parse(saved) : null;
  });
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const handleComingSoon = (feature: string) => {
    setShowToast(`${feature} - Contact support for early access`);
    setTimeout(() => setShowToast(null), 3000);
  };

  // Email validation
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value;
    setProfile({ ...profile, email: newEmail });

    if (newEmail && !validateEmail(newEmail)) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError(null);
    }
  };

  // Avatar upload handler
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setShowToast('Please select an image file');
      setTimeout(() => setShowToast(null), 3000);
      return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setShowToast('Image size must be less than 2MB');
      setTimeout(() => setShowToast(null), 3000);
      return;
    }

    setIsUploadingAvatar(true);

    try {
      // Convert to base64 for local storage (demo mode)
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setProfile({ ...profile, avatar: base64 });

        // Save to localStorage
        const vdidUser = localStorage.getItem('vdid_user');
        if (vdidUser) {
          try {
            const userData = JSON.parse(vdidUser);
            userData.avatar = base64;
            localStorage.setItem('vdid_user', JSON.stringify(userData));
          } catch {
            // Ignore parse errors
          }
        }

        setShowToast('Avatar updated successfully');
        setTimeout(() => setShowToast(null), 3000);
        setIsUploadingAvatar(false);
      };
      reader.onerror = () => {
        setShowToast('Failed to upload avatar');
        setTimeout(() => setShowToast(null), 3000);
        setIsUploadingAvatar(false);
      };
      reader.readAsDataURL(file);
    } catch {
      setShowToast('Failed to upload avatar');
      setTimeout(() => setShowToast(null), 3000);
      setIsUploadingAvatar(false);
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Password change handler
  const handlePasswordChange = async () => {
    setPasswordError(null);

    // Validate inputs
    if (!newPassword || !confirmPassword) {
      setPasswordError('Please fill in all password fields');
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    setIsChangingPassword(true);

    try {
      if (supabase) {
        const { error } = await supabase.auth.updateUser({
          password: newPassword
        });

        if (error) {
          throw error;
        }

        setShowToast('Password changed successfully');
        setTimeout(() => setShowToast(null), 3000);
        setShowPasswordModal(false);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        // Demo mode - just show success
        setShowToast('Password changed successfully (demo mode)');
        setTimeout(() => setShowToast(null), 3000);
        setShowPasswordModal(false);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : 'Failed to change password');
    } finally {
      setIsChangingPassword(false);
    }
  };

  useEffect(() => {
    const loadProfile = async () => {
      const authMethod = localStorage.getItem('auth_method');

      // FIRST: Try to load from Supabase if authenticated
      if (supabase) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            const metadata = session.user.user_metadata || {};
            const displayName = metadata.display_name || metadata.full_name || metadata.name;

            if (displayName) {
              // User has saved profile in Supabase
              const supabaseProfile: UserProfile = {
                username: displayName,
                email: session.user.email || '',
                avatar: metadata.avatar_url || null,
                createdAt: session.user.created_at || new Date().toISOString(),
                userId: session.user.id
              };
              setProfile(supabaseProfile);
              // Also sync to localStorage for offline access
              localStorage.setItem('vspec_user_profile', JSON.stringify(supabaseProfile));

              // Load notification settings
              const notifSettings = localStorage.getItem('vspec_notifications');
              if (notifSettings) {
                try {
                  setNotifications(JSON.parse(notifSettings));
                } catch {
                  // Use default notifications
                }
              }
              return;
            }
          }
        } catch (error) {
          logger.error('Error loading profile from Supabase:', error);
          // Continue with localStorage fallback
        }
      }

      // SECOND: Check for saved profile data in localStorage
      const savedProfile = localStorage.getItem('vspec_user_profile');
      if (savedProfile) {
        try {
          const parsedProfile = JSON.parse(savedProfile);
          setProfile(parsedProfile);

          // Load notification settings
          const notifSettings = localStorage.getItem('vspec_notifications');
          if (notifSettings) {
            try {
              setNotifications(JSON.parse(notifSettings));
            } catch {
              // Use default notifications
            }
          }
          return; // Use saved profile, skip default loading
        } catch {
          // If parse fails, continue with default loading
        }
      }

      // FALLBACK: Load from VDID user or defaults
      const vdidUser = getStoredVDIDUser();

      if (vdidUser) {
        // VDID user - show VID, no random user ID
        setProfile({
          username: vdidUser.display_name || vdidUser.username || vdidUser.name || 'VDID User',
          email: vdidUser.email || '',
          avatar: vdidUser.avatar || null,
          createdAt: vdidUser.created_at || new Date().toISOString(),
          vid: vdidUser.vid,  // VID-XXXX-XXXX-XXXX format
          did: vdidUser.did || undefined  // did:vdid:base:xxxxx format
          // No userId for VDID users
        });
      } else if (authMethod === 'email') {
        // Non-VDID user - use random user ID
        const userId = getOrCreateUserId();
        setProfile({
          username: 'User',
          email: 'user@example.com',
          avatar: null,
          createdAt: new Date().toISOString(),
          userId: userId
        });
      } else {
        // No auth - use random user ID
        const userId = getOrCreateUserId();
        setProfile(prev => ({ ...prev, userId }));
      }

      // Load notification settings
      const notifSettings = localStorage.getItem('vspec_notifications');
      if (notifSettings) {
        try {
          setNotifications(JSON.parse(notifSettings));
        } catch {
          // Use default notifications
        }
      }
    };

    loadProfile();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);

    try {
      // Save to Supabase if user is authenticated
      if (supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          // Update user metadata in Supabase
          const { error } = await supabase.auth.updateUser({
            data: {
              name: profile.username,
              full_name: profile.username,
              display_name: profile.username,
              avatar_url: profile.avatar,
            }
          });

          if (error) {
            logger.error('Failed to save profile to Supabase:', error);
            // Continue with localStorage save as fallback
          }
        }
      }

      // Save to localStorage - both vspec_user_profile and vdid_user for consistency
      localStorage.setItem('vspec_user_profile', JSON.stringify(profile));
      localStorage.setItem('vspec_notifications', JSON.stringify(notifications));

      // Also update vdid_user to ensure changes are reflected across the app
      const vdidUser = localStorage.getItem('vdid_user');
      if (vdidUser) {
        try {
          const userData = JSON.parse(vdidUser);
          userData.display_name = profile.username;  // VDID uses display_name
          userData.username = profile.username;
          userData.name = profile.username;
          userData.email = profile.email;
          userData.avatar = profile.avatar;
          localStorage.setItem('vdid_user', JSON.stringify(userData));
        } catch {
          // Ignore parse errors
        }
      }

      // Show success toast
      setShowToast('Settings saved successfully');
      setTimeout(() => setShowToast(null), 3000);

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    } catch (error) {
      logger.error('Error saving profile:', error);
      setShowToast('Failed to save settings');
      setTimeout(() => setShowToast(null), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('vdid_user');
    localStorage.removeItem('auth_method');
    localStorage.removeItem('vspec_subscription');
    localStorage.removeItem('vspec_user_profile');
    localStorage.removeItem('vspec_notifications');
    navigate('/login');
  };

  const tabs = [
    { id: 'profile' as SettingsTab, label: 'Profile', icon: User },
    { id: 'security' as SettingsTab, label: 'Security', icon: Shield },
    { id: 'notifications' as SettingsTab, label: 'Notifications', icon: Bell },
    { id: 'billing' as SettingsTab, label: 'Billing', icon: CreditCard }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            {/* Hidden file input for avatar upload */}
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleAvatarUpload}
              style={{ display: 'none' }}
              aria-label="Upload avatar image"
            />

            {/* Avatar Section */}
            <div className="flex items-center gap-6">
              <div className="relative">
                <DefaultAvatar
                  user={{
                    avatar: profile.avatar,
                    username: profile.username,
                    email: profile.email,
                    vid: profile.vid
                  }}
                  size={96}
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploadingAvatar}
                  aria-label="Change avatar"
                  className="absolute bottom-0 right-0"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: '#fff',
                    border: '2px solid #E5E7EB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: isUploadingAvatar ? 'not-allowed' : 'pointer',
                    opacity: isUploadingAvatar ? 0.7 : 1
                  }}
                >
                  {isUploadingAvatar ? (
                    <Loader2 className="w-4 h-4 animate-spin" style={{ color: '#6B7280' }} />
                  ) : (
                    <Camera className="w-4 h-4" style={{ color: '#6B7280' }} />
                  )}
                </button>
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1F2937', marginBottom: '4px' }}>
                  {getDisplayName({
                    username: profile.username,
                    email: profile.email,
                    vid: profile.vid
                  })}
                </h3>
                <p style={{ fontSize: '14px', color: '#6B7280' }}>
                  Member since {new Date(profile.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Username Field */}
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                Username
              </label>
              <input
                type="text"
                value={profile.username}
                onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '1px solid #E5E7EB',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
            </div>

            {/* Email Field */}
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                <Mail className="inline w-4 h-4 mr-2" />
                Email Address
              </label>
              <input
                type="email"
                value={profile.email}
                onChange={handleEmailChange}
                aria-invalid={!!emailError}
                aria-describedby={emailError ? 'email-error' : undefined}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: emailError ? '1px solid #DC2626' : '1px solid #E5E7EB',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
              {emailError && (
                <p
                  id="email-error"
                  style={{
                    marginTop: '6px',
                    fontSize: '13px',
                    color: '#DC2626',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <AlertTriangle className="w-3 h-3" />
                  {emailError}
                </p>
              )}
            </div>

            {/* VID for VDID users, User ID for others */}
            {profile.vid ? (
              <>
                {/* VID Display */}
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                    VID (VDID Identity)
                  </label>
                  <div
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      border: '1px solid rgba(124, 133, 237, 0.3)',
                      fontSize: '14px',
                      background: 'rgba(124, 133, 237, 0.05)',
                      color: '#7C85ED',
                      fontFamily: 'monospace',
                      fontWeight: '600'
                    }}
                  >
                    {profile.vid}
                  </div>
                  <p style={{ marginTop: '6px', fontSize: '12px', color: '#9CA3AF' }}>
                    Your verified decentralized identity number
                  </p>
                </div>

                {/* DID Display (if available) */}
                {profile.did && (
                  <div>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                      DID (Decentralized Identifier)
                    </label>
                    <div
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        border: '1px solid #E5E7EB',
                        fontSize: '13px',
                        background: '#F9FAFB',
                        color: '#6B7280',
                        fontFamily: 'monospace',
                        wordBreak: 'break-all'
                      }}
                    >
                      {profile.did}
                    </div>
                    <p style={{ marginTop: '6px', fontSize: '12px', color: '#9CA3AF' }}>
                      Your W3C-standard decentralized identifier
                    </p>
                  </div>
                )}
              </>
            ) : profile.userId && (
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                  User ID
                </label>
                <div
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: '1px solid #E5E7EB',
                    fontSize: '14px',
                    background: '#F9FAFB',
                    color: '#6B7280',
                    fontFamily: 'monospace'
                  }}
                >
                  {profile.userId}
                </div>
                <p style={{ marginTop: '6px', fontSize: '12px', color: '#9CA3AF' }}>
                  Your unique identifier for support and account management
                </p>
              </div>
            )}
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            {/* Password Change */}
            <div
              className="p-4"
              style={{
                background: '#F9FAFB',
                borderRadius: '12px',
                border: '1px solid #E5E7EB'
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Key className="w-5 h-5" style={{ color: '#6B7280' }} />
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>Password</h4>
                    <p style={{ fontSize: '13px', color: '#6B7280' }}>Change your account password</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPasswordModal(true)}
                  aria-label="Change password"
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: '1px solid #E5E7EB',
                    background: '#fff',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  Change
                </button>
              </div>
            </div>

            {/* Two-Factor Authentication */}
            <div
              className="p-4"
              style={{
                background: '#F9FAFB',
                borderRadius: '12px',
                border: '1px solid #E5E7EB'
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5" style={{ color: '#6B7280' }} />
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>Two-Factor Authentication</h4>
                    <p style={{ fontSize: '13px', color: '#6B7280' }}>Add extra security to your account</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const newState = !is2FAEnabled;
                    setIs2FAEnabled(newState);
                    localStorage.setItem('vspec_2fa_enabled', String(newState));
                    setShowToast(newState ? '2FA enabled (simulated)' : '2FA disabled');
                    setTimeout(() => setShowToast(null), 3000);
                  }}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    background: is2FAEnabled ? '#10B981' : '#7C85ED',
                    color: '#fff',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  {is2FAEnabled ? 'Enabled ✓' : 'Enable'}
                </button>
              </div>
            </div>

            {/* Active Sessions */}
            <div
              className="p-4"
              style={{
                background: '#F9FAFB',
                borderRadius: '12px',
                border: '1px solid #E5E7EB'
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5" style={{ color: '#6B7280' }} />
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>Active Sessions</h4>
                    <p style={{ fontSize: '13px', color: '#6B7280' }}>1 active session</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSessionsModal(true)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: '1px solid #E5E7EB',
                    background: '#fff',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  Manage
                </button>
              </div>
            </div>

            {/* Danger Zone */}
            <div
              className="p-4 mt-8"
              style={{
                background: '#FEF2F2',
                borderRadius: '12px',
                border: '1px solid #FECACA'
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <AlertTriangle className="w-5 h-5" style={{ color: '#DC2626' }} />
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#DC2626' }}>Danger Zone</h4>
              </div>
              <p style={{ fontSize: '13px', color: '#991B1B', marginBottom: '12px' }}>
                Once you delete your account, there is no going back.
              </p>
              <button
                onClick={() => setShowDeleteDialog(true)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: '1px solid #DC2626',
                  background: 'transparent',
                  color: '#DC2626',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Delete Account
              </button>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-4">
            {[
              { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
              { key: 'browser', label: 'Browser Notifications', desc: 'Show desktop notifications' },
              { key: 'updates', label: 'Product Updates', desc: 'Get notified about new features' },
              { key: 'marketing', label: 'Marketing Emails', desc: 'Receive tips and offers' }
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between p-4"
                style={{
                  background: '#F9FAFB',
                  borderRadius: '12px',
                  border: '1px solid #E5E7EB'
                }}
              >
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>{item.label}</h4>
                  <p style={{ fontSize: '13px', color: '#6B7280' }}>{item.desc}</p>
                </div>
                <button
                  onClick={() => setNotifications({
                    ...notifications,
                    [item.key]: !notifications[item.key as keyof typeof notifications]
                  })}
                  role="switch"
                  aria-label={`Toggle ${item.label}`}
                  aria-checked={notifications[item.key as keyof typeof notifications]}
                  style={{
                    width: '48px',
                    height: '28px',
                    borderRadius: '14px',
                    border: 'none',
                    background: notifications[item.key as keyof typeof notifications] ? '#7C85ED' : '#E5E7EB',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'background 0.2s'
                  }}
                >
                  <div
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: '#fff',
                      position: 'absolute',
                      top: '4px',
                      left: notifications[item.key as keyof typeof notifications] ? '24px' : '4px',
                      transition: 'left 0.2s',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
                    }}
                  />
                </button>
              </div>
            ))}
          </div>
        );

      case 'billing':
        const tierNames: Record<string, string> = {
          demo: 'Demo',
          personal: 'Personal',
          pro: 'Professional',
          team: 'Team'
        };
        const tierDescriptions: Record<string, string> = {
          demo: 'Try out VSPEC with limited features',
          personal: 'Perfect for individual creators and small projects',
          pro: 'Advanced features for professional users',
          team: 'Collaborate with your team on documents'
        };

        return (
          <div className="space-y-6">
            {/* Current Plan */}
            <div
              className="p-6"
              style={{
                background: subscription.isPro
                  ? 'linear-gradient(135deg, rgba(255, 215, 0, 0.15) 0%, rgba(255, 165, 0, 0.15) 100%)'
                  : 'linear-gradient(135deg, rgba(124, 133, 237, 0.1) 0%, rgba(91, 99, 196, 0.1) 100%)',
                borderRadius: '16px',
                border: subscription.isPro
                  ? '1px solid rgba(255, 165, 0, 0.3)'
                  : '1px solid rgba(124, 133, 237, 0.3)'
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: '100px',
                      background: subscription.isPro ? 'linear-gradient(135deg, #FFD700, #FFA500)' : '#7C85ED',
                      color: subscription.isPro ? '#1A1A1A' : '#fff',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}
                  >
                    CURRENT PLAN
                  </span>
                  {subscription.isPro && (
                    <span
                      style={{
                        padding: '4px 8px',
                        borderRadius: '100px',
                        background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                        color: '#1A1A1A',
                        fontSize: '10px',
                        fontWeight: '700',
                        letterSpacing: '0.5px'
                      }}
                    >
                      PRO
                    </span>
                  )}
                </div>
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: '700', color: '#1F2937', marginBottom: '8px' }}>
                {tierNames[subscription.tier]}
              </h3>
              <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '16px' }}>
                {tierDescriptions[subscription.tier]}
              </p>

              {/* Expiration Info */}
              {subscription.expiresAt && (
                <div style={{
                  padding: '12px 16px',
                  background: subscription.isExpiringSoon()
                    ? 'rgba(245, 158, 11, 0.1)'
                    : 'rgba(16, 185, 129, 0.1)',
                  borderRadius: '8px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  {subscription.isExpiringSoon() && (
                    <AlertTriangle size={16} style={{ color: '#F59E0B' }} />
                  )}
                  <div>
                    <p style={{
                      fontSize: '13px',
                      fontWeight: '500',
                      color: subscription.isExpiringSoon() ? '#D97706' : '#059669'
                    }}>
                      {subscription.isExpired()
                        ? 'Subscription Expired'
                        : `Expires: ${subscription.getExpirationDate()}`
                      }
                    </p>
                    {!subscription.isExpired() && (
                      <p style={{ fontSize: '12px', color: '#6B7280' }}>
                        {subscription.getDaysRemaining()} days remaining
                      </p>
                    )}
                  </div>
                </div>
              )}

              {!subscription.isPro ? (
                <Link
                  to="/pricing"
                  style={{
                    display: 'inline-block',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    background: '#7C85ED',
                    color: '#fff',
                    fontSize: '14px',
                    fontWeight: '600',
                    textDecoration: 'none'
                  }}
                >
                  Upgrade to PRO
                </Link>
              ) : (
                <Link
                  to="/pricing"
                  style={{
                    display: 'inline-block',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                    color: '#1A1A1A',
                    fontSize: '14px',
                    fontWeight: '600',
                    textDecoration: 'none'
                  }}
                >
                  Renew Subscription
                </Link>
              )}
            </div>

            {/* Usage Stats */}
            <div
              className="p-4"
              style={{
                background: '#F9FAFB',
                borderRadius: '12px',
                border: '1px solid #E5E7EB'
              }}
            >
              <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1F2937', marginBottom: '12px' }}>
                AI Usage Today
              </h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  flex: 1,
                  height: '8px',
                  background: '#E5E7EB',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${Math.min(subscription.getUsagePercent(), 100)}%`,
                    height: '100%',
                    background: subscription.getUsagePercent() > 80 ? '#EF4444' : '#7C85ED',
                    borderRadius: '4px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
                <span style={{ fontSize: '13px', color: '#6B7280', minWidth: '80px', textAlign: 'right' }}>
                  {subscription.usage.dailyCount} / {subscription.limits.dailyLimit === Infinity ? '∞' : subscription.limits.dailyLimit}
                </span>
              </div>
            </div>

            {/* Payment Method */}
            <div
              className="p-4"
              style={{
                background: '#F9FAFB',
                borderRadius: '12px',
                border: '1px solid #E5E7EB'
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5" style={{ color: paymentMethod ? '#10B981' : '#6B7280' }} />
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>Payment Method</h4>
                    <p style={{ fontSize: '13px', color: '#6B7280' }}>
                      {paymentMethod ? (
                        paymentMethod.type === 'card'
                          ? `Card ending in ${paymentMethod.last4} (expires ${paymentMethod.expiry})`
                          : 'PayPal connected'
                      ) : 'No payment method added'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPaymentModal(true)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: '1px solid #E5E7EB',
                    background: '#fff',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  {paymentMethod ? 'Change' : 'Add'}
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#FAFAFA'
      }}
    >
      {/* Header */}
      <header
        style={{
          background: '#fff',
          borderBottom: '1px solid #E5E7EB',
          padding: '16px 24px'
        }}
      >
        <div className="max-w-5xl mx-auto flex items-center">
          {/* Left: Logo + Back + Title */}
          <div className="flex items-center gap-4">
            <VspecLogo size={48} variant="accent" />
            <div className="w-px h-6 bg-gray-200" />
            <Link
              to="/dashboard"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
              <span style={{ fontSize: '14px', fontWeight: '500' }}>Dashboard</span>
            </Link>
            <div className="w-px h-6 bg-gray-200" />
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5" style={{ color: '#7C85ED' }} />
              <h1 style={{ fontSize: '18px', fontWeight: '600', color: '#1F2937' }}>Settings</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-6">
        <div className="mb-8">
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1F2937', marginBottom: '8px' }}>
            Settings
          </h1>
          <p style={{ fontSize: '15px', color: '#6B7280' }}>
            Manage your account settings and preferences
          </p>
        </div>

        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-56 flex-shrink-0">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="w-full flex items-center gap-3 px-4 py-3"
                  style={{
                    borderRadius: '8px',
                    background: activeTab === tab.id ? 'rgba(124, 133, 237, 0.1)' : 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: activeTab === tab.id ? '#7C85ED' : '#6B7280',
                    fontWeight: activeTab === tab.id ? '600' : '400',
                    fontSize: '14px',
                    textAlign: 'left'
                  }}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}

              <hr style={{ margin: '16px 0', border: 'none', borderTop: '1px solid #E5E7EB' }} />

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3"
                style={{
                  borderRadius: '8px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#DC2626',
                  fontWeight: '400',
                  fontSize: '14px',
                  textAlign: 'left'
                }}
              >
                <LogOut className="w-5 h-5" />
                Log Out
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="p-6"
              style={{
                background: '#fff',
                borderRadius: '16px',
                border: '1px solid #E5E7EB'
              }}
            >
              {renderTabContent()}
            </motion.div>

            {/* Save Button */}
            <div className="mt-6 flex justify-end gap-3">
              {saveSuccess && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2"
                  style={{ color: '#059669', fontSize: '14px' }}
                >
                  <Check className="w-4 h-4" />
                  Saved successfully
                </motion.div>
              )}
              <button
                onClick={handleSave}
                disabled={isSaving}
                style={{
                  padding: '12px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#7C85ED',
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: isSaving ? 'not-allowed' : 'pointer',
                  opacity: isSaving ? 0.7 : 1
                }}
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Toast Notification */}
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          style={{
            position: 'fixed',
            bottom: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '12px 24px',
            background: '#1F2937',
            color: '#fff',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '500',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: 1000
          }}
        >
          {showToast}
        </motion.div>
      )}

      {/* Delete Account Dialog */}
      {showDeleteDialog && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={() => setShowDeleteDialog(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              background: '#fff',
              borderRadius: '16px',
              padding: '24px',
              maxWidth: '400px',
              width: '90%',
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6" style={{ color: '#DC2626' }} />
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1F2937' }}>
                Delete Account
              </h3>
            </div>
            <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '16px', lineHeight: 1.6 }}>
              Account deletion is a permanent action and cannot be undone.
              Please contact our support team to proceed with account deletion.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteDialog(false)}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  borderRadius: '8px',
                  border: '1px solid #E5E7EB',
                  background: '#fff',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <Link
                to="/contact"
                onClick={() => setShowDeleteDialog(false)}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#7C85ED',
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: '500',
                  textAlign: 'center',
                  textDecoration: 'none'
                }}
              >
                Contact Support
              </Link>
            </div>
          </motion.div>
        </div>
      )}

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={() => {
            setShowPasswordModal(false);
            setPasswordError(null);
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              background: '#fff',
              borderRadius: '16px',
              padding: '24px',
              maxWidth: '400px',
              width: '90%',
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Key className="w-5 h-5" style={{ color: '#7C85ED' }} />
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1F2937' }}>
                  Change Password
                </h3>
              </div>
              <button
                onClick={() => {
                  setShowPasswordModal(false);
                  setPasswordError(null);
                  setCurrentPassword('');
                  setNewPassword('');
                  setConfirmPassword('');
                }}
                aria-label="Close modal"
                style={{
                  padding: '4px',
                  borderRadius: '6px',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer'
                }}
              >
                <X className="w-5 h-5" style={{ color: '#6B7280' }} />
              </button>
            </div>

            {/* Error Message */}
            {passwordError && (
              <div
                style={{
                  padding: '12px 16px',
                  background: '#FEF2F2',
                  borderRadius: '8px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <AlertTriangle className="w-4 h-4" style={{ color: '#DC2626' }} />
                <p style={{ fontSize: '13px', color: '#DC2626' }}>{passwordError}</p>
              </div>
            )}

            {/* Current Password Field */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                Current Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showCurrentPassword ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  style={{
                    width: '100%',
                    padding: '12px 44px 12px 16px',
                    borderRadius: '8px',
                    border: '1px solid #E5E7EB',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  aria-label={showCurrentPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px'
                  }}
                >
                  {showCurrentPassword ? (
                    <EyeOff className="w-4 h-4" style={{ color: '#6B7280' }} />
                  ) : (
                    <Eye className="w-4 h-4" style={{ color: '#6B7280' }} />
                  )}
                </button>
              </div>
            </div>

            {/* New Password Field */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                New Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password (min 8 characters)"
                  style={{
                    width: '100%',
                    padding: '12px 44px 12px 16px',
                    borderRadius: '8px',
                    border: '1px solid #E5E7EB',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px'
                  }}
                >
                  {showNewPassword ? (
                    <EyeOff className="w-4 h-4" style={{ color: '#6B7280' }} />
                  ) : (
                    <Eye className="w-4 h-4" style={{ color: '#6B7280' }} />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                Confirm New Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  style={{
                    width: '100%',
                    padding: '12px 44px 12px 16px',
                    borderRadius: '8px',
                    border: '1px solid #E5E7EB',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px'
                  }}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" style={{ color: '#6B7280' }} />
                  ) : (
                    <Eye className="w-4 h-4" style={{ color: '#6B7280' }} />
                  )}
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowPasswordModal(false);
                  setPasswordError(null);
                  setCurrentPassword('');
                  setNewPassword('');
                  setConfirmPassword('');
                }}
                disabled={isChangingPassword}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '1px solid #E5E7EB',
                  background: '#fff',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: isChangingPassword ? 'not-allowed' : 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handlePasswordChange}
                disabled={isChangingPassword}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#7C85ED',
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: isChangingPassword ? 'not-allowed' : 'pointer',
                  opacity: isChangingPassword ? 0.7 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                {isChangingPassword ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Changing...
                  </>
                ) : (
                  'Change Password'
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Sessions Management Modal */}
      {showSessionsModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={() => setShowSessionsModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              background: '#fff',
              borderRadius: '16px',
              padding: '24px',
              maxWidth: '500px',
              width: '90%',
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5" style={{ color: '#7C85ED' }} />
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1F2937' }}>
                  Active Sessions
                </h3>
              </div>
              <button
                onClick={() => setShowSessionsModal(false)}
                aria-label="Close modal"
                style={{
                  padding: '4px',
                  borderRadius: '6px',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer'
                }}
              >
                <X className="w-5 h-5" style={{ color: '#6B7280' }} />
              </button>
            </div>

            {/* Current Session */}
            <div
              style={{
                padding: '16px',
                background: 'rgba(124, 133, 237, 0.1)',
                borderRadius: '12px',
                border: '1px solid rgba(124, 133, 237, 0.3)',
                marginBottom: '16px'
              }}
            >
              <div className="flex items-start gap-3">
                <Monitor className="w-5 h-5 mt-1" style={{ color: '#7C85ED' }} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>
                      Current Session
                    </h4>
                    <span
                      style={{
                        padding: '2px 8px',
                        borderRadius: '100px',
                        background: '#10B981',
                        color: '#fff',
                        fontSize: '10px',
                        fontWeight: '600'
                      }}
                    >
                      ACTIVE
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2" style={{ fontSize: '13px', color: '#6B7280' }}>
                      <MapPin className="w-3 h-3" />
                      <span>{navigator.language.includes('zh') ? 'China' : 'Current Location'}</span>
                    </div>
                    <div className="flex items-center gap-2" style={{ fontSize: '13px', color: '#6B7280' }}>
                      <Clock className="w-3 h-3" />
                      <span>Started {new Date().toLocaleDateString()}</span>
                    </div>
                    <div style={{ fontSize: '13px', color: '#6B7280' }}>
                      {navigator.userAgent.includes('Chrome') ? 'Chrome' :
                       navigator.userAgent.includes('Firefox') ? 'Firefox' :
                       navigator.userAgent.includes('Safari') ? 'Safari' : 'Browser'} on {
                        navigator.userAgent.includes('Mac') ? 'macOS' :
                        navigator.userAgent.includes('Windows') ? 'Windows' :
                        navigator.userAgent.includes('Linux') ? 'Linux' : 'Desktop'
                      }
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p style={{ fontSize: '13px', color: '#6B7280', marginBottom: '16px' }}>
              This is the only active session for your account. If you sign out, you will need to log in again.
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowSessionsModal(false)}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '1px solid #E5E7EB',
                  background: '#fff',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowSessionsModal(false);
                  handleLogout();
                }}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#DC2626',
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Sign Out All
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Payment Method Modal */}
      {showPaymentModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={() => setShowPaymentModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              background: '#fff',
              borderRadius: '16px',
              padding: '24px',
              maxWidth: '450px',
              width: '90%',
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5" style={{ color: '#7C85ED' }} />
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1F2937' }}>
                  Payment Method
                </h3>
              </div>
              <button
                onClick={() => setShowPaymentModal(false)}
                aria-label="Close modal"
                style={{
                  padding: '4px',
                  borderRadius: '6px',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer'
                }}
              >
                <X className="w-5 h-5" style={{ color: '#6B7280' }} />
              </button>
            </div>

            {/* Payment Options */}
            <div className="space-y-3 mb-6">
              {/* Credit Card Option */}
              <button
                onClick={() => {
                  const newPayment = {
                    type: 'card' as const,
                    last4: '4242',
                    expiry: '12/27'
                  };
                  setPaymentMethod(newPayment);
                  localStorage.setItem('vspec_payment_method', JSON.stringify(newPayment));
                  setShowToast('Demo card added successfully');
                  setTimeout(() => setShowToast(null), 3000);
                  setShowPaymentModal(false);
                }}
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '12px',
                  border: paymentMethod?.type === 'card' ? '2px solid #7C85ED' : '1px solid #E5E7EB',
                  background: paymentMethod?.type === 'card' ? 'rgba(124, 133, 237, 0.05)' : '#fff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '32px',
                    borderRadius: '6px',
                    background: 'linear-gradient(135deg, #1A1A2E, #16213E)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <CreditCard className="w-5 h-5" style={{ color: '#FFD700' }} />
                </div>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>Credit / Debit Card</h4>
                  <p style={{ fontSize: '12px', color: '#6B7280' }}>Visa, Mastercard, Amex</p>
                </div>
                {paymentMethod?.type === 'card' && (
                  <Check className="w-5 h-5 ml-auto" style={{ color: '#7C85ED' }} />
                )}
              </button>

              {/* PayPal Option */}
              <button
                onClick={() => {
                  const newPayment = { type: 'paypal' as const };
                  setPaymentMethod(newPayment);
                  localStorage.setItem('vspec_payment_method', JSON.stringify(newPayment));
                  setShowToast('PayPal connected successfully');
                  setTimeout(() => setShowToast(null), 3000);
                  setShowPaymentModal(false);
                }}
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '12px',
                  border: paymentMethod?.type === 'paypal' ? '2px solid #7C85ED' : '1px solid #E5E7EB',
                  background: paymentMethod?.type === 'paypal' ? 'rgba(124, 133, 237, 0.05)' : '#fff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '32px',
                    borderRadius: '6px',
                    background: '#003087',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '10px',
                    fontWeight: '700'
                  }}
                >
                  PP
                </div>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>PayPal</h4>
                  <p style={{ fontSize: '12px', color: '#6B7280' }}>Fast and secure checkout</p>
                </div>
                {paymentMethod?.type === 'paypal' && (
                  <Check className="w-5 h-5 ml-auto" style={{ color: '#7C85ED' }} />
                )}
              </button>
            </div>

            {/* Remove Payment Method */}
            {paymentMethod && (
              <button
                onClick={() => {
                  setPaymentMethod(null);
                  localStorage.removeItem('vspec_payment_method');
                  setShowToast('Payment method removed');
                  setTimeout(() => setShowToast(null), 3000);
                  setShowPaymentModal(false);
                }}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid #DC2626',
                  background: 'transparent',
                  color: '#DC2626',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Remove Payment Method
              </button>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}
