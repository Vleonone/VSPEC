/**
 * LanguageSelector - Dropdown for switching languages
 * Displays flags and native language names
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useI18nStore, SUPPORTED_LOCALES, type LocaleCode } from '../stores/i18nStore';

interface LanguageSelectorProps {
  variant?: 'default' | 'compact' | 'minimal';
  showFlag?: boolean;
  showNativeName?: boolean;
  className?: string;
}

export default function LanguageSelector({
  variant = 'default',
  showFlag = true,
  showNativeName = true,
  className = '',
}: LanguageSelectorProps) {
  const { locale, setLocale } = useI18nStore();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close on escape key
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false);
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const currentLocale = SUPPORTED_LOCALES.find(l => l.code === locale) || SUPPORTED_LOCALES[0];

  const handleSelect = (code: LocaleCode) => {
    setLocale(code);
    setIsOpen(false);
  };

  // Minimal variant - just globe icon
  if (variant === 'minimal') {
    return (
      <div ref={dropdownRef} className={`relative ${className}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-center w-9 h-9 rounded-lg transition-all"
          style={{
            background: isOpen ? 'rgba(124, 133, 237, 0.1)' : 'transparent',
            color: isOpen ? '#6C63FF' : 'inherit',
          }}
          aria-label="Select language"
          aria-expanded={isOpen}
        >
          <Globe className="w-5 h-5" />
        </button>

        <AnimatePresence>
          {isOpen && (
            <LanguageDropdown
              currentLocale={locale}
              onSelect={handleSelect}
              showFlag={showFlag}
              showNativeName={showNativeName}
            />
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Compact variant - flag + code
  if (variant === 'compact') {
    return (
      <div ref={dropdownRef} className={`relative ${className}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all"
          style={{
            background: isOpen ? 'rgba(124, 133, 237, 0.1)' : 'rgba(0, 0, 0, 0.04)',
            fontSize: '13px',
            fontWeight: 500,
          }}
          aria-label="Select language"
          aria-expanded={isOpen}
        >
          {showFlag && <span className="text-base">{currentLocale.flag}</span>}
          <span style={{ color: 'var(--text-primary)' }}>
            {locale.toUpperCase().split('-')[0]}
          </span>
          <ChevronDown
            className="w-3.5 h-3.5 transition-transform"
            style={{
              color: 'var(--text-muted)',
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            }}
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <LanguageDropdown
              currentLocale={locale}
              onSelect={handleSelect}
              showFlag={showFlag}
              showNativeName={showNativeName}
            />
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Default variant - full display
  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all"
        style={{
          background: isOpen ? 'rgba(124, 133, 237, 0.1)' : 'rgba(0, 0, 0, 0.04)',
          border: '1px solid',
          borderColor: isOpen ? 'rgba(124, 133, 237, 0.3)' : 'transparent',
        }}
        aria-label="Select language"
        aria-expanded={isOpen}
      >
        {showFlag && <span className="text-lg">{currentLocale.flag}</span>}
        <span style={{
          fontSize: '14px',
          fontWeight: 500,
          color: 'var(--text-primary)',
        }}>
          {showNativeName ? currentLocale.nativeName : currentLocale.name}
        </span>
        <ChevronDown
          className="w-4 h-4 transition-transform"
          style={{
            color: 'var(--text-muted)',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <LanguageDropdown
            currentLocale={locale}
            onSelect={handleSelect}
            showFlag={showFlag}
            showNativeName={showNativeName}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Dropdown menu component
function LanguageDropdown({
  currentLocale,
  onSelect,
  showFlag,
  showNativeName,
}: {
  currentLocale: LocaleCode;
  onSelect: (code: LocaleCode) => void;
  showFlag: boolean;
  showNativeName: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.96 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="absolute right-0 mt-2 py-2 rounded-xl shadow-lg z-50"
      style={{
        background: '#FFFFFF',
        border: '1px solid rgba(0, 0, 0, 0.08)',
        minWidth: '180px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.12)',
      }}
    >
      {SUPPORTED_LOCALES.map((locale) => {
        const isSelected = locale.code === currentLocale;
        return (
          <button
            key={locale.code}
            onClick={() => onSelect(locale.code)}
            className="w-full flex items-center gap-3 px-4 py-2.5 transition-colors"
            style={{
              background: isSelected ? 'rgba(124, 133, 237, 0.08)' : 'transparent',
            }}
            onMouseEnter={(e) => {
              if (!isSelected) {
                e.currentTarget.style.background = 'rgba(0, 0, 0, 0.04)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = isSelected
                ? 'rgba(124, 133, 237, 0.08)'
                : 'transparent';
            }}
          >
            {showFlag && (
              <span className="text-lg w-6 text-center">{locale.flag}</span>
            )}
            <div className="flex-1 text-left">
              <div style={{
                fontSize: '14px',
                fontWeight: isSelected ? 600 : 500,
                color: isSelected ? '#6C63FF' : 'var(--text-primary)',
              }}>
                {showNativeName ? locale.nativeName : locale.name}
              </div>
              {showNativeName && locale.nativeName !== locale.name && (
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  marginTop: '1px',
                }}>
                  {locale.name}
                </div>
              )}
            </div>
            {isSelected && (
              <Check className="w-4 h-4" style={{ color: '#6C63FF' }} />
            )}
          </button>
        );
      })}

      {/* Region labels */}
      <div
        className="mt-2 pt-2 px-4 pb-1"
        style={{
          borderTop: '1px solid rgba(0, 0, 0, 0.06)',
        }}
      >
        <span style={{
          fontSize: '11px',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}>
          Geographic order: West → East
        </span>
      </div>
    </motion.div>
  );
}

// Inline language switcher for footer or header
export function LanguageSwitcherInline({ className = '' }: { className?: string }) {
  const { locale, setLocale } = useI18nStore();

  return (
    <div className={`flex items-center gap-1 flex-wrap ${className}`}>
      {SUPPORTED_LOCALES.map((loc, index) => (
        <span key={loc.code} className="flex items-center">
          <button
            onClick={() => setLocale(loc.code)}
            className="px-1.5 py-0.5 rounded transition-all"
            style={{
              fontSize: '13px',
              fontWeight: locale === loc.code ? 600 : 400,
              color: locale === loc.code ? '#6C63FF' : 'var(--text-muted)',
              background: locale === loc.code ? 'rgba(124, 133, 237, 0.1)' : 'transparent',
            }}
            title={loc.name}
          >
            {loc.flag}
          </button>
          {index < SUPPORTED_LOCALES.length - 1 && (
            <span style={{ color: 'var(--text-muted)', opacity: 0.3 }}>|</span>
          )}
        </span>
      ))}
    </div>
  );
}
