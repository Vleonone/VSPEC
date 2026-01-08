import { ReactNode, ButtonHTMLAttributes, ComponentType, SVGProps } from 'react';

// Define LucideIcon type locally since it's not exported from lucide-react
type LucideIcon = ComponentType<SVGProps<SVGSVGElement> & { size?: number | string; strokeWidth?: number | string }>;

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 按钮层级：主按钮/次级/辅助/强调（橙色） */
  variant?: 'primary' | 'secondary' | 'tertiary' | 'accent';
  /** 图标组件（Lucide Icon） */
  icon?: LucideIcon;
  /** 图标粗细 */
  iconStrokeWidth?: number;
  /** 尺寸 */
  size?: 'sm' | 'md' | 'lg';
  /** 子元素（通常是图标） */
  children?: ReactNode;
}

/**
 * Glassy · Frosted · Subtle Depth Button System
 * 
 * 核心特征：
 * - 半透明磨砂背景（Frosted Glass）
 * - 柔和多层阴影（Subtle Depth）
 * - 极细半透明边框
 * - 线性图标为主体
 * - 克制的交互反馈
 * 
 * 层级：
 * - Primary: 最明显玻璃质感 + 高深度（黑白灰）
 * - Secondary: 同样玻璃 + 低深度（黑白灰）
 * - Tertiary: 几乎无深度 + 仅磨砂轮廓（黑白灰）
 * - Accent: 国际橙强调 + 高深度（用于关键操作）⭐
 */
