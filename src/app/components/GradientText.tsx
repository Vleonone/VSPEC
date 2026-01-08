import { CSSProperties } from 'react';

interface GradientTextProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'rainbow' | 'sunset' | 'ocean';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  weight?: 'normal' | 'semibold' | 'bold' | 'black';
  className?: string;
  style?: CSSProperties;
}

export default function GradientText({ 
  children, 
  variant = 'primary', 
  size = 'md',
  weight = 'bold',
  className = '',
  style = {}
}: GradientTextProps) {
  const gradients = {
    primary: 'linear-gradient(135deg, #FF6B35 0%, #FF4F00 50%, #FF3D00 100%)',
    secondary: 'linear-gradient(135deg, #5DFDFF 0%, #00FFFF 50%, #00D4D4 100%)',
    rainbow: 'linear-gradient(135deg, #FF4F00 0%, #FF6B35 25%, #FFAA00 50%, #00FFFF 75%, #9B7DD4 100%)',
    sunset: 'linear-gradient(135deg, #FF6B35 0%, #FFAA00 50%, #FFD700 100%)',
    ocean: 'linear-gradient(135deg, #00FFFF 0%, #0099FF 50%, #9B7DD4 100%)'
  };

  const sizes = {
    sm: '18px',
    md: '24px',
    lg: '32px',
    xl: '48px',
    hero: '64px'
  };

  const weights = {
    normal: '400',
    semibold: '600',
    bold: '700',
    black: '900'
  };

  return (
    <span
      className={`gradient-text ${className}`}
      style={{
        background: gradients[variant],
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        fontSize: sizes[size],
        fontWeight: weights[weight],
        display: 'inline-block',
        position: 'relative',
        ...style
      }}
    >
      {children}
      
      {/* Glow effect */}
      <span
        style={{
          position: 'absolute',
          inset: 0,
          background: gradients[variant],
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: 'blur(20px)',
          opacity: 0.3,
          zIndex: -1
        }}
      >
        {children}
      </span>
    </span>
  );
}
