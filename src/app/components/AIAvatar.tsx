/**
 * AIAvatar - Animated AI Assistant Avatar
 * A friendly, professional AI character for VSPEC
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// AI Assistant identity
export const AI_IDENTITY = {
  name: 'Kai',
  title: 'AI Assistant',
  fullName: 'VSPEC Kai',
  greeting: "Hi! I'm Kai, your AI documentation assistant.",
  personality: ['helpful', 'precise', 'friendly'],
};

interface AIAvatarProps {
  size?: number;
  isThinking?: boolean;
  isTyping?: boolean;
  mood?: 'neutral' | 'happy' | 'thinking' | 'working';
  showName?: boolean;
  showStatus?: boolean;
  variant?: 'default' | 'minimal' | 'chat';
}

export function AIAvatar({
  size = 40,
  isThinking = false,
  isTyping = false,
  mood = 'neutral',
  showName = false,
  showStatus = false,
  variant = 'default',
}: AIAvatarProps) {
  const [eyeBlink, setEyeBlink] = useState(false);
  const [currentMood, setCurrentMood] = useState(mood);

  // Auto blink effect
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setEyeBlink(true);
      setTimeout(() => setEyeBlink(false), 150);
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  // Update mood based on state
  useEffect(() => {
    if (isThinking || isTyping) {
      setCurrentMood('thinking');
    } else {
      setCurrentMood(mood);
    }
  }, [isThinking, isTyping, mood]);

  const getEyeStyle = () => {
    if (eyeBlink) return { scaleY: 0.1 };
    if (currentMood === 'thinking') return { y: -1 };
    if (currentMood === 'happy') return { scaleY: 0.7, y: 1 };
    return {};
  };

  const getMouthPath = () => {
    switch (currentMood) {
      case 'happy':
        return 'M 8,14 Q 12,18 16,14';
      case 'thinking':
        return 'M 9,15 L 15,15';
      case 'working':
        return 'M 8,14 Q 12,16 16,14';
      default:
        return 'M 9,14 Q 12,16 15,14';
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      {/* Avatar Container */}
      <motion.div
        animate={isThinking ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 1.5, repeat: isThinking ? Infinity : 0 }}
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #7C85ED 0%, #5B65D8 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          boxShadow: isThinking || isTyping
            ? '0 0 20px rgba(124, 133, 237, 0.4)'
            : '0 2px 8px rgba(124, 133, 237, 0.2)',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        {/* Face SVG */}
        <svg
          width={size * 0.6}
          height={size * 0.6}
          viewBox="0 0 24 24"
          fill="none"
        >
          {/* Left Eye */}
          <motion.ellipse
            cx="8"
            cy="10"
            rx="2"
            ry="2.5"
            fill="white"
            animate={getEyeStyle()}
            transition={{ duration: 0.1 }}
          />
          {/* Right Eye */}
          <motion.ellipse
            cx="16"
            cy="10"
            rx="2"
            ry="2.5"
            fill="white"
            animate={getEyeStyle()}
            transition={{ duration: 0.1 }}
          />
          {/* Mouth */}
          <motion.path
            d={getMouthPath()}
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            initial={false}
            animate={{ d: getMouthPath() }}
            transition={{ duration: 0.3 }}
          />
        </svg>

        {/* Thinking dots animation */}
        <AnimatePresence>
          {(isThinking || isTyping) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              style={{
                position: 'absolute',
                bottom: -4,
                right: -4,
                background: '#10B981',
                borderRadius: '50%',
                width: size * 0.35,
                height: size * 0.35,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid white',
              }}
            >
              <ThinkingDots size={size * 0.2} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sparkle effect when working */}
        {currentMood === 'working' && (
          <motion.div
            animate={{
              rotate: 360,
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              rotate: { duration: 3, repeat: Infinity, ease: 'linear' },
              opacity: { duration: 1.5, repeat: Infinity },
            }}
            style={{
              position: 'absolute',
              inset: -3,
              borderRadius: '50%',
              border: '2px dashed rgba(255, 255, 255, 0.3)',
            }}
          />
        )}
      </motion.div>

      {/* Name and Status */}
      {(showName || showStatus) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {showName && (
            <span
              style={{
                fontSize: variant === 'chat' ? '13px' : '14px',
                fontWeight: 600,
                color: '#7C85ED',
              }}
            >
              {AI_IDENTITY.name}
            </span>
          )}
          {showStatus && (
            <span
              style={{
                fontSize: '11px',
                color: isThinking || isTyping ? '#10B981' : '#9CA3AF',
              }}
            >
              {isThinking
                ? 'Thinking...'
                : isTyping
                ? 'Typing...'
                : 'AI Assistant'}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

// Typing indicator component
function ThinkingDots({ size = 8 }: { size?: number }) {
  return (
    <div style={{ display: 'flex', gap: size * 0.3 }}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -size * 0.3, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.15,
          }}
          style={{
            width: size * 0.2,
            height: size * 0.2,
            borderRadius: '50%',
            background: 'white',
          }}
        />
      ))}
    </div>
  );
}

// Standalone Typing Indicator for chat
export function TypingIndicator({
  colors
}: {
  colors: { surface: string; text: string; textSecondary: string; accent: string }
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        padding: '12px',
        background: colors.surface,
        borderRadius: '12px',
      }}
    >
      <AIAvatar size={32} isTyping showName={false} variant="chat" />
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontSize: '12px',
            fontWeight: 600,
            color: colors.accent,
            marginBottom: '6px',
          }}
        >
          {AI_IDENTITY.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -4, 0],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.15,
              }}
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: colors.textSecondary,
              }}
            />
          ))}
          <span
            style={{
              marginLeft: '8px',
              fontSize: '12px',
              color: colors.textSecondary,
            }}
          >
            is typing...
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// Chat message header with AI avatar
export function AIChatHeader({
  isAI,
  colors,
  isProcessing = false,
}: {
  isAI: boolean;
  colors: { text: string; textSecondary: string; accent: string };
  isProcessing?: boolean;
}) {
  if (isAI) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <AIAvatar
          size={24}
          isThinking={isProcessing}
          mood={isProcessing ? 'thinking' : 'neutral'}
          variant="chat"
        />
        <span
          style={{
            fontSize: '12px',
            fontWeight: 600,
            color: colors.accent,
          }}
        >
          {AI_IDENTITY.name}
        </span>
      </div>
    );
  }

  return (
    <span
      style={{
        fontSize: '12px',
        fontWeight: 600,
        color: colors.accent,
      }}
    >
      You
    </span>
  );
}

export default AIAvatar;
