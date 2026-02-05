/**
 * OAuth Confirmation Modal
 * Shows before redirecting to OAuth provider
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shield, ExternalLink, Github } from 'lucide-react';
import { Button } from './ui/button';

interface OAuthConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  provider: 'google' | 'github';
  isLoading?: boolean;
}

const providerInfo = {
  google: {
    name: 'Google',
    color: '#4285F4',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
    ),
    permissions: [
      'View your email address',
      'View your basic profile info',
    ],
  },
  github: {
    name: 'GitHub',
    color: '#24292e',
    icon: <Github className="w-8 h-8" />,
    permissions: [
      'View your email address',
      'View your public profile',
    ],
  },
};

export function OAuthConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  provider,
  isLoading = false,
}: OAuthConfirmModalProps) {
  const info = providerInfo[provider];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.5)',
              backdropFilter: 'blur(4px)',
              zIndex: 1000,
            }}
          />

          {/* Modal - Fixed Mobile & PWA Centering */}
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1001,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
              pointerEvents: 'none',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.3 }}
              style={{
                width: '100%',
                maxWidth: '420px',
                maxHeight: '100%',
                overflowY: 'auto',
                background: '#FFFFFF',
                borderRadius: '16px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
                pointerEvents: 'auto',
              }}
            >
            {/* Header */}
            <div
              style={{
                padding: '20px 24px',
                borderBottom: '1px solid #E5E5E5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: '#F5F5F5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {info.icon}
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: '16px',
                      fontWeight: 600,
                      color: '#1A1A1A',
                      margin: 0,
                    }}
                  >
                    Continue with {info.name}
                  </h3>
                  <p
                    style={{
                      fontSize: '13px',
                      color: '#666666',
                      margin: 0,
                    }}
                  >
                    You'll be redirected to {info.name}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#999999',
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div style={{ padding: '24px' }}>
              {/* Security notice */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  padding: '14px 16px',
                  background: 'rgba(124, 133, 237, 0.08)',
                  borderRadius: '10px',
                  marginBottom: '20px',
                }}
              >
                <Shield size={18} style={{ color: '#7C85ED', marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <p
                    style={{
                      fontSize: '13px',
                      fontWeight: 500,
                      color: '#1A1A1A',
                      margin: '0 0 4px 0',
                    }}
                  >
                    Secure Authentication
                  </p>
                  <p
                    style={{
                      fontSize: '12px',
                      color: '#666666',
                      margin: 0,
                      lineHeight: 1.5,
                    }}
                  >
                    VSPEC uses OAuth 2.0 for secure login. We never see your {info.name} password.
                  </p>
                </div>
              </div>

              {/* Permissions */}
              <div style={{ marginBottom: '24px' }}>
                <p
                  style={{
                    fontSize: '13px',
                    fontWeight: 500,
                    color: '#666666',
                    marginBottom: '12px',
                  }}
                >
                  VSPEC will receive:
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {info.permissions.map((permission, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 12px',
                        background: '#F8F8F8',
                        borderRadius: '8px',
                      }}
                    >
                      <div
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: '#7C85ED',
                        }}
                      />
                      <span style={{ fontSize: '13px', color: '#333333' }}>
                        {permission}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <Button
                  variant="outline"
                  onClick={onClose}
                  style={{
                    flex: 1,
                    height: '44px',
                    fontSize: '14px',
                    fontWeight: 500,
                    borderColor: '#E0E0E0',
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={onConfirm}
                  disabled={isLoading}
                  style={{
                    flex: 1,
                    height: '44px',
                    fontSize: '14px',
                    fontWeight: 500,
                    background: info.color,
                    color: '#FFFFFF',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  {isLoading ? (
                    'Redirecting...'
                  ) : (
                    <>
                      Continue
                      <ExternalLink size={14} />
                    </>
                  )}
                </Button>
              </div>
            </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

export default OAuthConfirmModal;
