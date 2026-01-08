/**
 * Theme Preview Component
 * Shows all available themes with previews
 *
 * ⚠️ FROZEN: DO NOT AUTO-FIX COLORS
 * These colors are intentionally set for dark mode compatibility.
 * Uses CSS variables for theme support.
 */

import { THEMES, Theme } from './ThemeSwitcher';

export function ThemePreview() {
  return (
    <div style={{
      padding: '40px',
      // FROZEN: Use CSS variables for dark mode
      background: 'var(--color-background, #F5F5F5)',
      fontFamily: 'Inter, sans-serif'
    }}>
      <h2 style={{
        fontSize: '24px',
        fontWeight: 600,
        marginBottom: '24px',
        color: 'var(--text-primary)'
      }}>
        VSPEC Theme Options
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '24px'
      }}>
        {(Object.keys(THEMES) as Theme[]).map((themeId) => {
          const theme = THEMES[themeId];

          return (
            <div
              key={themeId}
              style={{
                borderRadius: '12px',
                overflow: 'hidden',
                // FROZEN: Use CSS variables
                border: '1px solid var(--color-border, #E0E0E0)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
              }}
            >
              {/* Theme preview */}
              <div
                style={{
                  height: '180px',
                  background: theme.colors.background,
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                {/* Simulated editor */}
                <div
                  style={{
                    background: theme.colors.surface,
                    border: `1px solid ${theme.colors.border}`,
                    borderRadius: '8px',
                    padding: '12px',
                    flex: 1
                  }}
                >
                  <div style={{
                    fontSize: '14px',
                    fontWeight: 600,
                    color: theme.colors.text,
                    marginBottom: '8px'
                  }}>
                    Document Title
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: theme.colors.textSecondary,
                    lineHeight: '1.6'
                  }}>
                    This is how your content will look with this theme.
                    The colors are optimized for comfortable reading.
                  </div>
                </div>

                {/* Accent color sample */}
                <div
                  style={{
                    background: theme.colors.accent,
                    borderRadius: '6px',
                    padding: '8px',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    fontSize: '12px',
                    fontWeight: 600
                  }}
                >
                  Accent Color
                </div>
              </div>

              {/* Theme info */}
              <div
                style={{
                  // FROZEN: Use CSS variables for dark mode
                  background: 'var(--color-surface, #FFFFFF)',
                  padding: '16px',
                  borderTop: '1px solid var(--color-border, #E0E0E0)'
                }}
              >
                <h3 style={{
                  fontSize: '16px',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  marginBottom: '4px'
                }}>
                  {theme.name}
                </h3>
                <p style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  margin: 0
                }}>
                  {themeId === 'light' && 'Clean and bright, perfect for well-lit environments'}
                  {themeId === 'sepia' && 'Warm tones reduce eye strain during long sessions'}
                  {themeId === 'soft-dark' && 'Gentle dark mode, not harsh pure black'}
                  {themeId === 'auto' && 'Automatically switches based on system settings'}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature highlights */}
      <div style={{
        marginTop: '32px',
        padding: '20px',
        // FROZEN: Use CSS variables for dark mode
        background: 'var(--color-surface, #FFFFFF)',
        borderRadius: '12px',
        border: '1px solid var(--color-border, #E0E0E0)'
      }}>
        <h3 style={{
          fontSize: '16px',
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginBottom: '12px'
        }}>
          Eye Comfort Features
        </h3>
        <ul style={{
          margin: 0,
          paddingLeft: '20px',
          color: 'var(--text-secondary)',
          fontSize: '14px',
          lineHeight: '1.8'
        }}>
          <li><strong>Sepia Mode</strong>: Inspired by e-readers, reduces blue light</li>
          <li><strong>Soft Dark</strong>: Uses #1E1E1E instead of harsh #000000 black</li>
          <li><strong>Proper Contrast</strong>: All themes maintain WCAG AA standards</li>
          <li><strong>Auto Switch</strong>: Respects your system's dark mode preference</li>
        </ul>
      </div>
    </div>
  );
}
