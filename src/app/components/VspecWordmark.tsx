/**
 * Vspec Wordmark Component
 * Unified text logo with customizable color
 */

interface VspecWordmarkProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  color?: string; // Support custom color
}

export default function VspecWordmark({ size = 'md', className = '', color }: VspecWordmarkProps) {
  const sizeMap: Record<string, string> = {
    sm: '16px',
    md: '18px',
    lg: '24px',
    xl: '32px'
  };

  // Default: use theme-aware text color, or custom color if provided
  const textStyle = color
    ? {
        color: color,
        fontWeight: 700,
        fontFamily: "var(--font-logo, 'Geist'), 'Space Grotesk', sans-serif",
        letterSpacing: '0.02em',
        display: 'inline-block' as const
      }
    : {
        fontWeight: 700,
        fontFamily: "var(--font-logo, 'Geist'), 'Space Grotesk', sans-serif",
        color: 'var(--text-primary, #1A1A1A)',
        letterSpacing: '0.02em',
        display: 'inline-block' as const
      };

  return (
    <span 
      className={className}
      style={{
        fontSize: sizeMap[size],
        ...textStyle
      }}
    >
      Vspec
    </span>
  );
}

export { VspecWordmark };