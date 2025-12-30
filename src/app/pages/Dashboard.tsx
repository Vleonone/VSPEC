import { useState, useEffect, lazy, Suspense, memo, useMemo, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDocumentStore } from '../stores/documentStore';
import { supabase } from '../../lib/supabase';
import {
  FileText,
  FolderOpen,
  Users,
  Clock,
  ArrowRight,
  Search,
  Bell,
  Settings,
  LogOut,
  HardDrive,
  TrendingUp,
  ShieldCheck,
  Brain,
  Layout,
  Layers,
  Sparkles,
  PenTool,
  X,
  ChevronDown
} from 'lucide-react';
import { useResponsive } from '../hooks/useResponsive';
import { useTheme } from '../components/ThemeSwitcher';
import { useTranslation } from '../stores/i18nStore';
import VspecLogoWithWordmark from '../components/VspecLogoWithWordmark';
import VspecLogo from '../components/VspecLogo';
import { GlassButton } from '../components/ui/GlassButton';
import { ScannerBar } from '../components/ScannerBar';
import { SectionEmptyStateIllustrated } from '../components/EmptyStateWithIllustration';
import { DefaultAvatar, getDisplayName, type UserForAvatar } from '../components/DefaultAvatar';
import { logger } from '../../lib/logger';
import LanguageSelector from '../components/LanguageSelector';

// Neumorphism dot pattern using primary color
const backgroundDots = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"%3E%3Cpattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse"%3E%3Ccircle cx="20" cy="20" r="2" fill="%236C63FF" opacity="0.15"/%3E%3C/pattern%3E%3Crect fill="url(%23dots)" width="400" height="400"/%3E%3C/svg%3E';

// Lazy load heavy components for better performance
const StructureAnalysisDemo = lazy(() => import('../components/StructureAnalysisDemo').then(m => ({ default: m.StructureAnalysisDemo })));
const AIProofreadingDemo = lazy(() => import('../components/AIProofreadingDemo').then(m => ({ default: m.AIProofreadingDemo })));
const SpotlightTour = lazy(() => import('../components/SpotlightTour').then(m => ({ default: m.SpotlightTour })));

// Loading fallback component
const ComponentLoader = () => (
  <div className="flex items-center justify-center h-full min-h-[300px]">
    <div className="animate-pulse">
      <div className="w-12 h-12 rounded-full bg-gray-200"></div>
    </div>
  </div>
);

// Theme-aware colors type
interface ThemeColors {
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  accent: string;
}

// Memoized stat card component
const StatCard = memo(({ stat, isMobile, colors, isDark }: { stat: any; isMobile: boolean; colors: ThemeColors; isDark: boolean }) => {
  const Icon = stat.icon;
  const cardBg = isDark
    ? `linear-gradient(160deg, ${colors.surface} 0%, #252525 50%, #202020 100%)`
    : 'linear-gradient(160deg, #FFFFFF 0%, #FAFBFC 50%, #F5F7F9 100%)';
  const shadowColor = isDark ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.04)';
  const highlightColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.9)';

  return (
    <div
      style={{
        padding: isMobile ? '16px' : '24px',
        background: cardBg,
        border: `1px solid ${colors.border}`,
        borderRadius: '20px',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: `
          0 1px 2px ${shadowColor},
          0 4px 8px ${shadowColor},
          0 8px 16px ${shadowColor},
          inset 0 1px 0 ${highlightColor},
          inset 0 -1px 0 rgba(0, 0, 0, 0.02)
        `,
        position: 'relative' as const,
        overflow: 'hidden'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* 3D depth layer */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: isDark
          ? 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 40%)'
          : 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 40%)',
        pointerEvents: 'none',
        borderRadius: '20px'
      }} />

      <div className="flex items-center gap-2" style={{
        marginBottom: isMobile ? '8px' : '12px'
      }}>
        <Icon className="w-5 h-5" style={{ color: colors.textSecondary }} strokeWidth={1.8} />
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 500,
            fontSize: isMobile ? '10px' : '11px',
            color: colors.textSecondary,
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}
        >
          {stat.label}
        </div>
      </div>
      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: isMobile ? '24px' : '28px',
          background: isDark
            ? `linear-gradient(135deg, ${colors.text} 0%, ${colors.textSecondary} 100%)`
            : 'linear-gradient(135deg, #1F2937 0%, #374151 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}
      >
        {stat.value}
      </div>
    </div>
  );
});

