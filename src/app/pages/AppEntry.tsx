/**
 * AppEntry - PWA entry point
 * PWA standalone mode: immediate redirect without splash animation
 * Browser mode: brief splash then redirect
 */

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Check if running as PWA standalone (installed app)
export function isPWAStandalone(): boolean {
  // Check display-mode media query
  if (window.matchMedia('(display-mode: standalone)').matches) {
    return true;
  }
  // iOS Safari standalone mode
  if ((window.navigator as unknown as { standalone?: boolean }).standalone === true) {
    return true;
  }
  // TWA (Trusted Web Activity) on Android
  if (document.referrer.includes('android-app://')) {
    return true;
  }
  return false;
}

export default function AppEntry() {
  const navigate = useNavigate();
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    const checkAuthAndRedirect = () => {
      const vdidUser = localStorage.getItem('vdid_user');
      const authMethod = localStorage.getItem('auth_method');
      const isStandalone = isPWAStandalone();

      // Store standalone state for UI adjustments
      if (isStandalone) {
        localStorage.setItem('vspec_pwa_mode', 'standalone');
      }

      // PWA mode: skip animation, redirect immediately
      if (isStandalone) {
        if (vdidUser || authMethod) {
          navigate('/dashboard', { replace: true });
        } else {
          navigate('/login', { replace: true });
        }
        return;
      }

      // Non-PWA: show brief splash
      setShowSplash(true);
      setTimeout(() => {
        setShowSplash(false);
        if (vdidUser || authMethod) {
          navigate('/dashboard', { replace: true });
        } else {
          navigate('/login', { replace: true });
        }
      }, 600);
    };

    checkAuthAndRedirect();
  }, [navigate]);

  // PWA mode: render nothing (immediate redirect)
  if (!showSplash) {
    return null;
  }

  // Non-PWA mode: simple loading screen
  return (
    <div
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-bg-base, #E0E5EC)',
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {/* Simple loading spinner */}
      <div
        style={{
          width: '40px',
          height: '40px',
          border: '3px solid #E5E7EB',
          borderTopColor: '#7C85ED',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
