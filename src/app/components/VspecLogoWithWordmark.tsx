/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * Vspec Logo with Wordmark Component
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *
 * Full horizontal logo with ACCENT (purple) icon and ACCENT wordmark
 */

import { Link } from 'react-router-dom';
import VspecLogo from './VspecLogo';

interface VspecLogoWithWordmarkProps {
  size?: number;
  disableClick?: boolean;
}

export default function VspecLogoWithWordmark({ size = 64, disableClick = false }: VspecLogoWithWordmarkProps) {
  const content = (
    <div
      className="inline-flex items-center group"
      style={{
        cursor: disableClick ? 'default' : 'pointer',
        gap: size < 40 ? '4px' : '6px'
      }}
    >
      {/* Left: ACCENT (purple) Icon */}
      <div className="transition-transform group-hover:scale-105 duration-200">
        <VspecLogo size={size} variant="accent" disableClick={true} />
      </div>

      {/* Right: ACCENT COLOR (purple) wordmark */}
      <span
        className="transition-opacity group-hover:opacity-80 duration-200"
        style={{
          fontSize: size < 40 ? '18px' : '22px',
          fontWeight: 700,
          color: '#6C63FF',
          letterSpacing: '-0.02em',
          fontFamily: 'Inter, system-ui, sans-serif'
        }}
      >
        VSPEC
      </span>
    </div>
  );

  if (disableClick) {
    return content;
  }

  return (
    <Link to="/" style={{ textDecoration: 'none' }}>
      {content}
    </Link>
  );
}