StatCard.displayName = 'StatCard';

// Memoized action card component - Large icon style without container
const ActionCard = memo(({
  title,
  description,
  icon: Icon,
  badge,
  linkText,
  to,
  dataTour,
  dataOnboarding,
  colors,
  isDark
}: any) => {
  const isPro = badge === 'Pro';
  const isAI = badge === 'AI';

  const cardBg = isDark
    ? `linear-gradient(160deg, ${colors?.surface || '#2A2A2A'} 0%, #252525 50%, #202020 100%)`
    : 'linear-gradient(160deg, #FFFFFF 0%, #FAFBFC 50%, #F5F7F9 100%)';
  const borderColor = colors?.border || 'rgba(0, 0, 0, 0.06)';
  const shadowColor = isDark ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.04)';
  const highlightColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.9)';

  return (
    <Link to={to}>
      <div
        className="group relative p-6 rounded-2xl cursor-pointer"
        data-tour={dataTour}
        data-onboarding={dataOnboarding}
        style={{
          background: cardBg,
          border: `1px solid ${borderColor}`,
          boxShadow: `
            0 1px 2px ${shadowColor},
            0 4px 8px ${shadowColor},
            0 8px 16px ${shadowColor},
            inset 0 1px 0 ${highlightColor}
          `,
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.borderColor = 'rgba(124, 133, 237, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.borderColor = borderColor;
        }}
      >
        {/* 3D depth layer */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: isDark
            ? 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 50%)'
            : 'linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 50%)',
          pointerEvents: 'none',
          borderRadius: '16px'
        }} />
        {/* PRO Badge - Top right corner with glass effect */}
        {isPro && (
          <span
            className="absolute top-4 right-4 px-2.5 py-1 text-[10px] font-bold text-white rounded-full"
            style={{
              background: 'linear-gradient(135deg, #6C63FF 0%, #5B63C4 100%)',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.05em',
              boxShadow: '0 2px 8px rgba(124, 133, 237, 0.4)'
            }}
          >
            PRO
          </span>
        )}
        {isAI && (
          <span
            className="absolute top-4 right-4 px-2.5 py-1 text-[10px] font-bold text-white rounded-full"
            style={{
              background: 'linear-gradient(135deg, #6B7280 0%, #4B5563 100%)',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.05em',
              boxShadow: '0 2px 8px rgba(107, 114, 128, 0.3)'
            }}
          >
            AI
          </span>
        )}

        {/* Icon without container - clean minimal style */}
        <div className="mb-4">
          <Icon
            className="w-8 h-8 text-gray-700 group-hover:text-[#6C63FF] group-hover:scale-105 transition-all duration-300"
            strokeWidth={1.5}
          />
        </div>

        {/* Title and Description */}
        <h3
          className="text-base font-semibold text-gray-900 mb-1 group-hover:text-[#6C63FF] transition-colors"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {title}
        </h3>
        <p
          className="text-sm text-gray-500 mb-3"
          style={{ fontFamily: 'Inter, sans-serif', lineHeight: '1.5' }}
        >
          {description}
        </p>

        {/* Link arrow with gradient */}
        <div className="flex items-center gap-1.5 text-gray-400 group-hover:text-[#6C63FF] transition-colors duration-200">
          <span className="text-xs font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
            {linkText || 'Open'}
          </span>
          <ArrowRight
            className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200"
            strokeWidth={2}
          />
        </div>
      </div>
    </Link>
  );
});

ActionCard.displayName = 'ActionCard';

// Helper function to format relative time
function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
  return `${Math.floor(diffMins / 1440)}d ago`;
}

