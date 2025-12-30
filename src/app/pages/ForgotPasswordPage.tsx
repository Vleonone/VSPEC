import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import VspecLogo from '../components/VspecLogo';
import { supabase } from '../../lib/supabase';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  // Email validation
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate email format
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (!supabase) {
      setError('Password reset service is not available. Please try again later.');
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`
      });

      if (error) throw error;

      setIsSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send reset email. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12" style={{
      background: '#FAFAFA',
      color: 'var(--text-primary)',
      paddingLeft: 'clamp(24px, 5vw, 48px)',
      paddingRight: 'clamp(24px, 5vw, 48px)'
    }}>
      <div style={{
        maxWidth: '480px',
        margin: '0 auto'
      }}>
        {/* Back Button */}
        <Link
          to="/login"
          className="inline-flex items-center gap-2 mb-8 group transition-all duration-200 hover:opacity-70"
          style={{
            fontSize: '14px',
            fontWeight: 500,
            color: 'var(--text-muted)'
          }}
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 duration-200" />
          <span>Back to login</span>
        </Link>

        {/* Logo */}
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

        {isSuccess ? (
          // Success state
          <div className="text-center">
            <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full" style={{
              background: 'rgba(34, 197, 94, 0.1)'
            }}>
              <CheckCircle className="w-8 h-8" style={{ color: '#22C55E' }} />
            </div>

            <h1 style={{
              fontSize: '32px',
              fontWeight: 700,
              lineHeight: '1.2',
              marginBottom: '16px',
              color: 'var(--text-primary)'
            }}>
              Check your email
            </h1>

            <p style={{
              fontSize: '16px',
              color: 'var(--text-secondary)',
              marginBottom: '32px',
              lineHeight: '1.6'
            }}>
              We've sent a password reset link to <strong>{email}</strong>.
              Click the link in the email to reset your password.
            </p>

            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              marginBottom: '24px'
            }}>
              Didn't receive the email? Check your spam folder or{' '}
              <button
                onClick={() => {
                  setIsSuccess(false);
                  setEmail('');
                }}
                className="hover:opacity-80 transition-opacity"
                style={{ color: '#6C63FF', fontWeight: 500 }}
              >
                try again
              </button>
            </p>

            <Link to="/login">
              <Button variant="outline" style={{
                fontSize: '15px',
                fontWeight: 500,
                height: '44px',
                borderColor: '#E0E0E0'
              }}>
                Return to login
              </Button>
            </Link>
          </div>
        ) : (
          // Form state
          <>
            <h1 style={{
              fontSize: '32px',
              fontWeight: 700,
              lineHeight: '1.2',
              marginBottom: '16px',
              color: 'var(--text-primary)'
            }}>
              Reset your password
            </h1>

            <p style={{
              fontSize: '16px',
              color: 'var(--text-secondary)',
              marginBottom: '32px',
              lineHeight: '1.6'
            }}>
              Enter the email address associated with your account and we'll send you a link to reset your password.
            </p>

            <div
              className="relative overflow-hidden"
              style={{
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(229, 229, 229, 0.6)',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.8)'
              }}
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="email" style={{
                    fontSize: '14px',
                    fontWeight: 500,
                    color: 'var(--text-primary)'
                  }}>
                    Email address
                  </Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: '#9CA3AF' }} />
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isLoading}
                      aria-describedby={error ? 'reset-error' : undefined}
                      style={{
                        fontSize: '15px',
                        height: '44px',
                        paddingLeft: '44px'
                      }}
                    />
                  </div>
                </div>

                {/* Error message */}
                {error && (
                  <div id="reset-error" className="p-3 rounded-lg" style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.2)'
                  }}>
                    <p style={{ fontSize: '13px', color: '#DC2626' }}>{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading}
                  style={{
                    fontSize: '15px',
                    fontWeight: 500,
                    height: '44px',
                    background: '#6C63FF',
                    color: '#FFFFFF',
                    border: 'none'
                  }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send reset link'
                  )}
                </Button>
              </form>
            </div>

            <p className="text-center mt-6" style={{
              fontSize: '14px',
              color: 'var(--text-muted)'
            }}>
              Remember your password?{' '}
              <Link
                to="/login"
                className="hover:opacity-80 transition-opacity"
                style={{
                  color: '#6C63FF',
                  fontWeight: 500
                }}
              >
                Sign in
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
