/**
 * Password Lock Component
 * Document password protection with secure SHA-256 hashing
 */

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Unlock, Eye, EyeOff, X, Check } from 'lucide-react';

interface PasswordLockProps {
  documentId: string;
  onClose: () => void;
}

interface LockData {
  hash: string;
  createdAt: string;
}

// Secure password hashing using Web Crypto API (SHA-256)
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export default function PasswordLock({ documentId, onClose }: PasswordLockProps) {
  const lockKey = `doc_lock_${documentId}`;
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const existingLock = localStorage.getItem(lockKey);
  const isLocked = !!existingLock;

  const handleSetPassword = useCallback(async () => {
    if (!password) {
      setError('Password is required');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Hash password securely with SHA-256
    const passwordHash = await hashPassword(password);

    const lockData: LockData = {
      hash: passwordHash,
      createdAt: new Date().toISOString()
    };
    localStorage.setItem(lockKey, JSON.stringify(lockData));
    setSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1200);
  }, [password, confirmPassword, lockKey, onClose]);

  const handleRemovePassword = () => {
    localStorage.removeItem(lockKey);
    setSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1001,
        padding: '20px'
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'white',
          borderRadius: '16px',
          padding: '32px',
          maxWidth: '440px',
          width: '100%',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)'
        }}
      >
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              style={{
                textAlign: 'center',
                padding: '20px'
              }}
            >
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: '#10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px'
              }}>
                <Check style={{ width: '32px', height: '32px', color: 'white' }} />
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: '18px', color: '#1F2937' }}>
                {isLocked ? 'Password Removed' : 'Password Set'}
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#6B7280' }}>
                Your document is now {isLocked ? 'unlocked' : 'protected'}
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '24px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {isLocked ? (
                    <Lock style={{ width: '24px', height: '24px', color: '#7C85ED' }} />
                  ) : (
                    <Unlock style={{ width: '24px', height: '24px', color: '#7C85ED' }} />
                  )}
                  <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: '#1F2937' }}>
                    {isLocked ? 'Password Protection Active' : 'Password Protect Document'}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px',
                    color: '#9CA3AF',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  <X style={{ width: '20px', height: '20px' }} />
                </button>
              </div>

              {isLocked ? (
                <div>
                  <p style={{ margin: '0 0 20px', fontSize: '14px', color: '#6B7280', lineHeight: '20px' }}>
                    This document is currently password protected. Only users with the password can access it.
                  </p>
                  <button
                    onClick={handleRemovePassword}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid #EF4444',
                      background: 'white',
                      color: '#EF4444',
                      fontSize: '14px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#FEF2F2';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'white';
                    }}
                  >
                    Remove Password Protection
                  </button>
                </div>
              ) : (
                <div>
                  <p style={{ margin: '0 0 20px', fontSize: '14px', color: '#6B7280', lineHeight: '20px' }}>
                    Set a password to restrict access to this document. Minimum 6 characters required.
                  </p>

                  {/* Password input */}
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{
                      display: 'block',
                      fontSize: '13px',
                      fontWeight: 500,
                      color: '#374151',
                      marginBottom: '8px'
                    }}>
                      Password
                    </label>
                    <div style={{ position: 'relative' }}>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setError('');
                        }}
                        placeholder="Enter password"
                        style={{
                          width: '100%',
                          padding: '10px 40px 10px 12px',
                          borderRadius: '8px',
                          border: `1px solid ${error ? '#EF4444' : '#E5E7EB'}`,
                          fontSize: '14px',
                          outline: 'none',
                          transition: 'border 0.2s'
                        }}
                        onFocus={(e) => {
                          if (!error) e.currentTarget.style.borderColor = '#7C85ED';
                        }}
                        onBlur={(e) => {
                          if (!error) e.currentTarget.style.borderColor = '#E5E7EB';
                        }}
                      />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: 'absolute',
                          right: '12px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '4px',
                          color: '#9CA3AF'
                        }}
                      >
                        {showPassword ? (
                          <EyeOff style={{ width: '18px', height: '18px' }} />
                        ) : (
                          <Eye style={{ width: '18px', height: '18px' }} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Confirm password */}
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{
                      display: 'block',
                      fontSize: '13px',
                      fontWeight: 500,
                      color: '#374151',
                      marginBottom: '8px'
                    }}>
                      Confirm Password
                    </label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setError('');
                      }}
                      placeholder="Confirm password"
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: `1px solid ${error ? '#EF4444' : '#E5E7EB'}`,
                        fontSize: '14px',
                        outline: 'none',
                        transition: 'border 0.2s'
                      }}
                      onFocus={(e) => {
                        if (!error) e.currentTarget.style.borderColor = '#7C85ED';
                      }}
                      onBlur={(e) => {
                        if (!error) e.currentTarget.style.borderColor = '#E5E7EB';
                      }}
                    />
                  </div>

                  {/* Error message */}
                  {error && (
                    <p style={{
                      margin: '0 0 16px',
                      fontSize: '13px',
                      color: '#EF4444',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      <X style={{ width: '14px', height: '14px' }} />
                      {error}
                    </p>
                  )}

                  {/* Set password button */}
                  <button
                    onClick={handleSetPassword}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: 'none',
                      background: '#7C85ED',
                      color: 'white',
                      fontSize: '14px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      boxShadow: '0 2px 8px rgba(124, 133, 237, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#6B75D8';
                      e.currentTarget.style.transform = 'translateY(-1px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#7C85ED';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    Set Password
                  </button>

                  {/* Info note */}
                  <p style={{
                    margin: '16px 0 0',
                    fontSize: '12px',
                    color: '#9CA3AF',
                    lineHeight: '18px'
                  }}>
                    Note: Password protection is stored locally in this demo. In production, this would be handled securely via API.
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
