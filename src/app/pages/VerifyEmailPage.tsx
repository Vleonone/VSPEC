/**
 * Email Verification Page
 * Beautiful, VSPEC-styled email verification experience
 */

import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, CheckCircle, RefreshCw, ArrowLeft, Sparkles } from 'lucide-react';
import VspecLogo from '../components/VspecLogo';
import { Button } from '../components/ui/button';
import { supabase } from '../../lib/supabase';
import { logger } from '../../lib/logger';

export default function VerifyEmailPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || '';
  const [isResending, setIsResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [isVerified, setIsVerified] = useState(false);

  // Countdown timer for resend button
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Check if email is verified (poll)
  useEffect(() => {
    if (!supabase) return;

    const checkVerification = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user?.email_confirmed_at) {
        setIsVerified(true);
        setTimeout(() => {
          navigate('/dashboard', { replace: true });
        }, 2000);
      }
    };

    // Check every 3 seconds
    const interval = setInterval(checkVerification, 3000);
    checkVerification();

    return () => clearInterval(interval);
  }, [navigate]);

  const handleResendEmail = async () => {
    if (!supabase || !email || countdown > 0) return;

    setIsResending(true);
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
      });

      if (error) throw error;

      setResendSuccess(true);
      setCountdown(60); // 60 second cooldown
      setTimeout(() => setResendSuccess(false), 3000);
    } catch (err) {
      logger.error('Failed to resend email:', err);
    } finally {
      setIsResending(false);
    }
  };

  if (isVerified) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: '#FAFAFA' }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
              boxShadow: '0 8px 32px rgba(16, 185, 129, 0.3)',
            }}
          >
            <CheckCircle size={40} color="#FFFFFF" />
          </motion.div>
          <h1
            style={{
              fontSize: '28px',
              fontWeight: 700,
              color: '#1A1A1A',
              marginBottom: '12px',
            }}
          >
            Email Verified!
          </h1>
          <p style={{ fontSize: '16px', color: '#666666' }}>
            Redirecting to your dashboard...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen py-12 px-6"
      style={{ background: '#FAFAFA' }}
    >
      <div style={{ maxWidth: '520px', margin: '0 auto' }}>
        {/* Back link */}
        <Link
          to="/login"
          className="inline-flex items-center gap-2 mb-12 group"
          style={{ color: '#666666', fontSize: '14px', fontWeight: 500 }}
        >
          <ArrowLeft
            size={16}
            className="transform group-hover:-translate-x-1 transition-transform"
          />
          Back to login
        </Link>

        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <VspecLogo size={40} variant="color" />
          <span
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#1A1A1A',
              fontFamily: "var(--font-logo, 'Geist'), 'Space Grotesk', sans-serif",
            }}
          >
            VSPEC
          </span>
        </div>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: '#FFFFFF',
            borderRadius: '20px',
            padding: '40px',
            boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
            border: '1px solid #E5E5E5',
          }}
        >
          {/* Email icon animation */}
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, rgba(124, 133, 237, 0.1) 0%, rgba(124, 133, 237, 0.05) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 28px',
              position: 'relative',
            }}
          >
            <motion.div
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Mail size={32} style={{ color: '#7C85ED' }} />
            </motion.div>
            {/* Sparkle effects */}
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1, 0.8] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
              }}
            >
              <Sparkles size={16} style={{ color: '#7C85ED' }} />
            </motion.div>
          </div>

          <h1
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#1A1A1A',
              textAlign: 'center',
              marginBottom: '12px',
            }}
          >
            Check your email
          </h1>

          <p
            style={{
              fontSize: '15px',
              color: '#666666',
              textAlign: 'center',
              lineHeight: 1.6,
              marginBottom: '8px',
            }}
          >
            We've sent a verification link to
          </p>

          {email && (
            <p
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#7C85ED',
                textAlign: 'center',
                marginBottom: '32px',
                wordBreak: 'break-all',
              }}
            >
              {email}
            </p>
          )}

          {/* Instructions */}
          <div
            style={{
              background: '#F8F9FA',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '28px',
            }}
          >
            <p
              style={{
                fontSize: '14px',
                color: '#666666',
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              Click the link in the email to verify your account. If you don't see it, check your spam folder.
            </p>
          </div>

          {/* Resend button */}
          <Button
            variant="outline"
            onClick={handleResendEmail}
            disabled={isResending || countdown > 0}
            style={{
              width: '100%',
              height: '48px',
              fontSize: '15px',
              fontWeight: 500,
              borderColor: '#E0E0E0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            {isResending ? (
              <>
                <RefreshCw size={16} className="animate-spin" />
                Sending...
              </>
            ) : countdown > 0 ? (
              `Resend in ${countdown}s`
            ) : (
              <>
                <RefreshCw size={16} />
                Resend verification email
              </>
            )}
          </Button>

          {/* Success message */}
          {resendSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginTop: '16px',
                padding: '12px 16px',
                background: 'rgba(16, 185, 129, 0.1)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <CheckCircle size={16} style={{ color: '#10B981' }} />
              <span style={{ fontSize: '14px', color: '#059669' }}>
                Verification email sent!
              </span>
            </motion.div>
          )}
        </motion.div>

        {/* Help text */}
        <p
          style={{
            fontSize: '13px',
            color: '#999999',
            textAlign: 'center',
            marginTop: '24px',
            lineHeight: 1.6,
          }}
        >
          Having trouble?{' '}
          <Link
            to="/contact"
            style={{ color: '#7C85ED', textDecoration: 'none' }}
          >
            Contact support
          </Link>
        </p>
      </div>
    </div>
  );
}
