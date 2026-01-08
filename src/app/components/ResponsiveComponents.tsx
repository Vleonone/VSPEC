import React from 'react';
import { useResponsive } from '../hooks/useResponsive';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  mobilePadding?: 'none' | 'sm' | 'md' | 'lg';
}

const maxWidths = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1400px',
  full: '100%',
};

const paddings = {
  none: 0,
  sm: '16px',
  md: '24px',
  lg: '32px',
};

const mobilePaddings = {
  none: 0,
  sm: '12px',
  md: '16px',
  lg: '24px',
};

/**
 * Responsive Container Component - Auto adapts to different screen sizes
 */
export function ResponsiveContainer({
  children,
  className = '',
  style = {},
  maxWidth = '2xl',
  padding = 'md',
  mobilePadding = 'md',
}: ResponsiveContainerProps) {
  const { isMobile } = useResponsive();

  return (
    <div
      className={className}
      style={{
        maxWidth: maxWidths[maxWidth],
        margin: '0 auto',
        paddingLeft: isMobile ? mobilePaddings[mobilePadding] : paddings[padding],
        paddingRight: isMobile ? mobilePaddings[mobilePadding] : paddings[padding],
        width: '100%',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

interface ResponsiveTextProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
  variant?: 'hero' | 'heading' | 'subheading' | 'body' | 'caption';
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Responsive Text Component - Auto scales font size
 */
export function ResponsiveText({
  children,
  as: Component = 'p',
  variant = 'body',
  className = '',
  style = {},
}: ResponsiveTextProps) {
  const { isMobile, isTablet } = useResponsive();

  const getStyles = (): React.CSSProperties => {
    const baseStyles: Record<string, React.CSSProperties> = {
      hero: {
        fontSize: isMobile ? '36px' : isTablet ? '48px' : '72px',
        lineHeight: isMobile ? '44px' : isTablet ? '56px' : '80px',
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
      },
      heading: {
        fontSize: isMobile ? '28px' : isTablet ? '36px' : '48px',
        lineHeight: isMobile ? '36px' : isTablet ? '44px' : '56px',
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
      },
      subheading: {
        fontSize: isMobile ? '20px' : isTablet ? '24px' : '32px',
        lineHeight: isMobile ? '28px' : isTablet ? '32px' : '40px',
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
      },
      body: {
        fontSize: isMobile ? '15px' : '16px',
        lineHeight: isMobile ? '22px' : '24px',
        fontFamily: 'var(--font-sans)',
      },
      caption: {
        fontSize: isMobile ? '13px' : '14px',
        lineHeight: isMobile ? '18px' : '20px',
        fontFamily: 'var(--font-sans)',
      },
    };

    return baseStyles[variant] || baseStyles.body;
  };

  return (
    <Component className={className} style={{ ...getStyles(), ...style }}>
      {children}
    </Component>
  );
}

interface ResponsiveGridProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  cols?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  gap?: {
    mobile?: string;
    tablet?: string;
    desktop?: string;
  };
}

/**
 * Responsive Grid Component
 */
export function ResponsiveGrid({
  children,
  className = '',
  style = {},
  cols = { mobile: 1, tablet: 2, desktop: 3 },
  gap = { mobile: '16px', tablet: '24px', desktop: '32px' },
}: ResponsiveGridProps) {
  const { isMobile, isTablet } = useResponsive();

  const currentCols = isMobile ? cols.mobile : isTablet ? cols.tablet : cols.desktop;
  const currentGap = isMobile ? gap.mobile : isTablet ? gap.tablet : gap.desktop;

  return (
    <div
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${currentCols}, 1fr)`,
        gap: currentGap,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

interface ResponsiveSpacingProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  axis?: 'vertical' | 'horizontal' | 'both';
}

const spacingSizes = {
  mobile: {
    xs: '8px',
    sm: '12px',
    md: '20px',
    lg: '32px',
    xl: '48px',
    '2xl': '64px',
    '3xl': '80px',
  },
  desktop: {
    xs: '12px',
    sm: '16px',
    md: '32px',
    lg: '48px',
    xl: '64px',
    '2xl': '96px',
    '3xl': '128px',
  },
};

/**
 * Responsive Spacing Component
 */
export function ResponsiveSpacing({
  size = 'md',
  axis = 'vertical',
}: ResponsiveSpacingProps) {
  const { isMobile } = useResponsive();

  const spacing = isMobile ? spacingSizes.mobile[size] : spacingSizes.desktop[size];

  const style: React.CSSProperties = {
    display: 'block',
    width: axis === 'horizontal' || axis === 'both' ? '100%' : '0',
    height: axis === 'vertical' || axis === 'both' ? spacing : '0',
    paddingLeft: axis === 'horizontal' || axis === 'both' ? spacing : '0',
  };

  return <div style={style} aria-hidden="true" />;
}
