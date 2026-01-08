import { ReactNode, CSSProperties } from 'react';
import { Link } from 'react-router-dom';

interface CTAButtonProps {
  children: ReactNode;
  to?: string;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
}

/**
 * CTA Button with 80% interaction intensity for maximum engagement
 * Used for all Call-to-Action buttons, ensuring consistent strong interaction effects
 */
export default function CTAButton({
  children,
  to,
  variant = 'primary',
  onClick,
  className = '',
  style = {}
}: CTAButtonProps) {
  const baseStyles: CSSProperties = {
    display: 'inline-block',
    padding: '12px 32px',
    borderRadius: '100px',
    fontFamily: 'Inter, sans-serif',
    fontWeight: 600,
    fontSize: '15px',
    textAlign: 'center',
    cursor: 'pointer',
    border: 'none',
    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
    position: 'relative',
    overflow: 'hidden',
    // 3D effect base styles
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)',
    transform: 'translateY(0)',
    ...style
  };

  const variantStyles: Record<string, CSSProperties> = {
    primary: {
      background: '#1A1A1A',
      color: '#ffffff'
    },
    secondary: {
      background: '#ffffff',
      color: 'var(--text-primary)',
      border: '2px solid #1A1A1A'
    }
  };

  // 80% intensity interaction effect
  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.currentTarget as HTMLElement;
    // Scale: 80% = 1.024 (stronger than Card3D's 1.024)
    target.style.transform = 'translateY(-8px) scale(1.05)';
    //   Stronger shadow
    target.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1)';
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.currentTarget as HTMLElement;
    target.style.transform = 'translateY(0) scale(1)';
    target.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)';
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.currentTarget as HTMLElement;
    // Press effect
    target.style.transform = 'translateY(-4px) scale(1.02)';
    target.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.12), 0 3px 6px rgba(0, 0, 0, 0.08)';
  };

  const buttonContent = (
    <span style={{ position: 'relative', zIndex: 1 }}>
      {children}
    </span>
  );

  const combinedStyles = {
    ...baseStyles,
    ...variantStyles[variant]
  };

  if (to) {
    return (
      <Link
        to={to}
        style={combinedStyles}
        className={className}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
      >
        {buttonContent}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      style={combinedStyles}
      className={className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
    >
      {buttonContent}
    </button>
  );
}
