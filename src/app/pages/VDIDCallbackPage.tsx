import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { logger } from '../../lib/logger';
import {
  validateOAuthState,
  exchangeCodeForToken,
  getUserInfo,
  storeVDIDUser,
  storeVDIDToken,
  VDIDUser
} from '../../lib/vdid';
import { trackUserLogin } from '../../lib/admin-api';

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
        if (!validateOAuthState(state)) {
          setStatus('error');
          setErrorMessage('Invalid state parameter - possible CSRF attack');
          return;
        }

        logger.debug('Authorization code received, state verified');

        // Exchange authorization code for access token
        // This goes through our server proxy at /api/vdid/token
        // to protect the client_secret
        let accessToken: string;
        try {
          const tokenResponse = await exchangeCodeForToken(code);
          accessToken = tokenResponse.access_token;
          logger.debug('Token exchange successful');
        } catch (tokenError) {
          logger.error('Token exchange failed:', tokenError);
          setStatus('error');
          setErrorMessage('Failed to exchange authorization code. Please try again.');
          return;
        }

        // Get user info from VDID
        let vdidUser: VDIDUser;
        try {
          vdidUser = await getUserInfo(accessToken);
          logger.debug('User info retrieved:', { vid: vdidUser.vid });
        } catch (userError) {
          logger.error('Failed to get user info:', userError);
          setStatus('error');
          setErrorMessage('Failed to retrieve user information. Please try again.');
          return;
        }

        // Store VDID user data and access token
        storeVDIDToken(accessToken);
        storeVDIDUser(vdidUser);

        // Track login for admin analytics
        trackUserLogin(vdidUser.sub || vdidUser.vid, { authMethod: 'vdid' });

        logger.info('VDID Login Success:', {
          vid: vdidUser.vid,
          did: vdidUser.did,
          vscore: vdidUser.vscore?.total,
          level: vdidUser.vscore?.level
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
                background: '#6C63FF',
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
                e.currentTarget.style.background = '#6C63FF';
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
