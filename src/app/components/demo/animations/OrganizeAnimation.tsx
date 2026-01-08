/**
 * OrganizeAnimation - Shows smart document organization
 * Uses realistic MockWorkspace layout
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, ArrowUpDown, CheckCircle, Sparkles } from 'lucide-react';
import MockWorkspace from '../mockups/MockWorkspace';

interface OrganizeAnimationProps {
  isActive: boolean;
  onComplete?: () => void;
  compact?: boolean;
}

export default function OrganizeAnimation({
  isActive,
  onComplete,
  compact = false,
}: OrganizeAnimationProps) {
  const [phase, setPhase] = useState<'idle' | 'analyzing' | 'reordering' | 'complete'>('idle');
  const [sectionOrder, setSectionOrder] = useState([0, 1, 2, 3]);

  useEffect(() => {
    if (!isActive) {
      setPhase('idle');
      setSectionOrder([0, 1, 2, 3]);
      return;
    }

    setPhase('analyzing');

    // Animation timing (20% slower)
    const timer1 = setTimeout(() => setPhase('reordering'), 1200);
    const timer2 = setTimeout(() => setSectionOrder([0, 2, 1, 3]), 1800);
    const timer3 = setTimeout(() => setPhase('complete'), 3600);
    const timer4 = setTimeout(() => onComplete?.(), 4560);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [isActive, onComplete]);

  const sections = [
    { id: 0, title: '# API Specification', level: 0 },
    { id: 1, title: '## Authentication', level: 1 },
    { id: 2, title: '## Overview', level: 1 },
    { id: 3, title: '## Endpoints', level: 1 },
  ];

  // Editor content with reordering animation
  const editorContent = (
    <div style={{ padding: '12px', height: '100%' }}>
      <div style={{ fontSize: '10px', lineHeight: 1.6, color: '#1A1A1A' }}>
        {sectionOrder.map((sectionId, visualIndex) => {
          const section = sections[sectionId];
          const isMoving = phase === 'reordering' && (sectionId === 1 || sectionId === 2);

          return (
            <motion.div
              key={section.id}
              layout
              initial={false}
              animate={{
                y: 0,
                background: isMoving ? 'rgba(124, 133, 237, 0.1)' : 'transparent',
              }}
              transition={{
                layout: { type: 'spring', stiffness: 300, damping: 30 },
              }}
              style={{
                padding: section.level === 0 ? '4px 0' : '4px 8px',
                marginBottom: '4px',
                borderRadius: '4px',
                borderLeft: section.level === 1 ? '2px solid #E5E5E5' : 'none',
              }}
            >
              <span
                style={{
                  fontSize: section.level === 0 ? '13px' : '11px',
                  fontWeight: section.level === 0 ? 600 : 500,
                  color: section.level === 0 ? '#1A1A1A' : '#6B7280',
                }}
              >
                {section.title}
              </span>
              {section.level === 1 && (
                <div style={{ marginTop: '2px', fontSize: '9px', color: '#9CA3AF' }}>
                  {section.id === 1 && 'Bearer token setup...'}
                  {section.id === 2 && 'API introduction...'}
                  {section.id === 3 && 'GET, POST, PUT...'}
                </div>
              )}
            </motion.div>
          );
        })}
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
          background: phase === 'complete'
            ? 'rgba(16, 185, 129, 0.1)'
            : 'linear-gradient(135deg, rgba(124, 133, 237, 0.15) 0%, rgba(99, 102, 241, 0.1) 100%)',
          borderRadius: '6px',
          marginBottom: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        {phase === 'complete' ? (
          <CheckCircle size={12} color="#10B981" />
        ) : (
          <Layers size={12} color="#7C85ED" />
        )}
        <span
          style={{
            fontSize: '9px',
            fontWeight: 600,
            color: phase === 'complete' ? '#10B981' : '#7C85ED',
          }}
        >
          {phase === 'analyzing' && 'Analyzing...'}
          {phase === 'reordering' && 'Reorganizing...'}
          {phase === 'complete' && 'Organized!'}
          {phase === 'idle' && 'Smart Organize'}
        </span>
      </div>

      {/* Suggestion */}
      <AnimatePresence>
        {(phase === 'analyzing' || phase === 'reordering') && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              padding: '8px',
              background: '#FFFBEB',
              borderRadius: '6px',
              marginBottom: '8px',
              border: '1px solid #FCD34D',
            }}
          >
            <div style={{ fontSize: '8px', color: '#B45309', fontWeight: 600, marginBottom: '2px' }}>
              Suggestion
            </div>
            <div style={{ fontSize: '8px', color: '#92400E' }}>
              Move "Overview" before "Authentication" for better flow
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Structure Preview */}
      <div style={{ fontSize: '8px', color: '#6B7280', marginBottom: '6px', fontWeight: 600 }}>
        Document Structure
      </div>
      <div style={{ flex: 1 }}>
        {sectionOrder.map((sectionId, index) => {
          const section = sections[sectionId];
          const isHighlighted = phase === 'reordering' && (sectionId === 1 || sectionId === 2);

          return (
            <motion.div
              key={section.id}
              layout
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px',
                marginLeft: section.level === 1 ? '8px' : '0',
                background: isHighlighted ? 'rgba(124, 133, 237, 0.1)' : 'transparent',
                borderRadius: '3px',
                marginBottom: '2px',
              }}
            >
              <div
                style={{
                  width: '4px',
                  height: '4px',
                  borderRadius: '50%',
                  background: phase === 'complete' ? '#10B981' : '#7C85ED',
                }}
              />
              <span style={{ fontSize: '8px', color: '#6B7280' }}>
                {section.title.replace(/^#+\s*/, '')}
              </span>
              {isHighlighted && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <ArrowUpDown size={8} color="#7C85ED" />
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Result */}
      <AnimatePresence>
        {phase === 'complete' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              padding: '6px',
              background: 'rgba(16, 185, 129, 0.1)',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <CheckCircle size={10} color="#10B981" />
            <span style={{ fontSize: '8px', color: '#10B981', fontWeight: 500 }}>
              Structure optimized
            </span>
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
        highlightEditor={phase === 'reordering'}
        activeFile="api-spec"
        compact={compact}
      />
    </div>
  );
}
