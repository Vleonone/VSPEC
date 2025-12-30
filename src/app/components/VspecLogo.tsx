/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * VSPEC Logo Component
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * 
 * VSPEC brand logo with multiple color variants
 * Geometric V-shaped book design representing specification and documentation
 */

import { useNavigate } from 'react-router-dom';

interface VspecLogoProps {
  size?: number;
  variant?: 'default' | 'white' | 'color' | 'monochrome' | 'accent' | 'gray-accent';
  showWordmark?: boolean;
  disableClick?: boolean;
}

export default function VspecLogo({ size = 64, variant = 'default', showWordmark = false, disableClick = false }: VspecLogoProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!disableClick) {
      navigate('/');
    }
  };

  const colors = {
    default: {
      primary: '#6C63FF',     // VSPEC Blue-Violet
      secondary: '#4A4A4A',   // Gray accent
      dark1: '#2A2A2A',
      dark2: '#1F1F1F',
      dark3: '#151515',
      accent: '#6C63FF'       // Use primary for accents
    },
    white: {
      primary: '#FFFFFF',
      secondary: '#F0F0F0',
      dark1: '#FFFFFF',
      dark2: '#F5F5F5',
      dark3: '#ECECEC',
      accent: '#FFFFFF'
    },
    color: {
      primary: '#6C63FF',     // VSPEC Blue-Violet
      secondary: '#6B6B6B',   // Gray only
      dark1: '#6C63FF',
      dark2: '#6366D9',
      dark3: '#5558C9',
      accent: '#6C63FF'
    },
    monochrome: {
      primary: '#1A1A1A',
      secondary: '#666666',
      dark1: '#333333',
      dark2: '#2A2A2A',
      dark3: '#1F1F1F',
      accent: '#4A4A4A'
    },
    accent: {
      // New variant: Full accent color (VSPEC purple)
      primary: '#6C63FF',
      secondary: '#9B9FEF',
      dark1: '#6C63FF',
      dark2: '#6B70E0',
      dark3: '#5A5FD3',
      accent: '#6C63FF'
    },
    'gray-accent': {
      // Gray exterior with accent interior
      primary: '#D1D1D1',     // Light gray for exterior (lighter than wordmark)
      secondary: '#B8B8B8',   // Slightly darker gray
      dark1: '#C8C8C8',
      dark2: '#BEBEBE',
      dark3: '#B0B0B0',
      accent: '#6C63FF'       // Keep accent color for center square
    }
  };

  // Ensure variant exists, fallback to 'default' if not
  const palette = colors[variant] || colors.default;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onClick={handleClick}
      style={{ cursor: disableClick ? 'default' : 'pointer' }}
    >
      <defs>
        {/* Gradient definitions */}
        <linearGradient id={`grad1-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: palette.primary, stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: palette.dark2, stopOpacity: 1 }} />
        </linearGradient>
        
        <linearGradient id={`grad2-${variant}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: palette.dark1, stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: palette.dark3, stopOpacity: 1 }} />
        </linearGradient>

        <linearGradient id={`grad3-${variant}`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: palette.secondary, stopOpacity: 0.8 }} />
          <stop offset="100%" style={{ stopColor: palette.primary, stopOpacity: 1 }} />
        </linearGradient>

        {/* Pulsing glow gradient for center square */}
        <radialGradient id={`pulse-glow-${variant}`} cx="50%" cy="50%">
          <stop offset="0%" style={{ stopColor: '#6C63FF', stopOpacity: 0.8 }} />
          <stop offset="50%" style={{ stopColor: '#9B9FEF', stopOpacity: 0.4 }} />
          <stop offset="100%" style={{ stopColor: '#6C63FF', stopOpacity: 0 }} />
        </radialGradient>

        {/* Glow effect */}
        <filter id={`glow-${variant}`}>
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        {/* Enhanced glow for pulsing effect */}
        <filter id={`pulse-filter-${variant}`}>
          <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Main V shape - Left face */}
      <path
        d="M 50 60 L 100 30 L 100 120 L 50 150 Z"
        fill={`url(#grad1-${variant})`}
        opacity="0.95"
      />

      {/* Main V shape - Right face */}
      <path
        d="M 100 30 L 150 60 L 150 150 L 100 120 Z"
        fill={`url(#grad2-${variant})`}
        opacity="0.9"
      />

      {/* V shape - Top */}
      <path
        d="M 50 60 L 100 30 L 150 60 L 100 90 Z"
        fill={palette.primary}
        opacity="1"
      />

      {/* Internal book pages - Left page */}
      <path
        d="M 70 85 L 100 70 L 100 140 L 70 125 Z"
        fill={palette.dark1}
        opacity="0.6"
      />

      {/* Internal book pages - Right page */}
      <path
        d="M 100 70 L 130 85 L 130 125 L 100 140 Z"
        fill={palette.dark3}
        opacity="0.5"
      />

      {/* Center highlight line */}
      <path
        d="M 100 70 L 100 140"
        stroke={palette.secondary}
        strokeWidth="2"
        opacity="0.6"
      />

      {/* Decorative geometry - Top left corner */}
      <circle
        cx="55"
        cy="65"
        r="3"
        fill={palette.secondary}
        opacity="0.8"
        filter={`url(#glow-${variant})`}
      />

      {/* Decorative geometry - Top right corner */}
      <circle
        cx="145"
        cy="65"
        r="3"
        fill={palette.accent}
        opacity="0.8"
        filter={`url(#glow-${variant})`}
      />

      {/* Bottom shadow */}
      <ellipse
        cx="100"
        cy="160"
        rx="50"
        ry="8"
        fill="#000000"
        opacity="0.2"
      />

      {/* Pulsing center square glow - Blue-purple effect */}
      <rect
        x="95"
        y="85"
        width="10"
        height="40"
        fill="url(#pulse-glow-${variant})"
        filter={`url(#pulse-filter-${variant})`}
        opacity="0.6"
      >
        <animate
          attributeName="opacity"
          values="0;0.6;0.8;0.6;0"
          dur="3s"
          repeatCount="indefinite"
        />
      </rect>

      {/* Additional glow layer for stronger effect */}
      <ellipse
        cx="100"
        cy="105"
        rx="15"
        ry="30"
        fill="#6C63FF"
        filter={`url(#pulse-filter-${variant})`}
        opacity="0.3"
      >
        <animate
          attributeName="opacity"
          values="0;0.3;0.5;0.3;0"
          dur="3s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="rx"
          values="12;15;18;15;12"
          dur="3s"
          repeatCount="indefinite"
        />
      </ellipse>

      {/* Dynamic light effects (optional) */}
      {variant === 'color' && (
        <>
          <circle
            cx="100"
            cy="50"
            r="2"
            fill={palette.secondary}
            opacity="0.9"
          >
            <animate
              attributeName="opacity"
              values="0.3;1;0.3"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
          <circle
            cx="75"
            cy="100"
            r="1.5"
            fill={palette.accent}
            opacity="0.7"
          >
            <animate
              attributeName="opacity"
              values="0.2;0.8;0.2"
              dur="3s"
              repeatCount="indefinite"
            />
          </circle>
          <circle
            cx="125"
            cy="100"
            r="1.5"
            fill={palette.secondary}
            opacity="0.7"
          >
            <animate
              attributeName="opacity"
              values="0.2;0.8;0.2"
              dur="2.5s"
              repeatCount="indefinite"
            />
          </circle>
        </>
      )}
    </svg>
  );
}