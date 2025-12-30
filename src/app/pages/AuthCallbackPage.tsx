import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import VspecLogo from '../components/VspecLogo';
import { supabase } from '../../lib/supabase';
import { getOrCreateUserId } from '../../lib/user-id';
import { trackUserLogin } from '../../lib/admin-api';

export default function AuthCallbackPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        if (!supabase) {
          throw new Error('Authentication service is not available');
        }

        // Get the session from URL hash (Supabase OAuth callback)
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          throw error;
        }

        if (data.session) {
          // Store auth method
          const provider = data.session.user?.app_metadata?.provider;
          if (provider) {
            localStorage.setItem('auth_method', provider);
          }

          // Generate user ID for admin tracking
          const userId = getOrCreateUserId();

          // Save user profile for Dashboard display
          const user = data.session.user;
          if (user) {
            const metadata = user.user_metadata || {};
            const username = metadata.full_name ||
                            metadata.name ||
                            metadata.preferred_username ||
                            user.email?.split('@')[0] ||
                            'User';
            localStorage.setItem('vspec_user_profile', JSON.stringify({
              username,
              email: user.email || '',
              avatar: metadata.avatar_url || metadata.picture || null,
              vid: userId.slice(0, 8).toUpperCase()
            }));
          }

          // Track login for admin analytics
          trackUserLogin(userId, { authMethod: provider || 'oauth' });

          setStatus('success');

          // Redirect to dashboard after a short delay
          setTimeout(() => {
            navigate('/dashboard', { replace: true });
          }, 1500);
        } else {
          // No session found, might be an error or expired
          throw new Error('No session found. Please try logging in again.');
        }
      } catch (err) {
        setStatus('error');
        setErrorMessage(err instanceof Error ? err.message : 'Authentication failed');
      }
    };

    handleAuthCallback();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center" style={{
      background: '#FAFAFA'
    }}>
      <div className="text-center" style={{ maxWidth: '400px', padding: '24px' }}>
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <VspecLogo size={40} variant="color" />
          <span style={{
            fontSize: '24px',
            fontFamily: "var(--font-logo, 'Geist'), 'Space Grotesk', sans-serif",
            fontWeight: 700,
            color: 'var(--text-primary)'
          }}>
            VSPEC
          </span>
        </div>

        {status === 'loading' && (
          <>
            <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full" style={{
              background: 'rgba(124, 133, 237, 0.1)'
            }}>
              <Loader2 className="w-8 h-8 animate-spin" style={{ color: '#7C85ED' }} />
            </div>
            <h1 style={{
              fontSize: '24px',
              fontWeight: 600,
              marginBottom: '12px',
              color: 'var(--text-primary)'
            }}>
              Completing sign in...
            </h1>
            <p style={{
              fontSize: '15px',
              color: 'var(--text-secondary)'
            }}>
              Please wait while we verify your credentials.
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full" style={{
              background: 'rgba(34, 197, 94, 0.1)'
            }}>
              <CheckCircle className="w-8 h-8" style={{ color: '#22C55E' }} />
            </div>
            <h1 style={{
              fontSize: '24px',
              fontWeight: 600,
              marginBottom: '12px',
              color: 'var(--text-primary)'
            }}>
              Sign in successful!
            </h1>
            <p style={{
              fontSize: '15px',
              color: 'var(--text-secondary)'
            }}>
              Redirecting you to your dashboard...
            </p>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full" style={{
              background: 'rgba(239, 68, 68, 0.1)'
            }}>
              <XCircle className="w-8 h-8" style={{ color: '#DC2626' }} />
            </div>
            <h1 style={{
              fontSize: '24px',
              fontWeight: 600,
              marginBottom: '12px',
              color: 'var(--text-primary)'
            }}>
              Sign in failed
            </h1>
            <p style={{
              fontSize: '15px',
              color: 'var(--text-secondary)',
              marginBottom: '24px'
            }}>
              {errorMessage || 'An error occurred during sign in.'}
            </p>
            <button
              onClick={() => navigate('/login')}
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg transition-colors"
              style={{
                background: '#7C85ED',
                color: '#FFFFFF',
                fontSize: '15px',
                fontWeight: 500
              }}
            >
              Back to login
            </button>
          </>
        )}
      </div>
    </div>
  );
}
