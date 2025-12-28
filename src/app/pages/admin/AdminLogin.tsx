/**
 * AdminLogin - Simple password-only admin authentication
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Eye, EyeOff, Loader2 } from 'lucide-react';
import VspecLogo from '../../components/VspecLogo';

// Admin password from environment variable
// Set VITE_ADMIN_PASSWORD in your .env file
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || '';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // Check if admin password is configured
    if (!ADMIN_PASSWORD) {
      setError('Admin password not configured. Set VITE_ADMIN_PASSWORD in environment.');
      setIsLoading(false);
      return;
    }

    // Simulate a brief delay for security
    await new Promise(resolve => setTimeout(resolve, 500));

    if (password === ADMIN_PASSWORD) {
      // Store admin session
      sessionStorage.setItem('vspec_admin_authenticated', 'true');
      sessionStorage.setItem('vspec_admin_auth_time', Date.now().toString());
      navigate('/admin');
    } else {
      setError('Incorrect password');
      setPassword('');
    }

    setIsLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      padding: '20px',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '40px',
      }}>
        {/* Logo */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: '32px',
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #7C85ED 0%, #6366F1 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            boxShadow: '0 8px 32px rgba(124, 133, 237, 0.3)',
          }}>
            <Shield size={32} color="white" />
          </div>
          <h1 style={{
            fontSize: '24px',
            fontWeight: 700,
            color: 'white',
            marginBottom: '8px',
            fontFamily: 'var(--font-sans)',
          }}>
            Admin Access
          </h1>
          <p style={{
            fontSize: '14px',
            color: 'rgba(255, 255, 255, 0.6)',
            fontFamily: 'var(--font-sans)',
          }}>
            Enter password to continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '24px' }}>
            <div style={{
              position: 'relative',
            }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Admin Password"
                autoFocus
                style={{
                  width: '100%',
                  padding: '16px 48px 16px 16px',
                  borderRadius: '12px',
                  border: error ? '2px solid #EF4444' : '2px solid rgba(255, 255, 255, 0.1)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  color: 'white',
                  fontSize: '16px',
                  fontFamily: 'var(--font-sans)',
                  outline: 'none',
                  transition: 'all 0.2s ease',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#7C85ED';
                  e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = error ? '#EF4444' : 'rgba(255, 255, 255, 0.1)';
                  e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'rgba(255, 255, 255, 0.5)',
                  padding: '4px',
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {error && (
              <p style={{
                marginTop: '8px',
                fontSize: '14px',
                color: '#EF4444',
                fontFamily: 'var(--font-sans)',
              }}>
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading || !password}
            style={{
              width: '100%',
              padding: '16px',
              borderRadius: '12px',
              border: 'none',
              background: 'linear-gradient(135deg, #7C85ED 0%, #6366F1 100%)',
              color: 'white',
              fontSize: '16px',
              fontWeight: 600,
              fontFamily: 'var(--font-sans)',
              cursor: isLoading || !password ? 'not-allowed' : 'pointer',
              opacity: isLoading || !password ? 0.7 : 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
              boxShadow: '0 4px 16px rgba(124, 133, 237, 0.3)',
            }}
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Verifying...
              </>
            ) : (
              'Enter Admin'
            )}
          </button>
        </form>

        {/* Back link */}
        <div style={{
          marginTop: '24px',
          textAlign: 'center',
        }}>
          <button
            onClick={() => navigate('/')}
            style={{
              background: 'none',
              border: 'none',
              color: 'rgba(255, 255, 255, 0.5)',
              fontSize: '14px',
              fontFamily: 'var(--font-sans)',
              cursor: 'pointer',
            }}
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper function to check if admin is authenticated
export function isAdminAuthenticated(): boolean {
  const authenticated = sessionStorage.getItem('vspec_admin_authenticated');
  const authTime = sessionStorage.getItem('vspec_admin_auth_time');

  if (!authenticated || !authTime) {
    return false;
  }

  // Session expires after 4 hours
  const fourHours = 4 * 60 * 60 * 1000;
  if (Date.now() - parseInt(authTime) > fourHours) {
    sessionStorage.removeItem('vspec_admin_authenticated');
    sessionStorage.removeItem('vspec_admin_auth_time');
    return false;
  }

  return true;
}

// Helper function to logout admin
export function logoutAdmin(): void {
  sessionStorage.removeItem('vspec_admin_authenticated');
  sessionStorage.removeItem('vspec_admin_auth_time');
}
