/**
 * LusionNav - Minimalist Navigation inspired by Lusion.co
 * Features: Clean hamburger menu, smooth animations, minimal chrome
 */

import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, LayoutDashboard, Settings, LogOut, FileText } from 'lucide-react';
import VspecLogo from './VspecLogo';
import { DefaultAvatar, getDisplayName, type UserForAvatar } from './DefaultAvatar';
import LanguageSelector from './LanguageSelector';
import { useTranslation } from '../stores/i18nStore';

interface LusionNavProps {
  variant?: 'light' | 'dark' | 'transparent';
}

export function LusionNav({ variant = 'transparent' }: LusionNavProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserForAvatar | null>(null);

  // Check auth state
  useEffect(() => {
    const checkAuth = () => {
      const savedProfile = localStorage.getItem('vspec_user_profile');
      const vdidUser = localStorage.getItem('vdid_user');
      const authMethod = localStorage.getItem('auth_method');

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
        } catch { /* continue */ }
      }

      if (vdidUser) {
        try {
          const userData = JSON.parse(vdidUser);
          setUser({
            username: userData.display_name || userData.username,
            name: userData.name,
            email: userData.email || '',
            avatar: userData.avatar,
            vid: userData.vid
          });
          setIsLoggedIn(true);
        } catch {
          setIsLoggedIn(false);
          setUser(null);
        }
      } else if (authMethod) {
        setUser({ username: 'User', email: '' });
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
        setUser(null);
      }
    };

    checkAuth();
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('vdid_user');
    localStorage.removeItem('auth_method');
    localStorage.removeItem('vspec_subscription');
    localStorage.removeItem('vspec_user_profile');
    setIsLoggedIn(false);
    setUser(null);
    setIsMenuOpen(false);
    navigate('/');
  }, [navigate]);

  const isDark = variant === 'dark' || (variant === 'transparent' && !isScrolled);
  const textColor = isDark ? 'var(--color-text-inverse, #FFFFFF)' : 'var(--color-text-primary)';
  const mutedColor = isDark ? 'rgba(255,255,255,0.6)' : 'var(--color-text-secondary)';

  const navLinks = [
    { label: t.nav.features, href: '/#features' },
    { label: t.nav.pricing, href: '/pricing' },
    { label: t.nav.docs, href: '/docs' },
    { label: t.nav.templates, href: '/templates' },
  ];

  const menuLinks = [
    { label: t.nav.features, href: '/#features', desc: t.nav.descriptions.features },
    { label: t.nav.pricing, href: '/pricing', desc: t.nav.descriptions.pricing },
    { label: t.nav.docs, href: '/docs', desc: t.nav.descriptions.docs },
    { label: t.nav.templates, href: '/templates', desc: t.nav.descriptions.templates },
    { label: t.nav.canvas, href: '/canvas', desc: t.nav.descriptions.canvas },
    { label: 'API', href: '/docs/api', desc: t.nav.descriptions.api },
  ];

  return (
    <>
      {/* Main Navigation */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          width: '100%',
          zIndex: 100,
          padding: '0 24px',
          paddingTop: 'env(safe-area-inset-top, 0px)',
          background: 'transparent',
        }}
      >
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '72px',
            transition: 'all 0.3s ease',
          }}
        >
          {/* Left: Logo */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              textDecoration: 'none',
              zIndex: 1001,
            }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <VspecLogo
                size={36}
                variant={isDark && !isMenuOpen ? 'white' : 'accent'}
                disableClick
              />
            </motion.div>
            <span style={{
              fontSize: '18px',
              fontWeight: 700,
              color: isMenuOpen ? 'var(--color-primary)' : (isDark ? '#FFFFFF' : 'var(--color-primary)'),
              letterSpacing: '-0.02em',
              transition: 'color 0.3s ease',
              fontFamily: 'var(--font-display)',
            }}>
              VSPEC
            </span>
          </Link>

          {/* Center: Desktop Nav Links (hidden when scrolled, visible on lg+) */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: isScrolled ? 0 : 1, pointerEvents: isScrolled ? 'none' : 'auto' }}
            transition={{ duration: 0.2 }}
            className="hidden lg:flex items-center gap-8"
            style={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                style={{
                  fontSize: '14px',
                  fontWeight: 500,
                  color: mutedColor,
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = textColor}
                onMouseLeave={(e) => e.currentTarget.style.color = mutedColor}
              >
                {link.label}
              </Link>
            ))}
          </motion.nav>

          {/* Right: Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', zIndex: 1001 }}>
            {/* Language Selector (desktop) */}
            <div className="hidden md:block">
              <LanguageSelector variant="compact" />
            </div>

            {/* Contact (desktop) */}
            <a
              href="mailto:hello@vspec.io"
              className="hidden lg:block"
              style={{
                fontSize: '13px',
                fontWeight: 500,
                color: mutedColor,
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = textColor}
              onMouseLeave={(e) => e.currentTarget.style.color = mutedColor}
            >
              hello@vspec.io
            </a>

            {/* CTA Button (desktop) - Neumorphism Style */}
            {!isLoggedIn && (
              <Link
                to="/signup"
                className="hidden md:flex btn-neu-primary"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '10px 20px',
                  background: 'var(--color-primary)',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontWeight: 600,
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  transition: 'all var(--duration-slow) var(--ease-out)',
                  boxShadow: 'var(--shadow-neu-sm)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-primary-hover)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-neu)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--color-primary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-neu-sm)';
                }}
              >
                {t.hero.cta.start}
                <ArrowUpRight size={14} />
              </Link>
            )}

            {/* User Avatar (when logged in) */}
            {isLoggedIn && (
              <Link
                to="/dashboard"
                className="hidden md:flex"
                style={{ textDecoration: 'none' }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <DefaultAvatar user={user} size={36} showBorder borderColor="var(--color-primary)" />
                </motion.div>
              </Link>
            )}

            {/* Menu Toggle - Mobile/Tablet only */}
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="lg:hidden"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                borderRadius: '50%',
                minWidth: '44px',
                minHeight: '44px',
                WebkitTapHighlightColor: 'transparent',
              }}
              aria-label="Toggle menu"
            >
              <motion.div
                initial={false}
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isMenuOpen ? (
                  <X size={24} color={isMenuOpen ? '#1A1A1A' : textColor} />
                ) : (
                  <Menu size={24} color={textColor} />
                )}
              </motion.div>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Full-screen Menu Overlay - Mobile/Tablet only */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 999,
              background: 'var(--color-surface)',
              paddingTop: 'calc(72px + env(safe-area-inset-top, 0px))',
              overflowY: 'auto',
            }}
          >
            <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '40px 24px' }}>
              {/* Navigation Links */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.1 } }
                }}
              >
                {menuLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: { opacity: 1, x: 0 }
                    }}
                  >
                    <Link
                      to={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '24px 0',
                        borderBottom: '1px solid var(--color-bg-subtle)',
                        textDecoration: 'none',
                        transition: 'all var(--duration-normal) var(--ease-out)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.paddingLeft = '16px';
                        e.currentTarget.style.background = 'var(--color-bg-subtle)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.paddingLeft = '0';
                        e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--color-text-primary)', fontFamily: 'var(--font-display)' }}>
                          {link.label}
                        </div>
                        <div style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginTop: '4px' }}>
                          {link.desc}
                        </div>
                      </div>
                      <ArrowUpRight size={20} color="var(--color-primary)" />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>

              {/* Auth Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                style={{ marginTop: '40px' }}
              >
                {isLoggedIn ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {/* User Info - Neumorphism Card */}
                    <div className="card-neu" style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '20px',
                      background: 'var(--color-surface)',
                      borderRadius: 'var(--radius-xl)',
                      boxShadow: 'var(--shadow-neu-inset)',
                    }}>
                      <DefaultAvatar user={user} size={48} />
                      <div>
                        <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text-primary)', fontFamily: 'var(--font-display)' }}>
                          {getDisplayName(user)}
                        </div>
                        {user?.email && (
                          <div style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>{user.email}</div>
                        )}
                      </div>
                    </div>

                    {/* Quick Links - Neumorphism Buttons */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                      <Link
                        to="/dashboard"
                        onClick={() => setIsMenuOpen(false)}
                        className="btn-neu-primary"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '16px',
                          background: 'var(--color-primary)',
                          color: '#FFFFFF',
                          borderRadius: 'var(--radius-lg)',
                          textDecoration: 'none',
                          fontSize: '14px',
                          fontWeight: 600,
                          boxShadow: 'var(--shadow-neu-sm)',
                        }}
                      >
                        <LayoutDashboard size={18} />
                        {t.nav.dashboard}
                      </Link>
                      <Link
                        to="/workspace"
                        onClick={() => setIsMenuOpen(false)}
                        className="btn-neu"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '16px',
                          background: 'var(--color-text-primary)',
                          color: '#FFFFFF',
                          borderRadius: 'var(--radius-lg)',
                          textDecoration: 'none',
                          fontSize: '14px',
                          fontWeight: 600,
                          boxShadow: 'var(--shadow-neu-sm)',
                        }}
                      >
                        <FileText size={18} />
                        Workspace
                      </Link>
                    </div>

                    {/* Settings & Logout - Neumorphism Style */}
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <Link
                        to="/settings"
                        onClick={() => setIsMenuOpen(false)}
                        className="btn-neu"
                        style={{
                          flex: 1,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          padding: '14px',
                          background: 'var(--color-surface)',
                          color: 'var(--color-text-secondary)',
                          borderRadius: 'var(--radius-lg)',
                          textDecoration: 'none',
                          fontSize: '14px',
                          fontWeight: 500,
                          boxShadow: 'var(--shadow-neu-sm)',
                          border: 'none',
                        }}
                      >
                        <Settings size={16} />
                        {t.nav.settings}
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="btn-neu"
                        style={{
                          flex: 1,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          padding: '14px',
                          background: 'var(--color-surface)',
                          color: 'var(--color-error)',
                          borderRadius: 'var(--radius-lg)',
                          fontSize: '14px',
                          fontWeight: 500,
                          cursor: 'pointer',
                          boxShadow: 'var(--shadow-neu-sm)',
                          border: 'none',
                        }}
                      >
                        <LogOut size={16} />
                        {t.nav.logout}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <Link
                      to="/signup"
                      onClick={() => setIsMenuOpen(false)}
                      className="btn-neu-primary"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        padding: '18px 24px',
                        background: 'var(--color-primary)',
                        color: '#FFFFFF',
                        borderRadius: 'var(--radius-xl)',
                        textDecoration: 'none',
                        fontSize: '16px',
                        fontWeight: 600,
                        boxShadow: 'var(--shadow-neu)',
                      }}
                    >
                      {t.nav.signup}
                      <ArrowUpRight size={18} />
                    </Link>
                    <Link
                      to="/login"
                      onClick={() => setIsMenuOpen(false)}
                      className="btn-neu"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '18px 24px',
                        background: 'var(--color-surface)',
                        color: 'var(--color-text-primary)',
                        borderRadius: 'var(--radius-xl)',
                        textDecoration: 'none',
                        fontSize: '16px',
                        fontWeight: 600,
                        boxShadow: 'var(--shadow-neu)',
                        border: 'none',
                      }}
                    >
                      {t.nav.login}
                    </Link>
                  </div>
                )}
              </motion.div>

              {/* Language Selector (Mobile) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                style={{
                  marginTop: '32px',
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <LanguageSelector variant="default" />
              </motion.div>

              {/* Footer */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{
                  marginTop: '32px',
                  paddingTop: '24px',
                  borderTop: '1px solid var(--color-bg-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                  {t.footer.copyright}
                </span>
                <a
                  href="mailto:hello@vspec.io"
                  style={{
                    fontSize: '13px',
                    color: 'var(--color-primary)',
                    textDecoration: 'none',
                  }}
                >
                  hello@vspec.io
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default LusionNav;
