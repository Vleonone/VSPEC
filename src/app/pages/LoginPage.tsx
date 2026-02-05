import { Separator } from '../components/ui/separator';
import { useNavigate, Link } from 'react-router-dom';
import VspecLogo from '../components/VspecLogo';
import { VDIDAuthButton } from '../components/VDIDAuth';
import type { VDIDAuthResult } from '../components/VDIDAuth';
import { useState, useEffect } from 'react';
import { ArrowLeft, Github, Shield, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { supabase } from '../../lib/supabase';
import { getOrCreateUserId } from '../../lib/user-id';
import { trackUserLogin } from '../../lib/admin-api';
import OAuthConfirmModal from '../components/OAuthConfirmModal';
import { useTranslation } from '../stores/i18nStore';
import LanguageSelector from '../components/LanguageSelector';

export default function LoginPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [vdidAuthSuccess, setVdidAuthSuccess] = useState<VDIDAuthResult | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [oauthLoading, setOauthLoading] = useState<'github' | 'google' | null>(null);
  const [oauthModal, setOauthModal] = useState<{ isOpen: boolean; provider: 'google' | 'github' }>({
    isOpen: false,
    provider: 'google',
  });

  // Check if user is already logged in
  useEffect(() => {
    const checkAuth = async () => {
      const vdidUser = localStorage.getItem('vdid_user');
      const authMethod = localStorage.getItem('auth_method');

      // Check Supabase session
      if (supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          navigate('/dashboard', { replace: true });
          return;
        }
      }

      if (vdidUser || authMethod) {
        navigate('/dashboard', { replace: true });
      }
    };
    checkAuth();
  }, [navigate]);

  // Email validation
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Show OAuth confirmation modal
  const showOAuthModal = (provider: 'github' | 'google') => {
    setOauthModal({ isOpen: true, provider });
  };

  // Handle OAuth confirmation
  const handleOAuthConfirm = async () => {
    if (!supabase) {
      setError('Authentication service is not available. Please try again later.');
      setOauthModal({ ...oauthModal, isOpen: false });
      return;
    }

    const provider = oauthModal.provider;
    setOauthLoading(provider);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      });

      if (error) throw error;
    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to sign in with ${provider}`);
      setOauthLoading(null);
    }
  };

  // Handle email/password login
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate email format
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    // Validate password
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!supabase) {
      setError('Authentication service is not available. Please try again later.');
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      if (data.session) {
        localStorage.setItem('auth_method', 'email');
        const userId = getOrCreateUserId(); // Generate user ID for admin tracking

        // Save user profile for Dashboard display
        const user = data.user;
        if (user) {
          const username = user.user_metadata?.username ||
            user.user_metadata?.full_name ||
            user.email?.split('@')[0] ||
            'User';
          localStorage.setItem('vspec_user_profile', JSON.stringify({
            username,
            email: user.email || email,
            avatar: user.user_metadata?.avatar_url || null,
            vid: userId.slice(0, 8).toUpperCase()
          }));
        }

        // Track login for admin analytics
        trackUserLogin(userId, { authMethod: 'email' });

        navigate('/dashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVDIDAuthSuccess = (result: VDIDAuthResult) => {
    setVdidAuthSuccess(result);

    // Save VDID user data to localStorage
    if (result.did && result.address) {
      localStorage.setItem('vdid_user', JSON.stringify({
        did: result.did,
        address: result.address,
        vid: result.address.slice(0, 8).toUpperCase()
      }));
      localStorage.setItem('auth_method', 'vdid');
    }

    // Redirect to dashboard
    setTimeout(() => {
      navigate('/dashboard?vdid_auth=true');
    }, 1500);
  };

  return (
    <div className="min-h-screen py-8 sm:py-12" style={{
      background: '#FAFAFA',
      color: 'var(--text-primary)',
      paddingLeft: 'clamp(16px, 4vw, 48px)',
      paddingRight: 'clamp(16px, 4vw, 48px)',
      overflowX: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        width: '100%',
      }}>
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-8 group transition-all duration-200 hover:opacity-70"
          style={{
            fontSize: '14px',
            fontWeight: 500,
            color: 'var(--text-muted)'
          }}
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 duration-200" />
          <span>{t.common.back}</span>
        </Link>

        <div className="grid gap-12 items-center" style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))'
        }}>
          {/* Left: Content */}
          <div>
            <div className="inline-flex items-center gap-3 mb-8 group transition-all duration-200">
              <div className="transition-transform group-hover:scale-105 duration-200">
                <VspecLogo size={40} variant="color" />
              </div>
              <span style={{
                fontSize: '24px',
                fontFamily: "var(--font-logo, 'Geist'), 'Space Grotesk', sans-serif",
                fontWeight: 700,
                color: 'var(--text-primary)',
                pointerEvents: 'none'
              }}>
                VSPEC
              </span>
            </div>

            {/* Title - Neutral, no "Welcome" */}
            <h1 style={{
              fontSize: 'clamp(32px, 6vw, 48px)',
              fontWeight: 700,
              lineHeight: '1.1',
              marginBottom: '24px',
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)'
            }}>
              {t.auth.signInTitle}
            </h1>

            {/* Description - Factual */}
            <p style={{
              fontSize: '18px',
              fontWeight: 400,
              lineHeight: '1.6',
              color: 'var(--text-secondary)',
              marginBottom: '48px',
              maxWidth: '480px'
            }}>
              {t.auth.signInDesc}
            </p>

            {/* Features - Neutral facts */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#7C85ED',
                  marginTop: '8px',
                  flexShrink: 0
                }} />
                <p style={{
                  fontSize: '15px',
                  color: 'var(--text-muted)',
                  lineHeight: '1.6'
                }}>
                  {t.auth.endToEndEncryption}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#D4D4D4',
                  marginTop: '8px',
                  flexShrink: 0
                }} />
                <p style={{
                  fontSize: '15px',
                  color: 'var(--text-muted)',
                  lineHeight: '1.6'
                }}>
                  {t.auth.crossDeviceSync}
                </p>
              </div>
            </div>

            {/* Language Selector */}
            <div style={{ marginTop: '24px' }}>
              <LanguageSelector variant="minimal" />
            </div>
          </div>

          {/* Right: Login Forms */}
          <div>

            {/* VDID Decentralized Identity */}
            <div style={{ marginBottom: '20px' }}>
              <VDIDAuthButton
                variant="primary"
                isSignup={false}
                onAuthSuccess={handleVDIDAuthSuccess}
              />

              {vdidAuthSuccess && (
                <div
                  style={{
                    marginTop: '12px',
                    padding: '12px 16px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Shield className="w-4 h-4" style={{ color: '#10B981' }} />
                  <span style={{ fontSize: '14px', color: '#059669' }}>
                    {t.auth.connected} {t.auth.redirecting}
                  </span>
                </div>
              )}
            </div>

            <div className="relative mb-6">
              <Separator />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3"
                style={{
                  background: '#FAFAFA',
                  fontSize: '13px',
                  color: 'var(--text-muted)'
                }}
              >
                {t.auth.orContinueWith}
              </span>
            </div>

            {/* OAuth - Matte Gray Glass */}
            <div
              className="relative overflow-hidden"
              style={{
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(229, 229, 229, 0.6)',
                borderRadius: '16px',
                padding: 'clamp(16px, 4vw, 24px)',
                marginBottom: '24px',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.8)'
              }}
            >
              {/* Subtle top reflection */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4) 50%, transparent)',
                  pointerEvents: 'none'
                }}
              />

              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => showOAuthModal('github')}
                  disabled={oauthLoading !== null}
                  aria-label="Sign in with GitHub"
                  style={{
                    fontSize: '15px',
                    fontWeight: 500,
                    height: '48px',
                    minHeight: '48px',
                    borderColor: '#E0E0E0',
                    background: 'rgba(255, 255, 255, 0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  {oauthLoading === 'github' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Github className="w-5 h-5" />
                  )}
                  <span>{oauthLoading === 'github' ? 'Connecting...' : 'Continue with GitHub'}</span>
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => showOAuthModal('google')}
                  disabled={oauthLoading !== null}
                  aria-label="Sign in with Google"
                  style={{
                    fontSize: '15px',
                    fontWeight: 500,
                    height: '48px',
                    minHeight: '48px',
                    borderColor: '#E0E0E0',
                    background: 'rgba(255, 255, 255, 0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  {oauthLoading === 'google' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                  )}
                  <span>{oauthLoading === 'google' ? 'Connecting...' : 'Continue with Google'}</span>
                </Button>
              </div>

              {/* Error message */}
              {error && (
                <div className="mt-3 p-3 rounded-lg" style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.2)'
                }}>
                  <p style={{ fontSize: '13px', color: '#DC2626' }}>{error}</p>
                </div>
              )}
            </div>

            <div className="relative mb-6">
              <Separator />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3"
                style={{
                  background: '#FAFAFA',
                  fontSize: '13px',
                  color: 'var(--text-muted)'
                }}
              >
                {t.auth.orUseEmail}
              </span>
            </div>

            {/* Email/Password Form - Matte Gray Glass */}
            <div
              className="relative overflow-hidden"
              style={{
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(229, 229, 229, 0.6)',
                borderRadius: '16px',
                padding: 'clamp(16px, 4vw, 24px)',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.8)'
              }}
            >
              {/* Subtle top reflection */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4) 50%, transparent)',
                  pointerEvents: 'none'
                }}
              />

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="email" style={{
                    fontSize: '14px',
                    fontWeight: 500,
                    color: 'var(--text-primary)'
                  }}>
                    {t.auth.email}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    className="mt-1"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    aria-describedby={error ? 'login-error' : undefined}
                    autoComplete="email"
                    style={{
                      fontSize: '15px',
                      height: '44px'
                    }}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <Label htmlFor="password" style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: 'var(--text-primary)'
                    }}>
                      {t.auth.password}
                    </Label>
                    <Link
                      to="/forgot-password"
                      className="hover:opacity-80 transition-opacity"
                      style={{
                        fontSize: '13px',
                        color: '#7C85ED'
                      }}
                    >
                      {t.auth.forgotPassword}
                    </Link>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    minLength={6}
                    autoComplete="current-password"
                    style={{
                      fontSize: '15px',
                      height: '44px'
                    }}
                  />
                </div>

                {/* Form error message */}
                {error && (
                  <div id="login-error" className="p-3 rounded-lg" style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.2)'
                  }}>
                    <p style={{ fontSize: '13px', color: '#DC2626' }}>{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full"
                  variant="outline"
                  disabled={isLoading}
                  style={{
                    fontSize: '15px',
                    fontWeight: 500,
                    height: '44px',
                    borderColor: '#E0E0E0',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isLoading) {
                      e.currentTarget.style.borderColor = '#7C85ED';
                      e.currentTarget.style.color = '#7C85ED';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#E0E0E0';
                    e.currentTarget.style.color = '';
                  }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {t.auth.signingIn}
                    </>
                  ) : (
                    t.auth.signIn
                  )}
                </Button>
              </form>
            </div>

            {/* Bottom links */}
            <p className="text-center mt-6" style={{
              fontSize: '14px',
              color: 'var(--text-muted)'
            }}>
              {t.auth.noAccount}{' '}
              <Link
                to="/signup"
                className="hover:opacity-80 transition-opacity"
                style={{
                  color: '#7C85ED',
                  fontWeight: 500
                }}
              >
                {t.auth.createAccount}
              </Link>
            </p>

            <p className="text-center mt-4" style={{
              fontSize: '12px',
              color: '#999999'
            }}>
              {t.auth.termsAgree}{' '}
              <Link to="/terms" className="hover:opacity-80 transition-opacity" style={{ color: '#7C85ED' }}>
                {t.footer.terms}
              </Link>
              {' '}{t.auth.and}{' '}
              <Link to="/privacy" className="hover:opacity-80 transition-opacity" style={{ color: '#7C85ED' }}>
                {t.footer.privacy}
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo & Copyright */}
            <div className="flex items-center gap-3">
              <VspecLogo size={24} variant="color" disableClick />
              <span style={{ fontSize: '13px', color: '#999999' }}>
                {t.footer.copyright}
              </span>
            </div>

            {/* Links */}
            <nav className="flex flex-wrap items-center justify-center gap-6">
              <Link to="/docs" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                {t.footer.documentation}
              </Link>
              <Link to="/pricing" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                {t.nav.pricing}
              </Link>
              <Link to="/templates" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                {t.nav.templates}
              </Link>
              <Link to="/contact" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                {t.footer.contact}
              </Link>
            </nav>

            {/* Legal Links */}
            <div className="flex items-center gap-4">
              <Link to="/terms" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
                {t.footer.terms}
              </Link>
              <Link to="/privacy" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
                {t.footer.privacy}
              </Link>
            </div>
          </div>
        </footer>
      </div>

      {/* OAuth Confirmation Modal */}
      <OAuthConfirmModal
        isOpen={oauthModal.isOpen}
        onClose={() => setOauthModal({ ...oauthModal, isOpen: false })}
        onConfirm={handleOAuthConfirm}
        provider={oauthModal.provider}
        isLoading={oauthLoading !== null}
      />
    </div>
  );
}
