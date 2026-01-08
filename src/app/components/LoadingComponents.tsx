import { useState, useEffect, useRef, ReactNode } from 'react';

interface LazyLoadProps {
  children: ReactNode;
  placeholder?: ReactNode;
  rootMargin?: string;
  threshold?: number;
  className?: string;
  style?: React.CSSProperties;
  fadeIn?: boolean;
  delay?: number;
}

/**
 * Lazy Load Component - Only renders content when entering viewport
 */
export function LazyLoad({
  children,
  placeholder = null,
  rootMargin = '200px',
  threshold = 0.01,
  className = '',
  style = {},
  fadeIn = true,
  delay = 0,
}: LazyLoadProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (delay > 0) {
              setTimeout(() => {
                setShouldRender(true);
                setTimeout(() => setIsVisible(true), 50);
              }, delay);
            } else {
              setShouldRender(true);
              setTimeout(() => setIsVisible(true), 50);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin,
        threshold,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [rootMargin, threshold, delay]);

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        ...style,
        opacity: fadeIn ? (isVisible ? 1 : 0) : 1,
        transform: fadeIn ? (isVisible ? 'translateY(0)' : 'translateY(20px)') : 'none',
        transition: fadeIn ? 'opacity 0.6s ease-out, transform 0.6s ease-out' : 'none',
      }}
    >
      {shouldRender ? children : placeholder}
    </div>
  );
}

interface SkeletonProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  className?: string;
  style?: React.CSSProperties;
  variant?: 'text' | 'circular' | 'rectangular';
}

/**
 * Skeleton Component - Used for loading states
 */
export function Skeleton({
  width = '100%',
  height = '20px',
  borderRadius = '4px',
  className = '',
  style = {},
  variant = 'rectangular',
}: SkeletonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'circular':
        return {
          borderRadius: '50%',
          width: height, // Equal width and height for circular shape
        };
      case 'text':
        return {
          borderRadius: '4px',
          height: '1em',
          transform: 'scale(1, 0.6)',
        };
      default:
        return {
          borderRadius,
        };
    }
  };

  return (
    <div
      className={className}
      style={{
        width,
        height,
        background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
        backgroundSize: '200% 100%',
        animation: 'skeleton-loading 1.5s ease-in-out infinite',
        ...getVariantStyles(),
        ...style,
      }}
      aria-busy="true"
      aria-live="polite"
    />
  );
}

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Loading Spinner Component
 */
export function LoadingSpinner({
  size = 'md',
  color = 'var(--text-accent)',
  className = '',
  style = {},
}: LoadingSpinnerProps) {
  const sizes = {
    sm: '16px',
    md: '24px',
    lg: '40px',
  };

  const spinnerSize = sizes[size];

  return (
    <div
      className={className}
      style={{
        width: spinnerSize,
        height: spinnerSize,
        border: `3px solid rgba(0, 0, 0, 0.1)`,
        borderTop: `3px solid ${color}`,
        borderRadius: '50%',
        animation: 'spinner-rotate 0.8s linear infinite',
        ...style,
      }}
      role="status"
      aria-label="Loading"
    />
  );
}

interface ProgressBarProps {
  progress: number; // 0-100
  height?: string;
  color?: string;
  backgroundColor?: string;
  borderRadius?: string;
  showLabel?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Progress Bar Component
 */
export function ProgressBar({
  progress,
  height = '8px',
  color = 'var(--text-accent)',
  backgroundColor = '#f0f0f0',
  borderRadius = '100px',
  showLabel = false,
  className = '',
  style = {},
}: ProgressBarProps) {
  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <div className={className} style={{ ...style }}>
      <div
        style={{
          width: '100%',
          height,
          backgroundColor,
          borderRadius,
          overflow: 'hidden',
          position: 'relative',
        }}
        role="progressbar"
        aria-label="Loading progress"
        aria-valuenow={clampedProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          style={{
            width: `${clampedProgress}%`,
            height: '100%',
            backgroundColor: color,
            transition: 'width 0.3s ease-out',
            borderRadius,
          }}
        />
      </div>
      {showLabel && (
        <div
          style={{
            marginTop: '8px',
            fontSize: '14px',
            fontFamily: 'var(--font-sans)',
            color: 'var(--text-secondary)',
            textAlign: 'right',
          }}
        >
          {Math.round(clampedProgress)}%
        </div>
      )}
    </div>
  );
}

// Add necessary CSS animations
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes skeleton-loading {
      0% {
        background-position: 200% 0;
      }
      100% {
        background-position: -200% 0;
      }
    }

    @keyframes spinner-rotate {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }
  `;
  document.head.appendChild(styleSheet);
}
