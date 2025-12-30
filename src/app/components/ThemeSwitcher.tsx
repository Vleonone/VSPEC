import { Sun, Moon, BookOpen, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

export type Theme = 'light' | 'sepia' | 'soft-dark' | 'auto';

interface ThemeConfig {
  id: Theme;
  name: string;
  icon: typeof Sun;
  colors: {
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    accent: string;
  };
}

export const THEMES: Record<Theme, ThemeConfig> = {
  light: {
    id: 'light',
    name: 'Light',
    icon: Sun,
    colors: {
      background: '#FAFAFA',
      surface: '#FFFFFF',
      text: '#1A1A1A',
      textSecondary: '#6B7280',
      border: '#E5E7EB',
      accent: '#6C63FF'
    }
  },
  sepia: {
    id: 'sepia',
    name: 'Sepia',
    icon: BookOpen,
    colors: {
      background: '#F4ECD8',
      surface: '#FBF6EA',
      text: '#3E2723',
      textSecondary: '#6D4C41',
      border: '#D7CCC8',
      accent: '#8B7355'
    }
  },
  'soft-dark': {
    id: 'soft-dark',
    name: 'Soft Dark',
    icon: Moon,
    colors: {
      background: '#1E1E1E',
      surface: '#2A2A2A',
      text: '#E0E0E0',
      textSecondary: '#9CA3AF',
      border: '#3A3A3A',
      accent: '#6C63FF'
    }
  },
  auto: {
    id: 'auto',
    name: 'Auto',
    icon: Sparkles,
    colors: {
      background: '#FAFAFA', // Will change based on system preference
      surface: '#FFFFFF',
      text: '#1A1A1A',
      textSecondary: '#6B7280',
      border: '#E5E7EB',
      accent: '#6C63FF'
    }
  }
};

interface ThemeSwitcherProps {
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export function ThemeSwitcher({ currentTheme, onThemeChange }: ThemeSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ position: 'relative' }}>
      {/* Theme Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: THEMES[currentTheme].colors.surface,
          border: `1px solid ${THEMES[currentTheme].colors.border}`,
          borderRadius: '8px',
          padding: '8px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
          fontWeight: 500,
          color: THEMES[currentTheme].colors.text,
          transition: 'all 0.2s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = THEMES[currentTheme].colors.accent;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = THEMES[currentTheme].colors.border;
        }}
      >
        {(() => {
          const Icon = THEMES[currentTheme].icon;
          return <Icon style={{ width: '16px', height: '16px' }} />;
        })()}
        <span>Theme</span>
      </button>

      {/* Theme Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setIsOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 40
            }}
          />

          {/* Menu */}
          <div
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              right: 0,
              zIndex: 50,
              background: THEMES[currentTheme].colors.surface,
              border: `1px solid ${THEMES[currentTheme].colors.border}`,
              borderRadius: '12px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
              padding: '8px',
              minWidth: '220px'
            }}
          >
            <div style={{
              padding: '8px 12px',
              marginBottom: '4px'
            }}>
              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                fontWeight: 600,
                color: THEMES[currentTheme].colors.textSecondary,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                margin: 0
              }}>
                Reading Mode
              </p>
            </div>

            {(Object.keys(THEMES) as Theme[]).map((themeId) => {
              const theme = THEMES[themeId];
              const Icon = theme.icon;
              const isActive = currentTheme === themeId;

              return (
                <button
                  key={themeId}
                  onClick={() => {
                    onThemeChange(themeId);
                    setIsOpen(false);
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 12px',
                    background: isActive ? THEMES[currentTheme].colors.accent : 'transparent',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    fontWeight: 500,
                    color: isActive ? '#FFFFFF' : THEMES[currentTheme].colors.text,
                    transition: 'all 0.2s ease',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = THEMES[currentTheme].colors.background;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  <Icon style={{ 
                    width: '18px', 
                    height: '18px',
                    flexShrink: 0
                  }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ marginBottom: '2px' }}>
                      {theme.name}
                    </div>
                    <div style={{
                      fontSize: '11px',
                      opacity: 0.7,
                      fontWeight: 400
                    }}>
                      {themeId === 'light' && 'Default bright mode'}
                      {themeId === 'sepia' && 'Warm, easy on eyes'}
                      {themeId === 'soft-dark' && 'Gentle dark mode'}
                      {themeId === 'auto' && 'System preference'}
                    </div>
                  </div>

                  {/* Color preview */}
                  <div style={{
                    width: '32px',
                    height: '20px',
                    borderRadius: '4px',
                    background: theme.colors.background,
                    border: `1px solid ${theme.colors.border}`,
                    flexShrink: 0
                  }} />
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// Hook to manage theme state and system preference
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('vspec_theme');
    return (saved as Theme) || 'light';
  });

  const [effectiveTheme, setEffectiveTheme] = useState<Theme>(theme);

  useEffect(() => {
    if (theme === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const updateTheme = () => {
        setEffectiveTheme(mediaQuery.matches ? 'soft-dark' : 'light');
      };

      updateTheme();
      mediaQuery.addEventListener('change', updateTheme);
      return () => mediaQuery.removeEventListener('change', updateTheme);
    } else {
      setEffectiveTheme(theme);
    }
  }, [theme]);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem('vspec_theme', newTheme);
  };

  const colors = THEMES[effectiveTheme].colors;

  return {
    theme,
    effectiveTheme,
    colors,
    setTheme: handleThemeChange
  };
}
