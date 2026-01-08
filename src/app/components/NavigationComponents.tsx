import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { lockScroll, unlockScroll, smoothScrollToAnchor } from '../utils/scrollUtils';
import { hapticFeedback } from '../utils/scrollUtils';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: {
    label: string;
    href: string;
    onClick?: () => void;
  }[];
  logo?: React.ReactNode;
  actions?: React.ReactNode;
  onNavigate?: (path: string) => void;
}

/**
 * Optimized Mobile Menu Component
 */
export function MobileMenu({ isOpen, onClose, items, logo, actions, onNavigate }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }

    return () => {
      unlockScroll();
    };
  }, [isOpen]);

  const handleItemClick = (item: typeof items[0]) => {
    hapticFeedback(10);

    if (item.onClick) {
      item.onClick();
    } else if (item.href.startsWith('#')) {
      smoothScrollToAnchor(item.href);
    } else if (item.href.startsWith('/#')) {
      // 同页面锚点链接 (如 /#features)
      smoothScrollToAnchor(item.href.substring(1));
    } else if (onNavigate) {
      // 使用React Router导航
      onNavigate(item.href);
    } else {
      // 回退方案
      window.location.href = item.href;
    }

    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0, 0, 0, 0.5)',
              backdropFilter: 'blur(4px)',
              zIndex: 99998,
              // Ensure it covers the notch area too
              paddingTop: 'env(safe-area-inset-top, 0px)',
            }}
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              type: 'spring',
              damping: 30,
              stiffness: 300,
            }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '85%',
              maxWidth: '400px',
              background: 'var(--color-bg-base)',
              boxShadow: '-4px 0 20px rgba(0, 0, 0, 0.1)',
              zIndex: 99999,
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
              WebkitOverflowScrolling: 'touch', // iOS smooth scrolling
              paddingTop: 'env(safe-area-inset-top, 0px)',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px',
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              {logo && <div>{logo}</div>}
              <button
                onClick={() => {
                  hapticFeedback(10);
                  onClose();
                }}
                style={{
                  padding: '8px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '8px',
                  transition: 'background 0.2s',
                  WebkitTapHighlightColor: 'transparent',
                  minWidth: '44px',
                  minHeight: '44px',
                }}
                aria-label="Close menu"
              >
                <X size={24} color="var(--text-primary)" />
              </button>
            </div>

            {/* Menu Items */}
            <nav
              style={{
                flex: 1,
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              {items.map((item, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleItemClick(item)}
                  style={{
                    padding: '16px 20px',
                    background: 'transparent',
                    border: 'none',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: '18px',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    transition: 'background 0.2s',
                    WebkitTapHighlightColor: 'transparent',
                    minHeight: '56px',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            {/* Actions */}
            {actions && (
              <div
                style={{
                  padding: '20px',
                  borderTop: '1px solid var(--color-border)',
                }}
              >
                {actions}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

interface ScrollIndicatorProps {
  color?: string;
  height?: string;
}

/**
 * Scroll Progress Indicator
 */
export function ScrollIndicator({ color = 'var(--text-accent)', height = '3px' }: ScrollIndicatorProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progress = (scrolled / documentHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();

    return () => {
      window.removeEventListener('scroll', updateScrollProgress);
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height,
        background: 'transparent',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${scrollProgress}%`,
          background: color,
          transition: 'width 0.1s ease-out',
        }}
      />
    </div>
  );
}

interface BackToTopProps {
  showAt?: number;
  color?: string;
  size?: number;
}

/**
 * Back to Top Button
 */
export function BackToTop({ showAt = 300, color = 'var(--text-accent)', size = 48 }: BackToTopProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > showAt);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [showAt]);

  const scrollToTop = () => {
    hapticFeedback(10);
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.2 }}
          onClick={scrollToTop}
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            width: `${size}px`,
            height: `${size}px`,
            borderRadius: '50%',
            background: color,
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: 998,
            WebkitTapHighlightColor: 'transparent',
          }}
          whileTap={{ scale: 0.9 }}
          aria-label="Back to top"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
