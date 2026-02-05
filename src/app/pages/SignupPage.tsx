import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import VspecLogo from '../components/VspecLogo';
import { VDIDAuthButton, VDIDBenefitsCard } from '../components/VDIDAuth';
import type { VDIDAuthResult } from '../components/VDIDAuth';
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Check, Github, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import SignupBackgroundBlob from '../components/SignupBackgroundBlob';
import { MultitaskCharacterIllustration } from '../../assets';
import { supabase } from '../../lib/supabase';
import { getOrCreateUserId } from '../../lib/user-id';
import { trackUserLogin } from '../../lib/admin-api';
import OAuthConfirmModal from '../components/OAuthConfirmModal';
import { useTranslation } from '../stores/i18nStore';
import LanguageSelector from '../components/LanguageSelector';

export default function SignupPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [vdidAuthSuccess, setVdidAuthSuccess] = useState<VDIDAuthResult | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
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
      setError(err instanceof Error ? err.message : `Failed to sign up with ${provider}`);
      setOauthLoading(null);
    }
  };

  // Handle email/password signup
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate email format
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    // Validate password
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    // Validate name fields
    if (!firstName.trim() || !lastName.trim()) {
      setError('Please enter your first and last name');
      return;
    }

    if (!supabase) {
      setError('Authentication service is not available. Please try again later.');
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            full_name: `${firstName} ${lastName}`
          }
        }
      });

      if (error) throw error;

      if (data.user) {
        localStorage.setItem('auth_method', 'email');
        localStorage.setItem('vspec_subscription', JSON.stringify({ tier: 'personal' }));
        const userId = getOrCreateUserId(); // Generate user ID for admin tracking

        // Track signup for admin analytics
        trackUserLogin(userId, { authMethod: 'email' });

        // Check if email confirmation is required
        if (data.user.email_confirmed_at) {
          // Email already confirmed (e.g., OAuth-based signup)
          navigate('/dashboard');
        } else {
          // Redirect to email verification page
          navigate(`/verify-email?email=${encodeURIComponent(email)}`);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVDIDAuthSuccess = (result: VDIDAuthResult) => {
    setVdidAuthSuccess(result);
    // VDID 登录，赠送 1 个月 Pro
    localStorage.setItem('auth_method', 'vdid');
    localStorage.setItem('vspec_subscription', JSON.stringify({ tier: 'pro' }));
    // Redirect to dashboard with promo applied
    setTimeout(() => {
      navigate('/dashboard?vdid_promo=applied');
    }, 1500);
  };

  return (
    <div
      className="min-h-screen py-12 sm:py-20 relative overflow-hidden"
      style={{
        fontFamily: 'Inter, sans-serif',
        background: '#FAFAFA',
        paddingLeft: 'clamp(16px, 4vw, 32px)',
        paddingRight: 'clamp(16px, 4vw, 32px)',
      }}
    >
      {/* Background Blobs */}
      <SignupBackgroundBlob />

      {/* Back Navigation and Language Selector */}
      <div className="max-w-[1280px] mx-auto mb-8 relative z-10 flex justify-between items-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity group"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" strokeWidth={2} />
          <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '15px' }}>
            {t.common.back}
          </span>
        </Link>
        <LanguageSelector variant="compact" />
      </div>

      <div className="max-w-[1280px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          {/* Left: Value Proposition */}
          <div className="pt-4 lg:pt-12">
            <div className="inline-flex items-center gap-4 mb-16 group transition-all duration-200">
              <div className="transition-transform group-hover:scale-105 duration-200">
                <VspecLogo size={56} variant="accent" />
              </div>
              <span style={{
                fontSize: '28px',
                fontWeight: 700,
                color: '#7C85ED',
                letterSpacing: '-0.02em',
                fontFamily: "var(--font-logo, 'Geist'), 'Space Grotesk', sans-serif",
                pointerEvents: 'none'
              }}>VSPEC</span>
            </div>

            {/* Title - No gradient */}
            <h1
              className="mb-8"
              style={{
                fontSize: 'clamp(32px, 7vw, 56px)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                fontFamily: 'Inter, sans-serif',
                color: 'var(--text-primary)'
              }}
            >
              {t.signup.title}
            </h1>

            {/* Description */}
            <p style={{
              fontSize: '20px',
              fontWeight: 400,
              lineHeight: 1.6,
              color: 'var(--text-muted)',
              marginBottom: '48px',
              maxWidth: '520px',
              fontFamily: 'Inter, sans-serif'
            }}>
              {t.signup.description}
            </p>

            {/* Features - Neutral language */}
            <div className="space-y-5 mb-12">
              {[
                t.signup.features.aiChecks,
                t.signup.features.collaboration,
                t.signup.features.versionControl,
                t.signup.features.search
              ].map((benefit) => (
                <div key={benefit} className="flex items-start gap-4">
                  <div style={{
                    padding: '6px',
                    borderRadius: '50%',
                    background: 'rgba(124, 133, 237, 0.1)',
                    border: '1px solid rgba(124, 133, 237, 0.2)',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Check className="w-4 h-4" style={{ color: '#7C85ED' }} strokeWidth={2.5} />
                  </div>
                  <p style={{
                    fontSize: '17px',
                    lineHeight: 1.6,
                    color: 'var(--text-primary)',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400
                  }}>
                    {benefit}
                  </p>
                </div>
              ))}
            </div>

            {/* Info - Neutral */}
            <div 
              className="p-6 rounded-xl mb-12"
              style={{
                background: '#FFFFFF',
                border: '1px solid #E0E0E0',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)'
              }}
            >
              <p style={{
                fontSize: '15px',
                color: 'var(--text-muted)',
                lineHeight: 1.6,
                fontFamily: 'Inter, sans-serif'
              }}>
                {t.signup.trialInfo}
              </p>
            </div>

            {/* Multitask Character Illustration */}
            <div 
              className="relative"
              style={{
                width: '100%',
                maxWidth: '420px',
                aspectRatio: '576.204 / 485.859',
                margin: '0 auto'
              }}
            >
              <MultitaskCharacterIllustration color="#7C85ED" />
            </div>
          </div>

          {/* Right: Signup Forms */}
          <div className="pt-12">
            <div className="relative mb-10">
              <div style={{
                height: '1px',
                background: '#E0E0E0'
              }} />
              <span
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-4"
                style={{
                  background: '#FAFAFA',
                  fontSize: '13px',
                  color: 'var(--text-muted)',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 500
                }}
              >
                {t.signup.orCreateAccount}
              </span>
            </div>

            {/* OAuth */}
            <div
              className="p-5 sm:p-8 rounded-2xl mb-10"
              style={{
                background: '#FFFFFF',
                border: '1px solid #E0E0E0',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)'
              }}
            >
              <h3 style={{
                fontSize: '18px',
                fontWeight: 600,
                marginBottom: '8px',
                color: 'var(--text-primary)',
                fontFamily: 'Inter, sans-serif'
              }}>
                {t.signup.signUpWith}
              </h3>
              <p style={{
                fontSize: '14px',
                color: 'var(--text-muted)',
                marginBottom: '24px',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400
              }}>
                {t.signup.useExistingAccount}
              </p>
              <div className="space-y-4">
                <Button
                  variant="outline"
                  className="w-full transition-all duration-150"
                  size="lg"
                  onClick={() => showOAuthModal('github')}
                  disabled={oauthLoading !== null}
                  aria-label="Sign up with GitHub"
                  style={{
                    fontSize: '15px',
                    fontWeight: 500,
                    fontFamily: 'Inter, sans-serif',
                    background: '#FFFFFF',
                    border: '1px solid #E0E0E0',
                    color: 'var(--text-primary)',
                    padding: '14px 20px',
                    borderRadius: '10px',
                    height: '48px',
                    minHeight: '48px',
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
                  <span>{oauthLoading === 'github' ? t.signup.connecting : t.signup.continueWithGithub}</span>
                </Button>
                <Button
                  variant="outline"
                  className="w-full transition-all duration-150"
                  size="lg"
                  onClick={() => showOAuthModal('google')}
                  disabled={oauthLoading !== null}
                  aria-label="Sign up with Google"
                  style={{
                    fontSize: '15px',
                    fontWeight: 500,
                    fontFamily: 'Inter, sans-serif',
                    background: '#FFFFFF',
                    border: '1px solid #E0E0E0',
                    color: 'var(--text-primary)',
                    padding: '14px 20px',
                    borderRadius: '10px',
                    height: '48px',
                    minHeight: '48px',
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
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                  )}
                  <span>{oauthLoading === 'google' ? t.signup.connecting : t.signup.continueWithGoogle}</span>
                </Button>
              </div>

              {/* Error message */}
              {error && (
                <div className="mt-4 p-3 rounded-lg" style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.2)'
                }}>
                  <p style={{ fontSize: '13px', color: '#DC2626' }}>{error}</p>
                </div>
              )}
            </div>

            {/* DID Authentication - NEW ⭐ */}
            <div
              className="p-5 sm:p-8 rounded-2xl mb-10"
              style={{
                background: 'linear-gradient(135deg, rgba(124, 133, 237, 0.08) 0%, rgba(124, 133, 237, 0.03) 100%)',
                border: '2px solid rgba(124, 133, 237, 0.3)',
                boxShadow: '0 4px 12px rgba(124, 133, 237, 0.12)'
              }}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 style={{
                      fontSize: '18px',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      fontFamily: 'Inter, sans-serif'
                    }}>
                      {t.signup.did.title}
                    </h3>
                    <div
                      style={{
                        padding: '4px 10px',
                        background: '#7C85ED',
                        borderRadius: '100px',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#FFFFFF',
                        fontFamily: 'Inter, sans-serif',
                        letterSpacing: '0.02em'
                      }}
                    >
                      {t.signup.did.promo}
                    </div>
                  </div>
                  <p style={{
                    fontSize: '14px',
                    color: 'var(--text-muted)',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    lineHeight: '1.5'
                  }}>
                    {t.signup.did.description}
                  </p>
                </div>
              </div>
              
              <VDIDAuthButton 
                variant="primary"
                isSignup={true}
                onAuthSuccess={handleVDIDAuthSuccess}
              />
              
              {vdidAuthSuccess && (
                <div
                  style={{
                    marginTop: '16px',
                    padding: '14px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <Check style={{ width: '18px', height: '18px', color: '#10B981' }} />
                  <div>
                    <p style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '14px',
                      fontWeight: 600,
                      color: '#065F46',
                      marginBottom: '2px'
                    }}>
                      {t.signup.did.success}
                    </p>
                    <p style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '12px',
                      color: '#059669'
                    }}>
                      {t.signup.did.activated}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Email Signup Form */}
            <div
              className="p-5 sm:p-8 rounded-2xl"
              style={{
                background: '#FFFFFF',
                border: '1px solid #E0E0E0',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)'
              }}
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="firstName"
                      style={{
                        fontSize: '14px',
                        fontWeight: 500,
                        fontFamily: 'Inter, sans-serif',
                        color: 'var(--text-primary)',
                        marginBottom: '6px',
                        display: 'block'
                      }}
                    >
                      {t.signup.form.firstName}
                    </Label>
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="John"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      disabled={isLoading}
                      style={{
                        fontSize: '15px',
                        fontFamily: 'Inter, sans-serif',
                        padding: '12px 14px',
                        border: '1px solid #E0E0E0',
                        borderRadius: '8px',
                        background: '#FFFFFF',
                        height: '44px'
                      }}
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="lastName"
                      style={{
                        fontSize: '14px',
                        fontWeight: 500,
                        fontFamily: 'Inter, sans-serif',
                        color: 'var(--text-primary)',
                        marginBottom: '6px',
                        display: 'block'
                      }}
                    >
                      {t.signup.form.lastName}
                    </Label>
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Doe"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      disabled={isLoading}
                      style={{
                        fontSize: '15px',
                        fontFamily: 'Inter, sans-serif',
                        padding: '12px 14px',
                        border: '1px solid #E0E0E0',
                        borderRadius: '8px',
                        background: '#FFFFFF',
                        height: '44px'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <Label
                    htmlFor="email"
                    style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      fontFamily: 'Inter, sans-serif',
                      color: 'var(--text-primary)',
                      marginBottom: '6px',
                      display: 'block'
                    }}
                  >
                    {t.signup.form.workEmail}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@company.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    style={{
                      fontSize: '15px',
                      fontFamily: 'Inter, sans-serif',
                      padding: '12px 14px',
                      border: '1px solid #E0E0E0',
                      borderRadius: '8px',
                      background: '#FFFFFF',
                      height: '44px'
                    }}
                  />
                </div>

                <div>
                  <Label
                    htmlFor="password"
                    style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      fontFamily: 'Inter, sans-serif',
                      color: 'var(--text-primary)',
                      marginBottom: '6px',
                      display: 'block'
                    }}
                  >
                    {t.signup.form.password}
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder={t.signup.form.passwordPlaceholder}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    minLength={8}
                    style={{
                      fontSize: '15px',
                      fontFamily: 'Inter, sans-serif',
                      padding: '12px 14px',
                      border: '1px solid #E0E0E0',
                      borderRadius: '8px',
                      background: '#FFFFFF',
                      height: '44px'
                    }}
                  />
                  <p style={{
                    fontSize: '13px',
                    color: '#999999',
                    marginTop: '6px',
                    fontFamily: 'Inter, sans-serif'
                  }}>
                    {t.signup.form.passwordHint}
                  </p>
                </div>

                {/* Form error message */}
                {error && (
                  <div className="p-3 rounded-lg" style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.2)'
                  }}>
                    <p style={{ fontSize: '13px', color: '#DC2626' }}>{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full transition-all duration-150 mt-6"
                  size="lg"
                  disabled={isLoading}
                  style={{
                    fontSize: '15px',
                    fontWeight: 500,
                    fontFamily: 'Inter, sans-serif',
                    background: '#7C85ED',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '14px 24px',
                    borderRadius: '10px',
                    height: '44px'
                  }}
                  onMouseEnter={(e) => {
                    if (!isLoading) e.currentTarget.style.background = '#6366D9';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#7C85ED';
                  }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {t.signup.form.creatingAccount}
                    </>
                  ) : (
                    t.signup.form.createAccount
                  )}
                </Button>
              </form>
            </div>

            {/* Bottom links */}
            <p className="text-center mt-10" style={{
              fontSize: '15px',
              color: 'var(--text-muted)',
              fontFamily: 'Inter, sans-serif'
            }}>
              {t.signup.haveAccount}{' '}
              <Link
                to="/login"
                className="hover:opacity-80 transition-opacity"
                style={{
                  color: '#7C85ED',
                  fontWeight: 500,
                  textDecoration: 'none'
                }}
              >
                {t.auth.signIn}
              </Link>
            </p>

            <p className="text-center mt-6" style={{
              fontSize: '13px',
              color: '#999999',
              lineHeight: 1.6,
              fontFamily: 'Inter, sans-serif'
            }}>
              {t.auth.termsAgree}{' '}
              <Link
                to="/terms"
                className="hover:opacity-80 transition-opacity"
                style={{
                  color: '#7C85ED',
                  textDecoration: 'none'
                }}
              >
                {t.footer.terms}
              </Link>
              {' '}{t.auth.and}{' '}
              <Link
                to="/privacy"
                className="hover:opacity-80 transition-opacity"
                style={{
                  color: '#7C85ED',
                  textDecoration: 'none'
                }}
              >
                {t.footer.privacy}
              </Link>
            </p>
          </div>
        </div>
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
