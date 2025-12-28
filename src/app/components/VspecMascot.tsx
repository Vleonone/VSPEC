/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * VSPEC Mascot - Cute Character with Logo Head
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * 
 * A friendly cute mascot character using VSPEC logo as head
 * with rounded body, arms and legs for Features section
 */

import { motion } from 'framer-motion';
import VspecLogo from './VspecLogo';

interface VspecMascotProps {
  size?: number;
  animate?: boolean;
  emotion?: 'idle' | 'waving' | 'jumping' | 'happy';
}

export default function VspecMascot({ 
  size = 200, 
  animate = true,
  emotion = 'waving'
}: VspecMascotProps) {
  // Proportions
  const headSize = size * 0.45;
  const bodyWidth = size * 0.38;
  const bodyHeight = size * 0.32;
  const armWidth = size * 0.1;
  const armLength = size * 0.22;
  const legWidth = size * 0.12;
  const legHeight = size * 0.22;
  const footWidth = size * 0.14;
  const footHeight = size * 0.06;

  // Animation variants
  const bodyBounce = animate ? {
    y: [0, -4, 0],
    transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' as const }
  } : {};

  const headBounce = animate ? {
    y: [0, -6, 0],
    rotate: emotion === 'happy' ? [-3, 3, -3] : [0, 0, 0],
    transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' as const }
  } : {};

  // Left arm animation
  const leftArmAnim = () => {
    if (emotion === 'waving') {
      return {
        rotate: [-120, -140, -120],
        transition: { duration: 0.4, repeat: Infinity, ease: 'easeInOut' as const }
      };
    }
    if (emotion === 'jumping' || emotion === 'happy') {
      return {
        rotate: [-130, -150, -130],
        transition: { duration: 0.5, repeat: Infinity, ease: 'easeInOut' as const }
      };
    }
    return animate ? {
      rotate: [-20, -30, -20],
      transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' as const }
    } : { rotate: -25 };
  };

  // Right arm animation
  const rightArmAnim = () => {
    if (emotion === 'waving') {
      return {
        rotate: [20, 30, 20],
        transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' as const }
      };
    }
    if (emotion === 'jumping' || emotion === 'happy') {
      return {
        rotate: [130, 150, 130],
        transition: { duration: 0.5, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.1 }
      };
    }
    return animate ? {
      rotate: [20, 30, 20],
      transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.2 }
    } : { rotate: 25 };
  };

  // Leg animations
  const leftLegAnim = animate ? {
    rotate: emotion === 'jumping' ? [-8, 8, -8] : [-2, 2, -2],
    transition: { duration: emotion === 'jumping' ? 0.3 : 1.5, repeat: Infinity, ease: 'easeInOut' as const }
  } : {};

  const rightLegAnim = animate ? {
    rotate: emotion === 'jumping' ? [8, -8, 8] : [2, -2, 2],
    transition: { duration: emotion === 'jumping' ? 0.3 : 1.5, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.1 }
  } : {};

  return (
    <motion.div
      style={{
        position: 'relative',
        width: size,
        height: size * 1.1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Glow effect */}
      <motion.div
        animate={animate ? {
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2],
        } : {}}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '15%',
          width: headSize * 1.8,
          height: headSize * 1.8,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124, 133, 237, 0.5) 0%, transparent 70%)',
          filter: 'blur(25px)',
          pointerEvents: 'none',
        }}
      />

      {/* CHARACTER CONTAINER */}
      <motion.div
        animate={emotion === 'jumping' ? {
          y: [0, -15, 0],
          transition: { duration: 0.5, repeat: Infinity, ease: 'easeOut' as const }
        } : {}}
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* HEAD - VSPEC Logo */}
        <motion.div
          animate={headBounce}
          style={{
            position: 'relative',
            zIndex: 20,
            filter: 'drop-shadow(0 6px 20px rgba(124, 133, 237, 0.4))',
          }}
        >
          <VspecLogo size={headSize} variant="color" disableClick />
        </motion.div>

        {/* BODY */}
        <motion.div
          animate={bodyBounce}
          style={{
            position: 'relative',
            marginTop: -size * 0.02,
            zIndex: 10,
          }}
        >
          {/* Main body shape */}
          <div
            style={{
              width: bodyWidth,
              height: bodyHeight,
              background: 'linear-gradient(180deg, #8B92F0 0%, #7C85ED 40%, #6366D9 100%)',
              borderRadius: `${bodyWidth * 0.35}px ${bodyWidth * 0.35}px ${bodyWidth * 0.45}px ${bodyWidth * 0.45}px`,
              boxShadow: '0 8px 24px rgba(99, 102, 217, 0.35), inset 0 2px 0 rgba(255, 255, 255, 0.25)',
              position: 'relative',
            }}
          >
            {/* Body highlight */}
            <div
              style={{
                position: 'absolute',
                top: '15%',
                left: '20%',
                width: '25%',
                height: '40%',
                background: 'linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 100%)',
                borderRadius: '50%',
                transform: 'rotate(-15deg)',
              }}
            />
          </div>

          {/* LEFT ARM */}
          <motion.div
            animate={leftArmAnim()}
            style={{
              position: 'absolute',
              top: '10%',
              left: -armWidth * 0.3,
              width: armLength,
              height: armWidth,
              background: 'linear-gradient(180deg, #9B9FEF 0%, #7C85ED 100%)',
              borderRadius: armWidth,
              transformOrigin: 'right center',
              boxShadow: '0 4px 12px rgba(124, 133, 237, 0.4), inset 0 2px 0 rgba(255,255,255,0.3)',
              zIndex: 5,
            }}
          >
            {/* Hand */}
            <div
              style={{
                position: 'absolute',
                left: -armWidth * 0.5,
                top: '50%',
                transform: 'translateY(-50%)',
                width: armWidth * 1.3,
                height: armWidth * 1.3,
                background: 'linear-gradient(135deg, #B0B4F4 0%, #8B92F0 100%)',
                borderRadius: '50%',
                boxShadow: '0 3px 10px rgba(124, 133, 237, 0.4), inset 0 2px 0 rgba(255,255,255,0.4)',
              }}
            />
          </motion.div>

          {/* RIGHT ARM */}
          <motion.div
            animate={rightArmAnim()}
            style={{
              position: 'absolute',
              top: '10%',
              right: -armWidth * 0.3,
              width: armLength,
              height: armWidth,
              background: 'linear-gradient(180deg, #9B9FEF 0%, #7C85ED 100%)',
              borderRadius: armWidth,
              transformOrigin: 'left center',
              boxShadow: '0 4px 12px rgba(124, 133, 237, 0.4), inset 0 2px 0 rgba(255,255,255,0.3)',
              zIndex: 5,
            }}
          >
            {/* Hand */}
            <div
              style={{
                position: 'absolute',
                right: -armWidth * 0.5,
                top: '50%',
                transform: 'translateY(-50%)',
                width: armWidth * 1.3,
                height: armWidth * 1.3,
                background: 'linear-gradient(225deg, #B0B4F4 0%, #8B92F0 100%)',
                borderRadius: '50%',
                boxShadow: '0 3px 10px rgba(124, 133, 237, 0.4), inset 0 2px 0 rgba(255,255,255,0.4)',
              }}
            />
          </motion.div>
        </motion.div>

        {/* LEGS CONTAINER */}
        <div
          style={{
            display: 'flex',
            gap: size * 0.06,
            marginTop: -size * 0.015,
            zIndex: 8,
          }}
        >
          {/* LEFT LEG */}
          <motion.div
            animate={leftLegAnim}
            style={{
              width: legWidth,
              height: legHeight,
              background: 'linear-gradient(180deg, #7C85ED 0%, #5558C9 100%)',
              borderRadius: `${legWidth * 0.4}px ${legWidth * 0.4}px ${legWidth * 0.5}px ${legWidth * 0.5}px`,
              transformOrigin: 'top center',
              boxShadow: '0 4px 12px rgba(85, 88, 201, 0.4), inset 0 2px 0 rgba(255,255,255,0.2)',
              position: 'relative',
            }}
          >
            {/* Foot */}
            <div
              style={{
                position: 'absolute',
                bottom: -footHeight * 0.4,
                left: '50%',
                transform: 'translateX(-50%)',
                width: footWidth,
                height: footHeight,
                background: 'linear-gradient(180deg, #6366D9 0%, #4A4DC0 100%)',
                borderRadius: footHeight,
                boxShadow: '0 3px 8px rgba(74, 77, 192, 0.5)',
              }}
            />
          </motion.div>

          {/* RIGHT LEG */}
          <motion.div
            animate={rightLegAnim}
            style={{
              width: legWidth,
              height: legHeight,
              background: 'linear-gradient(180deg, #7C85ED 0%, #5558C9 100%)',
              borderRadius: `${legWidth * 0.4}px ${legWidth * 0.4}px ${legWidth * 0.5}px ${legWidth * 0.5}px`,
              transformOrigin: 'top center',
              boxShadow: '0 4px 12px rgba(85, 88, 201, 0.4), inset 0 2px 0 rgba(255,255,255,0.2)',
              position: 'relative',
            }}
          >
            {/* Foot */}
            <div
              style={{
                position: 'absolute',
                bottom: -footHeight * 0.4,
                left: '50%',
                transform: 'translateX(-50%)',
                width: footWidth,
                height: footHeight,
                background: 'linear-gradient(180deg, #6366D9 0%, #4A4DC0 100%)',
                borderRadius: footHeight,
                boxShadow: '0 3px 8px rgba(74, 77, 192, 0.5)',
              }}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Ground shadow */}
      <motion.div
        animate={animate ? {
          scaleX: emotion === 'jumping' ? [0.8, 0.6, 0.8] : [0.95, 0.85, 0.95],
          opacity: emotion === 'jumping' ? [0.12, 0.08, 0.12] : [0.18, 0.25, 0.18],
        } : {}}
        transition={{ duration: emotion === 'jumping' ? 0.5 : 1.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '2%',
          width: bodyWidth * 1.1,
          height: size * 0.04,
          background: 'radial-gradient(ellipse, rgba(0, 0, 0, 0.25) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
    </motion.div>
  );
}
