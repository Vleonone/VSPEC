import React from 'react';

interface IsometricIconProps {
  type: 'documentation' | 'api' | 'changelog' | 'community' | 'support' | 'analytics' | 'security' | 'collaboration';
  size?: number;
  className?: string;
}

export function IsometricIcon({ type, size = 120, className = '' }: IsometricIconProps) {
  const strokeWidth = 2;
  const primaryColor = '#1A1A1A';
  const secondaryColor = '#6B6B6B';
  const accentColor = '#FF4F00';

  const renderIcon = () => {
    switch (type) {
      case 'documentation':
        return (
          <g>
            {/* Folder base - isometric */}
            <path
              d="M30 45 L30 75 L90 75 L90 45 L70 35 L50 35 L45 40 L30 45Z"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Folder tab */}
            <path
              d="M30 45 L45 40 L50 35 L50 30 L40 25 L30 30 L30 45Z"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Document pages */}
            <path
              d="M50 55 L70 55 M50 60 L70 60 M50 65 L65 65"
              stroke={secondaryColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            {/* Accent lines */}
            <path
              d="M40 50 L45 47"
              stroke={accentColor}
              strokeWidth={strokeWidth * 1.5}
              strokeLinecap="round"
            />
          </g>
        );

      case 'api':
        return (
          <g>
            {/* Lock body - isometric cube */}
            <path
              d="M40 55 L40 75 L80 75 L80 55 L60 45 L40 55Z"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Lock top face */}
            <path
              d="M40 55 L60 45 L80 55"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Lock shackle */}
            <ellipse
              cx="60"
              cy="40"
              rx="15"
              ry="8"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              transform="rotate(-30 60 40)"
            />
            <path
              d="M48 45 L48 55 M72 45 L72 55"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            {/* Keyhole */}
            <circle
              cx="60"
              cy="63"
              r="4"
              fill="none"
              stroke={accentColor}
              strokeWidth={strokeWidth}
            />
            <path
              d="M60 67 L60 71"
              stroke={accentColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
          </g>
        );

      case 'changelog':
        return (
          <g>
            {/* Badge outer ring */}
            <circle
              cx="60"
              cy="60"
              r="30"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            {/* Badge inner detail */}
            <circle
              cx="60"
              cy="60"
              r="22"
              fill="none"
              stroke={secondaryColor}
              strokeWidth={strokeWidth * 0.8}
              strokeLinecap="round"
            />
            {/* Circular lines */}
            <path
              d="M60 38 L60 45 M60 75 L60 82 M82 60 L75 60 M38 60 L45 60"
              stroke={secondaryColor}
              strokeWidth={strokeWidth * 0.8}
              strokeLinecap="round"
            />
            {/* Center sparkle */}
            <path
              d="M60 50 L60 70 M50 60 L70 60"
              stroke={accentColor}
              strokeWidth={strokeWidth * 1.5}
              strokeLinecap="round"
            />
            <path
              d="M54 54 L66 66 M66 54 L54 66"
              stroke={accentColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
          </g>
        );

      case 'analytics':
        return (
          <g>
            {/* Chart base - isometric */}
            <path
              d="M25 75 L25 35 L35 30 L35 70 Z"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
            />
            {/* Bar 1 */}
            <path
              d="M40 65 L40 55 L50 50 L50 60 Z"
              fill="none"
              stroke={secondaryColor}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
            />
            {/* Bar 2 (tallest) */}
            <path
              d="M55 70 L55 45 L65 40 L65 65 Z"
              fill="none"
              stroke={accentColor}
              strokeWidth={strokeWidth * 1.2}
              strokeLinejoin="round"
            />
            {/* Bar 3 */}
            <path
              d="M70 68 L70 50 L80 45 L80 63 Z"
              fill="none"
              stroke={secondaryColor}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
            />
            {/* Bar 4 */}
            <path
              d="M85 72 L85 58 L95 53 L95 67 Z"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
            />
            {/* Trend arrow */}
            <path
              d="M35 48 L60 35 L85 42"
              stroke={accentColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="3 2"
            />
          </g>
        );

      case 'security':
        return (
          <g>
            {/* Shield outline - isometric */}
            <path
              d="M60 25 L85 35 L85 55 Q85 70 60 85 Q35 70 35 55 L35 35 Z"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Shield center line */}
            <path
              d="M60 25 L60 85"
              stroke={secondaryColor}
              strokeWidth={strokeWidth * 0.8}
              strokeLinecap="round"
            />
            {/* Check mark */}
            <path
              d="M47 55 L55 63 L73 45"
              stroke={accentColor}
              strokeWidth={strokeWidth * 1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        );

      case 'collaboration':
        return (
          <g>
            {/* Person 1 - front */}
            <circle
              cx="55"
              cy="45"
              r="8"
              fill="none"
              stroke={accentColor}
              strokeWidth={strokeWidth}
            />
            <path
              d="M40 70 Q55 60 70 70"
              fill="none"
              stroke={accentColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            {/* Person 2 - back left */}
            <circle
              cx="40"
              cy="38"
              r="6"
              fill="none"
              stroke={secondaryColor}
              strokeWidth={strokeWidth * 0.8}
            />
            <path
              d="M30 58 Q40 52 50 58"
              fill="none"
              stroke={secondaryColor}
              strokeWidth={strokeWidth * 0.8}
              strokeLinecap="round"
            />
            {/* Person 3 - back right */}
            <circle
              cx="70"
              cy="38"
              r="6"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth * 0.8}
            />
            <path
              d="M60 58 Q70 52 80 58"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth * 0.8}
              strokeLinecap="round"
            />
          </g>
        );

      case 'community':
        return (
          <g>
            {/* Chat bubble - isometric */}
            <path
              d="M25 40 L25 65 L35 65 L40 75 L40 65 L85 65 L85 40 L65 30 L25 40Z"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Chat lines */}
            <path
              d="M35 48 L70 48 M35 55 L65 55 M35 62 L55 62"
              stroke={secondaryColor}
              strokeWidth={strokeWidth * 0.8}
              strokeLinecap="round"
            />
            {/* Accent dot */}
            <circle
              cx="75"
              cy="48"
              r="2"
              fill={accentColor}
            />
          </g>
        );

      case 'support':
        return (
          <g>
            {/* Headset band */}
            <path
              d="M35 50 Q35 30 60 30 Q85 30 85 50"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            {/* Left ear cup */}
            <rect
              x="28"
              y="48"
              width="12"
              height="18"
              rx="3"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
            />
            {/* Right ear cup */}
            <rect
              x="80"
              y="48"
              width="12"
              height="18"
              rx="3"
              fill="none"
              stroke={primaryColor}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
            />
            {/* Microphone */}
            <path
              d="M40 66 Q50 75 60 73"
              fill="none"
              stroke={accentColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            <circle
              cx="60"
              cy="73"
              r="3"
              fill="none"
              stroke={accentColor}
              strokeWidth={strokeWidth}
            />
            {/* Sound waves */}
            <path
              d="M24 52 L20 52 M24 58 L18 58 M24 64 L20 64"
              stroke={secondaryColor}
              strokeWidth={strokeWidth * 0.8}
              strokeLinecap="round"
            />
          </g>
        );

      default:
        return null;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      style={{ display: 'block' }}
    >
      {renderIcon()}
    </svg>
  );
}
