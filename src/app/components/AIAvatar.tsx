/**
 * AIAvatar - VSPEC Branded AI Assistant Avatar
 * Advanced animated logo with eyes and expressions
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// AI Assistant identity - Using VSPEC brand
export const AI_IDENTITY = {
  name: 'VSPEC',
  title: 'AI Assistant',
  fullName: 'VSPEC AI',
  greeting: "Hi! I'm VSPEC, your AI documentation assistant.",
  personality: ['helpful', 'precise', 'professional'],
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
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
  const [pulsePhase, setPulsePhase] = useState(0);

  // Auto blink effect - more natural timing
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setEyeBlink(true);
      setTimeout(() => setEyeBlink(false), 120);
    }, 2500 + Math.random() * 2500);

    return () => clearInterval(blinkInterval);
  }, []);

  // Subtle eye movement for life-like effect
  useEffect(() => {
    const moveInterval = setInterval(() => {
      if (!isThinking && !isTyping) {
        setEyePosition({
          x: (Math.random() - 0.5) * 1.5,
          y: (Math.random() - 0.5) * 1,
        });
      }
    }, 2000 + Math.random() * 1500);

    return () => clearInterval(moveInterval);
  }, [isThinking, isTyping]);

  // Pulse animation phase
  useEffect(() => {
    if (isThinking || isTyping) {
      const pulseInterval = setInterval(() => {
        setPulsePhase(prev => (prev + 1) % 360);
      }, 50);
      return () => clearInterval(pulseInterval);
    }
  }, [isThinking, isTyping]);

  // Update mood based on state
  useEffect(() => {
    if (isThinking || isTyping) {
      setCurrentMood('thinking');
      setEyePosition({ x: 0, y: -0.5 }); // Look slightly up when thinking
    } else {
      setCurrentMood(mood);
    }
  }, [isThinking, isTyping, mood]);

  // Eye styles based on mood
  const getEyeStyle = () => {
    const base = { x: eyePosition.x, y: eyePosition.y };
    if (eyeBlink) return { ...base, scaleY: 0.1 };
    if (currentMood === 'thinking') return { ...base, y: -1 };
    if (currentMood === 'happy') return { ...base, scaleY: 0.75 };
    return base;
  };

  // Dynamic glow intensity
  const glowIntensity = isThinking || isTyping
    ? 0.4 + Math.sin(pulsePhase * Math.PI / 180) * 0.2
    : 0.15;

  // Scale factor for elements relative to size
  const scale = size / 48;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      {/* Avatar Container with Glow */}
      <motion.div
        animate={isThinking ? { scale: [1, 1.03, 1] } : {}}
        transition={{ duration: 2, repeat: isThinking ? Infinity : 0, ease: 'easeInOut' }}
        style={{
          width: size,
          height: size,
          position: 'relative',
          filter: `drop-shadow(0 0 ${8 * scale}px rgba(124, 133, 237, ${glowIntensity}))`,
          transition: 'filter 0.3s ease',
        }}
      >
        {/* VSPEC Logo SVG with Animated Eyes */}
        <svg
          width={size}
          height={size}
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: 'visible' }}
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="ai-grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#6C63FF', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#5B65D8', stopOpacity: 1 }} />
            </linearGradient>

            <linearGradient id="ai-grad2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#6B70E0', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#4A50C8', stopOpacity: 1 }} />
            </linearGradient>

            <linearGradient id="ai-grad-top" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#9B9FEF', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#6C63FF', stopOpacity: 1 }} />
            </linearGradient>

            {/* Eye glow */}
            <filter id="eye-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            {/* Pulse glow for center */}
            <radialGradient id="pulse-glow" cx="50%" cy="50%">
              <stop offset="0%" style={{ stopColor: '#FFFFFF', stopOpacity: 0.9 }} />
              <stop offset="50%" style={{ stopColor: '#6C63FF', stopOpacity: 0.5 }} />
              <stop offset="100%" style={{ stopColor: '#6C63FF', stopOpacity: 0 }} />
            </radialGradient>
          </defs>

          {/* Main V shape - Left face */}
          <motion.path
            d="M 50 60 L 100 30 L 100 120 L 50 150 Z"
            fill="url(#ai-grad1)"
            initial={{ opacity: 0.95 }}
            animate={{ opacity: isThinking ? [0.9, 1, 0.9] : 0.95 }}
            transition={{ duration: 1.5, repeat: isThinking ? Infinity : 0 }}
          />

          {/* Main V shape - Right face */}
          <motion.path
            d="M 100 30 L 150 60 L 150 150 L 100 120 Z"
            fill="url(#ai-grad2)"
            initial={{ opacity: 0.9 }}
            animate={{ opacity: isThinking ? [0.85, 0.95, 0.85] : 0.9 }}
            transition={{ duration: 1.5, repeat: isThinking ? Infinity : 0, delay: 0.2 }}
          />

          {/* V shape - Top */}
          <path
            d="M 50 60 L 100 30 L 150 60 L 100 90 Z"
            fill="url(#ai-grad-top)"
          />

          {/* Left Eye - Animated */}
          <motion.g
            animate={getEyeStyle()}
            transition={{ duration: eyeBlink ? 0.08 : 0.3, ease: 'easeOut' }}
            style={{ transformOrigin: '75px 85px' }}
          >
            {/* Eye outer glow */}
            <motion.ellipse
              cx="75"
              cy="85"
              rx={currentMood === 'happy' ? 10 : 8}
              ry={currentMood === 'happy' ? 8 : 10}
              fill="#FFFFFF"
              filter="url(#eye-glow)"
              animate={{
                opacity: isThinking ? [0.7, 1, 0.7] : 0.95,
              }}
              transition={{ duration: 1, repeat: isThinking ? Infinity : 0 }}
            />
            {/* Eye pupil */}
            <motion.ellipse
              cx="75"
              cy="85"
              rx={currentMood === 'happy' ? 4 : 3}
              ry={currentMood === 'happy' ? 3 : 4}
              fill="#1A1A2E"
              animate={{
                cx: 75 + eyePosition.x * 2,
                cy: 85 + eyePosition.y * 2,
              }}
              transition={{ duration: 0.2 }}
            />
            {/* Eye highlight */}
            <motion.ellipse
              cx="73"
              cy="83"
              rx="1.5"
              ry="1.5"
              fill="#FFFFFF"
              opacity={0.9}
            />
          </motion.g>

          {/* Right Eye - Animated */}
          <motion.g
            animate={getEyeStyle()}
            transition={{ duration: eyeBlink ? 0.08 : 0.3, ease: 'easeOut' }}
            style={{ transformOrigin: '125px 85px' }}
          >
            {/* Eye outer glow */}
            <motion.ellipse
              cx="125"
              cy="85"
              rx={currentMood === 'happy' ? 10 : 8}
              ry={currentMood === 'happy' ? 8 : 10}
              fill="#FFFFFF"
              filter="url(#eye-glow)"
              animate={{
                opacity: isThinking ? [0.7, 1, 0.7] : 0.95,
              }}
              transition={{ duration: 1, repeat: isThinking ? Infinity : 0, delay: 0.1 }}
            />
            {/* Eye pupil */}
            <motion.ellipse
              cx="125"
              cy="85"
              rx={currentMood === 'happy' ? 4 : 3}
              ry={currentMood === 'happy' ? 3 : 4}
              fill="#1A1A2E"
              animate={{
                cx: 125 + eyePosition.x * 2,
                cy: 85 + eyePosition.y * 2,
              }}
              transition={{ duration: 0.2 }}
            />
            {/* Eye highlight */}
            <motion.ellipse
              cx="123"
              cy="83"
              rx="1.5"
              ry="1.5"
              fill="#FFFFFF"
              opacity={0.9}
            />
          </motion.g>

          {/* Center glow effect - pulses when thinking */}
          <motion.ellipse
            cx="100"
            cy="105"
            rx="12"
            ry="25"
            fill="url(#pulse-glow)"
            animate={{
              opacity: isThinking || isTyping ? [0.3, 0.7, 0.3] : 0.4,
              rx: isThinking ? [10, 14, 10] : 12,
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Decorative corner dots */}
          <motion.circle
            cx="55"
            cy="65"
            r="3"
            fill="#9B9FEF"
            animate={{
              opacity: isThinking ? [0.5, 1, 0.5] : 0.8,
            }}
            transition={{ duration: 1.5, repeat: isThinking ? Infinity : 0 }}
          />
          <motion.circle
            cx="145"
            cy="65"
            r="3"
            fill="#6C63FF"
            animate={{
              opacity: isThinking ? [0.5, 1, 0.5] : 0.8,
            }}
            transition={{ duration: 1.5, repeat: isThinking ? Infinity : 0, delay: 0.3 }}
          />

          {/* Bottom shadow */}
          <ellipse
            cx="100"
            cy="160"
            rx="45"
            ry="6"
            fill="#000000"
            opacity="0.15"
          />
        </svg>

        {/* Thinking/Typing indicator badge */}
        <AnimatePresence>
          {(isThinking || isTyping) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              style={{
                position: 'absolute',
                bottom: -2 * scale,
                right: -2 * scale,
                background: '#10B981',
                borderRadius: '50%',
                width: size * 0.32,
                height: size * 0.32,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid white',
                boxShadow: '0 2px 8px rgba(16, 185, 129, 0.4)',
              }}
            >
              <ThinkingDots size={size * 0.18} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Working mode sparkle ring */}
        {currentMood === 'working' && (
          <motion.div
            animate={{
              rotate: 360,
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              rotate: { duration: 4, repeat: Infinity, ease: 'linear' },
              opacity: { duration: 2, repeat: Infinity },
            }}
            style={{
              position: 'absolute',
              inset: -4,
              borderRadius: '50%',
              border: '2px dashed rgba(124, 133, 237, 0.5)',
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
                color: '#6C63FF',
                fontFamily: "var(--font-logo, 'Geist'), 'Space Grotesk', sans-serif",
                letterSpacing: '-0.01em',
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

// Typing indicator dots
function ThinkingDots({ size = 8 }: { size?: number }) {
  return (
    <div style={{ display: 'flex', gap: size * 0.25 }}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -size * 0.25, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            delay: i * 0.12,
          }}
          style={{
            width: size * 0.18,
            height: size * 0.18,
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
            fontFamily: "var(--font-logo, 'Geist'), 'Space Grotesk', sans-serif",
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
          size={28}
          isThinking={isProcessing}
          mood={isProcessing ? 'thinking' : 'neutral'}
          variant="chat"
        />
        <span
          style={{
            fontSize: '12px',
            fontWeight: 600,
            color: colors.accent,
            fontFamily: "var(--font-logo, 'Geist'), 'Space Grotesk', sans-serif",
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
