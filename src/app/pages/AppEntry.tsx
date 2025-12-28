/**
 * AppEntry - PWA splash screen with minimal logo animation
 * Redirects based on auth status after loading
 */

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import VspecLogo from '../components/VspecLogo';

export default function AppEntry() {
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuthAndRedirect = () => {
      const vdidUser = localStorage.getItem('vdid_user');
      const authMethod = localStorage.getItem('auth_method');

      // Brief splash then redirect
      setTimeout(() => {
        if (vdidUser || authMethod) {
          navigate('/dashboard', { replace: true });
        } else {
          navigate('/login', { replace: true });
        }
      }, 600);
    };

    checkAuthAndRedirect();
  }, [navigate]);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(180deg, #0A0A0A 0%, #0F0F12 50%, #0A0A0A 100%)'
      }}
    >
      <div className="logo-pulse">
        <VspecLogo size={120} variant="accent" />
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
