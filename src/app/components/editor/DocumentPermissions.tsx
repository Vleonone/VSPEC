import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Eye, MessageSquare, Edit3, X, Check, Copy } from 'lucide-react';

// Secure password hashing using Web Crypto API (SHA-256)
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

interface DocumentPermissionsProps {
  documentId: string;
  onClose: () => void;
}

type PermissionLevel = 'view' | 'comment' | 'edit';

interface LockSettings {
  isLocked: boolean;
  password: string;
  permissionLevel: PermissionLevel;
}

export default function DocumentPermissions({ documentId, onClose }: DocumentPermissionsProps) {
  const lockKey = `doc_permissions_${documentId}`;
  const existingSettings = localStorage.getItem(lockKey);
  const [settings, setSettings] = useState<LockSettings>(() => {
    if (existingSettings) {
      try {
        return JSON.parse(existingSettings);
      } catch {
        return { isLocked: false, password: '', permissionLevel: 'view' as PermissionLevel };
      }
    }
    return { isLocked: false, password: '', permissionLevel: 'view' as PermissionLevel };
  });

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedPermission, setSelectedPermission] = useState<PermissionLevel>(settings.permissionLevel);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [shareLink, setShareLink] = useState('');

  const handleLock = useCallback(async () => {
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Hash password securely with SHA-256 (never store plaintext or base64)
    const passwordHash = await hashPassword(password);

    const newSettings: LockSettings = {
      isLocked: true,
      password: passwordHash,
      permissionLevel: selectedPermission
    };

    localStorage.setItem(lockKey, JSON.stringify(newSettings));
    setSettings(newSettings);

    const link = `https://vspec.app/share/${documentId}`;
    setShareLink(link);
    setSuccess(true);

    setTimeout(() => {
      onClose();
    }, 2000);
  }, [password, confirmPassword, selectedPermission, lockKey, documentId, onClose]);

  const handleUnlock = () => {
    localStorage.removeItem(lockKey);
    setSettings({ isLocked: false, password: '', permissionLevel: 'view' });
    setSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(shareLink);
  };

  const permissions: { level: PermissionLevel; icon: typeof Eye; label: string; description: string }[] = [
    {
      level: 'view',
      icon: Eye,
      label: 'View',
      description: 'Can only read the document'
    },
    {
      level: 'comment',
      icon: MessageSquare,
      label: 'Comment',
      description: 'Can read and leave comments'
    },
    {
      level: 'edit',
      icon: Edit3,
      label: 'Edit',
      description: 'Can read, comment, and edit'
    }
  ];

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
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'white',
          borderRadius: '16px',
          padding: '32px',
          maxWidth: '520px',
          width: '100%',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)'
        }}
      >
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ textAlign: 'center', padding: '20px' }}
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
                {settings.isLocked ? 'Document Protected' : 'Protection Removed'}
              </h3>
              {shareLink && (
                <div style={{
                  marginTop: '16px',
                  padding: '12px',
                  background: '#F3F4F6',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <code style={{ flex: 1, fontSize: '12px', color: '#374151', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {shareLink}
                  </code>
                  <button
                    onClick={copyShareLink}
                    style={{
                      padding: '6px',
                      background: 'white',
                      border: '1px solid #D1D5DB',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    <Copy style={{ width: '14px', height: '14px', color: '#6B7280' }} />
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '24px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Lock style={{ width: '24px', height: '24px', color: '#6C63FF' }} />
                  <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: '#1F2937' }}>
                    Document Permissions
                  </h2>
                </div>
                <button onClick={onClose} style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px',
                  color: '#9CA3AF'
                }}>
                  <X style={{ width: '20px', height: '20px' }} />
                </button>
              </div>

              {settings.isLocked ? (
                <div>
                  <p style={{ margin: '0 0 20px', fontSize: '14px', color: '#6B7280' }}>
                    This document is password protected with <strong>{settings.permissionLevel}</strong> permission level.
                  </p>
                  <button
                    onClick={handleUnlock}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid #EF4444',
                      background: 'white',
                      color: '#EF4444',
                      fontSize: '14px',
                      fontWeight: 500,
                      cursor: 'pointer'
                    }}
                  >
                    Remove Protection
                  </button>
                </div>
              ) : (
                <div>
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{
                      display: 'block',
                      fontSize: '13px',
                      fontWeight: 500,
                      color: '#374151',
                      marginBottom: '12px'
                    }}>
                      Permission Level
                    </label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {permissions.map((perm) => (
                        <button
                          key={perm.level}
                          onClick={() => setSelectedPermission(perm.level)}
                          style={{
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: `2px solid ${selectedPermission === perm.level ? '#6C63FF' : '#E5E7EB'}`,
                            background: selectedPermission === perm.level ? '#F3F4FF' : 'white',
                            cursor: 'pointer',
                            textAlign: 'left',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            transition: 'all 0.2s'
                          }}
                        >
                          <perm.icon style={{ width: '18px', height: '18px', color: '#6C63FF' }} />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '14px', fontWeight: 600, color: '#1F2937' }}>
                              {perm.label}
                            </div>
                            <div style={{ fontSize: '12px', color: '#6B7280' }}>
                              {perm.description}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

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
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError('');
                      }}
                      placeholder="Minimum 6 characters"
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: `1px solid ${error ? '#EF4444' : '#E5E7EB'}`,
                        fontSize: '14px',
                        outline: 'none'
                      }}
                    />
                  </div>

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
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setError('');
                      }}
                      placeholder="Re-enter password"
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: `1px solid ${error ? '#EF4444' : '#E5E7EB'}`,
                        fontSize: '14px',
                        outline: 'none'
                      }}
                    />
                  </div>

                  {error && (
                    <p style={{ margin: '0 0 16px', fontSize: '13px', color: '#EF4444' }}>
                      {error}
                    </p>
                  )}

                  <button
                    onClick={handleLock}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: 'none',
                      background: '#6C63FF',
                      color: 'white',
                      fontSize: '14px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(124, 133, 237, 0.3)'
                    }}
                  >
                    Protect Document
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