export function GlassButton({
  variant = 'primary',
  icon: Icon,
  iconStrokeWidth = 2,
  size = 'md',
  children,
  className = '',
  disabled,
  ...props
}: GlassButtonProps) {
  
  // 尺寸配置
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-14 h-14'
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24
  };

  // 层级样式（通过内联样式实现精确控制）
  const variantStyles = {
    primary: {
      // 主按钮：明显玻璃质感 + 高深度（黑白灰）
      background: 'rgba(255, 255, 255, 0.65)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      border: '1px solid rgba(255, 255, 255, 0.4)',
      boxShadow: `
        0 1px 2px rgba(0, 0, 0, 0.05),
        0 4px 12px rgba(0, 0, 0, 0.08),
        0 8px 24px rgba(0, 0, 0, 0.06),
        inset 0 1px 0 rgba(255, 255, 255, 0.6)
      `.trim()
    },
    secondary: {
      // 次级按钮：同样玻璃 + 低深度（黑白灰）
      background: 'rgba(255, 255, 255, 0.45)',
      backdropFilter: 'blur(16px) saturate(150%)',
      WebkitBackdropFilter: 'blur(16px) saturate(150%)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      boxShadow: `
        0 1px 2px rgba(0, 0, 0, 0.04),
        0 2px 8px rgba(0, 0, 0, 0.06),
        inset 0 1px 0 rgba(255, 255, 255, 0.4)
      `.trim()
    },
    tertiary: {
      // 辅助按钮：几乎无深度 + 仅磨砂轮廓（黑白灰）
      background: 'rgba(255, 255, 255, 0.25)',
      backdropFilter: 'blur(12px) saturate(120%)',
      WebkitBackdropFilter: 'blur(12px) saturate(120%)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: `
        0 1px 2px rgba(0, 0, 0, 0.03),
        inset 0 1px 0 rgba(255, 255, 255, 0.25)
      `.trim()
    },
    accent: {
      // 强调按钮：国际橙 + 高深度（用于关键操作）⭐
      background: 'rgba(255, 79, 0, 0.15)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      border: '1px solid rgba(255, 79, 0, 0.4)',
      boxShadow: `
        0 1px 2px rgba(255, 79, 0, 0.1),
        0 4px 12px rgba(255, 79, 0, 0.15),
        0 8px 24px rgba(255, 79, 0, 0.1),
        inset 0 1px 0 rgba(255, 255, 255, 0.4)
      `.trim()
    }
  };

  // 禁用态样式
  const disabledStyle = disabled ? {
    opacity: 0.4,
    cursor: 'not-allowed',
    pointerEvents: 'none' as const
  } : {};

  return (
    <button
      className={`
        ${sizeClasses[size]}
        rounded-2xl
        flex items-center justify-center
        transition-all duration-300 ease-out
        relative
        ${className}
      `}
      style={{
        ...variantStyles[variant],
        ...disabledStyle
      }}
      disabled={disabled}
      onMouseEnter={(e) => {
        if (disabled) return;
        // Hover: 轻微上浮 + 亮度增强
        e.currentTarget.style.transform = 'translateY(-2px)';
        const currentShadow = variantStyles[variant].boxShadow;
        e.currentTarget.style.boxShadow = `
          ${currentShadow},
          0 12px 32px rgba(0, 0, 0, 0.08)
        `.trim();
        e.currentTarget.style.filter = 'brightness(1.05)';
      }}
      onMouseLeave={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = variantStyles[variant].boxShadow;
        e.currentTarget.style.filter = 'brightness(1)';
      }}
      onMouseDown={(e) => {
        if (disabled) return;
        // Pressed: 轻微下沉 + 阴影收敛
        e.currentTarget.style.transform = 'translateY(1px)';
        e.currentTarget.style.boxShadow = `
          0 1px 2px rgba(0, 0, 0, 0.06),
          inset 0 1px 2px rgba(0, 0, 0, 0.1)
        `.trim();
        e.currentTarget.style.filter = 'brightness(0.95)';
      }}
      onMouseUp={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = variantStyles[variant].boxShadow;
        e.currentTarget.style.filter = 'brightness(1.05)';
      }}
      {...props}
    >
      {/* 图标是唯一视觉主体 */}
      {Icon && (
        <Icon 
          size={iconSizes[size]} 
          strokeWidth={iconStrokeWidth}
          className="text-gray-900"
        />
      )}
      {children}
    </button>
  );
}

/**
 * 暗色主题 Glassy Button（用于深色背景）
 */
export function GlassButtonDark({
  variant = 'primary',
  icon: Icon,
  iconStrokeWidth = 2,
  size = 'md',
  children,
  className = '',
  disabled,
  ...props
}: GlassButtonProps) {
  
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-14 h-14'
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24
  };

  // 暗色主题：更克制
  const variantStyles = {
    primary: {
      background: 'rgba(0, 0, 0, 0.35)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      boxShadow: `
        0 1px 2px rgba(0, 0, 0, 0.3),
        0 4px 12px rgba(0, 0, 0, 0.2),
        0 8px 24px rgba(0, 0, 0, 0.15),
        inset 0 1px 0 rgba(255, 255, 255, 0.1)
      `.trim()
    },
    secondary: {
      background: 'rgba(0, 0, 0, 0.25)',
      backdropFilter: 'blur(16px) saturate(150%)',
      WebkitBackdropFilter: 'blur(16px) saturate(150%)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      boxShadow: `
        0 1px 2px rgba(0, 0, 0, 0.25),
        0 2px 8px rgba(0, 0, 0, 0.15),
        inset 0 1px 0 rgba(255, 255, 255, 0.08)
      `.trim()
    },
    tertiary: {
      background: 'rgba(0, 0, 0, 0.15)',
      backdropFilter: 'blur(12px) saturate(120%)',
      WebkitBackdropFilter: 'blur(12px) saturate(120%)',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      boxShadow: `
        0 1px 2px rgba(0, 0, 0, 0.2),
        inset 0 1px 0 rgba(255, 255, 255, 0.06)
      `.trim()
    }
  };

  const disabledStyle = disabled ? {
    opacity: 0.3,
    cursor: 'not-allowed',
    pointerEvents: 'none' as const
  } : {};

  return (
    <button
      className={`
        ${sizeClasses[size]}
        rounded-2xl
        flex items-center justify-center
        transition-all duration-300 ease-out
        relative
        ${className}
      `}
      style={{
        ...variantStyles[variant],
        ...disabledStyle
      }}
      disabled={disabled}
      onMouseEnter={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = 'translateY(-2px)';
        const currentShadow = variantStyles[variant].boxShadow;
        e.currentTarget.style.boxShadow = `
          ${currentShadow},
          0 12px 32px rgba(0, 0, 0, 0.25)
        `.trim();
        e.currentTarget.style.filter = 'brightness(1.15)';
      }}
      onMouseLeave={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = variantStyles[variant].boxShadow;
        e.currentTarget.style.filter = 'brightness(1)';
      }}
      onMouseDown={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = 'translateY(1px)';
        e.currentTarget.style.boxShadow = `
          0 1px 2px rgba(0, 0, 0, 0.3),
          inset 0 1px 2px rgba(0, 0, 0, 0.4)
        `.trim();
        e.currentTarget.style.filter = 'brightness(0.9)';
      }}
      onMouseUp={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = variantStyles[variant].boxShadow;
        e.currentTarget.style.filter = 'brightness(1.15)';
      }}
      {...props}
    >
      {Icon && (
        <Icon 
          size={iconSizes[size]} 
          strokeWidth={iconStrokeWidth}
          className="text-white"
        />
      )}
      {children}
    </button>
  );
}

/**
 * GlassIconButton 导出别名（更明确的命名）
 */
export { GlassButton as GlassIconButton, GlassButtonDark as GlassIconButtonDark };