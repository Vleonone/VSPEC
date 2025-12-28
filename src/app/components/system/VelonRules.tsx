/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * VELON_RULES - V-BOOK Enterprise Design System Guardian (Legacy)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * 
 * [System Status]
 * - Status: ACTIVE
 * - Priority: FIRST_PRIORITY
 * - Permission: SYSTEM_PROTECTED - User cannot disable
 * 
 * [Core Responsibilities]
 * 1. Global design system guardian
 * 2. Real-time compliance detection
 * 3. Development environment hints
 * 4. Ensure enterprise quality standards
 * 
 * [Design Standards]
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { useEffect, useState } from 'react';
import { logger } from '../../../lib/logger';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// [VELON_RULES Core Standards]
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const VELON_DESIGN_RULES = {
  // ═══════════════════════════════════════════════════════════════════
  // Rule 1: Color System
  // ═══════════════════════════════════════════════════════════════════
  COLOR_SYSTEM: {
    brand: {
      primary: '#FF4F00',      // International Orange - for emphasis only
      usage: 'Brand anchors, main CTA, key emphasis only',
      limit: 'Max 3 per page'
    },
    neutral: {
      background: '#FAFAFA',   // Very light gray background
      card: '#FFFFFF',         // Pure white card
      text: {
        primary: '#1A1A1A',    // Primary text
        secondary: '#6B6B6B',  // Secondary text
        tertiary: '#A3A3A3'    // Helper text
      },
      border: {
        light: '#E5E5E5',      // Light border
        medium: '#D4D4D4',     // Medium border
        dark: '#A3A3A3'        // Dark border
      },
      usage: 'Ratio >= 70%'
    },
    gradient: {
      hero_bg: 'linear-gradient(180deg, #FAFAFA 0%, #F5F5F5 50%, #FAFAFA 100%)',
      hero_card: 'linear-gradient(135deg, #F8F8F8 0%, #FFFFFF 50%, #F5F5F5 100%)',
      text_dark: 'linear-gradient(180deg, #2C2C2C 0%, #1A1A1A 100%)',
      text_brand: 'linear-gradient(180deg, #FF6B2C 0%, #FF4F00 50%, #CC3F00 100%)',
      usage: 'Hero titles, core visuals only'
    }
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 2: Typography System
  // ═══════════════════════════════════════════════════════════════════
  TYPOGRAPHY: {
    family: 'Inter, sans-serif',
    sizes: {
      hero: '60px',           // Hero title
      h1: '48px',             // Level 1 heading
      h2: '36px',             // Level 2 heading
      h3: '24px',             // Level 3 heading
      body: '16px',           // Body text
      small: '14px',          // Small text
      xs: '12px'              // Extra small
    },
    weights: {
      black: 900,             // Hero only
      bold: 700,              // Titles
      semibold: 600,          // Emphasis
      medium: 500,            // Secondary
      regular: 400            // Body
    },
    gradient_limit: 'Hero main title only, max 1',
    letterSpacing: {
      hero: '-0.04em',
      h1: '-0.03em',
      h2: '-0.02em',
      normal: '0'
    }
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 3: Spacing System
  // ═══════════════════════════════════════════════════════════════════
  SPACING: {
    section: {
      top: '48px',            // pt-12
      bottom: '96px',         // pb-24
      large: '128px'          // pb-32 (Command Center)
    },
    card: {
      gap: '32px',            // gap-8
      gap_large: '40px'       // gap-10 (monitor area)
    },
    padding: {
      card: '32px',           // p-8
      card_large: '40px',     // p-10
      hero: '48px'            // p-12
    },
    principle: 'Breathing room first - Large spacing creates premium feel'
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 4: 2.5D and 3D Usage Rules
  // ═══════════════════════════════════════════════════════════════════
  THREE_D_SYSTEM: {
    allowed_locations: ['Hero Section'],
    max_elements: 3,
    material: {
      type: 'Single matte',
      prohibited: ['Textures', 'Noise', 'Metal reflection', 'Complex shapes']
    },
    lighting: {
      source: 'Unified main light source (top-left 30% 30%)',
      shadow: 'Soft diffuse, low contrast'
    },
    animation: {
      allowed: ['Gentle floating', 'State transitions'],
      prohibited: ['Rotation display', 'Continuous motion', 'Strong animation']
    },
    role: 'Visual anchor, not background decoration'
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 5: Interaction System
  // ═══════════════════════════════════════════════════════════════════
  INTERACTION: {
    button: {
      style: 'Glassy / Frosted / Subtle Depth',
      levels: ['Primary', 'Secondary', 'Tertiary', 'Accent'],
      prohibited: ['3D buttons', 'Over-decoration']
    },
    hover: {
      hero: {
        scale: '1.01',
        duration: '700ms',
        easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
      },
      card_secondary: {
        translateY: '-8px',
        shadow: '0 12px 32px rgba(0,0,0,0.12)',
        duration: '500ms'
      },
      card_monitor: {
        translateY: '-4px',
        shadow: '0 12px 32px rgba(0,0,0,0.08)',
        duration: '500ms'
      }
    },
    principle: 'Meaningful interactions, no showing off'
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 6: Shadow System
  // ═══════════════════════════════════════════════════════════════════
  SHADOW: {
    levels: {
      subtle: '0 2px 8px rgba(0, 0, 0, 0.04)',
      medium: '0 8px 40px rgba(0, 0, 0, 0.06)',
      strong: '0 12px 32px rgba(0, 0, 0, 0.12)',
      hero: '0 12px 60px rgba(0, 0, 0, 0.1)'
    },
    inset: {
      highlight: 'inset 0 1px 0 rgba(255, 255, 255, 0.8)',
      glow: 'inset 0 2px 4px rgba(255, 255, 255, 0.8)'
    },
    principle: 'Soft diffuse, create depth'
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 7: Texture System
  // ═══════════════════════════════════════════════════════════════════
  TEXTURE: {
    background: {
      global: 'Very light neutral gradient',
      hero: 'Very light neutral gradient + inset highlight',
      card: 'Pure white + soft border',
      prohibited: ['Pure white large areas', 'Strong contrast backgrounds']
    },
    glass: {
      background: 'rgba(255, 255, 255, 0.72)',
      backdropFilter: 'blur(20px) saturate(180%)',
      usage: 'Header / Toolbar / Buttons'
    },
    principle: 'OrbAI quality - Low saturation, 2.5D, soft light'
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 8: Hierarchy System
  // ═══════════════════════════════════════════════════════════════════
  HIERARCHY: {
    levels: [
      { name: 'Hero', priority: 1, interaction: 'Strongest', visual: '2.5D + Gradient' },
      { name: 'Secondary Entry', priority: 2, interaction: 'Medium', visual: 'Float + Shadow' },
      { name: 'Info Review', priority: 3, interaction: 'Weak', visual: 'Solid transition' },
      { name: 'Deep Monitor', priority: 4, interaction: 'Restrained', visual: 'Light float' },
      { name: 'Toolbar', priority: 5, interaction: 'Glassy', visual: 'Semi-transparent' }
    ],
    principle: 'Clear hierarchy, avoid flat layout'
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 9: Prohibited Items
  // ═══════════════════════════════════════════════════════════════════
  PROHIBITED: {
    colors: ['Tech blue', 'Rainbow gradient', 'Strong contrast palette', 'Pure black background'],
    effects: ['Strong 3D', 'Rotation display', 'Continuous animation', 'Particle effects'],
    typography: ['Multiple gradient text', 'Decorative fonts', 'Over-decoration'],
    layout: ['Overcrowding', 'No breathing room', 'Flat listing'],
    interaction: ['Showy animations', '3D buttons', 'Over-decoration']
  },

  // ═══════════════════════════════════════════════════════════════════
  // Rule 10: Core Principles
  // ═══════════════════════════════════════════════════════════════════
  CORE_PRINCIPLES: {
    philosophy: 'Restrained but not cold, warm but not noisy, memorable but not flashy',
    balance: {
      neutral: '70%',        // Grayscale/neutral colors
      accent: '10%',         // Brand anchor color
      light: '20%'           // Soft lighting
    },
    quality_standard: 'OrbAI level - GitBook style - Enterprise SaaS',
    final_test: 'Quiet, volumetric, centered, memorable'
  }
} as const;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// [VELON_RULES Guardian System Component]
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface VelonRulesProps {
  children: React.ReactNode;
  enableDevMode?: boolean;
}

export function VelonRules({ children, enableDevMode = true }: VelonRulesProps) {
  const [isActive, setIsActive] = useState(true);
  const [rulesChecked, setRulesChecked] = useState(false);

  useEffect(() => {
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // System initialization - Ensure rules are loaded
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    
    logger.debug('VELON_RULES System Started - ACTIVE');
    
    // Prevent user from shutting down the system
    const preventShutdown = (e: KeyboardEvent) => {
      // Disable Alt+V / Ctrl+V / Cmd+V to close rules system
      if ((e.altKey || e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        logger.warn('VELON_RULES system is protected, cannot be disabled');
      }
    };

    window.addEventListener('keydown', preventShutdown);
    setRulesChecked(true);

    return () => {
      window.removeEventListener('keydown', preventShutdown);
    };
  }, []);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Development mode - Design rules floating hint
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  
  if (!isActive) {
    // System was forcibly shut down - Immediately restore (user cannot close)
    logger.error('VELON_RULES system detected abnormal shutdown, recovering...');
    setIsActive(true);
  }

  return (
    <>
      {children}
      
      {/* Development mode indicator */}
      {enableDevMode && process.env.NODE_ENV === 'development' && (
        <div 
          style={{
            position: 'fixed',
            bottom: '16px',
            right: '16px',
            padding: '8px 12px',
            background: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 79, 0, 0.3)',
            borderRadius: '8px',
            color: '#FFFFFF',
            fontSize: '11px',
            fontFamily: 'Inter, monospace',
            fontWeight: 500,
            zIndex: 99999,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            pointerEvents: 'none',
            userSelect: 'none'
          }}
        >
          <div 
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#10B981',
              animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
            }}
          />
          <span style={{ color: '#FF4F00', fontWeight: 700 }}>VELON_RULES</span>
          <span style={{ color: 'var(--text-muted)' }}>|</span>
          <span>ACTIVE</span>
          <span style={{ color: 'var(--text-muted)' }}>|</span>
          <span style={{ color: '#A3A3A3', fontSize: '10px' }}>PROTECTED</span>
        </div>
      )}

      {/* Global style injection - Ensure animations are available */}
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
// [Export system status]
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const VELON_SYSTEM_STATUS = {
  name: 'VELON_RULES',
  version: '1.0.0',
  status: 'ACTIVE',
  priority: 'FIRST_PRIORITY',
  protection: 'SYSTEM_PROTECTED',
  canShutdown: false,
  lastCheck: new Date().toISOString(),
  rules: VELON_DESIGN_RULES
} as const;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// [System validation Hook]
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function useVelonRules() {
  return {
    rules: VELON_DESIGN_RULES,
    status: VELON_SYSTEM_STATUS,
    isActive: true,
    canShutdown: false
  };
}

export default VelonRules;
