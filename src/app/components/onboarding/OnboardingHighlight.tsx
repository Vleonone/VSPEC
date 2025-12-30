/**
 * Onboarding Highlight Component
 * Subtle highlight with minimal intrusion
 */

import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft, X } from 'lucide-react';

interface OnboardingHighlightProps {
  target: string;
  message: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  onNext?: () => void;
  onBack?: () => void;
  onSkip: () => void;
  showNext?: boolean;
  showBack?: boolean;
  currentStep?: number;
  totalSteps?: number;
}

export default function OnboardingHighlight({
  target,
  message,
  position = 'bottom',
  onNext,
  onBack,
  onSkip,
  showNext = true,
  showBack = false,
  currentStep = 1,
  totalSteps = 10
}: OnboardingHighlightProps) {
  return (
    <>
      {/* Dimmed background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.6)',
          zIndex: 998,
          pointerEvents: 'auto'
        }}
        onClick={onSkip}
      />

      {/* Highlight pulse */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          boxShadow: [
            '0 0 0 0 rgba(124, 133, 237, 0.4)',
            '0 0 0 8px rgba(124, 133, 237, 0)',
            '0 0 0 0 rgba(124, 133, 237, 0)'
          ]
        }}
        transition={{ 
          duration: 0.8,
          boxShadow: { duration: 2, repeat: Infinity }
        }}
        style={{
          position: 'absolute',
          pointerEvents: 'none',
          border: '2px solid #6C63FF',
          borderRadius: '12px',
          zIndex: 999
        }}
        id={`highlight-${target}`}
      />

      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: position === 'bottom' ? -10 : 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'absolute',
          background: 'white',
          borderRadius: '12px',
          padding: '16px',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
          border: '1px solid #E5E7EB',
          maxWidth: '320px',
          zIndex: 1000
        }}
        id={`tooltip-${target}`}
      >
        {/* Progress */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '12px'
        }}>
          <span style={{
            fontSize: '12px',
            fontWeight: 500,
            color: '#6C63FF'
          }}>
            Step {currentStep} of {totalSteps}
          </span>
          <button
            onClick={onSkip}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '2px',
              color: '#9CA3AF',
              display: 'flex',
              alignItems: 'center',
              fontSize: '12px',
              gap: '4px'
            }}
          >
            Skip
            <X style={{ width: '14px', height: '14px' }} />
          </button>
        </div>

        {/* Message */}
        <p style={{
          margin: '0 0 16px 0',
          fontSize: '14px',
          lineHeight: '20px',
          color: '#1F2937'
        }}>
          {message}
        </p>

        {/* Actions */}
        <div style={{
          display: 'flex',
          gap: '8px',
          justifyContent: 'flex-end'
        }}>
          {showBack && onBack && (
            <button
              onClick={onBack}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: '1px solid #E5E7EB',
                background: 'white',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 500,
                color: '#6B7280',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#F9FAFB';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'white';
              }}
            >
              <ArrowLeft style={{ width: '16px', height: '16px' }} />
              Back
            </button>
          )}
          {showNext && onNext && (
            <button
              onClick={onNext}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                background: '#6C63FF',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 500,
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s',
                boxShadow: '0 2px 8px rgba(124, 133, 237, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#6B75D8';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#6C63FF';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Next
              <ArrowRight style={{ width: '16px', height: '16px' }} />
            </button>
          )}
        </div>
      </motion.div>
    </>
  );
}
