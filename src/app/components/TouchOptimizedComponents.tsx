import React, { useState } from 'react';
import { useTouch } from '../hooks/useResponsive';
import { hapticFeedback } from '../utils/scrollUtils';

interface TouchOptimizedButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  style?: React.CSSProperties;
  haptic?: boolean;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

/**
 * Touch-Optimized Button Component - Larger touch areas and visual feedback
 */
export function TouchOptimizedButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  className = '',
  style = {},
  haptic = true,
  type = 'button',
  ariaLabel,
}: TouchOptimizedButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  const isTouch = useTouch();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    
    if (haptic && isTouch) {
      hapticFeedback(10);
    }
    
    onClick?.(e);
  };

  const getVariantStyles = (): React.CSSProperties => {
    const variants: Record<string, React.CSSProperties> = {
      primary: {
        background: 'var(--text-primary)',
        color: 'var(--text-inverse)',
        border: 'none',
      },
      secondary: {
        background: 'transparent',
        color: 'var(--text-primary)',
        border: '2px solid var(--text-primary)',
      },
      ghost: {
        background: 'transparent',
        color: 'var(--text-primary)',
        border: 'none',
      },
      accent: {
        background: 'var(--text-accent)',
        color: 'var(--text-inverse)',
        border: 'none',
      },
    };

    return variants[variant] || variants.primary;
  };

  const getSizeStyles = (): React.CSSProperties => {
    const sizes: Record<string, React.CSSProperties> = {
      sm: {
        padding: isTouch ? '10px 20px' : '8px 16px', // Larger padding for touch devices
        fontSize: '14px',
        minHeight: isTouch ? '44px' : '36px', // Min 44px for touch devices (Apple HIG)
      },
      md: {
        padding: isTouch ? '14px 28px' : '12px 24px',
        fontSize: '16px',
        minHeight: isTouch ? '48px' : '40px',
      },
      lg: {
        padding: isTouch ? '16px 32px' : '14px 28px',
        fontSize: '18px',
        minHeight: isTouch ? '56px' : '48px',
      },
    };

    return sizes[size] || sizes.md;
  };

  const baseStyles: React.CSSProperties = {
    fontFamily: 'var(--font-sans)',
    fontWeight: 600,
    borderRadius: '100px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : isPressed ? 0.85 : 1,
    transform: isPressed && !disabled ? 'scale(0.98)' : 'scale(1)',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    width: fullWidth ? '100%' : 'auto',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    userSelect: 'none',
    WebkitTapHighlightColor: 'transparent', // Remove mobile tap highlight
    touchAction: 'manipulation', // Optimize touch response
    ...getVariantStyles(),
    ...getSizeStyles(),
    ...style,
  };

  return (
    <button
      type={type}
      className={className}
      style={baseStyles}
      onClick={handleClick}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      onTouchStart={() => setIsPressed(true)}
      onTouchEnd={() => setIsPressed(false)}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      aria-busy={loading}
    >
      {loading ? (
        <>
          <span
            style={{
              width: '16px',
              height: '16px',
              border: '2px solid currentColor',
              borderTop: '2px solid transparent',
              borderRadius: '50%',
              animation: 'spinner-rotate 0.8s linear infinite',
            }}
          />
          <span>Loading...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}

interface TouchOptimizedLinkProps {
  children: React.ReactNode;
  href: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  external?: boolean;
  className?: string;
  style?: React.CSSProperties;
  haptic?: boolean;
}

/**
 * Touch-Optimized Link Component
 */
export function TouchOptimizedLink({
  children,
  href,
  onClick,
  external = false,
  className = '',
  style = {},
  haptic = true,
}: TouchOptimizedLinkProps) {
  const [isPressed, setIsPressed] = useState(false);
  const isTouch = useTouch();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (haptic && isTouch) {
      hapticFeedback(10);
    }
    onClick?.(e);
  };

  const baseStyles: React.CSSProperties = {
    color: 'var(--text-accent)',
    textDecoration: 'none',
    cursor: 'pointer',
    opacity: isPressed ? 0.7 : 1,
    transition: 'opacity 0.2s ease',
    WebkitTapHighlightColor: 'transparent',
    touchAction: 'manipulation',
    minHeight: isTouch ? '44px' : 'auto', // Min height for touch devices
    display: 'inline-flex',
    alignItems: 'center',
    padding: isTouch ? '8px' : '4px', // Larger touch area for touch devices
    margin: isTouch ? '-8px' : '-4px', // Negative margin offsets padding for visual consistency
    ...style,
  };

  return (
    <a
      href={href}
      className={className}
      style={baseStyles}
      onClick={handleClick}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      onTouchStart={() => setIsPressed(true)}
      onTouchEnd={() => setIsPressed(false)}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  );
}

interface TouchOptimizedCardProps {
  children: React.ReactNode;
  onClick?: () => void;
  hoverable?: boolean;
  className?: string;
  style?: React.CSSProperties;
  haptic?: boolean;
}

/**
 * Touch-Optimized Card Component
 */
export function TouchOptimizedCard({
  children,
  onClick,
  hoverable = true,
  className = '',
  style = {},
  haptic = true,
}: TouchOptimizedCardProps) {
  const [isPressed, setIsPressed] = useState(false);
  const isTouch = useTouch();

  const handleClick = () => {
    if (haptic && isTouch) {
      hapticFeedback(10);
    }
    onClick?.();
  };

  const baseStyles: React.CSSProperties = {
    background: 'var(--color-bg-elevated)',
    borderRadius: '16px',
    padding: isTouch ? '20px' : '16px', // Larger padding for touch devices
    cursor: onClick ? 'pointer' : 'default',
    transform: hoverable && isPressed ? 'scale(0.98)' : 'scale(1)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    WebkitTapHighlightColor: 'transparent',
    touchAction: 'manipulation',
    userSelect: 'none',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
    ...style,
  };

  return (
    <div
      className={className}
      style={baseStyles}
      onClick={handleClick}
      onMouseDown={() => hoverable && setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      onTouchStart={() => hoverable && setIsPressed(true)}
      onTouchEnd={() => setIsPressed(false)}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
}
