/**
 * DocumentUploadAnimation - Shows document being dragged into workspace
 * Uses realistic MockWorkspace layout
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Upload, Plus } from 'lucide-react';
import MockWorkspace from '../mockups/MockWorkspace';

interface DocumentUploadAnimationProps {
  isActive: boolean;
  onComplete?: () => void;
  compact?: boolean;
}

export default function DocumentUploadAnimation({
  isActive,
  onComplete,
  compact = false,
}: DocumentUploadAnimationProps) {
  const [phase, setPhase] = useState<'initial' | 'dragging' | 'dropped' | 'opened'>('initial');

  useEffect(() => {
    if (!isActive) {
      setPhase('initial');
      return;
    }

    // Animation sequence (20% slower)
    const timer1 = setTimeout(() => setPhase('dragging'), 600);
    const timer2 = setTimeout(() => setPhase('dropped'), 2400);
    const timer3 = setTimeout(() => setPhase('opened'), 3600);
    const timer4 = setTimeout(() => {
      onComplete?.();
    }, 4560);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [isActive, onComplete]);

  // Custom editor content based on phase
  const editorContent = (
    <div style={{ padding: '12px', height: '100%' }}>
      <AnimatePresence mode="wait">
        {phase === 'initial' && (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'rgba(124, 133, 237, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Plus size={20} color="#7C85ED" />
            </div>
            <p style={{ fontSize: '10px', color: '#9CA3AF', margin: 0 }}>
              No document open
            </p>
          </motion.div>
        )}

        {phase === 'dragging' && (
          <motion.div
            key="dragging"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              background: 'rgba(124, 133, 237, 0.05)',
              border: '2px dashed #7C85ED',
              borderRadius: '8px',
              margin: '-12px',
              padding: '12px',
            }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: '#7C85ED',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Upload size={20} color="#FFFFFF" />
            </motion.div>
            <p style={{ fontSize: '10px', color: '#7C85ED', fontWeight: 500, margin: 0 }}>
              Drop to upload
            </p>
          </motion.div>
        )}

        {(phase === 'dropped' || phase === 'opened') && (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: '10px', lineHeight: 1.6, color: '#1A1A1A' }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: '#1A1A1A' }}
            >
              # API Specification
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{ color: '#6B7280', marginBottom: '6px', fontWeight: 500 }}
            >
              ## 1. Overview
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{ marginBottom: '4px' }}
            >
              This document describes the REST API...
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{ marginBottom: '4px' }}
            >
              The API uses JSON format for all requests.
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              style={{ color: '#6B7280', marginBottom: '6px', fontWeight: 500, marginTop: '8px' }}
            >
              ## 2. Authentication
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              All API requests require Bearer token...
            </motion.div>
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
        position: 'relative',
        padding: compact ? '4px' : '16px',
      }}
    >
      <MockWorkspace
        editorContent={editorContent}
        showAIPanel={phase === 'opened'}
        highlightFileTree={phase === 'dropped'}
        highlightEditor={phase === 'dragging'}
        activeFile={phase === 'opened' ? 'api-spec' : ''}
        compact={compact}
      />

      {/* Floating Document (during drag animation) */}
      <AnimatePresence>
        {phase === 'dragging' && (
          <motion.div
            initial={{ x: -150, y: -80, opacity: 0, rotate: -15 }}
            animate={{ x: 50, y: 20, opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            transition={{
              type: 'spring',
              stiffness: 150,
              damping: 20,
            }}
            style={{
              position: 'absolute',
              width: '50px',
              height: '65px',
              background: '#FFFFFF',
              borderRadius: '6px',
              border: '1px solid rgba(124, 133, 237, 0.3)',
              boxShadow: '0 8px 32px rgba(124, 133, 237, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'grabbing',
              zIndex: 10,
            }}
          >
            <FileText size={20} color="#7C85ED" />
            <div style={{ marginTop: '4px', width: '80%' }}>
              <div style={{ height: '3px', background: 'rgba(0,0,0,0.1)', borderRadius: '2px', marginBottom: '2px' }} />
              <div style={{ height: '3px', background: 'rgba(0,0,0,0.1)', borderRadius: '2px', width: '60%' }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success indicator */}
      <AnimatePresence>
        {phase === 'dropped' && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            style={{
              position: 'absolute',
              top: '20%',
              left: '15%',
              padding: '6px 12px',
              background: '#10B981',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
              zIndex: 10,
            }}
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              style={{ color: '#FFFFFF', fontSize: '11px' }}
            >
              ✓
            </motion.span>
            <span style={{ color: '#FFFFFF', fontSize: '10px', fontWeight: 500 }}>
              File added
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
