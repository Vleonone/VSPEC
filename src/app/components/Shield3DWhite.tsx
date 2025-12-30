import { motion } from 'motion/react';

interface Shield3DWhiteProps {
  size?: number;
  interactive?: boolean;
}

export default function Shield3DWhite({ size = 40, interactive = true }: Shield3DWhiteProps) {
  return (
    <motion.div
      initial={{ rotateY: -15, rotateX: 5 }}
      animate={{ 
        rotateY: -15, 
        rotateX: 5,
      }}
      whileHover={interactive ? { 
        rotateY: -20,
        rotateX: 8,
        scale: 1.05,
        transition: { duration: 0.3 }
      } : {}}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        perspective: '1000px',
        transformStyle: 'preserve-3d',
        cursor: interactive ? 'pointer' : 'default'
      }}
    >
      <div style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        transformStyle: 'preserve-3d',
      }}>
        {/* Main Shield Body - White 3D Effect */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))',
            transform: 'translateZ(0px)',
          }}
        >
          {/* Background Shadow Layer */}
          <path
            d="M50 5 L85 20 L85 55 Q85 80, 50 110 Q15 80, 15 55 L15 20 Z"
            fill="rgba(0, 0, 0, 0.1)"
            transform="translate(2, 3)"
          />
          
          {/* Main Shield Shape - Pure White */}
          <path
            d="M50 5 L85 20 L85 55 Q85 80, 50 110 Q15 80, 15 55 L15 20 Z"
            fill="url(#whiteShieldGradient)"
            stroke="url(#whiteBorderGradient)"
            strokeWidth="2"
          />
          
          {/* Top Highlight - Creates 3D beveled edge */}
          <path
            d="M50 5 L85 20 L85 55 Q85 65, 80 75"
            fill="none"
            stroke="rgba(255, 255, 255, 1)"
            strokeWidth="3"
            opacity="0.8"
            strokeLinecap="round"
          />
          
          {/* Inner Glow - Subtle depth */}
          <path
            d="M50 15 L75 27 L75 55 Q75 75, 50 100 Q25 75, 25 55 L25 27 Z"
            fill="url(#whiteInnerGlow)"
            opacity="0.2"
          />
          
          {/* Center Checkmark - Security Symbol in Purple */}
          <path
            d="M35 55 L45 65 L65 40"
            stroke="#7C85ED"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            style={{
              filter: 'drop-shadow(0 2px 4px rgba(124, 133, 237, 0.3))'
            }}
          />
          
          {/* Shine Effect - Diagonal */}
          <ellipse
            cx="40"
            cy="35"
            rx="15"
            ry="25"
            fill="url(#whiteShineGradient)"
            opacity="0.5"
            transform="rotate(-25 40 35)"
          />
          
          {/* Gradients */}
          <defs>
            {/* Main Shield Gradient - White with subtle shading */}
            <linearGradient id="whiteShieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#F8F8FF" />
              <stop offset="100%" stopColor="#F0F0F8" />
            </linearGradient>
            
            {/* Border Gradient - Subtle gray */}
            <linearGradient id="whiteBorderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(200, 200, 220, 0.4)" />
              <stop offset="100%" stopColor="rgba(180, 180, 200, 0.3)" />
            </linearGradient>
            
            {/* Inner Glow */}
            <radialGradient id="whiteInnerGlow">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </radialGradient>
            
            {/* Shine Effect */}
            <linearGradient id="whiteShineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </motion.div>
  );
}
