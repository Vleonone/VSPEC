import { motion } from 'motion/react';

/**
 * GLOBAL MOTION SYSTEM - Level 0: Page-Level Motion
 * 
 * PURPOSE: Provide subtle, continuous background motion
 * RULES:
 * - Duration ≥ 12s
 * - Easing: linear or very soft
 * - Non-distracting
 * - NO user trigger required
 */

export default function GlobalMotionBackground() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 0,
      overflow: 'hidden'
    }}>
      {/* Subtle gradient drift - 16s cycle */}
      <motion.div
        animate={{
          background: [
            'radial-gradient(circle at 20% 20%, rgba(124, 133, 237, 0.03) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 80%, rgba(124, 133, 237, 0.03) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 80%, rgba(124, 133, 237, 0.03) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 20%, rgba(124, 133, 237, 0.03) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 20%, rgba(124, 133, 237, 0.03) 0%, transparent 50%)'
          ]
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'linear'
        }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%'
        }}
      />

      {/* Slow light noise - 20s cycle */}
      <motion.div
        animate={{
          opacity: [0.4, 0.6, 0.4]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at 50% 50%, rgba(124, 133, 237, 0.015) 0%, transparent 70%)'
        }}
      />

      {/* Subtle grain texture overlay - Static */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.03\'/%3E%3C/svg%3E")',
        opacity: 0.5,
        mixBlendMode: 'overlay'
      }} />
    </div>
  );
}
