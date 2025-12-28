/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * VSPEC Icon Component
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * 
 * Standardized icon wrapper for consistent sizing, coloring, and styling
 * across the VSPEC application.
 */

import { LucideIcon } from 'lucide-react';

export interface IconProps {
  icon: LucideIcon;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'muted' | 'inherit';
  strokeWidth?: number;
  className?: string;
  style?: React.CSSProperties;
}

const sizeMap = {
  xs: 'w-3 h-3',      // 12px - Inline text
  sm: 'w-4 h-4',      // 16px - Buttons, badges
  md: 'w-5 h-5',      // 20px - Navigation, cards (DEFAULT)
  lg: 'w-6 h-6',      // 24px - Headers, features
  xl: 'w-8 h-8',      // 32px - Hero sections
  '2xl': 'w-10 h-10'  // 40px - Large displays
};

const colorMap = {
  primary: '#7C85ED',      // VSPEC Purple
  secondary: '#6B6B6B',    // Neutral Gray
  success: '#10B981',      // Green
  warning: '#F59E0B',      // Orange
  error: '#EF4444',        // Red
  muted: '#9CA3AF',        // Light Gray
  inherit: 'currentColor'  // Inherit from parent
};

/**
 * VSPEC Icon Component
 * 
 * @example
 * ```tsx
 * import { Icon } from './components/ui/Icon';
 * import { Zap } from 'lucide-react';
 * 
 * <Icon icon={Zap} size="md" color="primary" />
 * ```
 */
export function Icon({ 
  icon: IconComponent, 
  size = 'md', 
  color = 'inherit',
  strokeWidth = 2,
  className = '',
  style = {}
}: IconProps) {
  return (
    <IconComponent 
      className={`${sizeMap[size]} ${className}`}
      style={{ 
        color: colorMap[color],
        ...style
      }}
      strokeWidth={strokeWidth}
    />
  );
}

/**
 * Icon with Loading Animation
 */
export function IconAnimated({ 
  icon: IconComponent, 
  size = 'md', 
  color = 'inherit',
  strokeWidth = 2,
  className = '',
  animate = 'spin' // 'spin' | 'pulse' | 'bounce'
}: IconProps & { animate?: 'spin' | 'pulse' | 'bounce' }) {
  const animationClass = {
    spin: 'animate-spin',
    pulse: 'animate-pulse',
    bounce: 'animate-bounce'
  }[animate];

  return (
    <Icon 
      icon={IconComponent}
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      className={`${animationClass} ${className}`}
    />
  );
}

/**
 * Icon with Hover Effect
 */
export function IconHover({ 
  icon: IconComponent, 
  size = 'md', 
  color = 'inherit',
  hoverColor = 'primary',
  strokeWidth = 2,
  className = ''
}: IconProps & { hoverColor?: IconProps['color'] }) {
  return (
    <div 
      className="inline-flex transition-colors duration-200 cursor-pointer group"
      style={{
        color: colorMap[color]
      }}
      onMouseEnter={(e) => {
        if (hoverColor !== 'inherit') {
          e.currentTarget.style.color = colorMap[hoverColor || 'primary'];
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = colorMap[color];
      }}
    >
      <IconComponent 
        className={`${sizeMap[size]} ${className}`}
        strokeWidth={strokeWidth}
        style={{ color: 'currentColor' }}
      />
    </div>
  );
}
