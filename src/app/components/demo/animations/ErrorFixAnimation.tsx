/**
 * ErrorFixAnimation - Shows errors being automatically fixed
 * Uses realistic MockWorkspace layout
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Wand2, Sparkles, Loader2 } from 'lucide-react';
import MockWorkspace from '../mockups/MockWorkspace';

interface ErrorFixAnimationProps {
  isActive: boolean;
  onComplete?: () => void;
  compact?: boolean;
}

interface FixItem {
  id: number;
  original: string;
  fixed: string;
  type: string;
}

const FIXES: FixItem[] = [
  { id: 1, original: 'endpoint', fixed: 'endpoints', type: 'Grammar' },
  { id: 2, original: 'json', fixed: 'JSON', type: 'Style' },
  { id: 3, original: 'requires', fixed: 'require', type: 'Grammar' },
];

export default function ErrorFixAnimation({
  isActive,
  onComplete,
  compact = false,
}: ErrorFixAnimationProps) {
  const [currentFixIndex, setCurrentFixIndex] = useState(-1);
  const [fixedItems, setFixedItems] = useState<number[]>([]);
  const [phase, setPhase] = useState<'idle' | 'fixing' | 'complete'>('idle');

  useEffect(() => {
    if (!isActive) {
      setCurrentFixIndex(-1);
      setFixedItems([]);
      setPhase('idle');
      return;
    }

    setPhase('fixing');
    let index = 0;

    // Animation timing (20% slower)
    const fixInterval = setInterval(() => {
      if (index < FIXES.length) {
        setCurrentFixIndex(index);
        setTimeout(() => {
          setFixedItems((prev) => [...prev, FIXES[index].id]);
        }, 960);
        index++;
      } else {
        clearInterval(fixInterval);
        setPhase('complete');
        setTimeout(() => {
          onComplete?.();
        }, 600);
      }
    }, 1440);

    return () => clearInterval(fixInterval);
  }, [isActive, onComplete]);

  // Editor content with fix animations
  const editorContent = (
    <div style={{ padding: '12px', height: '100%' }}>
      <div style={{ fontSize: '10px', lineHeight: 1.8, color: '#1A1A1A' }}>
        <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
          # API Specification
        </div>
        <div style={{ color: '#6B7280', marginBottom: '6px', fontWeight: 500 }}>
          ## 1. Overview
        </div>

        {/* Line 1 */}
        <div style={{ marginBottom: '4px' }}>
          <span>This document describes the REST API </span>
          <AnimatePresence mode="wait">
            {!fixedItems.includes(1) ? (
              <motion.span
                key="error1"
                exit={{ opacity: 0, scale: 0.8 }}
                style={{
                  background: currentFixIndex === 0 ? 'rgba(124, 133, 237, 0.2)' : 'rgba(239, 68, 68, 0.15)',
                  borderBottom: currentFixIndex === 0 ? '2px solid #7C85ED' : '2px wavy #EF4444',
                  padding: '0 2px',
                }}
              >
                endpoint
              </motion.span>
            ) : (
              <motion.span
                key="fixed1"
                initial={{ opacity: 0, scale: 0.8, background: 'rgba(16, 185, 129, 0.3)' }}
                animate={{ opacity: 1, scale: 1, background: 'rgba(16, 185, 129, 0)' }}
                transition={{ duration: 0.5 }}
                style={{ color: '#10B981', fontWeight: 500 }}
              >
                endpoints
              </motion.span>
            )}
          </AnimatePresence>
          <span> for data access.</span>
        </div>

        {/* Line 2 */}
        <div style={{ marginBottom: '4px' }}>
          <span>The API uses </span>
          <AnimatePresence mode="wait">
            {!fixedItems.includes(2) ? (
              <motion.span
                key="error2"
                exit={{ opacity: 0, scale: 0.8 }}
                style={{
                  background: currentFixIndex === 1 ? 'rgba(124, 133, 237, 0.2)' : 'rgba(245, 158, 11, 0.15)',
                  borderBottom: currentFixIndex === 1 ? '2px solid #7C85ED' : '2px wavy #F59E0B',
                  padding: '0 2px',
                }}
              >
                json
              </motion.span>
            ) : (
              <motion.span
                key="fixed2"
                initial={{ opacity: 0, scale: 0.8, background: 'rgba(16, 185, 129, 0.3)' }}
                animate={{ opacity: 1, scale: 1, background: 'rgba(16, 185, 129, 0)' }}
                transition={{ duration: 0.5 }}
                style={{ color: '#10B981', fontWeight: 500 }}
              >
                JSON
              </motion.span>
            )}
          </AnimatePresence>
          <span> format for all requests.</span>
        </div>

        <div style={{ color: '#6B7280', marginBottom: '6px', fontWeight: 500, marginTop: '8px' }}>
          ## 2. Authentication
        </div>

        {/* Line 3 */}
        <div style={{ marginBottom: '4px' }}>
          <span>All API requests </span>
          <AnimatePresence mode="wait">
            {!fixedItems.includes(3) ? (
              <motion.span
                key="error3"
                exit={{ opacity: 0, scale: 0.8 }}
                style={{
                  background: currentFixIndex === 2 ? 'rgba(124, 133, 237, 0.2)' : 'rgba(239, 68, 68, 0.15)',
                  borderBottom: currentFixIndex === 2 ? '2px solid #7C85ED' : '2px wavy #EF4444',
                  padding: '0 2px',
                }}
              >
                requires
              </motion.span>
            ) : (
              <motion.span
                key="fixed3"
                initial={{ opacity: 0, scale: 0.8, background: 'rgba(16, 185, 129, 0.3)' }}
                animate={{ opacity: 1, scale: 1, background: 'rgba(16, 185, 129, 0)' }}
                transition={{ duration: 0.5 }}
                style={{ color: '#10B981', fontWeight: 500 }}
              >
                require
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
      {/* Header */}
      <div
        style={{
          padding: '8px',
          background: 'linear-gradient(135deg, rgba(124, 133, 237, 0.15) 0%, rgba(99, 102, 241, 0.1) 100%)',
          borderRadius: '6px',
          marginBottom: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <Wand2 size={12} color="#7C85ED" />
        <span style={{ fontSize: '9px', fontWeight: 600, color: '#7C85ED' }}>
          Auto-Fix
        </span>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: '8px', color: phase === 'complete' ? '#10B981' : '#7C85ED' }}>
          {fixedItems.length}/{FIXES.length}
        </span>
      </div>

      {/* Fix List */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {FIXES.map((fix, index) => {
          const isFixed = fixedItems.includes(fix.id);
          const isFixing = currentFixIndex === index && !isFixed;

          return (
            <motion.div
              key={fix.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              style={{
                padding: '6px',
                background: isFixing
                  ? 'rgba(124, 133, 237, 0.1)'
                  : isFixed
                  ? 'rgba(16, 185, 129, 0.08)'
                  : 'rgba(0, 0, 0, 0.02)',
                borderRadius: '4px',
                marginBottom: '4px',
                border: isFixing ? '1px solid rgba(124, 133, 237, 0.3)' : '1px solid transparent',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
                <span
                  style={{
                    fontSize: '7px',
                    fontWeight: 600,
                    color: isFixed ? '#10B981' : '#EF4444',
                    textTransform: 'uppercase',
                  }}
                >
                  {fix.type}
                </span>
                {isFixed ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: '#10B981',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Check size={8} color="#FFFFFF" />
                  </motion.div>
                ) : isFixing ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Loader2 size={10} color="#7C85ED" />
                  </motion.div>
                ) : null}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '8px' }}>
                <span style={{ color: isFixed ? '#9CA3AF' : '#EF4444', textDecoration: isFixed ? 'line-through' : 'none' }}>
                  {fix.original}
                </span>
                <span style={{ color: '#9CA3AF' }}>→</span>
                <span style={{ color: isFixed ? '#10B981' : '#6B7280' }}>
                  {fix.fixed}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Progress */}
      <div
        style={{
          height: '3px',
          background: 'rgba(0, 0, 0, 0.1)',
          borderRadius: '2px',
          overflow: 'hidden',
          marginTop: '8px',
        }}
      >
        <motion.div
          animate={{ width: `${(fixedItems.length / FIXES.length) * 100}%` }}
          style={{
            height: '100%',
            background: phase === 'complete' ? '#10B981' : '#7C85ED',
          }}
        />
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
        highlightAIPanel={phase === 'fixing'}
        activeFile="api-spec"
        compact={compact}
      />
    </div>
  );
}
