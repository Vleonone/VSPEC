/**
 * AppEntry - PWA splash screen with minimal logo animation
 * Redirects based on auth status after loading
 * For PWA standalone mode: skips landing page, goes directly to login/dashboard
 */

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VspecLogo from '../components/VspecLogo';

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
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const checkAuthAndRedirect = () => {
      const vdidUser = localStorage.getItem('vdid_user');
      const authMethod = localStorage.getItem('auth_method');
      const isStandalone = isPWAStandalone();

      // Store standalone state for UI adjustments
      if (isStandalone) {
        localStorage.setItem('vspec_pwa_mode', 'standalone');
      }

      // Brief splash then redirect
      const splashDuration = isStandalone ? 400 : 600;

      setTimeout(() => {
        setShowSplash(false);
        if (vdidUser || authMethod) {
          navigate('/dashboard', { replace: true });
        } else {
          navigate('/login', { replace: true });
        }
      }, splashDuration);
    };

    checkAuthAndRedirect();
  }, [navigate]);

  return (
    <div
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(180deg, #0A0A0A 0%, #0F0F12 50%, #0A0A0A 100%)',
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <div className="logo-pulse">
        <VspecLogo size={120} variant="accent" />
      </div>

      {/* App name below logo for native feel */}
      <div
        style={{
          marginTop: '24px',
          fontSize: '18px',
          fontWeight: 700,
          color: '#7C85ED',
          letterSpacing: '0.1em',
          opacity: showSplash ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      >
        VSPEC
      </div>

      <style>{`
        .logo-pulse {
          animation: logoPulse 1.5s ease-in-out infinite;
        }
        @keyframes logoPulse {
          0%, 100% { opacity: 0.9; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
}
