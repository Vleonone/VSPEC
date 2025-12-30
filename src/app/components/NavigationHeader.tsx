/**
 * NavigationHeader - Unified navigation header with authentication state
 * Use this component across all public pages for consistent UX
 */

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, Settings, FileText, LayoutDashboard, Menu, X } from 'lucide-react';
import VspecLogo from './VspecLogo';
import { DefaultAvatar, getDisplayName, type UserForAvatar } from './DefaultAvatar';
import { MobileMenu } from './NavigationComponents';
import { useTranslation } from '../stores/i18nStore';
import LanguageSelector from './LanguageSelector';

interface NavigationHeaderProps {
  /** Background variant - determines logo color */
  variant?: 'light' | 'dark';
  /** Show back button */
  showBack?: boolean;
  /** Back button destination */
  backTo?: string;
  /** Back button label */
  backLabel?: string;
  /** Page title/badge to show next to logo */
  pageTitle?: string;
  /** Additional className */
  className?: string;
}

export function NavigationHeader({
  variant = 'light',
  showBack = false,
  backTo = '/',
  backLabel = 'Back',
  pageTitle,
  className = ''
}: NavigationHeaderProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserForAvatar | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Check authentication state
  useEffect(() => {
    const checkAuth = () => {
      const savedProfile = localStorage.getItem('vspec_user_profile');
      const vdidUser = localStorage.getItem('vdid_user');
      const authMethod = localStorage.getItem('auth_method');

      // FIRST: Check saved profile (user's edited data)
      if (savedProfile) {
        try {
          const profileData = JSON.parse(savedProfile);
          setUser({
            username: profileData.username,
            name: profileData.username,
            email: profileData.email || '',
            avatar: profileData.avatar,
            vid: profileData.vid
          });
          setIsLoggedIn(true);
          return;
        } catch {
          // Continue to fallback
        }
      }

      // FALLBACK: Check vdid_user
      if (vdidUser) {
        try {
          const userData = JSON.parse(vdidUser);
          setUser({
            username: userData.display_name || userData.username || userData.name,
            name: userData.name,
            email: userData.email || '',
            avatar: userData.avatar,
            vid: userData.vid  // VDID number
          });
          setIsLoggedIn(true);
        } catch {
          setIsLoggedIn(false);
          setUser(null);
        }
      } else if (authMethod) {
        // Email login without full user data
        setUser({
          username: 'User',
          email: ''
        });
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
        setUser(null);
      }
    };

    checkAuth();

    // Listen for storage changes (login/logout in other tabs)
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('vdid_user');
    localStorage.removeItem('auth_method');
    localStorage.removeItem('vspec_subscription');
    localStorage.removeItem('vspec_user_profile');
    localStorage.removeItem('vspec_notifications');
    setIsLoggedIn(false);
    setUser(null);
    setShowUserMenu(false);
    navigate('/');
  };

  const logoVariant = variant === 'dark' ? 'white' : 'accent';
  const textColor = variant === 'dark' ? '#FFFFFF' : 'var(--text-primary)';
  const mutedColor = variant === 'dark' ? 'rgba(255,255,255,0.7)' : 'var(--text-muted)';
  const borderColor = variant === 'dark' ? 'rgba(255,255,255,0.1)' : '#E5E7EB';
  const bgColor = variant === 'dark' ? 'rgba(0,0,0,0.2)' : '#FFFFFF';

  return (
    <header
      className={`sticky top-0 z-50 ${className}`}
      style={{
        background: bgColor,
        borderBottom: `1px solid ${borderColor}`,
        backdropFilter: 'blur(8px)',
        paddingTop: 'env(safe-area-inset-top, 0px)',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        {/* Left: Logo + Back + Title */}
        <div className="flex items-center gap-4">
          {showBack && (
            <>
              <Link
                to={backTo}
                className="flex items-center gap-2 transition-colors"
                style={{ color: mutedColor }}
                onMouseEnter={(e) => e.currentTarget.style.color = textColor}
                onMouseLeave={(e) => e.currentTarget.style.color = mutedColor}
              >
                <ArrowLeft className="w-5 h-5" />
                <span style={{ fontSize: '14px', fontWeight: 500 }}>{backLabel}</span>
              </Link>
              <div style={{ width: '1px', height: '24px', background: borderColor }} />
            </>
          )}

          <Link to="/" className="flex items-center gap-2 group">
            <div className="transition-transform group-hover:scale-105 duration-200">
              <VspecLogo size={40} variant={logoVariant} disableClick />
            </div>
            <span
              style={{
                fontSize: '20px',
                fontWeight: 700,
                color: variant === 'dark' ? '#FFFFFF' : '#6C63FF',
                letterSpacing: '-0.02em'
              }}
            >
              VSPEC
            </span>
          </Link>

          {pageTitle && (
            <>
              <div style={{ width: '1px', height: '24px', background: borderColor }} />
              <div
                style={{
                  padding: '4px 12px',
                  borderRadius: '6px',
                  background: 'rgba(124, 133, 237, 0.08)',
                  border: '1px solid rgba(124, 133, 237, 0.15)'
                }}
              >
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#6C63FF'
                  }}
                >
                  {pageTitle}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Right: Navigation + Auth State */}
        <div className="flex items-center gap-3">
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 mr-4">
            {[
              { label: t.nav.features, href: '/#features' },
              { label: t.nav.howItWorks, href: '/#how-it-works' },
              { label: t.nav.pricing, href: '/pricing' },
              { label: t.nav.docs, href: '/docs' },
            ].map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="px-3 py-2 rounded-lg transition-colors"
                style={{
                  color: mutedColor,
                  fontSize: '14px',
                  fontWeight: 500,
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = textColor}
                onMouseLeave={(e) => e.currentTarget.style.color = mutedColor}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth State */}
          <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <>
              {/* Dashboard Quick Link */}
              <Link
                to="/dashboard"
                className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors"
                style={{
                  background: 'rgba(124, 133, 237, 0.08)',
                  color: '#6C63FF',
                  fontSize: '14px',
                  fontWeight: 500
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(124, 133, 237, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(124, 133, 237, 0.08)';
                }}
              >
                <LayoutDashboard className="w-4 h-4" />
                {t.nav.dashboard}
              </Link>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 p-2 rounded-lg transition-colors"
                  style={{
                    background: showUserMenu ? 'rgba(124, 133, 237, 0.1)' : 'transparent',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <DefaultAvatar
                    user={user}
                    size={32}
                    showBorder={!!user?.avatar}
                    borderColor="#6C63FF"
                  />
                </button>

                {/* Dropdown Menu */}
                {showUserMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowUserMenu(false)}
                    />
                    <div
                      className="absolute right-0 top-full mt-2 z-50"
                      style={{
                        minWidth: '200px',
                        background: '#FFFFFF',
                        borderRadius: '12px',
                        border: '1px solid #E5E7EB',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                        overflow: 'hidden'
                      }}
                    >
                      {/* User Info */}
                      <div
                        style={{
                          padding: '12px 16px',
                          borderBottom: '1px solid #E5E7EB',
                          background: '#FAFAFA'
                        }}
                      >
                        <div style={{ fontSize: '14px', fontWeight: 600, color: '#1F2937' }}>
                          {getDisplayName(user)}
                        </div>
                        {user?.email && (
                          <div style={{ fontSize: '12px', color: '#6B7280' }}>
                            {user.email}
                          </div>
                        )}
                      </div>

                      {/* Menu Items */}
                      <div style={{ padding: '8px' }}>
                        <Link
                          to="/dashboard"
                          onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors"
                          style={{
                            color: '#374151',
                            fontSize: '14px',
                            textDecoration: 'none'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = '#F3F4F6'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          <LayoutDashboard className="w-4 h-4" />
                          {t.nav.dashboard}
                        </Link>
                        <Link
                          to="/documents"
                          onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors"
                          style={{
                            color: '#374151',
                            fontSize: '14px',
                            textDecoration: 'none'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = '#F3F4F6'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          <FileText className="w-4 h-4" />
                          {t.nav.myDocuments}
                        </Link>
                        <Link
                          to="/settings"
                          onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors"
                          style={{
                            color: '#374151',
                            fontSize: '14px',
                            textDecoration: 'none'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = '#F3F4F6'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          <Settings className="w-4 h-4" />
                          {t.nav.settings}
                        </Link>

                        <div style={{ height: '1px', background: '#E5E7EB', margin: '8px 0' }} />

                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors"
                          style={{
                            color: '#DC2626',
                            fontSize: '14px',
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            textAlign: 'left'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = '#FEF2F2'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          <LogOut className="w-4 h-4" />
                          {t.nav.logout}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Not Logged In */}
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg transition-colors"
                style={{
                  color: mutedColor,
                  fontSize: '14px',
                  fontWeight: 500,
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = textColor}
                onMouseLeave={(e) => e.currentTarget.style.color = mutedColor}
              >
                {t.nav.login}
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 rounded-lg transition-all"
                style={{
                  background: '#6C63FF',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  boxShadow: '0 2px 8px rgba(124, 133, 237, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#6B74DC';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#6C63FF';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {t.nav.signup}
              </Link>
            </>
          )}
          {/* Language Selector */}
          <LanguageSelector variant="compact" />
          </div>

          {/* Mobile Menu Toggle - uses Tailwind responsive class */}
          <button
            className="flex md:hidden items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              padding: '10px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              minWidth: '44px',
              minHeight: '44px',
              WebkitTapHighlightColor: 'transparent',
            }}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X size={24} color={textColor} />
            ) : (
              <Menu size={24} color={textColor} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigate={(path) => navigate(path)}
        items={[
          { label: t.nav.features, href: '/#features' },
          { label: t.nav.howItWorks, href: '/#how-it-works' },
          { label: t.nav.pricing, href: '/pricing' },
          { label: t.nav.docs, href: '/docs' },
        ]}
        logo={
          <div className="flex items-center gap-2">
            <VspecLogo size={40} variant="accent" />
            <span style={{
              fontSize: '20px',
              fontWeight: 700,
              color: '#6C63FF',
              letterSpacing: '-0.02em',
              fontFamily: 'Inter, system-ui, sans-serif'
            }}>
              VSPEC
            </span>
          </div>
        }
        actions={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {isLoggedIn ? (
              <>
                {/* User Info */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  background: '#F9FAFB',
                  borderRadius: '12px',
                  marginBottom: '8px'
                }}>
                  <DefaultAvatar user={user} size={40} />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: '#1F2937' }}>
                      {getDisplayName(user)}
                    </div>
                    {user?.email && (
                      <div style={{ fontSize: '12px', color: '#6B7280' }}>{user.email}</div>
                    )}
                  </div>
                </div>

                <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                  <button
                    style={{
                      width: '100%',
                      padding: '14px 24px',
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 600,
                      fontSize: '16px',
                      background: '#6C63FF',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '100px',
                      cursor: 'pointer',
                      minHeight: '48px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                  >
                    <LayoutDashboard size={18} />
                    {t.nav.dashboard}
                  </button>
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  style={{
                    width: '100%',
                    padding: '14px 24px',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '16px',
                    background: 'transparent',
                    color: '#DC2626',
                    border: '2px solid #DC2626',
                    borderRadius: '100px',
                    cursor: 'pointer',
                    minHeight: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  <LogOut size={18} />
                  {t.nav.logout}
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <button
                    style={{
                      width: '100%',
                      padding: '14px 24px',
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 600,
                      fontSize: '16px',
                      background: 'transparent',
                      color: 'var(--text-primary)',
                      border: '2px solid var(--text-primary)',
                      borderRadius: '100px',
                      cursor: 'pointer',
                      minHeight: '48px',
                      WebkitTapHighlightColor: 'transparent',
                    }}
                  >
                    {t.nav.login}
                  </button>
                </Link>
                <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                  <button
                    style={{
                      width: '100%',
                      padding: '14px 24px',
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 600,
                      fontSize: '16px',
                      background: '#6C63FF',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '100px',
                      cursor: 'pointer',
                      minHeight: '48px',
                      WebkitTapHighlightColor: 'transparent',
                    }}
                  >
                    {t.nav.signup}
                  </button>
                </Link>
              </>
            )}
          </div>
        }
      />
    </header>
  );
}

export default NavigationHeader;
