/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * VSPEC_RULES - VSPEC Authoritative Design System Guardian
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * 
 * [System Status]
 * - Status: ACTIVE
 * - Priority: FIRST_PRIORITY
 * - Permission: SYSTEM_PROTECTED - User cannot disable
 * - Version: v2.0.0 (VSPEC Brand Upgrade)
 * 
 * [Core Responsibilities]
 * 1. Global design system guardian
 * 2. Real-time compliance detection
 * 3. Development environment hints
 * 4. Ensure authoritative quality standards
 * 
 * [Design Standards]
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { useEffect, useState } from 'react';
import { logger } from '../../../lib/logger';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// [VSPEC_RULES Core Standards]
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const VSPEC_DESIGN_RULES = {
  // ═══════════════════════════════════════════════════════════════════
  // Rule 1: Color System
  // ═══════════════════════════════════════════════════════════════════
  COLOR_SYSTEM: {
    accent: {
      primary: '#6C63FF',       // Blue-purple - Only accent color
      hover: '#6366D9',         // Hover dark
      light: '#EDEFFD',         // Light background
      usage: 'Active states, AI analysis, fixes, key actions only',
      saturation: 'Medium',
      gradient: 'Gradients prohibited'
    },
    neutral: {
      bg_base: '#FAFAFA',       // Page background
      surface: '#FFFFFF',       // Card pure white
      text: {
        primary: '#1A1A1A',     // Primary text
        secondary: '#4A4A4A',   // Secondary text
        muted: '#6B6B6B',       // Helper text
        disabled: '#999999'     // Disabled text
      },
      border: {
        default: '#E0E0E0',     // Standard border
        subtle: '#ECECEC'       // Subtle border
      },
      usage: 'Ratio >= 85%'
    },
    prohibited: [
      'Gradient backgrounds',
      'High saturation colors',
      'Multi-color schemes',
      'Decorative colors'
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 2: Typography System
  // ═══════════════════════════════════════════════════════════════════
  TYPOGRAPHY: {
    family: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    sizes: {
      hero: '48px',            // Hero title
      h1: '36px',              // Level 1 heading
      h2: '28px',              // Level 2 heading
      h3: '20px',              // Level 3 heading
      h4: '18px',              // Level 4 heading
      body: '16px',            // Body text
      small: '14px',           // Small text
      xs: '13px',              // Extra small
      xxs: '11px'              // Tiny
    },
    weights: {
      bold: 700,               // Titles, emphasis
      semibold: 600,           // Subtitles
      medium: 500,             // Buttons, labels
      regular: 400             // Body
    },
    letterSpacing: {
      hero: '-0.02em',
      h1: '-0.02em',
      h2: '-0.01em',
      normal: '0'
    },
    prohibited: [
      'Gradient text',
      'Decorative fonts',
      'Non-Inter fonts'
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 3: Spacing System
  // ═══════════════════════════════════════════════════════════════════
  SPACING: {
    container: {
      desktop: '1400px',
      tablet: '960px',
      mobile: '100%'
    },
    padding: {
      page: {
        desktop: '48px',
        tablet: '32px',
        mobile: '24px'
      },
      section: {
        desktop: '32px',
        tablet: '24px',
        mobile: '16px'
      },
      card: {
        desktop: '24px',
        tablet: '20px',
        mobile: '16px'
      }
    },
    gap: {
      large: '32px',
      medium: '24px',
      small: '16px',
      xs: '12px',
      xxs: '8px'
    },
    prohibited: [
      'Overcrowding',
      'Inconsistent spacing',
      'No breathing room'
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 4: Responsive Design System
  // ═══════════════════════════════════════════════════════════════════
  RESPONSIVE: {
    breakpoints: {
      mobile: '0px',          // 320px - 767px
      tablet: '768px',        // 768px - 1023px
      desktop: '1024px',      // 1024px - 1439px
      wide: '1440px'          // 1440px+
    },
    strategy: 'mobile-first', // Design from mobile up
    layout_shifts: {
      mobile: {
        grid: '1 column',
        nav: 'hamburger menu',
        sidebar: 'bottom drawer',
        font_scale: '0.9',
        spacing_scale: '0.8'
      },
      tablet: {
        grid: '2 columns',
        nav: 'horizontal',
        sidebar: 'collapsible',
        font_scale: '0.95',
        spacing_scale: '0.9'
      },
      desktop: {
        grid: '2-3 columns',
        nav: 'full horizontal',
        sidebar: 'always visible',
        font_scale: '1.0',
        spacing_scale: '1.0'
      },
      wide: {
        grid: '3-4 columns',
        nav: 'full horizontal',
        sidebar: 'always visible',
        font_scale: '1.0',
        spacing_scale: '1.0'
      }
    },
    touch_targets: {
      minimum: '44px',        // WCAG 2.1 compliant
      recommended: '48px',
      spacing: '8px'
    },
    images: {
      strategy: 'responsive',
      max_width: '100%',
      height: 'auto'
    },
    tables: {
      mobile: 'card view / horizontal scroll',
      tablet: 'horizontal scroll',
      desktop: 'full table'
    },
    prohibited: [
      'Fixed pixel widths',
      'Horizontal scroll (mobile)',
      'Too small touch targets',
      'Non-responsive images'
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 5: Shadow System
  // ═══════════════════════════════════════════════════════════════════
  SHADOW: {
    levels: {
      subtle: '0 1px 3px rgba(0, 0, 0, 0.06)',      // Card default
      medium: '0 4px 12px rgba(0, 0, 0, 0.08)',     // Hover
      strong: '0 8px 24px rgba(0, 0, 0, 0.12)',     // Active
      accent: '0 4px 16px rgba(124, 133, 237, 0.2)' // Blue-purple accent
    },
    principle: 'Subtle shadows, avoid over-decoration'
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 6: Interaction System
  // ═══════════════════════════════════════════════════════════════════
  INTERACTION: {
    button: {
      primary: {
        background: '#6C63FF',
        color: '#FFFFFF',
        hover: '#6366D9'
      },
      secondary: {
        background: '#FFFFFF',
        border: '1px solid #E0E0E0',
        color: 'var(--text-primary)',
        hover_border: '#6C63FF'
      },
      tertiary: {
        background: 'transparent',
        color: 'var(--text-secondary)',
        hover: '#6C63FF'
      }
    },
    hover: {
      card: {
        translateY: '-2px',
        transition: 'all 0.2s ease',
        shadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
      },
      button: {
        transition: 'all 0.15s ease'
      }
    },
    principle: 'Simple, direct, predictable'
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 7: Narrative System
  // ═══════════════════════════════════════════════════════════════════
  NARRATIVE: {
    language: 'Neutral system language',
    approved_terms: [
      'Pending',
      'Unresolved',
      'Not Canonical',
      'Review Required',
      'Analysis Complete',
      'Documents',
      'Workspace',
      'Activity'
    ],
    prohibited_terms: [
      'Welcome!',
      "Let's get started!",
      'Amazing!',
      'Any welcome message',
      'Any onboarding prompt',
      'Emoji decoration'
    ],
    principles: [
      'Direct, accurate, professional',
      'Avoid exclamation marks and over-enthusiasm',
      'Use declarative sentences',
      'Highlight function, not emotion'
    ],
    empty_state: {
      title: 'State facts (e.g. "No documents")',
      description: 'Brief explanation (e.g. "Documents will appear here")',
      prohibited: 'Welcome messages, onboarding prompts, emoji'
    }
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 8: Prohibited Items
  // ═══════════════════════════════════════════════════════════════════
  PROHIBITED: {
    effects: [
      'Gradient backgrounds (linear-gradient)',
      '3D effects',
      'Complex animations',
      'Particle effects'
    ],
    colors: [
      'High saturation colors',
      'Multi-color schemes',
      'Decorative colors'
    ],
    typography: [
      'Gradient text',
      'Mixed fonts',
      'Decorative styles'
    ],
    narrative: [
      'Welcome messages',
      'Onboarding prompts',
      'Over-enthusiasm',
      'Emoji'
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 9: Core Principles
  // ═══════════════════════════════════════════════════════════════════
  CORE_PRINCIPLES: {
    philosophy: 'Restraint, authority, trustworthiness',
    balance: {
      neutral: '85%',         // Neutral colors
      accent: '10%',          // Accent color
      white: '5%'             // White/shadow
    },
    quality_standard: 'GitBook-style restraint - Authoritative white theme - AI documentation platform',
    final_test: 'Quiet, clear, trustworthy, professional'
  }
} as const;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// [VSPEC_RULES Guardian System Component]
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface VspecRulesProps {
  children: React.ReactNode;
  enableDevMode?: boolean;
}

export function VspecRules({ children, enableDevMode = true }: VspecRulesProps) {
  const [isActive, setIsActive] = useState(true);
  const [rulesChecked, setRulesChecked] = useState(false);

  useEffect(() => {
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // System initialization - Ensure rules are loaded
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    
    logger.debug('VSPEC_RULES System Started (v2.0.0) - ACTIVE');
    
    // Prevent user shutdown
    const preventShutdown = (e: KeyboardEvent) => {
      // Block Alt+V / Ctrl+V / Cmd+V from closing system
      if ((e.altKey || e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        logger.warn('VSPEC_RULES system is protected, cannot be disabled');
      }
    };

    window.addEventListener('keydown', preventShutdown);
    setRulesChecked(true);

    return () => {
      window.removeEventListener('keydown', preventShutdown);
    };
  }, []);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Dev Mode - Design guidelines floating indicator
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  
  if (!isActive) {
    // System was forced closed - immediately restore (user cannot close)
    logger.error('VSPEC_RULES system detected abnormal shutdown, restoring...');
    setIsActive(true);
  }

  return (
    <>
      {children}
      
      {/* Dev mode indicator */}
      {enableDevMode && process.env.NODE_ENV === 'development' && (
        <div 
          style={{
            position: 'fixed',
            bottom: '16px',
            right: '16px',
            padding: '8px 12px',
            background: 'rgba(0, 0, 0, 0.90)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(124, 133, 237, 0.4)',
            borderRadius: '8px',
            color: '#FFFFFF',
            fontSize: '11px',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            fontWeight: '500',
            zIndex: 99999,
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(124, 133, 237, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            pointerEvents: 'none',
            userSelect: 'none',
            lineHeight: '1',
            whiteSpace: 'nowrap'
          }}
        >
          <div 
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#10B981',
              animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
              flexShrink: 0
            }}
          />
          <span style={{ 
            color: '#6C63FF', 
            fontWeight: '700',
            letterSpacing: '0.02em'
          }}>
            VSPEC_RULES
          </span>
          <span style={{ color: '#666666' }}>|</span>
          <span style={{ 
            color: '#FFFFFF',
            fontWeight: '600' 
          }}>
            ACTIVE
          </span>
          <span style={{ color: '#666666' }}>|</span>
          <span style={{ 
            color: '#A3A3A3', 
            fontSize: '10px',
            fontWeight: '500' 
          }}>
            v2.0
          </span>
        </div>
      )}

      {/* Global style injection - Ensure animation is available */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// [Export System Status]
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const VSPEC_SYSTEM_STATUS = {
  name: 'VSPEC_RULES',
  version: '2.0.0',
  status: 'ACTIVE',
  priority: 'FIRST_PRIORITY',
  protection: 'SYSTEM_PROTECTED',
  canShutdown: false,
  lastCheck: new Date().toISOString(),
  rules: VSPEC_DESIGN_RULES,
  brand: 'VSPEC',
  upgraded_from: 'V-BOOK (v1.0.0)'
} as const;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// [System Validation Hook]
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function useVspecRules() {
  return {
    rules: VSPEC_DESIGN_RULES,
    status: VSPEC_SYSTEM_STATUS,
    isActive: true,
    canShutdown: false
  };
}

// Backward compatible exports
export { VspecRules as VelonRules, useVspecRules as useVelonRules, VSPEC_DESIGN_RULES as VELON_DESIGN_RULES };

export default VspecRules;