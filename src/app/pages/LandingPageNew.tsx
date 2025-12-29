import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X, Sparkles, FileText, GitBranch, Users, Lock, Zap, Check, Network, XCircle, LayoutDashboard, Settings, LogOut } from 'lucide-react';
import Group from '../../imports/Group-115-1581';
import Group1000006259 from '../../imports/Group1000006259';
import VspecGradientBackground from '../components/VspecGradientBackground';
import SnakeGameAnimation from '../components/SnakeGameAnimation';
// import backgroundDots from 'figma:asset/7313e4836adf58257dcd5cd7738c86e96ee03d4f.png';
const backgroundDots = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"%3E%3Cpattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse"%3E%3Ccircle cx="20" cy="20" r="2" fill="%237C85ED" opacity="0.15"/%3E%3C/pattern%3E%3Crect fill="url(%23dots)" width="400" height="400"/%3E%3C/svg%3E';
import UploadCloudOptimized from '../components/UploadCloudOptimized';
import AiReviewOptimized from '../components/AiReviewOptimized';
import TeamCollaborationOptimized from '../components/TeamCollaborationOptimized';
import PublishOptimized from '../components/PublishOptimized';
import VspecLogo from '../components/VspecLogo';
import VspecWordmark from '../components/VspecWordmark';
import { DefaultAvatar, getDisplayName, type UserForAvatar } from '../components/DefaultAvatar';
import VDIDPromoBanner from '../components/VDIDPromoBanner';
import HeroFlowAnimation from '../components/HeroFlowAnimation';
import Card3D from '../components/Card3D';
import GlobalMotionBackground from '../components/GlobalMotionBackground';
import { MobileMenu, ScrollIndicator, BackToTop } from '../components/NavigationComponents';
import { LazyLoad } from '../components/LoadingComponents';
import { useResponsive, useScrollPosition } from '../hooks/useResponsive';
import { smoothScrollToAnchor } from '../utils/scrollUtils';
import InteractiveDemoPanel from '../components/demo/InteractiveDemoPanel';
// import transitionImage from '../../imports/transition-image.png'; // Image not found, commented out