export default function Dashboard() {
  const { isMobile, isTablet } = useResponsive();
  const { colors, effectiveTheme } = useTheme();
  const { t } = useTranslation();
  const isDark = effectiveTheme === 'soft-dark';
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  // Toolbar state
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  // User info from localStorage
  const [userInfo, setUserInfo] = useState<UserForAvatar | null>(null);

  // Get documents and folders from store for real stats
  const { documents, folders } = useDocumentStore();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Load user info from localStorage
  useEffect(() => {
    try {
      // FIRST: Check saved profile (user's edited data from Settings)
      const savedProfile = localStorage.getItem('vspec_user_profile');
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        setUserInfo({
          name: parsed.username,
          username: parsed.username,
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
          name: parsed.display_name || parsed.name,
          username: parsed.display_name || parsed.username,
          email: parsed.email || '',
          avatar: parsed.avatar || parsed.picture,
          vid: parsed.vid  // VDID number
        });
      } else {
        // Fallback for other auth methods
        const authMethod = localStorage.getItem('auth_method');
        if (authMethod) {
          setUserInfo({
            username: 'User',
            email: ''
          });
        }
      }
    } catch {
      // Silently handle parse errors
    }
  }, []);

  // Calculate real stats from document store (excluding deleted documents)
  const stats = useMemo(() => {
    const activeDocs = documents.filter(d => !d.isDeleted);
    const lockedDocs = activeDocs.filter(d => d.isLocked);
    const thisWeek = activeDocs.filter(d => {
      const updatedAt = new Date(d.updatedAt);
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      return updatedAt > weekAgo;
    });

    return [
      { label: t.dashboard.stats.totalDocuments, value: activeDocs.length.toString(), icon: HardDrive },
      { label: t.dashboard.stats.thisWeek, value: thisWeek.length.toString(), icon: TrendingUp },
      { label: t.dashboard.stats.protected, value: lockedDocs.length.toString(), icon: ShieldCheck },
      { label: t.dashboard.stats.folders, value: folders.length.toString(), icon: Brain }
    ];
  }, [documents, folders, t]);

  // Generate real recent activity from documents with doc ID for navigation
  const recentActivity = useMemo(() => {
    return documents
      .filter(d => d.updatedAt && !d.isDeleted) // Filter out deleted documents
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 5)
      .map(doc => ({
        id: doc.id,
        action: doc.createdAt === doc.updatedAt ? t.dashboard.activity.documentCreated : t.dashboard.activity.documentUpdated,
        doc: doc.title,
        time: formatRelativeTime(doc.updatedAt)
      }));
  }, [documents, t]);

  // Generate real notifications from recent document changes
  const notifications = useMemo(() => {
    return documents
      .filter(d => d.updatedAt && !d.isDeleted) // Filter out deleted documents
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 3)
      .map(doc => ({
        id: doc.id,
        message: doc.createdAt === doc.updatedAt
          ? `Document "${doc.title}" was created`
          : `Document "${doc.title}" was updated`,
        time: formatRelativeTime(doc.updatedAt),
        isNew: (Date.now() - new Date(doc.updatedAt).getTime()) < 3600000 // Less than 1 hour
      }));
  }, [documents]);

  // Search results calculation (excluding deleted documents)
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return documents
      .filter(doc => !doc.isDeleted) // Filter out deleted documents
      .filter(doc =>
        doc.title.toLowerCase().includes(query) ||
        doc.content?.toLowerCase().includes(query) ||
        doc.tags?.some(tag => tag.toLowerCase().includes(query))
      ).slice(0, 8);
  }, [searchQuery, documents]);

  // Handle logout with Supabase signOut
  const handleLogout = useCallback(async () => {
    setShowUserMenu(false);
    try {
      await supabase.auth.signOut();
    } catch (error) {
      logger.error('Supabase signOut error:', error);
    }
    localStorage.removeItem('auth_method');
    localStorage.removeItem('vdid_user');
    localStorage.removeItem('vspec_user');
    sessionStorage.clear();
    navigate('/');
  }, [navigate]);

  return (
    <div
      className="min-h-screen"
      style={{
        fontFamily: 'Inter, sans-serif',
        position: 'relative',
        backgroundColor: colors.background,
        color: colors.text
      }}
    >
      {/* Dot pattern background */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundImage: `url(${backgroundDots})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: isDark ? 0.15 : 0.06,
          filter: isDark ? 'grayscale(100%) brightness(1.5)' : 'grayscale(100%) brightness(0)',
          zIndex: 0,
          pointerEvents: 'none',
          maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.7) 40%, rgba(0, 0, 0, 0.3) 70%, rgba(0, 0, 0, 0) 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.7) 40%, rgba(0, 0, 0, 0.3) 70%, rgba(0, 0, 0, 0) 100%)'
        }}
      />

      {/* Lottie animation background */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          opacity: 0.6
        }}
      >
        <dotlottie-wc
          src="https://lottie.host/350b22c6-c28e-438f-9c80-cfd72fce74c4/XwVk9hAGw6.lottie"
          style={{ width: '100%', height: '100%' }}
          autoplay
          loop
        />
      </div>

      {/* Content wrapper */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <header 
          className="sticky top-0 z-50"
          style={{
            background: 'rgba(255, 255, 255, 0.72)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            borderBottom: '1px solid rgba(124, 133, 237, 0.2)'
          }}
        >
          <div className="max-w-[1280px] mx-auto" style={{
            paddingLeft: isMobile ? '16px' : '32px',
            paddingRight: isMobile ? '16px' : '32px',
            paddingTop: isMobile ? '12px' : '16px',
            paddingBottom: isMobile ? '12px' : '16px'
          }}>
            <div className="flex items-center justify-between" style={{
              flexDirection: 'row',
              gap: '12px',
              alignItems: 'flex-start',
              flexWrap: 'wrap'
            }}>
              <div className="flex items-center gap-3">
                <VspecLogoWithWordmark size={isMobile ? 36 : 48} />
                {!isMobile && (
                  <div>
                    <p
                      className="text-xs"
                      style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, color: 'var(--text-secondary, #4A4A4A)' }}
                    >
                      {t.dashboard.header.tagline}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center" style={{
                gap: isMobile ? '8px' : '12px',
                width: isMobile ? '100%' : 'auto',
                justifyContent: isMobile ? 'space-between' : 'flex-end'
              }}>
                <GlassButton
                  icon={Search}
                  variant="secondary"
                  size={isMobile ? 'sm' : 'md'}
                  title={t.dashboard.header.search}
                  onClick={() => setShowSearch(!showSearch)}
                />
                <GlassButton
                  icon={Bell}
                  variant="secondary"
                  size={isMobile ? 'sm' : 'md'}
                  title={t.dashboard.header.notifications}
                  onClick={() => setShowNotifications(!showNotifications)}
                />
                <LanguageSelector variant="compact" />
                <Link to="/settings">
                  <GlassButton icon={Settings} variant="secondary" size={isMobile ? 'sm' : 'md'} title={t.dashboard.header.settings} />
                </Link>

                {/* User Avatar with Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-gray-100/80 transition-all"
                    style={{
                      background: showUserMenu ? 'rgba(124, 133, 237, 0.1)' : 'transparent',
                      border: '1px solid transparent',
                    }}
                  >
                    {/* Avatar */}
                    <DefaultAvatar
                      user={userInfo}
                      size={isMobile ? 32 : 36}
                    />
                    {!isMobile && (
                      <>
                        <div className="text-left">
                          <p style={{
                            fontSize: '13px',
                            fontWeight: 500,
                            color: '#1F2937',
                            fontFamily: 'Inter, sans-serif',
                            lineHeight: 1.2
                          }}>
                            {getDisplayName(userInfo)}
                          </p>
                          <p style={{
                            fontSize: '11px',
                            color: '#6C63FF',
                            fontFamily: 'Inter, sans-serif'
                          }}>
                            ● {t.dashboard.userMenu.online}
                          </p>
                        </div>
                        <ChevronDown
                          className="text-gray-400"
                          style={{
                            width: 16,
                            height: 16,
                            transform: showUserMenu ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s'
                          }}
                        />
                      </>
                    )}
                  </button>

                  {/* User Dropdown Menu */}
                  {showUserMenu && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setShowUserMenu(false)}
                      />
                      <div
                        className="absolute right-0 top-full mt-2 z-50 py-2 bg-white rounded-xl shadow-xl border border-gray-100"
                        style={{ width: '220px' }}
                      >
                        {/* User Info */}
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p style={{
                            fontSize: '14px',
                            fontWeight: 600,
                            color: '#1F2937',
                            fontFamily: 'Inter, sans-serif'
                          }}>
                            {getDisplayName(userInfo)}
                          </p>
                          {userInfo?.email && (
                            <p style={{
                              fontSize: '12px',
                              color: '#6B7280',
                              fontFamily: 'Inter, sans-serif'
                            }}>
                              {userInfo.email}
                            </p>
                          )}
                          <div className="flex items-center gap-1.5 mt-1">
                            <span style={{
                              width: 8,
                              height: 8,
                              borderRadius: '50%',
                              background: '#6C63FF'
                            }} />
                            <span style={{
                              fontSize: '11px',
                              color: '#6C63FF',
                              fontFamily: 'Inter, sans-serif'
                            }}>
                              {t.dashboard.userMenu.online}
                            </span>
                          </div>
                        </div>

                        {/* Menu Items */}
                        <div className="py-1">
                          <Link
                            to="/settings"
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                          >
                            <Settings className="w-4 h-4 text-gray-400" />
                            <span style={{
                              fontSize: '13px',
                              color: '#374151',
                              fontFamily: 'Inter, sans-serif'
                            }}>
                              {t.nav.settings}
                            </span>
                          </Link>
                          <Link
                            to="/documents"
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                          >
                            <FileText className="w-4 h-4 text-gray-400" />
                            <span style={{
                              fontSize: '13px',
                              color: '#374151',
                              fontFamily: 'Inter, sans-serif'
                            }}>
                              {t.dashboard.userMenu.myDocuments}
                            </span>
                          </Link>
                        </div>

                        {/* Sign Out */}
                        <div className="border-t border-gray-100 pt-1">
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 transition-colors w-full text-left"
                          >
                            <LogOut className="w-4 h-4 text-red-500" />
                            <span style={{
                              fontSize: '13px',
                              color: '#EF4444',
                              fontFamily: 'Inter, sans-serif'
                            }}>
                              {t.dashboard.userMenu.signOut}
                            </span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {isLoading && (
              <div className="mt-3">
                <ScannerBar />
              </div>
            )}
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-[1280px] mx-auto" style={{
          paddingLeft: isMobile ? '16px' : '32px',
          paddingRight: isMobile ? '16px' : '32px'
        }}>
          {/* Search Modal */}
          {showSearch && (
            <div
              className="fixed inset-0 z-50 flex items-start justify-center pt-20"
              onClick={() => { setShowSearch(false); setSearchQuery(''); }}
            >
              <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
              <div
                className="relative w-full max-w-xl mx-4 p-4 bg-white border border-gray-200 rounded-xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-3">
                  <Search className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={t.dashboard.search.placeholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 text-sm text-gray-900 placeholder-gray-400 outline-none bg-transparent"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                    autoFocus
                  />
                  <button
                    onClick={() => { setShowSearch(false); setSearchQuery(''); }}
                    className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1 rounded bg-gray-100"
                  >
                    ESC
                  </button>
                </div>
                {searchQuery && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    {searchResults.length > 0 ? (
                      <div className="space-y-1">
                        <p className="text-xs text-gray-400 mb-2">{searchResults.length} {searchResults.length > 1 ? t.dashboard.search.results : t.dashboard.search.result}</p>
                        {searchResults.map(doc => (
                          <Link
                            key={doc.id}
                            to={`/workspace?doc=${doc.id}`}
                            onClick={() => { setShowSearch(false); setSearchQuery(''); }}
                            className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors"
                          >
                            <FileText className="w-4 h-4 text-gray-400" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-gray-900 truncate">{doc.title}</p>
                              {doc.tags && doc.tags.length > 0 && (
                                <p className="text-xs text-gray-400 truncate">{doc.tags.join(', ')}</p>
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">{t.dashboard.search.noResults} "{searchQuery}"</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div
              className="fixed inset-0 z-50"
              onClick={() => setShowNotifications(false)}
            >
              <div
                className="absolute top-16 right-4 md:right-8 w-80 p-4 bg-white border border-gray-200 rounded-xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {t.dashboard.notifications.title}
                  </h4>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-xs text-gray-500 hover:text-gray-700"
                  >
                    {t.dashboard.notifications.close}
                  </button>
                </div>
                <div className="space-y-2">
                  {notifications.length > 0 ? (
                    notifications.map((notif) => (
                      <Link
                        key={notif.id}
                        to={`/workspace?doc=${notif.id}`}
                        onClick={() => setShowNotifications(false)}
                        className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className={`w-2 h-2 mt-1.5 rounded-full ${notif.isNew ? 'bg-blue-500' : 'bg-gray-400'}`}></div>
                        <div>
                          <p className="text-sm text-gray-900">{notif.message}</p>
                          <p className="text-xs text-gray-500">{notif.time}</p>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">{t.dashboard.notifications.noNotifications}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Hero Section */}
          <section style={{
            paddingTop: isMobile ? '16px' : '32px',
            paddingBottom: isMobile ? '40px' : '96px'
          }}>
            <Link to="/workspace">
              <div
                className="group relative rounded-3xl hover:scale-[1.01] transition-all duration-700 cursor-pointer overflow-hidden"
                data-tour="create-document"
                data-onboarding="create-document"
                style={{
                  height: isMobile ? '280px' : isTablet ? '320px' : '384px',
                  padding: isMobile ? '24px' : isTablet ? '32px' : '48px',
                  background: 'linear-gradient(135deg, #F8F8F8 0%, #FFFFFF 50%, #F5F5F5 100%)',
                  boxShadow: '0 8px 40px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 12px 60px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 40px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.8)';
                }}
              >
                {/* 2.5D visual anchor */}
                <div className="absolute inset-0 pointer-events-none">
                  <div 
                    className="absolute top-1/2 right-32 w-64 h-64 rounded-full transition-all duration-1000 group-hover:scale-110"
                    style={{ 
                      background: 'radial-gradient(circle at 30% 30%, #FFFFFF 0%, #F0F0F0 40%, #E0E0E0 100%)',
                      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08), inset 0 2px 4px rgba(255, 255, 255, 0.8)',
                      transform: 'translate(0, -50%)',
                      opacity: 0.6
                    }}
                  ></div>
                  
                  <div 
                    className="absolute bottom-20 left-20 w-48 h-48 rounded-full transition-all duration-1000 group-hover:scale-110"
                    style={{ 
                      background: 'radial-gradient(circle at 40% 40%, #FFFFFF 0%, #F5F5F5 50%, #E8E8E8 100%)',
                      boxShadow: '0 15px 40px rgba(0, 0, 0, 0.05), inset 0 1px 2px rgba(255, 255, 255, 0.9)',
                      opacity: 0.5
                    }}
                  ></div>

                  <div 
                    className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full blur-3xl transition-all duration-1000 group-hover:scale-125"
                    style={{ 
                      background: 'radial-gradient(circle, rgba(124, 133, 237, 0.03) 0%, transparent 70%)'
                    }}
                  ></div>
                </div>

                {/* Content layer */}
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <div style={{
                      width: isMobile ? '48px' : '64px',
                      height: isMobile ? '48px' : '64px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'center'
                    }}
                    className="transform group-hover:scale-105 transition-transform duration-700">
                      <FileText style={{
                        width: isMobile ? '48px' : '64px',
                        height: isMobile ? '48px' : '64px'
                      }} className="text-gray-900" strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col justify-center" style={{
                    marginTop: isMobile ? '20px' : '32px',
                    marginBottom: isMobile ? '20px' : '32px'
                  }}>
                    <h2
                      className="transform group-hover:translate-x-2 transition-transform duration-700"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 800,
                        fontSize: isMobile ? '32px' : isTablet ? '48px' : '60px',
                        letterSpacing: '-0.04em',
                        lineHeight: 1.1,
                        marginBottom: isMobile ? '12px' : '20px'
                      }}
                    >
                      <span style={{ color: 'var(--text-primary)' }}>{t.dashboard.hero.create}{' '}</span>
                      <span className="transition-all duration-500" style={{ color: '#6C63FF' }}>{t.dashboard.hero.document}</span>
                    </h2>
                    <p
                      className="transform group-hover:translate-x-2 transition-transform duration-700 delay-75"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        fontSize: isMobile ? '14px' : isTablet ? '16px' : '20px',
                        color: 'var(--text-muted)',
                        lineHeight: 1.6,
                        maxWidth: isMobile ? '100%' : '512px'
                      }}
                    >
                      {t.dashboard.hero.description}
                    </p>
                  </div>

                  <div
                    className="flex items-center transition-all duration-500 group-hover:gap-5"
                    style={{
                      color: '#6C63FF',
                      gap: isMobile ? '8px' : '12px'
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 600,
                        fontSize: isMobile ? '16px' : '18px'
                      }}
                    >
                      {t.dashboard.hero.startWriting}
                    </span>
                    <ArrowRight style={{
                      width: isMobile ? '20px' : '24px',
                      height: isMobile ? '20px' : '24px'
                    }} className="transform group-hover:translate-x-2 transition-transform duration-500" strokeWidth={2.5} />
                  </div>
                </div>
              </div>
            </Link>
          </section>

          {/* Workspace - Unified Section with 2.5D styling */}
          <section className="pb-10">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <Layout className="w-6 h-6 text-gray-600" strokeWidth={1.5} />
                <h2
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 600,
                    fontSize: '20px',
                    background: 'linear-gradient(135deg, #1F2937 0%, #4B5563 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  {t.dashboard.workspace.title}
                </h2>
              </div>
              <p className="text-sm text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                {t.dashboard.workspace.subtitle}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <ActionCard
                title={t.dashboard.workspace.myDocuments.title}
                description={t.dashboard.workspace.myDocuments.description}
                icon={FolderOpen}
                badge=""
                linkText={t.dashboard.workspace.myDocuments.linkText}
                to="/documents"
                dataTour="my-documents"
                dataOnboarding="my-documents"
                colors={colors}
                isDark={isDark}
              />
              <ActionCard
                title={t.dashboard.workspace.editor.title}
                description={t.dashboard.workspace.editor.description}
                icon={PenTool}
                badge=""
                linkText={t.dashboard.workspace.editor.linkText}
                to="/workspace"
                dataTour="editor"
                colors={colors}
                isDark={isDark}
              />
              <ActionCard
                title={t.dashboard.workspace.canvas.title}
                description={t.dashboard.workspace.canvas.description}
                icon={Layout}
                badge="Pro"
                linkText={t.dashboard.workspace.canvas.linkText}
                to="/canvas"
                dataTour="canvas"
                colors={colors}
                isDark={isDark}
              />
              <ActionCard
                title={t.dashboard.workspace.templates.title}
                description={t.dashboard.workspace.templates.description}
                icon={Layers}
                badge=""
                linkText={t.dashboard.workspace.templates.linkText}
                to="/templates"
                dataTour="templates"
                colors={colors}
                isDark={isDark}
              />
            </div>
          </section>

          {/* Info Section */}
          <section style={{
            paddingBottom: isMobile ? '40px' : '96px'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : isTablet ? '1fr' : 'repeat(3, 1fr)',
              gap: isMobile ? '16px' : '32px'
            }}>
              {/* Recent Activity */}
              <div style={{
                gridColumn: isMobile ? '1' : isTablet ? '1' : '1',
                background: 'linear-gradient(145deg, #FFFFFF 0%, #FAFAFA 100%)',
                border: '1px solid rgba(229, 231, 235, 0.6)',
                borderRadius: '16px',
                padding: isMobile ? '16px' : '24px',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* Decorative gradient */}
                <div style={{
                  position: 'absolute',
                  top: -30,
                  right: -30,
                  width: 100,
                  height: 100,
                  background: 'radial-gradient(circle, rgba(107, 114, 128, 0.06) 0%, transparent 70%)',
                  pointerEvents: 'none'
                }} />
                <div className="flex items-center gap-2.5 mb-4">
                  <Clock className="w-5 h-5 text-gray-500" strokeWidth={1.8} />
                  <h3
                    className="text-sm font-semibold text-gray-900"
                    style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}
                  >
                    {t.dashboard.activity.title}
                  </h3>
                </div>
                <div className="space-y-3">
                  {recentActivity.length > 0 ? (
                    recentActivity.map((item) => (
                      <Link
                        key={item.id}
                        to={`/workspace?doc=${item.id}`}
                        className="flex items-start gap-3 pb-3 border-b border-gray-200 last:border-0 hover:bg-gray-50 rounded transition-colors cursor-pointer"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5"></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-900 font-medium truncate" style={{ fontFamily: 'Inter, sans-serif' }}>
                            {item.action}
                          </p>
                          <p className="text-xs text-gray-500 truncate" style={{ fontFamily: 'Inter, sans-serif' }}>
                            {item.doc}
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                            {item.time}
                          </p>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <SectionEmptyStateIllustrated
                      type="unresolved"
                      context="activity"
                    />
                  )}
                </div>
                <Link
                  to="/documents"
                  className="mt-4 text-xs text-gray-600 hover:text-gray-900 font-medium flex items-center gap-1 transition-colors cursor-pointer"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {t.dashboard.activity.viewAll}
                  <ArrowRight className="w-3 h-3" strokeWidth={2} />
                </Link>
              </div>

              {/* System Stats */}
              <div style={{
                gridColumn: isMobile ? '1' : isTablet ? '1' : 'span 2',
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
                gap: isMobile ? '12px' : '16px'
              }}>
                {stats.map((stat, index) => (
                  <StatCard key={index} stat={stat} isMobile={isMobile} colors={colors} isDark={isDark} />
                ))}
              </div>
            </div>
          </section>

          {/* AI Tools Preview - Simplified with 2.5D styling */}
          <section
            style={{
              paddingBottom: isMobile ? '64px' : '128px'
            }}
          >
            <div style={{
              marginBottom: isMobile ? '24px' : '48px'
            }}>
              <div className="flex items-center gap-3 mb-3">
                <Brain className="w-7 h-7 text-[#6C63FF]" strokeWidth={1.5} />
                <h2
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 700,
                    fontSize: isMobile ? '24px' : isTablet ? '28px' : '30px',
                    letterSpacing: '-0.02em',
                    background: 'linear-gradient(135deg, #1F2937 0%, #4B5563 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  {t.dashboard.aiTools.title}
                </h2>
              </div>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: isMobile ? '14px' : '16px',
                  color: '#6B7280'
                }}
              >
                {t.dashboard.aiTools.subtitle}
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
              gap: isMobile ? '16px' : '24px'
            }}>
              {/* Structure Analysis - 2.5D OS style */}
              <Suspense fallback={<ComponentLoader />}>
                <div className="group rounded-2xl transition-all duration-500"
                  style={{
                    padding: isMobile ? '20px' : '32px',
                    minHeight: isMobile ? '300px' : '400px',
                    background: 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
                    border: '1px solid rgba(229, 231, 235, 0.6)',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                  {/* Decorative gradient */}
                  <div style={{
                    position: 'absolute',
                    top: -40,
                    left: -40,
                    width: 120,
                    height: 120,
                    background: 'radial-gradient(circle, rgba(124, 133, 237, 0.06) 0%, transparent 70%)',
                    pointerEvents: 'none'
                  }} />
                  <StructureAnalysisDemo />
                </div>
              </Suspense>

              {/* AI Proofreading - 2.5D OS style */}
              <Suspense fallback={<ComponentLoader />}>
                <div className="group rounded-2xl transition-all duration-500"
                  style={{
                    padding: isMobile ? '20px' : '32px',
                    minHeight: isMobile ? '300px' : '400px',
                    background: 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
                    border: '1px solid rgba(229, 231, 235, 0.6)',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                  {/* Decorative gradient */}
                  <div style={{
                    position: 'absolute',
                    top: -40,
                    right: -40,
                    width: 120,
                    height: 120,
                    background: 'radial-gradient(circle, rgba(16, 185, 129, 0.06) 0%, transparent 70%)',
                    pointerEvents: 'none'
                  }} />
                  <AIProofreadingDemo />
                </div>
              </Suspense>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="py-12 border-t border-gray-100 bg-gray-50">
          <div className="max-w-[1280px] mx-auto px-8">
            <p 
              className="text-xs text-gray-400 text-center"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
            >
              VSPEC is part of Velon.one ecosystem • Technical support by VelonLabs • © 2025 Velon Group LLC
            </p>
          </div>
        </footer>
      </div>

      {/* Spotlight Tour - Element-targeting guided tour for Dashboard */}
      <Suspense fallback={null}>
        <SpotlightTour
          storageKey="vspec_dashboard_tour_complete"
          steps={[
            {
              target: '[data-tour="create-document"]',
              title: t.dashboard.tour.createDocument.title,
              description: t.dashboard.tour.createDocument.description,
              position: 'bottom'
            },
            {
              target: '[data-tour="my-documents"]',
              title: t.dashboard.tour.myDocuments.title,
              description: t.dashboard.tour.myDocuments.description,
              position: 'bottom'
            },
            {
              target: '[data-tour="editor"]',
              title: t.dashboard.tour.editor.title,
              description: t.dashboard.tour.editor.description,
              position: 'bottom'
            },
            {
              target: '[data-tour="templates"]',
              title: t.dashboard.tour.templates.title,
              description: t.dashboard.tour.templates.description,
              position: 'bottom'
            },
            {
              target: '[data-tour="canvas"]',
              title: t.dashboard.tour.canvas.title,
              description: t.dashboard.tour.canvas.description,
              position: 'bottom'
            },
          ]}
        />
      </Suspense>

    </div>
  );
}
