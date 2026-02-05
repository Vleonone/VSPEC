/**
 * Workspace Layout - Obsidian-style Three-Column Layout
 * Main workspace container with resizable panels
 */

import { useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  PanelLeft,
  PanelRight,
  Search,
  Command,
  Settings,
  User,
  Bell,
  ChevronDown,
  LayoutDashboard,
  Home,
  X,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Info,
  FolderOpen,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { useWorkspaceStore } from '../../stores/workspaceStore';
import { useDocumentStore } from '../../stores/documentStore';
import { useResponsive, useScrollLock } from '../../hooks/useResponsive';
import { useSubscription } from '../../hooks/useSubscription';
import VspecLogoWithWordmark from '../VspecLogoWithWordmark';
import { CommandPalette } from '../CommandPalette';

// Enhanced Theme Colors - Aligned with Global Design System
const THEME_COLORS = {
  light: {
    bg: '#F5F7FA',           // Brighter base background (matches global)
    sidebar: '#FAFBFC',      // Lighter sidebar for better hierarchy
    surface: '#FFFFFF',      // Pure white surfaces
    border: 'rgba(0, 0, 0, 0.08)',   // Subtle borders for definition
    borderHover: 'rgba(0, 0, 0, 0.12)',
    text: '#1A1A1A',         // Deep black for headings (14.8:1 contrast)
    textSecondary: '#4A5568',// Dark gray for body text (8.5:1 contrast)
    textMuted: '#A0AEC0',
    accent: '#7C85ED',
    accentBg: 'rgba(124, 133, 237, 0.08)',
  },
  dark: {
    bg: '#0D1117',
    sidebar: '#161B22',
    surface: '#21262D',
    border: '#30363D',
    borderHover: '#484F58',
    text: '#E6EDF3',
    textSecondary: '#8B949E',
    textMuted: '#6E7681',
    accent: '#7C85ED',       // Consistent primary accent
    accentBg: 'rgba(124, 133, 237, 0.15)',
  },
  sepia: {
    bg: '#F4ECD8',
    sidebar: '#EDE3D1',
    surface: '#FBF6EA',
    border: '#D7CCC8',
    borderHover: '#BCAAA4',
    text: '#3E2723',
    textSecondary: '#6D4C41',
    textMuted: '#8D6E63',
    accent: '#8B7355',
    accentBg: 'rgba(139, 115, 85, 0.1)',
  },
};


interface WorkspaceLayoutProps {
  leftSidebar: React.ReactNode;
  mainContent: React.ReactNode;
  rightPanel: React.ReactNode;
  statusBar?: React.ReactNode;
}

// User info type
interface UserInfo {
  username: string;
  email: string;
  avatar?: string | null;
  vid?: string;
}

export default function WorkspaceLayout({
  leftSidebar,
  mainContent,
  rightPanel,
  statusBar,
}: WorkspaceLayoutProps) {
  const navigate = useNavigate();
  const { isMobile, isTablet } = useResponsive();
  const { isCommandPaletteOpen, toggleCommandPalette, isGlobalSearchOpen, toggleGlobalSearch } = useWorkspaceStore();
  const { isPro, tier } = useSubscription();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo>({ username: 'User', email: '' });

  // Load user info from localStorage
  useEffect(() => {
    try {
      // FIRST: Check saved profile (user's edited data from Settings)
      const savedProfile = localStorage.getItem('vspec_user_profile');
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        setUserInfo({
          username: parsed.username || 'User',
          email: parsed.email || '',
          avatar: parsed.avatar,
          vid: parsed.vid
        });
        return;
      }

      // SECOND: Check vdid_user
      const vdidUser = localStorage.getItem('vdid_user');
      if (vdidUser) {
        const parsed = JSON.parse(vdidUser);
        setUserInfo({
          username: parsed.display_name || parsed.username || parsed.name || 'User',
          email: parsed.email || '',
          avatar: parsed.avatar || parsed.picture,
          vid: parsed.vid
        });
      }
    } catch {
      // Silently handle parse errors
    }
  }, []);

  // Mobile view state
  const [mobileActiveView, setMobileActiveView] = useState<'docs' | 'ai' | 'search' | 'settings'>('docs');

  // Workspace store
  const {
    leftSidebarOpen,
    leftSidebarWidth,
    rightSidebarOpen,
    rightSidebarWidth,
    toggleLeftSidebar,
    toggleRightSidebar,
    setLeftSidebarWidth,
    setRightSidebarWidth,
    effectiveTheme,
  } = useWorkspaceStore();

  // Document store
  const { selectedDocIds, isMultiSelectMode } = useDocumentStore();

  // Get current theme colors
  const colors = THEME_COLORS[effectiveTheme];

  // Mobile scroll lock when drawer is open
  useScrollLock(isMobile && (leftSidebarOpen || rightSidebarOpen));

  // Notifications - empty by default, will be populated by real notifications system
  // TODO: Connect to real notification store/service when implemented
  const notifications: { id: string; type: string; title: string; message: string; time: string }[] = [];

  // Navigation handlers
  const handleGoHome = useCallback(() => {
    navigate('/');
  }, [navigate]);

  const handleGoDashboard = useCallback(() => {
    navigate('/dashboard');
  }, [navigate]);

  // Resize handlers - with touch support
  const leftResizeRef = useRef<HTMLDivElement>(null);
  const rightResizeRef = useRef<HTMLDivElement>(null);
  const isResizing = useRef<'left' | 'right' | null>(null);

  const handleMouseDown = useCallback((side: 'left' | 'right') => {
    isResizing.current = side;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }, []);

  // Touch start handler for mobile resize
  const handleTouchStart = useCallback((side: 'left' | 'right') => {
    isResizing.current = side;
    document.body.style.userSelect = 'none';
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isResizing.current) return;

      if (isResizing.current === 'left') {
        setLeftSidebarWidth(e.clientX);
      } else {
        setRightSidebarWidth(window.innerWidth - e.clientX);
      }
    },
    [setLeftSidebarWidth, setRightSidebarWidth]
  );

  // Touch move handler for mobile resize
  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isResizing.current) return;

      const touch = e.touches[0];
      if (!touch) return;

      // Prevent scroll while resizing
      e.preventDefault();

      if (isResizing.current === 'left') {
        setLeftSidebarWidth(touch.clientX);
      } else {
        setRightSidebarWidth(window.innerWidth - touch.clientX);
      }
    },
    [setLeftSidebarWidth, setRightSidebarWidth]
  );

  const handleMouseUp = useCallback(() => {
    isResizing.current = null;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }, []);

  // Touch end handler
  const handleTouchEnd = useCallback(() => {
    isResizing.current = null;
    document.body.style.userSelect = '';
  }, []);

  useEffect(() => {
    // Mouse events
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    // Touch events with passive: false to allow preventDefault
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd);
    document.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K for search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        toggleGlobalSearch();
      }
      // Cmd/Ctrl + P for command palette
      if ((e.metaKey || e.ctrlKey) && e.key === 'p') {
        e.preventDefault();
        toggleCommandPalette();
      }
      // Cmd/Ctrl + B for left sidebar
      if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
        e.preventDefault();
        toggleLeftSidebar();
      }
      // Cmd/Ctrl + / for right sidebar
      if ((e.metaKey || e.ctrlKey) && e.key === '/') {
        e.preventDefault();
        toggleRightSidebar();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [toggleGlobalSearch, toggleCommandPalette, toggleLeftSidebar, toggleRightSidebar]);

  // Mobile layout
  if (isMobile) {
    return (
      <div
        className="full-height"
        style={{
          minHeight: '100vh', // Fallback for browsers not supporting dvh
          background: colors.bg,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Mobile Header - with safe area support */}
        <header
          style={{
            minHeight: '56px',
            paddingTop: 'env(safe-area-inset-top, 0px)',
            paddingLeft: '16px',
            paddingRight: '16px',
            background: colors.surface,
            borderBottom: `1px solid ${colors.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 50,
          }}
        >
          <button
            onClick={toggleLeftSidebar}
            style={{
              padding: '8px',
              background: 'transparent',
              border: 'none',
              color: colors.textSecondary,
              cursor: 'pointer',
            }}
          >
            <PanelLeft size={20} />
          </button>

          {/* Clickable Logo - Returns to Home */}
          <button
            onClick={handleGoHome}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
            }}
            title="Back to Home"
          >
            <VspecLogoWithWordmark size={32} />
          </button>

          <button
            onClick={toggleGlobalSearch}
            style={{
              padding: '8px',
              background: 'transparent',
              border: 'none',
              color: colors.textSecondary,
              cursor: 'pointer',
            }}
          >
            <Search size={20} />
          </button>
        </header>

        {/* Mobile Content - with proper padding for safe areas and fixed tab bar */}
        <main style={{
          flex: 1,
          overflow: 'auto',
          paddingBottom: 'calc(60px + env(safe-area-inset-bottom, 0px))', // Account for fixed tab bar
          WebkitOverflowScrolling: 'touch', // Smooth scrolling on iOS
          overscrollBehavior: 'contain', // Prevent scroll chaining
        }}>{mainContent}</main>

        {/* Mobile Bottom Tab Bar */}
        <MobileTabBar
          colors={colors}
          activeView={mobileActiveView}
          onDocsClick={() => {
            setMobileActiveView('docs');
            toggleLeftSidebar();
          }}
          onAIClick={() => {
            setMobileActiveView('ai');
            toggleRightSidebar();
          }}
          onSearchClick={() => {
            setMobileActiveView('search');
            toggleGlobalSearch();
          }}
        />

        {/* Mobile Drawer for Left Sidebar (Docs) */}
        <AnimatePresence>
          {leftSidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }} // Faster animation
                onClick={toggleLeftSidebar}
                style={{
                  position: 'fixed',
                  inset: 0,
                  background: 'rgba(0, 0, 0, 0.5)',
                  zIndex: 60,
                  WebkitBackdropFilter: 'blur(4px)',
                  backdropFilter: 'blur(4px)',
                }}
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }} // Use tween for better mobile performance
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  bottom: 'calc(60px + env(safe-area-inset-bottom, 0px))', // Account for tab bar
                  width: '85vw',
                  maxWidth: '320px',
                  background: colors.sidebar,
                  borderRight: `1px solid ${colors.border}`,
                  zIndex: 70,
                  overflow: 'auto',
                  paddingTop: 'env(safe-area-inset-top, 0px)',
                  paddingLeft: 'env(safe-area-inset-left, 0px)',
                  WebkitOverflowScrolling: 'touch',
                }}
              >
                {leftSidebar}
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Mobile Drawer for Right Sidebar (AI Panel) */}
        <AnimatePresence>
          {rightSidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }} // Faster animation
                onClick={toggleRightSidebar}
                style={{
                  position: 'fixed',
                  inset: 0,
                  background: 'rgba(0, 0, 0, 0.5)',
                  zIndex: 60,
                  WebkitBackdropFilter: 'blur(4px)',
                  backdropFilter: 'blur(4px)',
                }}
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }} // Use tween for better mobile performance
                style={{
                  position: 'fixed',
                  top: 0,
                  right: 0,
                  bottom: 'calc(60px + env(safe-area-inset-bottom, 0px))',
                  width: '90vw',
                  maxWidth: '360px',
                  background: colors.sidebar,
                  borderLeft: `1px solid ${colors.border}`,
                  zIndex: 70,
                  overflow: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  paddingTop: 'env(safe-area-inset-top, 0px)',
                  paddingRight: 'env(safe-area-inset-right, 0px)',
                  WebkitOverflowScrolling: 'touch',
                }}
              >
                {rightPanel}
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Mobile Command Palette / Search */}
        <CommandPalette
          isOpen={isCommandPaletteOpen || isGlobalSearchOpen}
          onClose={() => {
            if (isCommandPaletteOpen) toggleCommandPalette();
            if (isGlobalSearchOpen) toggleGlobalSearch();
          }}
        />
      </div>
    );
  }

  // Desktop layout
  return (
    <div
      style={{
        minHeight: '100vh',
        background: colors.bg,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Navigation Bar - Enhanced with Glassmorphism */}
      <header
        style={{
          height: '60px',
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(12px) saturate(150%)',
          WebkitBackdropFilter: 'blur(12px) saturate(150%)',
          borderBottom: `1px solid ${colors.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          position: 'sticky',
          top: 0,
          zIndex: 50,
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
        }}
      >
        {/* Left: Logo + Toggle + Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={toggleLeftSidebar}
            style={{
              padding: '8px',
              background: leftSidebarOpen ? colors.accentBg : 'transparent',
              border: 'none',
              borderRadius: '6px',
              color: leftSidebarOpen ? colors.accent : colors.textSecondary,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
            title="Toggle sidebar (⌘B)"
          >
            <PanelLeft size={18} />
          </button>

          {/* Clickable Logo - Returns to Home */}
          <button
            onClick={handleGoHome}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: '6px',
              transition: 'all 0.15s ease',
            }}
            title="Back to Home"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = colors.accentBg;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <VspecLogoWithWordmark size={36} />
          </button>

          {/* Dashboard Button */}
          <button
            onClick={handleGoDashboard}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              background: 'transparent',
              border: `1px solid ${colors.border}`,
              borderRadius: '6px',
              color: colors.textSecondary,
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
            title="Back to Dashboard"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = colors.accentBg;
              e.currentTarget.style.borderColor = colors.accent;
              e.currentTarget.style.color = colors.accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = colors.border;
              e.currentTarget.style.color = colors.textSecondary;
            }}
          >
            <LayoutDashboard size={16} />
            <span>Dashboard</span>
          </button>

          {/* Multi-select indicator */}
          {isMultiSelectMode && selectedDocIds.length > 0 && (
            <div
              style={{
                padding: '4px 12px',
                background: colors.accentBg,
                borderRadius: '20px',
                fontSize: '13px',
                fontWeight: 500,
                color: colors.accent,
              }}
            >
              {selectedDocIds.length} selected
            </div>
          )}
        </div>

        {/* Center: Search Bar */}
        <button
          data-tour="search"
          onClick={toggleGlobalSearch}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            background: colors.sidebar,
            border: `1px solid ${colors.border}`,
            borderRadius: '8px',
            color: colors.textMuted,
            fontSize: '14px',
            cursor: 'pointer',
            minWidth: '280px',
            transition: 'all 0.15s ease',
          }}
        >
          <Search size={16} />
          <span style={{ flex: 1, textAlign: 'left' }}>Search documents...</span>
          <kbd
            style={{
              padding: '2px 6px',
              background: colors.border,
              borderRadius: '4px',
              fontSize: '11px',
              fontWeight: 600,
            }}
          >
            ⌘K
          </kbd>
        </button>

        {/* Right: Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Command Palette */}
          <button
            onClick={toggleCommandPalette}
            style={{
              padding: '8px',
              background: 'transparent',
              border: 'none',
              borderRadius: '6px',
              color: colors.textSecondary,
              cursor: 'pointer',
            }}
            title="Command palette (⌘P)"
          >
            <Command size={18} />
          </button>

          {/* Notifications */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              style={{
                padding: '8px',
                background: showNotifications ? colors.accentBg : 'transparent',
                border: 'none',
                borderRadius: '6px',
                color: showNotifications ? colors.accent : colors.textSecondary,
                cursor: 'pointer',
                position: 'relative',
              }}
              title="Notifications"
            >
              <Bell size={18} />
              {notifications.length > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '6px',
                    right: '6px',
                    width: '8px',
                    height: '8px',
                    background: '#EF4444',
                    borderRadius: '50%',
                  }}
                />
              )}
            </button>

            {/* Notifications Dropdown */}
            <AnimatePresence>
              {showNotifications && (
                <>
                  <div
                    style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                    onClick={() => setShowNotifications(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 8px)',
                      right: 0,
                      background: colors.surface,
                      border: `1px solid ${colors.border}`,
                      borderRadius: '12px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                      minWidth: '320px',
                      maxHeight: '400px',
                      overflow: 'hidden',
                      zIndex: 50,
                    }}
                  >
                    {/* Header */}
                    <div style={{
                      padding: '12px 16px',
                      borderBottom: `1px solid ${colors.border}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}>
                      <span style={{ fontWeight: 600, color: colors.text, fontSize: '14px' }}>
                        Notifications
                      </span>
                      <button
                        onClick={() => setShowNotifications(false)}
                        style={{
                          padding: '4px',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          color: colors.textSecondary,
                        }}
                      >
                        <X size={16} />
                      </button>
                    </div>

                    {/* Notification List */}
                    <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                      {notifications.length === 0 ? (
                        <div style={{
                          padding: '32px 16px',
                          textAlign: 'center',
                          color: colors.textSecondary,
                        }}>
                          <Bell size={32} style={{ opacity: 0.3, marginBottom: '12px' }} />
                          <div style={{ fontSize: '13px', fontWeight: 500, marginBottom: '4px', color: colors.text }}>
                            No notifications
                          </div>
                          <div style={{ fontSize: '12px' }}>
                            You're all caught up!
                          </div>
                        </div>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            style={{
                              padding: '12px 16px',
                              borderBottom: `1px solid ${colors.border}`,
                              display: 'flex',
                              gap: '12px',
                              cursor: 'pointer',
                              transition: 'background 0.15s ease',
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = colors.accentBg}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                          >
                            <div style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '50%',
                              background: notif.type === 'success' ? 'rgba(16, 185, 129, 0.1)' :
                                notif.type === 'warning' ? 'rgba(245, 158, 11, 0.1)' :
                                  'rgba(124, 133, 237, 0.1)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}>
                              {notif.type === 'success' && <CheckCircle size={16} color="#10B981" />}
                              {notif.type === 'warning' && <AlertCircle size={16} color="#F59E0B" />}
                              {notif.type === 'info' && <Info size={16} color="#7C85ED" />}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontWeight: 500, fontSize: '13px', color: colors.text }}>
                                {notif.title}
                              </div>
                              <div style={{ fontSize: '12px', color: colors.textSecondary, marginTop: '2px' }}>
                                {notif.message}
                              </div>
                              <div style={{ fontSize: '11px', color: colors.textMuted, marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <Clock size={10} />
                                {notif.time}
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Footer - only show when there are notifications */}
                    {notifications.length > 0 && (
                      <div style={{
                        padding: '10px 16px',
                        background: colors.sidebar,
                        textAlign: 'center',
                      }}>
                        <button
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: colors.accent,
                            fontSize: '13px',
                            fontWeight: 500,
                            cursor: 'pointer',
                          }}
                        >
                          View all notifications
                        </button>
                      </div>
                    )}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Right Panel Toggle */}
          <button
            data-tour="panel-toggle"
            onClick={toggleRightSidebar}
            style={{
              padding: '8px',
              background: rightSidebarOpen ? colors.accentBg : 'transparent',
              border: 'none',
              borderRadius: '6px',
              color: rightSidebarOpen ? colors.accent : colors.textSecondary,
              cursor: 'pointer',
            }}
            title="Toggle AI panel (⌘/)"
          >
            <PanelRight size={18} />
          </button>

          {/* User Menu */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 8px',
                background: showUserMenu ? colors.accentBg : 'transparent',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              <div style={{ position: 'relative' }}>
                {userInfo.avatar ? (
                  <img
                    src={userInfo.avatar}
                    alt={userInfo.username}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: isPro ? '2px solid #FFD700' : 'none',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: isPro ? 'linear-gradient(135deg, #7C85ED, #A78BFA)' : colors.accent,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFF',
                      fontSize: '14px',
                      fontWeight: 600,
                      border: isPro ? '2px solid #FFD700' : 'none',
                    }}
                  >
                    {userInfo.username.charAt(0).toUpperCase()}
                  </div>
                )}
                {isPro && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-2px',
                      right: '-4px',
                      background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                      color: '#1A1A1A',
                      fontSize: '8px',
                      fontWeight: 700,
                      padding: '1px 4px',
                      borderRadius: '4px',
                      letterSpacing: '0.5px',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                    }}
                  >
                    PRO
                  </span>
                )}
              </div>
              <ChevronDown size={14} style={{ color: colors.textSecondary }} />
            </button>

            {/* User Menu Dropdown */}
            <AnimatePresence>
              {showUserMenu && (
                <>
                  <div
                    style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                    onClick={() => setShowUserMenu(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 8px)',
                      right: 0,
                      background: colors.surface,
                      border: `1px solid ${colors.border}`,
                      borderRadius: '12px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                      minWidth: '200px',
                      overflow: 'hidden',
                      zIndex: 50,
                    }}
                  >
                    {/* User Info */}
                    <div style={{
                      padding: '12px 16px',
                      borderBottom: `1px solid ${colors.border}`,
                      background: colors.sidebar,
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                      }}>
                        {userInfo.avatar ? (
                          <img
                            src={userInfo.avatar}
                            alt={userInfo.username}
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '50%',
                              objectFit: 'cover',
                            }}
                          />
                        ) : (
                          <div
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '50%',
                              background: isPro ? 'linear-gradient(135deg, #7C85ED, #A78BFA)' : colors.accent,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#FFF',
                              fontSize: '14px',
                              fontWeight: 600,
                            }}
                          >
                            {userInfo.username.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '14px', color: colors.text }}>
                            {userInfo.username}
                          </div>
                          <div style={{ fontSize: '12px', color: colors.textSecondary }}>
                            {tier === 'demo' ? 'Demo Mode' : `${tier.charAt(0).toUpperCase() + tier.slice(1)} Plan`}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div style={{ padding: '8px' }}>
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          navigate('/dashboard');
                        }}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '10px 12px',
                          background: 'transparent',
                          border: 'none',
                          borderRadius: '8px',
                          color: colors.text,
                          fontSize: '14px',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'background 0.15s ease',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = colors.accentBg}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        <LayoutDashboard size={16} />
                        Dashboard
                      </button>

                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          navigate('/settings');
                        }}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '10px 12px',
                          background: 'transparent',
                          border: 'none',
                          borderRadius: '8px',
                          color: colors.text,
                          fontSize: '14px',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'background 0.15s ease',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = colors.accentBg}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        <Settings size={16} />
                        Settings
                      </button>

                      <div style={{ height: '1px', background: colors.border, margin: '8px 0' }} />

                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          navigate('/');
                        }}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '10px 12px',
                          background: 'transparent',
                          border: 'none',
                          borderRadius: '8px',
                          color: colors.text,
                          fontSize: '14px',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'background 0.15s ease',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = colors.accentBg}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        <Home size={16} />
                        Home
                      </button>

                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          // Clear auth data and redirect
                          localStorage.removeItem('vdid_user');
                          localStorage.removeItem('auth_method');
                          localStorage.removeItem('vspec_subscription');
                          navigate('/');
                        }}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '10px 12px',
                          background: 'transparent',
                          border: 'none',
                          borderRadius: '8px',
                          color: '#EF4444',
                          fontSize: '14px',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'background 0.15s ease',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        <LogOut size={16} />
                        Log Out
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left Sidebar */}
        <AnimatePresence initial={false}>
          {leftSidebarOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: leftSidebarWidth, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                height: 'calc(100vh - 60px)',
                background: colors.sidebar,
                borderRight: `1px solid ${colors.border}`,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                flexShrink: 0,
              }}
            >
              <div style={{ flex: 1, overflow: 'auto' }}>{leftSidebar}</div>

              {/* Resize Handle - with touch support */}
              <div
                ref={leftResizeRef}
                onMouseDown={() => handleMouseDown('left')}
                onTouchStart={() => handleTouchStart('left')}
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  bottom: 0,
                  width: '8px', // Wider for easier touch
                  cursor: 'col-resize',
                  background: 'transparent',
                  touchAction: 'none', // Prevent scroll interference
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = colors.accent;
                }}
                onMouseLeave={(e) => {
                  if (!isResizing.current) {
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              />
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Editor Area */}
        <main
          style={{
            flex: 1,
            overflow: 'hidden', // Page components manage their own scrolling
            background: colors.bg,
            position: 'relative',
          }}
        >
          {mainContent}
        </main>

        {/* Right Panel */}
        <AnimatePresence initial={false}>
          {rightSidebarOpen && (
            <motion.aside
              data-tour="ai-panel"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: rightSidebarWidth, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                height: 'calc(100vh - 60px)',
                background: colors.sidebar,
                borderLeft: `1px solid ${colors.border}`,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                flexShrink: 0,
              }}
            >
              {/* Resize Handle - with touch support */}
              <div
                ref={rightResizeRef}
                onMouseDown={() => handleMouseDown('right')}
                onTouchStart={() => handleTouchStart('right')}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  bottom: 0,
                  width: '8px', // Wider for easier touch
                  cursor: 'col-resize',
                  background: 'transparent',
                  touchAction: 'none', // Prevent scroll interference
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = colors.accent;
                }}
                onMouseLeave={(e) => {
                  if (!isResizing.current) {
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              />

              <div style={{ flex: 1, overflow: 'auto' }}>{rightPanel}</div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* Status Bar */}
      {statusBar && (
        <footer
          style={{
            height: '32px',
            background: colors.surface,
            borderTop: `1px solid ${colors.border}`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            fontSize: '12px',
            color: colors.textMuted,
          }}
        >
          {statusBar}
        </footer>
      )}

      {/* Command Palette - Global Search & Commands */}
      <CommandPalette
        isOpen={isCommandPaletteOpen || isGlobalSearchOpen}
        onClose={() => {
          if (isCommandPaletteOpen) toggleCommandPalette();
          if (isGlobalSearchOpen) toggleGlobalSearch();
        }}
      />
    </div>
  );
}

// Mobile Tab Bar Component
interface MobileTabBarProps {
  colors: typeof THEME_COLORS.light;
  onDocsClick: () => void;
  onAIClick: () => void;
  onSearchClick: () => void;
  activeView: 'docs' | 'ai' | 'search' | 'settings';
}

function MobileTabBar({ colors, onDocsClick, onAIClick, onSearchClick, activeView }: MobileTabBarProps) {
  const navigate = useNavigate();

  const tabs = [
    { id: 'docs' as const, icon: FolderOpen, label: 'Docs', onClick: onDocsClick },
    { id: 'search' as const, icon: Search, label: 'Search', onClick: onSearchClick },
    { id: 'ai' as const, icon: Sparkles, label: 'AI', onClick: onAIClick },
    { id: 'settings' as const, icon: Settings, label: 'Settings', onClick: () => navigate('/settings') },
  ];

  return (
    <nav
      style={{
        height: 'calc(60px + env(safe-area-inset-bottom, 0px))',
        minHeight: '60px',
        background: colors.surface,
        borderTop: `1px solid ${colors.border}`,
        display: 'flex',
        alignItems: 'flex-start', // Align to top so icons don't shift with safe area
        justifyContent: 'space-around',
        paddingTop: '8px',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        paddingLeft: 'env(safe-area-inset-left, 0px)',
        paddingRight: 'env(safe-area-inset-right, 0px)',
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
      }}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeView === tab.id;
        return (
          <button
            key={tab.id}
            onClick={tab.onClick}
            aria-label={tab.label}
            aria-current={isActive ? 'page' : undefined}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2px',
              padding: '8px 4px',
              minHeight: '44px', // iOS HIG minimum touch target
              background: isActive ? colors.accentBg : 'transparent',
              border: 'none',
              borderRadius: '8px',
              margin: '0 4px',
              color: isActive ? colors.accent : colors.textMuted,
              fontSize: '10px',
              cursor: 'pointer',
              WebkitTapHighlightColor: 'transparent',
              touchAction: 'manipulation', // Faster touch response
              transition: 'background 0.15s ease, color 0.15s ease',
            }}
          >
            <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
            <span style={{ fontWeight: isActive ? 600 : 400 }}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