export default function LandingPageNew() {
  // Responsive hooks
  const { isMobile, isTablet, isDesktop } = useResponsive();
  const { scrollY, isAtTop } = useScrollPosition();
  const navigate = useNavigate();

  // Animated word rotation
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const words = ['document', 'spec', 'guide', 'API doc'];
  
  // Drawer state for Features section
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserForAvatar | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Check authentication state
  useEffect(() => {
    const checkAuth = () => {
      // FIRST: Check saved profile (user's edited data from Settings)
      const savedProfile = localStorage.getItem('vspec_user_profile');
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

      // SECOND: Check vdid_user
      const vdidUser = localStorage.getItem('vdid_user');
      const authMethod = localStorage.getItem('auth_method');

      if (vdidUser) {
        try {
          const userData = JSON.parse(vdidUser);
          setUser({
            username: userData.display_name || userData.username,
            name: userData.display_name || userData.name,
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

  const handleLogout = () => {
    localStorage.removeItem('vdid_user');
    localStorage.removeItem('auth_method');
    localStorage.removeItem('vspec_subscription');
    setIsLoggedIn(false);
    setUser(null);
    setShowUserMenu(false);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Animation variants for scroll-triggered animations
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen" style={{ 
      background: 'var(--color-bg-base)',
      fontFamily: 'var(--font-sans)',
      position: 'relative'
    }}>
      {/* GLOBAL MOTION SYSTEM - Level 0: Page-Level Motion */}
      <GlobalMotionBackground />
      
      {/* DID Promo Banner */}
      <div style={{ position: 'relative', zIndex: 100 }}>
        <VDIDPromoBanner />
      </div>

      {/* Navigation - Must be above promo banner and all content */}
      <nav className="sticky top-0 w-full" style={{
        zIndex: 1000,
        background: isAtTop ? 'rgba(250, 250, 250, 0.5)' : 'rgba(250, 250, 250, 0.85)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderBottom: isAtTop ? '1px solid rgba(0, 0, 0, 0.03)' : '1px solid rgba(0, 0, 0, 0.08)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: isAtTop ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.04)',
        paddingTop: 'env(safe-area-inset-top, 0px)',
      }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between" style={{
          paddingLeft: isMobile ? '16px' : '24px',
          paddingRight: isMobile ? '16px' : '24px',
          paddingTop: isMobile ? '12px' : '15px',
          paddingBottom: isMobile ? '12px' : '15px',
        }}>
          <Link to="/" className="flex items-center group" style={{
            gap: isMobile ? '4px' : '6px',
            cursor: 'pointer',
            textDecoration: 'none'
          }}>
            <div className="transition-transform group-hover:scale-105 duration-200">
              <VspecLogo size={isMobile ? 40 : 48} variant="accent" />
            </div>
            <span
              className="transition-opacity group-hover:opacity-80 duration-200"
              style={{
                fontSize: isMobile ? '18px' : '22px',
                fontWeight: 700,
                color: '#1A1A1A',
                letterSpacing: '-0.02em',
                fontFamily: 'Inter, system-ui, sans-serif'
              }}
            >
              VSPEC
            </span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <a 
              href="#features" 
              className="text-sm transition-all duration-200"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, color: 'var(--text-muted)', textDecoration: 'none', cursor: 'pointer' }}
              onClick={(e) => {
                e.preventDefault();
                smoothScrollToAnchor('#features');
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              Features
            </a>
            <a 
              href="#how-it-works" 
              className="text-sm transition-all duration-200"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, color: 'var(--text-muted)', textDecoration: 'none', cursor: 'pointer' }}
              onClick={(e) => {
                e.preventDefault();
                smoothScrollToAnchor('#how-it-works');
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              How it works
            </a>
            <Link 
              to="/pricing" 
              className="text-sm transition-all duration-200"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, color: 'var(--text-muted)', textDecoration: 'none', cursor: 'pointer' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              Pricing
            </Link>
            <Link 
              to="/docs" 
              className="text-sm transition-all duration-200"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, color: 'var(--text-muted)', textDecoration: 'none', cursor: 'pointer' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              Docs
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <>
                {/* Dashboard Button - Desktop only */}
                <Link to="/dashboard" className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full hover:opacity-90 transition-all"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '14px',
                    background: '#7C85ED',
                    color: '#FFFFFF',
                    textDecoration: 'none'
                  }}
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>

                {/* User Avatar Menu */}
                <div className="relative hidden md:block">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 p-1 rounded-full transition-all"
                    style={{
                      background: showUserMenu ? 'rgba(124, 133, 237, 0.1)' : 'transparent',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <DefaultAvatar
                      user={user}
                      size={36}
                      showBorder={!!user?.avatar}
                      borderColor="#7C85ED"
                    />
                  </button>

                  {/* User Dropdown Menu */}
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
                        <div style={{ padding: '12px 16px', borderBottom: '1px solid #E5E7EB', background: '#FAFAFA' }}>
                          <div style={{ fontSize: '14px', fontWeight: 600, color: '#1F2937' }}>
                            {getDisplayName(user)}
                          </div>
                          {user?.email && (
                            <div style={{ fontSize: '12px', color: '#6B7280' }}>{user.email}</div>
                          )}
                        </div>

                        {/* Menu Items */}
                        <div style={{ padding: '8px' }}>
                          <Link
                            to="/dashboard"
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-gray-100"
                            style={{ color: '#374151', fontSize: '14px', textDecoration: 'none' }}
                          >
                            <LayoutDashboard className="w-4 h-4" />
                            Dashboard
                          </Link>
                          <Link
                            to="/documents"
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-gray-100"
                            style={{ color: '#374151', fontSize: '14px', textDecoration: 'none' }}
                          >
                            <FileText className="w-4 h-4" />
                            My Documents
                          </Link>
                          <Link
                            to="/settings"
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-gray-100"
                            style={{ color: '#374151', fontSize: '14px', textDecoration: 'none' }}
                          >
                            <Settings className="w-4 h-4" />
                            Settings
                          </Link>

                          <div style={{ height: '1px', background: '#E5E7EB', margin: '8px 0' }} />

                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-red-50"
                            style={{
                              color: '#DC2626',
                              fontSize: '14px',
                              background: 'transparent',
                              border: 'none',
                              cursor: 'pointer',
                              textAlign: 'left'
                            }}
                          >
                            <LogOut className="w-4 h-4" />
                            Log Out
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="hidden md:block">
                  <button
                    className="px-4 py-2 text-sm hover:opacity-70 transition-opacity"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      minHeight: isMobile ? '44px' : 'auto',
                      WebkitTapHighlightColor: 'transparent',
                    }}
                  >
                    Sign in
                  </button>
                </Link>
                <Link to="/signup" className="hidden md:block">
                  <button
                    className="px-5 py-2.5 text-sm rounded-full hover:opacity-90 transition-all shadow-sm"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 600,
                      background: 'var(--text-primary)',
                      color: 'var(--text-inverse)',
                      minHeight: isMobile ? '48px' : 'auto',
                      WebkitTapHighlightColor: 'transparent',
                    }}
                  >
                    Get started
                  </button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle - Only show on mobile */}
          {isMobile && (
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                padding: '10px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                minWidth: '44px',
                minHeight: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                WebkitTapHighlightColor: 'transparent',
              }}
              aria-label="Toggle menu"
            >
              <Menu size={24} color="var(--text-primary)" />
            </button>
          )}
        </div>

        {/* Mobile Menu */}
        <MobileMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          onNavigate={(path) => navigate(path)}
          items={[
            { label: 'Features', href: '#features' },
            { label: 'How it works', href: '#how-it-works' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'Docs', href: '/docs' },
          ]}
          logo={
            <div className="flex items-center gap-2">
              <VspecLogo size={40} variant="accent" />
              <span style={{
                fontSize: '20px',
                fontWeight: 700,
                color: '#1A1A1A',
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
                        background: '#7C85ED',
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
                      Go to Dashboard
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
                    Log Out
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
                      Sign in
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
                        background: 'var(--text-primary)',
                        color: 'var(--text-inverse)',
                        border: 'none',
                        borderRadius: '100px',
                        cursor: 'pointer',
                        minHeight: '48px',
                        WebkitTapHighlightColor: 'transparent',
                      }}
                    >
                      Get started
                    </button>
                  </Link>
                </>
              )}
            </div>
          }
        />
      </nav>

      {/* Hero Section - Privy Style */}
      <section className="relative" style={{ 
        paddingTop: isMobile ? '40px' : '60px',
        paddingBottom: isMobile ? '60px' : '80px',
        overflow: 'hidden' 
      }}>
        {/* Spline 3D Background */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none'
        }}>
          <iframe 
            title="VSPEC 3D Background Animation"
            src='https://my.spline.design/draganddroplandingpage-CJnvY2Rd6Ph6C8Q35cC4G4F4/' 
            frameBorder='0' 
            width='100%' 
            height='100%'
            style={{
              border: 'none',
              opacity: 0.4
            }}
          />
        </div>

        {/* VSPEC Brand Gradient Background */}
        <VspecGradientBackground variant="hero" showGrid={true} />

        <div className="relative max-w-7xl mx-auto" style={{ 
          zIndex: 10,
          paddingLeft: isMobile ? '20px' : '24px',
          paddingRight: isMobile ? '20px' : '24px',
        }}>
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: isMobile ? '20px' : isTablet ? '32px' : '42px',
              paddingTop: isMobile ? '20px' : '60px'
            }}
          >
            {/* Mobile: Hero Animation Above Title */}
            {isMobile && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  width: '100%',
                  height: '280px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: '16px',
                  overflow: 'hidden'
                }}
              >
                <HeroFlowAnimation />
              </motion.div>
            )}

            {/* Title Row with Animation on Right */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: isMobile ? '20px' : '60px',
              flexDirection: isMobile ? 'column' : 'row',
            }}>
              {/* Left: Title First Line + Animated Words */}
              <motion.div 
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                style={{ flex: '1', position: 'relative' }}
              >
                <h1 style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: isMobile ? 700 : 600,
                  fontSize: isMobile ? '32px' : isTablet ? '48px' : '76px',
                  lineHeight: isMobile ? '38px' : isTablet ? '54px' : '78px',
                  letterSpacing: isMobile ? '-0.96px' : isTablet ? '-1.44px' : '-2.28px',
                  color: 'var(--text-primary)',
                  margin: 0
                }}>
                  Documentation platform,
                  <br />
                  <span style={{ display: 'inline-block', position: 'relative' }}>
                    for every{' '}
                    <span style={{ 
                      display: 'inline-block',
                      position: 'relative',
                      minWidth: isMobile ? '140px' : isTablet ? '200px' : '280px',
                      textAlign: 'left'
                    }}>
                      {words.map((word, index) => (
                        <span
                          key={word}
                          style={{
                            position: index === 0 ? 'relative' : 'absolute',
                            left: 0,
                            top: 0,
                            opacity: index === currentWordIndex ? 1 : 0,
                            transition: 'opacity 0.6s ease-in-out',
                            color: 'var(--text-accent)'
                          }}
                        >
                          {word}.
                        </span>
                      ))}
                    </span>
                  </span>
                </h1>
                
                {/* Smile Icon - Positioned to the right of title (Hidden on mobile) */}
                {!isMobile && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      position: 'absolute',
                      right: isTablet ? '-100px' : '-180px',
                      top: '50%',
                      marginTop: '-56px',
                      width: '96px',
                      height: '112px',
                      transform: isTablet ? 'scale(1.5)' : 'scale(2)',
                      transformOrigin: 'center center'
                    }}
                  >
                    <Group />
                  </motion.div>
                )}
              </motion.div>

              {/* Right: Hero Animation */}
              {!isMobile && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    width: isTablet ? '350px' : '500px',
                    height: isTablet ? '350px' : '500px',
                    flexShrink: 0
                  }}
                >
                  <HeroFlowAnimation />
                </motion.div>
              )}
            </div>

            {/* Description */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{ maxWidth: isMobile ? '100%' : '580px' }}
            >
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 400,
                fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
                lineHeight: isMobile ? '24px' : isTablet ? '27px' : '30px',
                color: 'var(--text-primary)',
                maxWidth: 'var(--content-width-text)',
                margin: 0
              }}>
                Vspec powers the complete documentation workflow — from AI-driven error checking to narrative integration. Create high-quality specs with automated structure analysis through one secure, collaborative platform.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                gap: isMobile ? '12px' : '18px',
                alignItems: 'center',
                flexDirection: isMobile ? 'column' : 'row',
                width: isMobile ? '100%' : 'auto',
              }}
            >
              <button
                onClick={() => navigate('/signup')}
                style={{
                  background: 'var(--text-primary)',
                  color: 'var(--text-inverse)',
                  border: '1px solid rgba(0,0,0,0.1)',
                  borderRadius: '100px',
                  padding: isMobile ? '14px 32px' : '10px 24px',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  fontSize: isMobile ? '16px' : '14px',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                  minHeight: isMobile ? '48px' : '36px',
                  width: isMobile ? '100%' : 'auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  WebkitTapHighlightColor: 'transparent',
                  touchAction: 'manipulation',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Get started
              </button>
              <button
                onClick={() => navigate('/login')}
                style={{
                  background: 'var(--color-surface)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '100px',
                  padding: isMobile ? '14px 32px' : '10px 24px',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  fontSize: isMobile ? '16px' : '14px',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                  minHeight: isMobile ? '48px' : '36px',
                  width: isMobile ? '100%' : 'auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  WebkitTapHighlightColor: 'transparent',
                  touchAction: 'manipulation',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.background = 'var(--color-primary)';
                  e.currentTarget.style.color = '#FFFFFF';
                  e.currentTarget.style.borderColor = 'var(--color-primary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.background = 'var(--color-surface)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                  e.currentTarget.style.borderColor = 'var(--color-border)';
                }}
              >
                Sign in
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Demo Panel */}
      <InteractiveDemoPanel />

      {/* Value Proposition - Why Vspec */}
      <section className="px-6" style={{ 
        position: 'relative',
        backgroundImage: `url(${backgroundDots})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        paddingTop: '60px',
        paddingBottom: '60px',
        overflow: 'hidden'
      }}>
        {/* Gradient Overlay for subtle effect - adapts to theme */}
        <div 
          className="why-vspec-overlay"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 1
          }} 
        />
        <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          {/* Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 350,
              fontSize: '64px',
              lineHeight: '72px',
              letterSpacing: '-2px',
              color: 'var(--text-primary)',
              marginBottom: '24px'
            }}>
              Why teams choose Vspec
            </h2>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '22px',
              lineHeight: '34px',
              color: 'var(--text-secondary)',
              maxWidth: 'var(--content-width-text)',
              margin: '0 auto'
            }}>
              The only documentation platform built for quality-first teams who need AI-powered error detection
            </p>
          </motion.div>

          {/* Value Props Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px'
          }}>
            {[
              {
                icon: Sparkles,
                title: 'AI that actually understands',
                description: 'Not just spell-check. Our AI analyzes logic flow, terminology consistency, and structural coherence across your entire documentation.',
                highlight: 'Save 10+ hours/week on reviews'
              },
              {
                icon: Network,
                title: 'Auto structure visualization',
                description: 'Obsidian-style graph view automatically generated from your content. See document relationships and gaps instantly.',
                highlight: 'Find missing docs in seconds'
              },
              {
                icon: Zap,
                title: 'Real-time collaboration',
                description: 'Multiple editors, live cursor tracking, conflict-free merging. Like Figma, but for documentation.',
                highlight: '3x faster team updates'
              },
              {
                icon: Check,
                title: 'Quality scoring built-in',
                description: 'Every document gets a quality score. Track improvement over time and enforce documentation standards automatically.',
                highlight: '80% fewer errors in production'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ 
                  y: -4,
                  transition: { duration: 0.3 }
                }}
                className="why-vspec-card"
                style={{
                  borderRadius: '16px',
                  padding: '24px'
                }}
              >
                {/* Subtle gradient accent on top */}
                <div className="why-vspec-card-accent" />
                {/* Icon - Direct display without container */}
                <div style={{ marginBottom: '20px' }}>
                  <item.icon style={{ width: '32px', height: '32px', color: 'var(--text-accent)', strokeWidth: 1.5 }} />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 600,
                  fontSize: '20px',
                  lineHeight: '28px',
                  color: 'var(--text-primary)',
                  marginBottom: '12px'
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '16px',
                  lineHeight: '24px',
                  color: 'var(--text-secondary)',
                  marginBottom: '16px'
                }}>
                  {item.description}
                </p>
                <div style={{
                  display: 'inline-block',
                  background: 'rgba(124, 133, 237, 0.1)',
                  color: 'var(--text-accent)',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 600
                }}>
                  {item.highlight}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transition Section - Hero to Features */}
      <section className="relative" style={{ 
        height: '180px',
        overflow: 'hidden',
        background: 'var(--color-bg-base)'
      }}>
        <SnakeGameAnimation />
      </section>

      {/* Features Section - Interactive Drawer Style */}
      <motion.section 
        id="features" 
        className="relative overflow-hidden" 
        style={{ 
          paddingTop: isMobile ? '40px' : isTablet ? '50px' : '60px',
          paddingBottom: isMobile ? '40px' : isTablet ? '50px' : '60px',
          paddingLeft: isMobile ? '16px' : '24px',
          paddingRight: isMobile ? '16px' : '24px',
        }}
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Interactive Drawer Container */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            onMouseEnter={() => setIsDrawerOpen(true)}
            onMouseLeave={() => setIsDrawerOpen(false)}
            style={{
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            {/* Top Image Section */}
            <div style={{
              height: isMobile ? '200px' : isTablet ? '240px' : '280px',
              background: 'linear-gradient(135deg, #E8EAFF 0%, #D4D8FF 100%)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Animated Dot Pattern */}
              <div 
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `radial-gradient(circle, #7C85ED 2px, transparent 2px)`,
                  backgroundSize: '40px 40px',
                  animation: 'dotFloat 20s linear infinite'
                }}
              />
              
              {/* Floating Illustration Elements */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: isMobile ? '250px' : isTablet ? '300px' : '350px',
                height: isMobile ? '104px' : isTablet ? '125px' : '146px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{ width: '100%', height: '100%' }}>
                  <Group1000006259 />
                </div>
              </div>
            </div>

            {/* Title Section */}
            <div style={{
              background: '#E8EAFF',
              padding: isMobile ? '20px 20px' : isTablet ? '28px 32px' : '32px 48px',
              borderBottom: '1px solid rgba(124, 133, 237, 0.2)'
            }}>
              <h2 style={{
                fontFamily: 'Oswald, sans-serif',
                fontWeight: 900,
                fontSize: isMobile ? '24px' : isTablet ? '30px' : '36px',
                lineHeight: '1.2',
                letterSpacing: isMobile ? '0.08em' : '0.12em',
                color: '#280f91',
                margin: 0,
                textTransform: 'uppercase'
              }}>
                FEATURES
              </h2>
            </div>

            {/* Drawer Content - Expandable */}
            <motion.div 
              animate={{ 
                height: isDrawerOpen ? 'auto' : '320px'
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: '#280f91',
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              <div style={{ padding: '48px' }}>
                {/* Description Text */}
                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '22px',
                  lineHeight: '34px',
                  color: 'var(--text-inverse)',
                  marginBottom: '40px',
                  maxWidth: 'var(--content-width-text)'
                }}>
                  {isDrawerOpen 
                    ? 'Discover our comprehensive AI-driven documentation platform featuring automated error detection, narrative consistency validation, and intelligent structure analysis. Built for teams who demand excellence.'
                    : 'Automated error checking, narrative consistency, and structure validation for professional documentation.'
                  }
                </p>

                {/* Features Grid - Only visible when expanded */}
                <motion.div 
                  animate={{ 
                    opacity: isDrawerOpen ? 1 : 0,
                    display: isDrawerOpen ? 'grid' : 'none'
                  }}
                  transition={{ duration: 0.3, delay: isDrawerOpen ? 0.2 : 0 }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '24px',
                    marginBottom: '40px'
                  }}
                >
                  {[
                    {
                      icon: Sparkles,
                      title: 'AI Error Detection',
                      description: 'Automatically identify inconsistencies, gaps, and quality issues.'
                    },
                    {
                      icon: FileText,
                      title: 'Narrative Integration',
                      description: 'Ensure coherent storytelling across all documentation sections.'
                    },
                    {
                      icon: GitBranch,
                      title: 'Structure Analysis',
                      description: 'Intelligent validation and optimization recommendations.'
                    },
                    {
                      icon: Users,
                      title: 'Team Collaboration',
                      description: 'Real-time editing with version control for distributed teams.'
                    },
                    {
                      icon: Lock,
                      title: 'Access Control',
                      description: 'Granular permissions and secure document sharing.'
                    },
                    {
                      icon: Zap,
                      title: 'Fast Publishing',
                      description: 'One-click deployment with CDN distribution.'
                    }
                  ].map((feature, index) => (
                    <div
                      key={index}
                      style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        padding: '20px',
                        border: '1px solid rgba(255, 255, 255, 0.15)'
                      }}
                    >
                      <feature.icon style={{ 
                        width: '24px', 
                        height: '24px', 
                        color: 'var(--text-primary-dark)',
                        marginBottom: '16px'
                      }} />
                      <h3 style={{
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 600,
                        fontSize: '16px',
                        color: 'var(--text-primary-dark)',
                        marginBottom: '8px'
                      }}>
                        {feature.title}
                      </h3>
                      <p style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '13px',
                        lineHeight: '20px',
                        color: 'var(--text-secondary-dark)',
                        margin: 0
                      }}>
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </motion.div>

                {/* Hover Indicator */}
                <div style={{ 
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'rgba(255, 255, 255, 0.6)',
                  textAlign: 'center',
                  fontStyle: 'italic'
                }}>
                  {isDrawerOpen ? 'Move away to collapse' : 'Hover to explore all features'}
                </div>
              </div>

              {/* Gradient Fade at Bottom (when closed) */}
              {!isDrawerOpen && (
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '100px',
                  background: 'linear-gradient(to bottom, transparent, #280f91)',
                  pointerEvents: 'none'
                }} />
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* CSS Animations */}
        <style>{`
          @keyframes dotFloat {
            0% { transform: translate(0, 0); }
            100% { transform: translate(40px, 40px); }
          }
        `}</style>
      </motion.section>

      {/* How It Works */}
      <section id="how-it-works" className="px-6" style={{ 
        background: 'var(--color-bg-base)',
        paddingTop: '60px',
        paddingBottom: '60px'
      }}>
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-24"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '48px',
              lineHeight: '1.2',
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
              marginBottom: '16px'
            }}>
              How it works
            </h2>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '20px',
              lineHeight: '30px',
              color: 'var(--text-muted)',
              maxWidth: 'var(--content-width-text)'
            }}>
              From draft to published documentation
            </p>
          </motion.div>

          {/* Workflow Steps - Vertical Layout */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '120px' }}>
            {/* Step 1: Upload & Parse */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '80px'
              }}
            >
              {/* Left Content */}
              <div style={{ flex: '1', maxWidth: '520px' }}>
                <h3 style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 350,
                  fontSize: '56px',
                  lineHeight: '60px',
                  letterSpacing: '-1.68px',
                  color: 'var(--text-primary)',
                  marginBottom: '24px'
                }}>
                  Upload & Parse
                </h3>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '20px',
                  lineHeight: '32px',
                  color: 'var(--text-primary)',
                  marginBottom: '32px'
                }}>
                  Import existing documentation or start from scratch. Vspec automatically analyzes structure and content, extracting key sections and metadata.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { icon: FileText, text: 'Multi-format support' },
                    { icon: GitBranch, text: 'Automatic structure detection' },
                    { icon: Sparkles, text: 'Smart content parsing' }
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <item.icon style={{ width: '20px', height: '20px', color: '#7C85ED' }} />
                      <span style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '18px',
                        color: 'var(--text-primary)'
                      }}>
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Visual - Step 1 */}
              <Card3D
                variant="floating"
                interactionType="tilt"
                intensity={40}
                glow={true}
                glowColor="#7C85ED"
                style={{
                  flex: '1',
                  aspectRatio: '570/596',
                  maxWidth: '520px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0',
                  overflow: 'hidden'
                }}
              >
                <UploadCloudOptimized />
              </Card3D>
            </motion.div>

            {/* Step 2: AI Review */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '80px',
                flexDirection: 'row-reverse'
              }}
            >
              {/* Left Content */}
              <div style={{ flex: '1', maxWidth: '520px' }}>
                <h3 style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 350,
                  fontSize: '56px',
                  lineHeight: '60px',
                  letterSpacing: '-1.68px',
                  color: 'var(--text-primary)',
                  marginBottom: '24px'
                }}>
                  AI Review
                </h3>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '20px',
                  lineHeight: '32px',
                  color: 'var(--text-primary)',
                  marginBottom: '32px'
                }}>
                  Intelligent error detection scans for inconsistencies, missing sections, and quality issues. Get actionable suggestions to improve clarity and completeness.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { icon: Sparkles, text: 'AI-powered error detection' },
                    { icon: Check, text: 'Quality scoring system' },
                    { icon: Zap, text: 'Instant recommendations' }
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <item.icon style={{ width: '20px', height: '20px', color: '#7C85ED' }} />
                      <span style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '18px',
                        color: 'var(--text-primary)'
                      }}>
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Visual - Step 2 */}
              <Card3D
                variant="elevated"
                interactionType="lift"
                intensity={40}
                glow={true}
                glowColor="#7C85ED"
                style={{
                  flex: '1',
                  aspectRatio: '570/596',
                  maxWidth: '520px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0',
                  overflow: 'hidden'
                }}
              >
                <AiReviewOptimized />
              </Card3D>
            </motion.div>

            {/* Step 3: Team Collaboration */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '80px'
              }}
            >
              {/* Left Content */}
              <div style={{ flex: '1', maxWidth: '520px' }}>
                <h3 style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 350,
                  fontSize: '56px',
                  lineHeight: '60px',
                  letterSpacing: '-1.68px',
                  color: 'var(--text-primary)',
                  marginBottom: '24px'
                }}>
                  Team Collaboration
                </h3>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '20px',
                  lineHeight: '32px',
                  color: 'var(--text-primary)',
                  marginBottom: '32px'
                }}>
                  Multiple team members can edit, comment, and review simultaneously with version control. Track changes and maintain documentation quality across your team.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { icon: Users, text: 'Real-time collaboration' },
                    { icon: GitBranch, text: 'Version control' },
                    { icon: Lock, text: 'Granular permissions' }
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <item.icon style={{ width: '20px', height: '20px', color: '#7C85ED' }} />
                      <span style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '18px',
                        color: 'var(--text-primary)'
                      }}>
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Visual - Step 3 */}
              <Card3D
                variant="floating"
                interactionType="glow"
                intensity={40}
                glow={true}
                glowColor="#7C85ED"
                style={{
                  flex: '1',
                  aspectRatio: '570/596',
                  maxWidth: '520px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0',
                  overflow: 'hidden'
                }}
              >
                <TeamCollaborationOptimized />
              </Card3D>
            </motion.div>

            {/* Step 4: Publish */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '80px',
                flexDirection: 'row-reverse'
              }}
            >
              {/* Left Content */}
              <div style={{ flex: '1', maxWidth: '520px' }}>
                <h3 style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 350,
                  fontSize: '56px',
                  lineHeight: '60px',
                  letterSpacing: '-1.68px',
                  color: 'var(--text-primary)',
                  marginBottom: '24px'
                }}>
                  Publish
                </h3>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '20px',
                  lineHeight: '32px',
                  color: 'var(--text-primary)',
                  marginBottom: '32px'
                }}>
                  Deploy to production with one click. Updates propagate instantly across all endpoints with CDN distribution and intelligent caching.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { icon: Zap, text: 'One-click deployment' },
                    { icon: GitBranch, text: 'CDN distribution' },
                    { icon: Check, text: 'Instant updates' }
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <item.icon style={{ width: '20px', height: '20px', color: '#7C85ED' }} />
                      <span style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '18px',
                        color: 'var(--text-primary)'
                      }}>
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Visual - Step 4 */}
              <Card3D
                variant="elevated"
                interactionType="tilt"
                intensity={40}
                glow={true}
                glowColor="#7C85ED"
                style={{
                  flex: '1',
                  aspectRatio: '570/596',
                  maxWidth: '520px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0',
                  overflow: 'hidden'
                }}
              >
                <PublishOptimized />
              </Card3D>
            </motion.div>

            {/* Step 5: Document Structure Graph */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '80px'
              }}
            >
              {/* Left Content */}
              <div style={{ flex: '1', maxWidth: '520px' }}>
                <h3 style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 350,
                  fontSize: '56px',
                  lineHeight: '60px',
                  letterSpacing: '-1.68px',
                  color: 'var(--text-primary)',
                  marginBottom: '24px'
                }}>
                  Auto Structure Graph
                </h3>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '20px',
                  lineHeight: '32px',
                  color: 'var(--text-primary)',
                  marginBottom: '32px'
                }}>
                  Automatically visualize your document structure like Obsidian. AI-powered analysis extracts headings and relationships, giving you instant insights into document organization.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { icon: Network, text: 'Automatic structure extraction' },
                    { icon: Sparkles, text: 'AI-powered graph visualization' },
                    { icon: Zap, text: 'Real-time structure updates' }
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <item.icon style={{ width: '20px', height: '20px', color: '#7C85ED' }} />
                      <span style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '18px',
                        color: 'var(--text-primary)'
                      }}>
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Visual - Step 5: Auto Structure Graph */}
              <Card3D
                variant="floating"
                interactionType="lift"
                intensity={40}
                glow={true}
                glowColor="#7C85ED"
                style={{
                  flex: '1',
                  aspectRatio: '1/1',
                  maxWidth: '600px',
                  padding: '0',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'transparent'
                }}
              >
                <iframe
                  src="https://my.spline.design/vspec-GbircLnkK1kCLpqPUVZc46Kv/"
                  title="Auto Structure Graph - 3D Document Visualization"
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    borderRadius: '12px',
                    minHeight: '500px'
                  }}
                />
              </Card3D>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-6" style={{ 
        background: 'var(--color-surface)',
        paddingTop: '60px',
        paddingBottom: '60px'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <motion.div 
            className="text-center mb-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 350,
              fontSize: '64px',
              lineHeight: '72px',
              letterSpacing: '-2px',
              color: 'var(--text-primary)',
              marginBottom: '24px'
            }}>
              Built for every team size
            </h2>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '22px',
              lineHeight: '34px',
              color: 'var(--text-secondary)',
              maxWidth: 'var(--content-width-text)',
              margin: '0 auto 16px'
            }}>
              Start free to experience AI-powered documentation. Upgrade when you need advanced features and team collaboration.
            </p>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '16px',
              lineHeight: '24px',
              color: 'var(--text-accent)',
              fontWeight: 600
            }}>
              💡 Pro users save 10+ hours per week with advanced AI analysis
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Free',
                price: '$0',
                period: 'forever',
                description: 'Perfect for trying out Vspec',
                features: [
                  '✓ 3 documents',
                  '✓ Basic AI grammar check',
                  '✓ Single user',
                  '✓ Manual structure view',
                  '✗ No auto graph visualization',
                  '✗ No quality scoring',
                  '✗ No team collaboration'
                ]
              },
              {
                name: 'Pro',
                price: '$29',
                period: 'per user/month',
                description: 'For serious documentation teams',
                badge: 'Most Popular',
                features: [
                  '✓ Unlimited documents',
                  '✓ Full AI error detection',
                  '✓ Auto structure graph',
                  '✓ Quality scoring system',
                  '✓ Real-time collaboration',
                  '✓ Version control & history',
                  '✓ Priority support',
                  '✓ Custom publishing'
                ],
                highlighted: true,
                savings: 'Save 10+ hrs/week with AI'
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: 'contact us',
                description: 'For organizations at scale',
                features: [
                  '✓ Everything in Pro',
                  '✓ Custom AI model training',
                  '✓ Unlimited team members',
                  '✓ SSO & SAML integration',
                  '✓ Advanced security controls',
                  '✓ Dedicated account manager',
                  '✓ SLA guarantee',
                  '✓ Custom integrations'
                ]
              }
            ].map((plan, index) => {
              // Determine CTA link based on plan type
              const ctaLink = plan.name === 'Free' ? '/dashboard' 
                : plan.name === 'Enterprise' ? '/contact' 
                : '/signup';
              const ctaText = plan.name === 'Enterprise' ? 'Contact Sales' : 'Get started';
              
              return (
              <div
                key={index}
                style={{
                  position: 'relative',
                  transform: plan.highlighted ? 'scale(1.05)' : 'scale(1)'
                }}
              >
                <div
                  style={{
                    background: plan.highlighted ? '#1A1A1A' : '#FFFFFF',
                    border: plan.highlighted ? 'none' : '1px solid rgba(0, 0, 0, 0.06)',
                    borderRadius: '16px',
                    padding: '40px 32px',
                    height: '100%',
                    boxShadow: plan.highlighted 
                      ? '0 8px 24px rgba(0, 0, 0, 0.12)' 
                      : '0 2px 8px rgba(0, 0, 0, 0.04)'
                  }}
                >
                {plan.badge && (
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: '#7C85ED',
                    color: '#ffffff',
                    padding: '6px 16px',
                    borderRadius: '100px',
                    fontSize: '12px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    {plan.badge}
                  </div>
                )}
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: '24px',
                  color: plan.highlighted ? 'var(--text-primary-dark)' : 'var(--text-primary-light)',
                  marginBottom: '8px'
                }}>
                  {plan.name}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  color: plan.highlighted ? 'var(--text-secondary-dark)' : 'var(--text-muted-light)',
                  marginBottom: '24px',
                  minHeight: '40px'
                }}>
                  {plan.description}
                </p>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '48px',
                    color: plan.highlighted ? 'var(--text-primary-dark)' : 'var(--text-primary-light)'
                  }}>
                    {plan.price}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '16px',
                    color: plan.highlighted ? 'var(--text-secondary-dark)' : 'var(--text-muted-light)',
                    marginLeft: '8px'
                  }}>
                    {plan.period}
                  </span>
                </div>
                {plan.savings && (
                  <div style={{
                    background: 'rgba(124, 133, 237, 0.15)',
                    color: plan.highlighted ? 'var(--text-inverse)' : 'var(--text-accent)',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: 600,
                    fontFamily: 'var(--font-sans)',
                    marginBottom: '24px',
                    display: 'inline-block'
                  }}>
                    {plan.savings}
                  </div>
                )}
                <Link to={ctaLink}>
                  <button style={{
                    width: '100%',
                    background: plan.highlighted ? 'var(--text-primary-dark)' : 'var(--text-primary-light)',
                    color: plan.highlighted ? 'var(--text-primary-light)' : 'var(--text-primary-dark)',
                    border: 'none',
                    borderRadius: '100px',
                    padding: '12px 24px',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '14px',
                    cursor: 'pointer',
                    marginBottom: '32px',
                    transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.03)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                  >
                                        {ctaText}
                  </button>
                </Link>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {plan.features.map((feature, i) => {
                    const isIncluded = feature.startsWith('✓');
                    const isExcluded = feature.startsWith('✗');
                    const cleanFeature = feature.replace(/^[✓✗]\s*/, '');
                    
                    return (
                      <div key={i} style={{ 
                        display: 'flex', 
                        gap: '12px', 
                        alignItems: 'flex-start'
                      }}>
                        {isIncluded && (
                          <Check style={{ 
                            width: '18px', 
                            height: '18px', 
                            color: 'var(--text-accent)',
                            flexShrink: 0,
                            marginTop: '2px'
                          }} />
                        )}
                        {isExcluded && (
                          <XCircle style={{ 
                            width: '18px', 
                            height: '18px', 
                            color: plan.highlighted ? '#B0B0B0' : '#B0B0B0',
                            flexShrink: 0,
                            marginTop: '2px'
                          }} />
                        )}
                        <span style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '15px',
                          lineHeight: '22px',
                          color: isExcluded 
                            ? (plan.highlighted ? 'var(--text-muted-dark)' : 'var(--text-muted-light)')
                            : (plan.highlighted ? 'var(--text-primary-dark)' : 'var(--text-primary-light)'),
                          textDecoration: isExcluded ? 'line-through' : 'none'
                        }}>
                          {cleanFeature}
                        </span>
                      </div>
                    );
                  })}
                </div>
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </section>

      {/* Social Proof - Stats */}
      <section className="px-6" style={{ 
        background: '#7C85ED',
        paddingTop: '80px',
        paddingBottom: '80px'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 350,
              fontSize: '48px',
              lineHeight: '56px',
              letterSpacing: '-1.5px',
              color: '#ffffff',
              marginBottom: '16px'
            }}>
              Trusted by documentation teams worldwide
            </h2>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '48px',
            textAlign: 'center'
          }}>
            {[
              { stat: '10,000+', label: 'Documents analyzed' },
              { stat: '80%', label: 'Fewer errors in production' },
              { stat: '10hrs', label: 'Saved per week per team' },
              { stat: '95%', label: 'Customer satisfaction' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 700,
                  fontSize: '56px',
                  lineHeight: '1',
                  color: '#ffffff',
                  marginBottom: '12px'
                }}>
                  {item.stat}
                </div>
                <div style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '16px',
                  color: 'rgba(255,255,255,0.8)',
                  fontWeight: 500
                }}>
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases - Who needs Vspec */}
      <section className="px-6" style={{ 
        background: '#FAFAFA',
        paddingTop: '100px',
        paddingBottom: '100px'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 350,
              fontSize: '64px',
              lineHeight: '72px',
              letterSpacing: '-2px',
              color: 'var(--text-primary)',
              marginBottom: '24px'
            }}>
              Built for every documentation need
            </h2>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '22px',
              lineHeight: '34px',
              color: 'var(--text-secondary)',
              maxWidth: '700px',
              margin: '0 auto'
            }}>
              From startups to enterprises, Vspec adapts to your workflow
            </p>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px'
          }}>
            {[
              {
                title: 'Product Teams',
                description: 'Maintain PRDs, specs, and feature docs with AI quality checks. Ensure consistency across all product documentation.',
                icon: FileText,
                color: '#7C85ED'
              },
              {
                title: 'Engineering Teams',
                description: 'Technical docs, API references, architecture guides. Auto-detect outdated code examples and broken links.',
                icon: GitBranch,
                color: '#7C85ED'
              },
              {
                title: 'Developer Relations',
                description: 'Create developer guides, tutorials, and SDK docs. Get AI suggestions for better developer experience.',
                icon: Users,
                color: '#7C85ED'
              },
              {
                title: 'Technical Writers',
                description: 'Professional documentation with AI-powered editing. Maintain style guides and terminology consistency automatically.',
                icon: Sparkles,
                color: '#7C85ED'
              }
            ].map((useCase, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Card3D
                  variant="elevated"
                  interactionType={i % 2 === 0 ? 'tilt' : 'lift'}
                  intensity={40}
                  glow={true}
                  glowColor="#7C85ED"
                  style={{
                    background: '#ffffff',
                    border: '1px solid #E8E8E8'
                  }}
                >
                {/* ✅ CORRECT - Icon without container, following VSPEC ICON CRITICAL RULE */}
                <useCase.icon 
                  style={{ 
                    width: '48px', 
                    height: '48px', 
                    color: '#333333',  // text-gray-700 equivalent
                    marginBottom: '20px',
                    strokeWidth: 1.5
                  }} 
                />
                <h3 style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 600,
                  fontSize: '22px',
                  lineHeight: '30px',
                  color: 'var(--text-primary)',
                  marginBottom: '12px'
                }}>
                  {useCase.title}
                </h3>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '16px',
                  lineHeight: '24px',
                  color: 'var(--text-secondary)'
                }}>
                  {useCase.description}
                </p>
                </Card3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6" style={{ 
        background: 'var(--color-surface)',
        paddingTop: '60px',
        paddingBottom: '60px'
      }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 350,
              fontSize: '72px',
              lineHeight: '80px',
              letterSpacing: '-2.5px',
              color: 'var(--text-primary)',
              marginBottom: '24px'
            }}>
              Ready to elevate your documentation?
            </h2>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '24px',
              lineHeight: '36px',
              color: 'var(--text-secondary)',
              marginBottom: '48px'
            }}>
              Start free. No credit card required. Upgrade anytime.
            </p>
            <div style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <Link to="/signup">
                <button style={{
                  background: '#7C85ED',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '100px',
                  padding: '16px 40px',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 600,
                  fontSize: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                  boxShadow: '0 4px 12px rgba(124, 133, 237, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(124, 133, 237, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(124, 133, 237, 0.3)';
                }}
                >
                  Start for free
                </button>
              </Link>
              <Link to="/pricing">
                <button style={{
                  background: '#ffffff',
                  color: '#6B7280',
                  border: '2px solid #E5E7EB',
                  borderRadius: '100px',
                  padding: '14px 40px',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 600,
                  fontSize: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.background = '#F3F4F6';
                  e.currentTarget.style.borderColor = '#9CA3AF';
                  e.currentTarget.style.color = '#374151';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.background = '#ffffff';
                  e.currentTarget.style.borderColor = '#E5E7EB';
                  e.currentTarget.style.color = '#6B7280';
                }}
                >
                  View pricing
                </button>
              </Link>
            </div>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              color: '#9CA3AF',
              marginTop: '24px'
            }}>
              Join 500+ teams using Vspec to build better documentation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: '#1A1A1A',
        padding: '80px 24px 60px',
        color: '#ffffff'
      }}>
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="flex items-center justify-between mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4">
              <VspecWordmark size="xl" color="#FFFFFF" />
            </div>
            <div className="flex gap-6">
              <Link to="/login" style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                color: 'rgba(255,255,255,0.7)',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,1)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
              >
                Sign in
              </Link>
              <Link to="/pricing" style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                color: 'rgba(255,255,255,0.7)',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,1)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
              >
                Get started
              </Link>
            </div>
          </motion.div>
          {/* Legal Links */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '24px',
            marginBottom: '16px',
            flexWrap: 'wrap'
          }}>
            <Link to="/privacy" style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              color: 'rgba(255,255,255,0.6)',
              textDecoration: 'none',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,1)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
            >
              Privacy Policy
            </Link>
            <Link to="/terms" style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              color: 'rgba(255,255,255,0.6)',
              textDecoration: 'none',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,1)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
            >
              Terms of Service
            </Link>
            <Link to="/contact" style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              color: 'rgba(255,255,255,0.6)',
              textDecoration: 'none',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,1)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
            >
              Contact Us
            </Link>
            <Link to="/docs" style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              color: 'rgba(255,255,255,0.6)',
              textDecoration: 'none',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,1)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
            >
              Documentation
            </Link>
          </div>
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '24px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            color: 'rgba(255,255,255,0.5)',
            textAlign: 'center'
          }}>
            © 2025 VSPEC. Powered by VelonLabs
          </div>
        </div>
      </footer>

      {/* Responsive Styles */}
      <style>{`
        /* ========================================
           VSPEC Landing Page - Responsive Styles
           ✅ VELON RULES Compliant - 100% CSS Variables
           ✅ Standard Breakpoints: Mobile (< 640px), Tablet (640-1024px), Desktop (> 1024px)
           ========================================
        */

        /* ========== Mobile Styles (< 640px) ========== */
        @media (max-width: 639px) {
          /* Hero Section */
          .hero-title {
            font-size: var(--text-mobile-4xl);
            line-height: var(--line-height-mobile-tight);
            letter-spacing: var(--letter-spacing-tight);
          }

          [data-hero-content] {
            flex-direction: column;
            gap: var(--spacing-mobile-lg);
            padding-top: var(--spacing-mobile-lg);
          }

          [data-hero-row] {
            flex-direction: column;
          }

          [data-hero-animation] {
            width: 100%;
            height: 300px;
            max-width: 400px;
          }

          [data-smile-icon] {
            display: none;
          }

          /* Section Headers */
          [data-section-header-title] {
            font-size: var(--text-mobile-3xl);
          }

          [data-section-subtitle] {
            font-size: var(--text-mobile-lg);
          }

          /* Workflow Steps */
          [data-workflow-step] {
            flex-direction: column;
            gap: var(--spacing-mobile-xl);
          }

          [data-workflow-step-title] {
            font-size: var(--text-mobile-4xl);
            line-height: var(--line-height-mobile-tight);
          }

          [data-workflow-step-desc] {
            font-size: var(--text-mobile-lg);
            line-height: var(--line-height-mobile-normal);
          }

          /* Features Grid */
          [data-features-grid] {
            grid-template-columns: 1fr;
          }

          [data-features-title] {
            font-size: var(--text-mobile-2xl);
            padding: var(--spacing-mobile-lg);
          }

          [data-features-content] {
            padding: var(--spacing-mobile-lg);
          }

          [data-features-desc] {
            font-size: var(--text-mobile-lg);
            line-height: var(--line-height-mobile-normal);
          }

          /* Pricing Grid */
          [data-pricing-grid] {
            grid-template-columns: 1fr;
          }

          /* Transitions */
          [data-transition-section] {
            height: 120px;
            margin-top: var(--spacing-mobile-2xl);
            margin-bottom: var(--spacing-mobile-2xl);
          }

          /* Section Padding */
          .section-padding {
            padding-top: var(--spacing-mobile-section);
            padding-bottom: var(--spacing-mobile-section);
          }
        }

        /* ========== Tablet Styles (640px - 1024px) ========== */
        @media (min-width: 640px) and (max-width: 1023px) {
          /* Hero Section */
          .hero-title {
            font-size: var(--text-tablet-4xl);
            line-height: var(--line-height-tight);
          }

          [data-hero-animation] {
            width: 400px;
            height: 400px;
          }

          [data-smile-icon] {
            transform: scale(1.5);
            right: -120px;
          }

          /* Workflow Steps */
          [data-workflow-step-title] {
            font-size: var(--text-tablet-3xl);
            line-height: var(--line-height-tight);
          }

          /* Features Grid */
          [data-features-grid] {
            grid-template-columns: repeat(2, 1fr);
          }

          /* Pricing Grid */
          [data-pricing-grid] {
            grid-template-columns: 1fr;
            max-width: 500px;
            margin: 0 auto;
          }
        }

        /* ========== Desktop Styles (> 1024px) ========== */
        @media (min-width: 1024px) {
          /* Use default desktop values from theme.css */
        }

        /* ========== Accessibility ========== */
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* Scroll Progress Indicator */}
      <ScrollIndicator color="var(--text-accent)" height="3px" />

      {/* Back to Top Button */}
      <BackToTop showAt={400} color="var(--text-accent)" size={56} />
    </div>
  );
}