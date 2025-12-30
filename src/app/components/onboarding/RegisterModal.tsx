/**
 * Register Modal
 * Appears after onboarding completion
 */

import { motion } from 'motion/react';
import { X, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface RegisterModalProps {
  onRegister: () => void;
  onSkip: () => void;
}

export default function RegisterModal({ onRegister, onSkip }: RegisterModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1002,
        padding: '20px'
      }}
      onClick={onSkip}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'white',
          borderRadius: '20px',
          padding: '40px',
          maxWidth: '480px',
          width: '100%',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          textAlign: 'center',
          position: 'relative'
        }}
      >
        {/* Close button */}
        <button
          onClick={onSkip}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            color: '#9CA3AF',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#F3F4F6';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          <X style={{ width: '20px', height: '20px' }} />
        </button>

        {/* Icon */}
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #6C63FF 0%, #9B7FED 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 24px',
          boxShadow: '0 8px 24px rgba(124, 133, 237, 0.3)'
        }}>
          <Sparkles style={{ width: '40px', height: '40px', color: 'white' }} />
        </div>

        {/* Title */}
        <h2 style={{
          margin: '0 0 12px',
          fontSize: '24px',
          fontWeight: 700,
          color: '#1F2937'
        }}>
          Unlock Full Workspace
        </h2>

        {/* Description */}
        <p style={{
          margin: '0 0 32px',
          fontSize: '15px',
          lineHeight: '24px',
          color: '#6B7280'
        }}>
          Create an account to save your progress, unlock unlimited documents, and access advanced AI features.
        </p>

        {/* Benefits */}
        <div style={{
          background: '#F9FAFB',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '32px',
          textAlign: 'left'
        }}>
          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#6C63FF'
            }} />
            <span style={{ fontSize: '14px', color: '#374151' }}>
              Unlimited documents & storage
            </span>
          </div>
          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#6C63FF'
            }} />
            <span style={{ fontSize: '14px', color: '#374151' }}>
              Advanced AI proofreading & suggestions
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#6C63FF'
            }} />
            <span style={{ fontSize: '14px', color: '#374151' }}>
              Team collaboration & sharing
            </span>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Link
            to="/signup"
            onClick={onRegister}
            style={{
              padding: '14px 24px',
              borderRadius: '10px',
              border: 'none',
              background: '#6C63FF',
              color: 'white',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
              textDecoration: 'none',
              display: 'block',
              transition: 'all 0.2s',
              boxShadow: '0 4px 12px rgba(124, 133, 237, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#6B75D8';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(124, 133, 237, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#6C63FF';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(124, 133, 237, 0.3)';
            }}
          >
            Register Now
          </Link>
          <button
            onClick={onSkip}
            style={{
              padding: '12px 24px',
              borderRadius: '10px',
              border: '1px solid #E5E7EB',
              background: 'white',
              color: '#6B7280',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#F9FAFB';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'white';
            }}
          >
            Not Now
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
