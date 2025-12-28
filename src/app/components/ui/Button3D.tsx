import { ButtonHTMLAttributes, forwardRef } from 'react';

interface Button3DProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  icon?: React.ReactNode;
  badge?: string;
}

const Button3D = forwardRef<HTMLButtonElement, Button3DProps>(
  ({ variant = 'primary', size = 'md', children, icon, badge, className = '', ...props }, ref) => {
    const variants = {
      primary: {
        base: '#FF4F00',
        top: 'linear-gradient(135deg, #FF6B35 0%, #FF4F00 100%)',
        shadow: 'rgba(255, 79, 0, 0.5)',
        text: '#FFFFFF'
      },
      secondary: {
        base: '#00FFFF',
        top: 'linear-gradient(135deg, #5DFDFF 0%, #00FFFF 100%)',
        shadow: 'rgba(0, 255, 255, 0.5)',
        text: '#1A1A1A'
      },
      accent: {
        base: '#9B7DD4',
        top: 'linear-gradient(135deg, #B899E5 0%, #9B7DD4 100%)',
        shadow: 'rgba(155, 125, 212, 0.5)',
        text: '#FFFFFF'
      },
      dark: {
        base: '#2A2A2A',
        top: 'linear-gradient(135deg, #3A3A3A 0%, #2A2A2A 100%)',
        shadow: 'rgba(0, 0, 0, 0.5)',
        text: '#FFFFFF'
      }
    };

    const sizes = {
      sm: {
        padding: '10px 20px',
        fontSize: '13px',
        depth: '4px'
      },
      md: {
        padding: '12px 28px',
        fontSize: '15px',
        depth: '5px'
      },
      lg: {
        padding: '16px 36px',
        fontSize: '16px',
        depth: '6px'
      },
      xl: {
        padding: '20px 48px',
        fontSize: '18px',
        depth: '8px'
      }
    };

    const variantStyle = variants[variant];
    const sizeStyle = sizes[size];

    return (
      <button
        ref={ref}
        className={`button-3d ${className}`}
        {...props}
        style={{
          position: 'relative',
          border: 'none',
          cursor: 'pointer',
          fontWeight: '700',
          borderRadius: '12px',
          transition: 'all 0.15s ease',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          ...props.style
        }}
      >
        {/* 底部阴影层 */}
        <span
          className="button-3d-shadow"
          style={{
            position: 'absolute',
            inset: 0,
            background: variantStyle.base,
            borderRadius: '12px',
            transform: `translateY(${sizeStyle.depth})`,
            transition: 'transform 0.15s ease',
            zIndex: 0
          }}
        />
        
        {/* 顶部按钮层 */}
        <span
          className="button-3d-top"
          style={{
            position: 'relative',
            background: variantStyle.top,
            color: variantStyle.text,
            padding: sizeStyle.padding,
            fontSize: sizeStyle.fontSize,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: `
              0 -2px 0 rgba(255, 255, 255, 0.2) inset,
              0 2px 8px ${variantStyle.shadow},
              0 8px 24px ${variantStyle.shadow}
            `,
            transition: 'all 0.15s ease',
            zIndex: 1
          }}
        >
          {icon && <span style={{ display: 'flex' }}>{icon}</span>}
          <span>{children}</span>
          {badge && (
            <span
              style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                background: variantStyle.base === '#FF4F00' ? '#00FFFF' : '#FF4F00',
                color: 'var(--text-primary)',
                fontSize: '10px',
                fontWeight: '800',
                padding: '4px 8px',
                borderRadius: '6px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                letterSpacing: '0.5px'
              }}
            >
              {badge}
            </span>
          )}
        </span>

        <style>{`
          .button-3d:hover .button-3d-shadow {
            transform: translateY(${parseInt(sizeStyle.depth) - 2}px);
          }
          .button-3d:hover .button-3d-top {
            transform: translateY(2px);
          }
          .button-3d:active .button-3d-shadow {
            transform: translateY(1px);
          }
          .button-3d:active .button-3d-top {
            transform: translateY(${parseInt(sizeStyle.depth) - 1}px);
            box-shadow: 
              0 -1px 0 rgba(255, 255, 255, 0.2) inset,
              0 1px 4px ${variantStyle.shadow};
          }
          .button-3d:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
          .button-3d:disabled .button-3d-top,
          .button-3d:disabled .button-3d-shadow {
            transform: translateY(0) !important;
          }
        `}</style>
      </button>
    );
  }
);

Button3D.displayName = 'Button3D';

export default Button3D;
