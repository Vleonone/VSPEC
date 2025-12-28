/**
 * Welcome Screen - First-time Dashboard Introduction
 * Features animated Little V character with interactive gestures
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
// import littleVAvatar from 'figma:asset/1656ac3c70b283cac62203c2a67339a9106c1f6e.png';
const littleVAvatar = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"%3E%3Ccircle fill="%237C85ED" cx="90" cy="90" r="90"/%3E%3Ctext x="90" y="110" text-anchor="middle" font-size="80"%3E🤖%3C/text%3E%3C/svg%3E';

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 10000,
          background: 'linear-gradient(135deg, #F8F8FF 0%, #FAFAFA 50%, #F5F5F5 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {/* Animated background particles */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 100 - 50, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 10 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
              style={{
                position: 'absolute',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                background: '#7C85ED',
              }}
            />
          ))}
        </div>

        {/* Main content */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6, type: 'spring' }}
          style={{
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
            maxWidth: '600px',
            padding: '40px',
          }}
        >
          {/* Little V Character with floating animation */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              position: 'relative',
              display: 'inline-block',
              marginBottom: '40px',
            }}
          >
            {/* Glow effect behind character */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                inset: -20,
                background: 'radial-gradient(circle, rgba(124, 133, 237, 0.4) 0%, transparent 70%)',
                borderRadius: '50%',
                filter: 'blur(30px)',
              }}
            />

            {/* Little V Avatar */}
            <motion.img
              src={littleVAvatar}
              alt="Little V"
              style={{
                width: '180px',
                height: '180px',
                position: 'relative',
                filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.15))',
              }}
              whileHover={{
                scale: 1.1,
                rotate: 10,
              }}
              transition={{ type: 'spring', stiffness: 300 }}
            />

            {/* Left hand waving */}
            <motion.div
              animate={{
                rotate: isHovering ? [0, 20, -20, 20, 0] : [0, 15, 0],
                x: isHovering ? [0, -5, 0] : 0,
              }}
              transition={{
                duration: isHovering ? 0.5 : 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                left: '-40px',
                top: '50%',
                fontSize: '40px',
                transformOrigin: 'bottom right',
              }}
            >
              👋
            </motion.div>

            {/* Right hand pointing */}
            <motion.div
              animate={{
                rotate: [0, -10, 10, 0],
                y: isHovering ? [0, -10, 0] : 0,
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                right: '-40px',
                top: '40%',
                fontSize: '40px',
                transformOrigin: 'bottom left',
              }}
            >
              ☝️
            </motion.div>

            {/* Sparkle effects */}
            <motion.div
              animate={{
                scale: [0, 1, 0],
                rotate: [0, 180, 360],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0.5,
              }}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
              }}
            >
              <Sparkles size={24} color="#7C85ED" />
            </motion.div>

            <motion.div
              animate={{
                scale: [0, 1, 0],
                rotate: [0, -180, -360],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 1,
              }}
              style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
              }}
            >
              <Sparkles size={20} color="#7C85ED" />
            </motion.div>
          </motion.div>

          {/* Welcome text */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <motion.h1
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 800,
                fontSize: '48px',
                lineHeight: '1.2',
                color: 'var(--text-primary)',
                marginBottom: '16px',
                letterSpacing: '-0.02em',
              }}
              animate={{
                backgroundImage: [
                  'linear-gradient(90deg, #111827 0%, #111827 100%)',
                  'linear-gradient(90deg, #111827 0%, #7C85ED 50%, #111827 100%)',
                  'linear-gradient(90deg, #111827 0%, #111827 100%)',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              Welcome to <span style={{ color: '#7C85ED' }}>VSPEC</span>
            </motion.h1>

            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '20px',
                lineHeight: '1.6',
                color: 'var(--text-muted)',
                marginBottom: '40px',
              }}
            >
              Hi! I'm <strong style={{ color: '#7C85ED' }}>Little V</strong>, your AI documentation assistant.
              <br />
              Let me show you around your new workspace!
            </p>

            {/* CTA Button */}
            <motion.button
              onClick={onStart}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(124, 133, 237, 0.4)',
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '16px 48px',
                borderRadius: '100px',
                border: 'none',
                background: 'linear-gradient(135deg, #7C85ED 0%, #6B75DD 100%)',
                color: 'white',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 700,
                fontSize: '18px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                boxShadow: '0 10px 30px rgba(124, 133, 237, 0.3)',
                transition: 'all 0.3s ease',
              }}
            >
              Start Tour
              <motion.div
                animate={{
                  x: isHovering ? [0, 5, 0] : 0,
                }}
                transition={{
                  duration: 0.5,
                  repeat: isHovering ? Infinity : 0,
                }}
              >
                <ArrowRight size={20} />
              </motion.div>
            </motion.button>

            {/* Skip option */}
            <motion.button
              onClick={onStart}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              style={{
                marginTop: '20px',
                padding: '8px 24px',
                background: 'transparent',
                border: 'none',
                color: '#9CA3AF',
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Skip and explore on my own
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
