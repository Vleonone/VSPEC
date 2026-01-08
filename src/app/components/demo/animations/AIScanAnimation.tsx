/**
 * AIScanAnimation - Shows AI scanning document content
 * Uses realistic MockWorkspace layout
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import MockWorkspace from '../mockups/MockWorkspace';

interface AIScanAnimationProps {
  isActive: boolean;
  onComplete?: () => void;
  compact?: boolean;
}

export default function AIScanAnimation({
  isActive,
  onComplete,
  compact = false,
}: AIScanAnimationProps) {
  const [scanProgress, setScanProgress] = useState(0);
  const [issuesFound, setIssuesFound] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'scanning' | 'found' | 'complete'>('idle');

  useEffect(() => {
    if (!isActive) {
      setScanProgress(0);
      setIssuesFound(0);
      setPhase('idle');
      return;
    }

    setPhase('scanning');

    // Progress animation (20% slower)
    const progressInterval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 96);

    // Issue detection (20% slower)
    const timer1 = setTimeout(() => setIssuesFound(1), 1800);
    const timer2 = setTimeout(() => setIssuesFound(2), 3000);
    const timer3 = setTimeout(() => setIssuesFound(3), 4200);
    const timer4 = setTimeout(() => setPhase('complete'), 5400);
    const timer5 = setTimeout(() => onComplete?.(), 5760);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, [isActive, onComplete]);

  // Editor content with scan highlighting
  const editorContent = (
    <div style={{ padding: '12px', height: '100%', position: 'relative' }}>
      {/* Scan line animation */}
      {phase === 'scanning' && (
        <motion.div
          initial={{ top: 0 }}
          animate={{ top: '100%' }}
          transition={{ duration: 4, ease: 'linear' }}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #7C85ED, transparent)',
            boxShadow: '0 0 10px #7C85ED',
            zIndex: 10,
          }}
        />
      )}

      <div style={{ fontSize: '10px', lineHeight: 1.6, color: '#1A1A1A' }}>
        <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
          # API Specification
        </div>
        <div style={{ color: '#6B7280', marginBottom: '6px', fontWeight: 500 }}>
          ## 1. Overview
        </div>

        {/* Line with issue */}
        <div style={{ marginBottom: '4px', position: 'relative' }}>
          <span>This document describes the REST API</span>
          <AnimatePresence>
            {issuesFound >= 1 && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  background: 'rgba(239, 68, 68, 0.15)',
                  borderBottom: '2px wavy #EF4444',
                  padding: '0 2px',
                  marginLeft: '2px',
                }}
              >
                endpoint
              </motion.span>
            )}
          </AnimatePresence>
          <span>s for data access.</span>
        </div>

        <div style={{ marginBottom: '4px', position: 'relative' }}>
          <span>The API uses </span>
          <AnimatePresence>
            {issuesFound >= 2 && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  background: 'rgba(245, 158, 11, 0.15)',
                  borderBottom: '2px wavy #F59E0B',
                  padding: '0 2px',
                }}
              >
                json
              </motion.span>
            )}
          </AnimatePresence>
          <span> format for all requests.</span>
        </div>

        <div style={{ color: '#6B7280', marginBottom: '6px', fontWeight: 500, marginTop: '8px' }}>
          ## 2. Authentication
        </div>

        <div style={{ marginBottom: '4px', position: 'relative' }}>
          <span>All API requests </span>
          <AnimatePresence>
            {issuesFound >= 3 && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  background: 'rgba(239, 68, 68, 0.15)',
                  borderBottom: '2px wavy #EF4444',
                  padding: '0 2px',
                }}
              >
                requires
              </motion.span>
            )}
          </AnimatePresence>
          <span> Bearer token authentication.</span>
        </div>
      </div>
    </div>
  );

  // AI Panel content
  const aiPanelContent = (
    <div style={{ padding: '8px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Scan Status */}
      <div
        style={{
          padding: '8px',
          background: phase === 'complete' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(124, 133, 237, 0.1)',
          borderRadius: '6px',
          marginBottom: '8px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
          {phase === 'scanning' ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              <Loader2 size={12} color="#7C85ED" />
            </motion.div>
          ) : phase === 'complete' ? (
            <CheckCircle size={12} color="#10B981" />
          ) : (
            <Sparkles size={12} color="#7C85ED" />
          )}
          <span style={{ fontSize: '9px', fontWeight: 600, color: phase === 'complete' ? '#10B981' : '#7C85ED' }}>
            {phase === 'scanning' ? 'Scanning...' : phase === 'complete' ? 'Complete' : 'AI Analysis'}
          </span>
        </div>

        {/* Progress Bar */}
        <div
          style={{
            height: '4px',
            background: 'rgba(0, 0, 0, 0.1)',
            borderRadius: '2px',
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${scanProgress}%` }}
            style={{
              height: '100%',
              background: phase === 'complete' ? '#10B981' : '#7C85ED',
              borderRadius: '2px',
            }}
          />
        </div>
      </div>

      {/* Issues Found */}
      <div style={{ fontSize: '9px', color: '#6B7280', marginBottom: '6px' }}>
        Issues Found: <span style={{ color: '#EF4444', fontWeight: 600 }}>{issuesFound}</span>
      </div>

      {/* Issue List */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <AnimatePresence>
          {issuesFound >= 1 && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              style={{
                padding: '6px',
                background: 'rgba(239, 68, 68, 0.08)',
                borderRadius: '4px',
                marginBottom: '4px',
                borderLeft: '2px solid #EF4444',
              }}
            >
              <div style={{ fontSize: '8px', color: '#EF4444', fontWeight: 600 }}>Grammar</div>
              <div style={{ fontSize: '8px', color: '#6B7280' }}>Missing article</div>
            </motion.div>
          )}
          {issuesFound >= 2 && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              style={{
                padding: '6px',
                background: 'rgba(245, 158, 11, 0.08)',
                borderRadius: '4px',
                marginBottom: '4px',
                borderLeft: '2px solid #F59E0B',
              }}
            >
              <div style={{ fontSize: '8px', color: '#F59E0B', fontWeight: 600 }}>Style</div>
              <div style={{ fontSize: '8px', color: '#6B7280' }}>Use uppercase</div>
            </motion.div>
          )}
          {issuesFound >= 3 && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              style={{
                padding: '6px',
                background: 'rgba(239, 68, 68, 0.08)',
                borderRadius: '4px',
                borderLeft: '2px solid #EF4444',
              }}
            >
              <div style={{ fontSize: '8px', color: '#EF4444', fontWeight: 600 }}>Grammar</div>
              <div style={{ fontSize: '8px', color: '#6B7280' }}>Subject-verb</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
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
        highlightAIPanel={phase === 'scanning'}
        highlightEditor={issuesFound > 0}
        compact={compact}
        activeFile="api-spec"
        filesWithIssues={issuesFound > 0 ? ['api-spec'] : []}
      />
    </div>
  );
}
