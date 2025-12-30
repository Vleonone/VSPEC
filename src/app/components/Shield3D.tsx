import { motion } from 'motion/react';

interface Shield3DProps {
  size?: number;
  interactive?: boolean;
}

export default function Shield3D({ size = 40, interactive = true }: Shield3DProps) {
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
        {/* Main Shield Body - 3D Effect */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            filter: 'drop-shadow(0 8px 16px rgba(102, 126, 234, 0.4)) drop-shadow(0 2px 4px rgba(118, 75, 162, 0.3))',
            transform: 'translateZ(0px)',
          }}
        >
          {/* Background Shadow Layer */}
          <path
            d="M50 5 L85 20 L85 55 Q85 80, 50 110 Q15 80, 15 55 L15 20 Z"
            fill="url(#shadowGradient)"
            opacity="0.4"
            transform="translate(2, 3)"
          />
          
          {/* Main Shield Shape */}
          <path
            d="M50 5 L85 20 L85 55 Q85 80, 50 110 Q15 80, 15 55 L15 20 Z"
            fill="url(#shieldGradient)"
            stroke="url(#borderGradient)"
            strokeWidth="2"
          />
          
          {/* Top Highlight - Creates 3D beveled edge */}
          <path
            d="M50 5 L85 20 L85 55 Q85 65, 80 75"
            fill="none"
            stroke="url(#highlightGradient)"
            strokeWidth="3"
            opacity="0.6"
            strokeLinecap="round"
          />
          
          {/* Inner Glow */}
          <path
            d="M50 15 L75 27 L75 55 Q75 75, 50 100 Q25 75, 25 55 L25 27 Z"
            fill="url(#innerGlow)"
            opacity="0.3"
          />
          
          {/* Center Checkmark - Security Symbol */}
          <path
            d="M35 55 L45 65 L65 40"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            style={{
              filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2))'
            }}
          />
          
          {/* Shine Effect - Diagonal */}
          <ellipse
            cx="40"
            cy="35"
            rx="15"
            ry="25"
            fill="url(#shineGradient)"
            opacity="0.4"
            transform="rotate(-25 40 35)"
          />
          
          {/* Gradients */}
          <defs>
            {/* Main Shield Gradient - Purple Theme */}
            <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6C63FF" />
              <stop offset="50%" stopColor="#667eea" />
              <stop offset="100%" stopColor="#764ba2" />
            </linearGradient>
            
            {/* Border Gradient */}
            <linearGradient id="borderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9BA0F5" />
              <stop offset="100%" stopColor="#8B5FB8" />
            </linearGradient>
            
            {/* Highlight Gradient - Top Edge */}
            <linearGradient id="highlightGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </linearGradient>
            
            {/* Shadow Gradient */}
            <linearGradient id="shadowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4A4A4A" />
              <stop offset="100%" stopColor="#1A1A1A" />
            </linearGradient>
            
            {/* Inner Glow */}
            <radialGradient id="innerGlow">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </radialGradient>
            
            {/* Shine Effect */}
            <linearGradient id="shineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </motion.div>
  );
}
