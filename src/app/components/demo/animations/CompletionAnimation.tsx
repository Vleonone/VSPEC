/**
 * CompletionAnimation - Shows successful completion
 * Uses realistic MockWorkspace layout
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Download, Share2, Sparkles, CheckCircle, FileText } from 'lucide-react';
import MockWorkspace from '../mockups/MockWorkspace';

interface CompletionAnimationProps {
  isActive: boolean;
  onComplete?: () => void;
  compact?: boolean;
}

export default function CompletionAnimation({
  isActive,
  onComplete,
  compact = false,
}: CompletionAnimationProps) {
  const [showCheck, setShowCheck] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showActions, setShowActions] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setShowCheck(false);
      setShowStats(false);
      setShowActions(false);
      return;
    }

    // Animation timing (20% slower)
    const timer1 = setTimeout(() => setShowCheck(true), 360);
    const timer2 = setTimeout(() => setShowStats(true), 1200);
    const timer3 = setTimeout(() => setShowActions(true), 2160);
    const timer4 = setTimeout(() => onComplete?.(), 3360);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [isActive, onComplete]);

  // Editor content - final optimized document
  const editorContent = (
    <div style={{ padding: '12px', height: '100%', position: 'relative' }}>
      {/* Success overlay */}
      <AnimatePresence>
        {showCheck && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(16, 185, 129, 0.03)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
            }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 32px rgba(16, 185, 129, 0.3)',
              }}
            >
              <motion.div
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <Check size={32} color="#FFFFFF" strokeWidth={3} />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Document content (faded behind success) */}
      <div style={{ fontSize: '10px', lineHeight: 1.6, color: '#1A1A1A', opacity: showCheck ? 0.3 : 1 }}>
        <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
          # API Specification
        </div>
        <div style={{ color: '#6B7280', marginBottom: '6px', fontWeight: 500 }}>
          ## 1. Overview
        </div>
        <div style={{ marginBottom: '4px' }}>
          This document describes the REST API endpoints for data access.
        </div>
        <div style={{ marginBottom: '4px' }}>
          The API uses JSON format for all requests.
        </div>
        <div style={{ color: '#6B7280', marginBottom: '6px', fontWeight: 500, marginTop: '8px' }}>
          ## 2. Authentication
        </div>
        <div>
          All API requests require Bearer token authentication.
        </div>
      </div>
    </div>
  );

  // AI Panel content - completion summary
  const aiPanelContent = (
    <div style={{ padding: '8px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Success Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          padding: '10px',
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.1) 100%)',
          borderRadius: '8px',
          marginBottom: '8px',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: '#10B981',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 6px',
          }}
        >
          <CheckCircle size={16} color="#FFFFFF" />
        </motion.div>
        <div style={{ fontSize: '10px', fontWeight: 600, color: '#10B981' }}>
          Document Optimized!
        </div>
      </motion.div>

      {/* Stats */}
      <AnimatePresence>
        {showStats && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ marginBottom: '8px' }}
          >
            <div style={{ fontSize: '8px', color: '#6B7280', marginBottom: '6px', fontWeight: 600 }}>
              Summary
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                style={{
                  padding: '6px',
                  background: 'rgba(16, 185, 129, 0.08)',
                  borderRadius: '4px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#10B981' }}>3</div>
                <div style={{ fontSize: '7px', color: '#6B7280' }}>Issues Fixed</div>
              </motion.div>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{
                  padding: '6px',
                  background: 'rgba(124, 133, 237, 0.08)',
                  borderRadius: '4px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#7C85ED' }}>1</div>
                <div style={{ fontSize: '7px', color: '#6B7280' }}>Reorg</div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions */}
      <AnimatePresence>
        {showActions && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}
          >
            <div style={{ fontSize: '8px', color: '#6B7280', marginBottom: '2px', fontWeight: 600 }}>
              Actions
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '8px',
                background: '#7C85ED',
                borderRadius: '6px',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                cursor: 'pointer',
              }}
            >
              <Download size={10} color="#FFFFFF" />
              <span style={{ fontSize: '9px', fontWeight: 600, color: '#FFFFFF' }}>Export</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '8px',
                background: 'transparent',
                borderRadius: '6px',
                border: '1px solid #E5E5E5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                cursor: 'pointer',
              }}
            >
              <Share2 size={10} color="#6B7280" />
              <span style={{ fontSize: '9px', fontWeight: 500, color: '#6B7280' }}>Share</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: compact ? '4px' : '16px',
      }}
    >
      <MockWorkspace
        editorContent={editorContent}
        aiPanelContent={aiPanelContent}
        showAIPanel={true}
        activeFile="api-spec"
        compact={compact}
      />
    </div>
  );
}
