import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { logger } from '../../lib/logger';
import { getOrCreateUserId } from '../../lib/user-id';

/**
 * VDID OAuth 2.0 Callback Processing Page
 * 
 * Processing Flow:
 * 1. Validate state parameter to prevent CSRF
 * 2. Exchange authorization code for Access Token (server-side)
 * 3. Get user information
 * 4. Create or update local user
 * 5. Redirect to Dashboard
 */
export default function VDIDCallbackPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const processCallback = async () => {
      try {
        const code = searchParams.get('code');
        const state = searchParams.get('state');
        const error = searchParams.get('error');

        // Check authorization error
        if (error) {
          setStatus('error');
          setErrorMessage(`Authorization failed: ${error}`);
          return;
        }

        // Validate required parameters
        if (!code || !state) {
          setStatus('error');
          setErrorMessage('Missing required parameters');
          return;
        }

        // Validate state to prevent CSRF
        const savedState = sessionStorage.getItem('vdid_oauth_state');
        if (state !== savedState) {
          setStatus('error');
          setErrorMessage('Invalid state parameter - possible CSRF attack');
          return;
        }

        // Clear used state
        sessionStorage.removeItem('vdid_oauth_state');

        // ============================================================
        // ⚠️ SECURITY WARNING - DEMO ONLY CODE
        // ============================================================
        // In production, Token exchange MUST be done server-side!
        // Client-side token exchange exposes your client_secret.
        //
        // Production implementation should:
        // 1. Send the authorization code to your backend
        // 2. Backend exchanges code for tokens using client_secret
        // 3. Backend creates session and returns user data
        //
        // Example production flow:
        // const response = await fetch('/api/auth/vdid/callback', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ code, state })
        // });
        // ============================================================

        // Demo: Simulate server-side Token exchange process
        logger.debug('Authorization code received:', code);
        logger.debug('State verified successfully');
        logger.warn('⚠️ DEMO MODE: Token exchange should be server-side in production');

        // Generate user ID for admin tracking
        const userId = getOrCreateUserId();

        // Simulate getting user info
        const mockVDIDUser = {
          sub: '1',
          vid: 'VID-DEMO-2024-0001',
          did: 'did:vdid:base:abc123def456789',
          display_name: 'Demo User',
          avatar: null,
          email: 'demo@vdid.io',
          email_verified: true,
          wallet_address: '0x1234567890abcdef1234567890abcdef12345678',
          wallet_verified: true,
          vscore: {
            total: 250,
            level: 'Trusted',
            trust: 100,
            activity: 50,
            verification: 100
          },
          created_at: new Date().toISOString(),
          userId: userId
        };

        // Store user info locally
        localStorage.setItem('vdid_user', JSON.stringify(mockVDIDUser));
        localStorage.setItem('auth_method', 'vdid');

        logger.info('VDID Login Success:', {
          vid: mockVDIDUser.vid,
          did: mockVDIDUser.did,
          vscore: mockVDIDUser.vscore?.total,
          level: mockVDIDUser.vscore?.level
        });

        setStatus('success');

        // Delayed redirect to show success status
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);

      } catch (err) {
        logger.error('VDID callback processing error:', err);
        setStatus('error');
        setErrorMessage(err instanceof Error ? err.message : 'Unknown error occurred');
      }
    };

    processCallback();
  }, [searchParams, navigate]);

  return (
    <div 
      className="min-h-screen flex items-center justify-center px-6"
      style={{
        background: '#FAFAFA',
        fontFamily: 'Inter, sans-serif'
      }}
    >
      <div 
        className="max-w-md w-full text-center p-8"
        style={{
          background: '#FFFFFF',
          borderRadius: '20px',
          border: '1px solid #E5E5E5',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
        }}
      >
        {status === 'loading' && (
          <>
            <div 
              className="mx-auto mb-6"
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Loader2 
                className="animate-spin" 
                style={{ 
                  width: '32px', 
                  height: '32px',
                  color: '#667eea'
                }} 
              />
            </div>
            <h2 style={{
              fontSize: '20px',
              fontWeight: 600,
              marginBottom: '12px',
              color: 'var(--text-primary)'
            }}>
              Verifying VDID Identity
            </h2>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              lineHeight: '1.6'
            }}>
              Please wait while we verify your decentralized identity and V-Score reputation...
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <div 
              className="mx-auto mb-6"
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <CheckCircle 
                style={{ 
                  width: '32px', 
                  height: '32px',
                  color: '#FFFFFF'
                }} 
              />
            </div>
            <h2 style={{
              fontSize: '20px',
              fontWeight: 600,
              marginBottom: '12px',
              color: 'var(--text-primary)'
            }}>
              Authentication Successful
            </h2>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              lineHeight: '1.6'
            }}>
              Your VDID identity has been verified. Redirecting to dashboard...
            </p>
          </>
        )}

        {status === 'error' && (
          <>
            <div 
              className="mx-auto mb-6"
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <AlertCircle 
                style={{ 
                  width: '32px', 
                  height: '32px',
                  color: '#FFFFFF'
                }} 
              />
            </div>
            <h2 style={{
              fontSize: '20px',
              fontWeight: 600,
              marginBottom: '12px',
              color: 'var(--text-primary)'
            }}>
              Authentication Failed
            </h2>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              lineHeight: '1.6',
              marginBottom: '24px'
            }}>
              {errorMessage}
            </p>
            <button
              onClick={() => navigate('/login')}
              style={{
                width: '100%',
                padding: '12px',
                background: '#7C85ED',
                color: '#FFFFFF',
                fontSize: '15px',
                fontWeight: 500,
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#6366D9';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#7C85ED';
              }}
            >
              Return to Login
            </button>
          </>
        )}
      </div>
    </div>
  );
}
