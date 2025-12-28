import { ReactNode, CSSProperties, useState, useRef, MouseEvent } from 'react';

interface Card3DProps {
  children: ReactNode;
  variant?: 'elevated' | 'glass' | 'bordered' | 'floating';
  interactionType?: 'tilt' | 'lift' | 'press' | 'glow' | 'none';
  hover?: boolean;
  glow?: boolean;
  glowColor?: string;
  intensity?: number; // Interaction intensity: 0-100, default 40 (cards), 80 (CTA buttons)
  className?: string;
  style?: CSSProperties;
}

export default function Card3D({
  children,
  variant = 'elevated',
  interactionType = 'tilt',
  hover = true,
  glow = false,
  glowColor = '#7C85ED',
  intensity = 40,
  className = '',
  style = {}
}: Card3DProps) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!hover || interactionType === 'none') return;
    
    if (interactionType === 'tilt') {
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Adjust rotation based on intensity: 40% = ±4deg, 80% = ±8deg
      const maxRotation = 10 * (intensity / 100);
      const rotateXValue = ((y - centerY) / centerY) * -maxRotation;
      const rotateYValue = ((x - centerX) / centerX) * maxRotation;
      
      setRotateX(rotateXValue);
      setRotateY(rotateYValue);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (interactionType === 'tilt') {
      setRotateX(0);
      setRotateY(0);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const baseStyles: CSSProperties = {
    position: 'relative',
    borderRadius: '20px',
    padding: '32px',
    transition: interactionType === 'tilt' ? 'box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1)' : 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    overflow: 'visible',
    transformStyle: 'preserve-3d',
    ...style
  };

  // Static 3D texture styles - Using CSS variables for multi-theme support
  const variantStyles = {
    elevated: {
      background: 'var(--color-surface)',
      boxShadow: `
        0 2px 4px rgba(0, 0, 0, 0.04),
        0 8px 16px rgba(0, 0, 0, 0.06),
        0 16px 32px rgba(0, 0, 0, 0.04),
        0 1px 0 var(--color-3d-inset-light) inset,
        0 -1px 0 var(--color-3d-inset-dark) inset
      `,
      border: '1px solid var(--color-3d-border)'
    },
    floating: {
      background: 'var(--color-surface)',
      boxShadow: `
        0 4px 8px rgba(0, 0, 0, 0.06),
        0 12px 24px rgba(0, 0, 0, 0.08),
        0 24px 48px rgba(0, 0, 0, 0.06),
        0 2px 0 var(--color-3d-inset-light) inset,
        0 0 0 1px var(--color-3d-inset-dark)
      `,
      border: '1px solid var(--color-3d-border)',
      transform: 'translateY(-2px)'
    },
    glass: {
      background: 'var(--color-glass-bg)',
      backdropFilter: 'blur(20px) saturate(180%)',
      boxShadow: `
        0 8px 32px rgba(0, 0, 0, 0.12),
        0 1px 0 var(--color-glass-inset) inset,
        0 0 0 1px rgba(255, 255, 255, 0.3) inset
      `,
      border: '1px solid var(--color-glass-border)'
    },
    bordered: {
      background: 'var(--color-surface)',
      border: '2px solid var(--color-3d-border)',
      boxShadow: `
        0 4px 12px rgba(0, 0, 0, 0.05),
        0 1px 0 var(--color-3d-inset-light) inset
      `
    }
  };

  // Interactive effect styles - Dynamically adjust intensity based on parameter
  const getInteractionStyles = (): CSSProperties => {
    if (!hover || !isHovered) return {};

    // Calculate intensity factor
    const factor = intensity / 100;
    
    // Scale: 40% = 1.01, 80% = 1.03
    const scaleValue = 1 + (0.03 * factor);
    
    // TranslateY: 40% = -4px, 80% = -10px
    const liftDistance = -10 * factor;
    
    // Shadow intensity multiplier
    const shadowIntensity = 0.5 + (factor * 0.8); // 40%=0.82, 80%=1.14

    switch (interactionType) {
      case 'tilt':
        return {
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scaleValue})`,
          boxShadow: variant === 'elevated' 
            ? `
                0 ${4 * shadowIntensity}px ${8 * shadowIntensity}px rgba(0, 0, 0, ${0.06 * shadowIntensity}),
                0 ${16 * shadowIntensity}px ${32 * shadowIntensity}px rgba(0, 0, 0, ${0.08 * shadowIntensity}),
                0 ${24 * shadowIntensity}px ${48 * shadowIntensity}px rgba(0, 0, 0, ${0.06 * shadowIntensity}),
                0 1px 0 var(--color-3d-inset-light) inset,
                0 -1px 0 var(--color-3d-inset-dark) inset
              `
            : variantStyles[variant].boxShadow
        };
      
      case 'lift':
        return {
          transform: `translateY(${liftDistance}px) scale(${scaleValue})`,
          boxShadow: variant === 'elevated'
            ? `
                0 ${8 * shadowIntensity}px ${16 * shadowIntensity}px rgba(0, 0, 0, ${0.08 * shadowIntensity}),
                0 ${20 * shadowIntensity}px ${40 * shadowIntensity}px rgba(0, 0, 0, ${0.12 * shadowIntensity}),
                0 ${32 * shadowIntensity}px ${64 * shadowIntensity}px rgba(0, 0, 0, ${0.08 * shadowIntensity}),
                0 2px 0 var(--color-3d-inset-light) inset
              `
            : variantStyles[variant].boxShadow
        };
      
      case 'press':
        return {};
      
      case 'glow':
        const glowSize = 24 * factor;
        const glowSpread = 2 * factor;
        return {
          boxShadow: `
            ${variantStyles[variant].boxShadow},
            0 0 0 ${glowSpread}px ${glowColor}20,
            0 0 ${glowSize}px ${glowColor}30
          `
        };
      
      default:
        return {};
    }
  };

  // Press effect - Adjust based on intensity
  const getPressStyles = (): CSSProperties => {
    if (interactionType === 'press' && isHovered) {
      const factor = intensity / 100;
      // 40% = 1px/0.99, 80% = 3px/0.97
      const pressDistance = 1 + (2 * factor);
      const pressScale = 1 - (0.03 * factor);
      
      return {
        transform: `translateY(${pressDistance}px) scale(${pressScale})`,
        boxShadow: `
          0 1px 2px rgba(0, 0, 0, 0.04),
          0 4px 8px rgba(0, 0, 0, 0.06),
          0 -1px 0 rgba(0, 0, 0, 0.02) inset
        `
      };
    }
    return {};
  };

  return (
    <div
      ref={cardRef}
      className={`card-3d card-3d-${variant} ${hover ? 'card-3d-hover' : ''} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        ...baseStyles,
        ...variantStyles[variant],
        ...getInteractionStyles(),
        ...getPressStyles()
      }}
    >
      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        {children}
      </div>

      {/* Light follows mouse */}
      {interactionType === 'tilt' && isHovered && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `radial-gradient(circle at ${rotateY * 50 + 50}% ${rotateX * 50 + 50}%, ${glowColor}15 0%, transparent 60%)`,
            borderRadius: '20px',
            pointerEvents: 'none',
            zIndex: 1,
            opacity: 0.6
          }}
        />
      )}

      {/* Glow effect */}
      {glow && isHovered && (
        <div
          style={{
            position: 'absolute',
            inset: '-2px',
            background: `linear-gradient(135deg, ${glowColor}30, transparent)`,
            borderRadius: '20px',
            opacity: interactionType === 'glow' ? 1 : 0.5,
            transition: 'opacity 0.3s ease',
            pointerEvents: 'none',
            zIndex: 0,
            filter: 'blur(8px)'
          }}
        />
      )}

      {/* Top highlight - Always visible, enhances static 3D feel */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '10%',
          right: '10%',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, var(--color-3d-highlight), transparent)',
          borderRadius: '2px',
          zIndex: 3,
          pointerEvents: 'none'
        }}
      />

      {/* Bottom shadow line - Enhances depth */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '10%',
          right: '10%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--color-3d-shadow), transparent)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
    </div>
  );
}