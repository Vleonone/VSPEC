/**
 * Interactive Onboarding Tour System
 * Highlights specific UI elements with spotlight and tooltips
 * Only appears on first Dashboard visit
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
// import littleVAvatar from 'figma:asset/1656ac3c70b283cac62203c2a67339a9106c1f6e.png';
const littleVAvatar = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"%3E%3Ccircle fill="%237C85ED" cx="24" cy="24" r="24"/%3E%3Ctext x="24" y="30" text-anchor="middle" font-size="24"%3E🤖%3C/text%3E%3C/svg%3E';

interface TourStep {
  target: string; // CSS selector for the element to highlight
  title: string;
  description: string;
  position: 'top' | 'bottom' | 'left' | 'right';
  mood: 'normal' | 'excited' | 'happy' | 'thinking' | 'surprised';
}

interface OnboardingTourProps {
  onComplete?: () => void;
  steps: TourStep[];
}

export default function OnboardingTour({ onComplete, steps }: OnboardingTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    if (isActive && steps[currentStep]) {
      const updateTargetRect = () => {
        const element = document.querySelector(steps[currentStep].target);
        if (element) {
          setTargetRect(element.getBoundingClientRect());
        }
      };

      updateTargetRect();
      window.addEventListener('resize', updateTargetRect);
      window.addEventListener('scroll', updateTargetRect);

      return () => {
        window.removeEventListener('resize', updateTargetRect);
        window.removeEventListener('scroll', updateTargetRect);
      };
    }
  }, [currentStep, isActive, steps]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleSkip = () => {
    handleComplete();
  };

  const handleComplete = () => {
    setIsActive(false);
    if (onComplete) {
      onComplete();
    }
  };

  if (!isActive || !steps[currentStep]) {
    return null;
  }

  const step = steps[currentStep];
  const tooltipPosition = getTooltipPosition(targetRect, step.position);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          pointerEvents: 'none',
        }}
      >
        {/* Overlay with spotlight cutout */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
          }}
        >
          <defs>
            <mask id="spotlight-mask">
              <rect x="0" y="0" width="100%" height="100%" fill="white" />
              {targetRect && (
                <motion.rect
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  x={targetRect.x - 8}
                  y={targetRect.y - 8}
                  width={targetRect.width + 16}
                  height={targetRect.height + 16}
                  rx="12"
                  fill="black"
                />
              )}
            </mask>
          </defs>
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="rgba(0, 0, 0, 0.7)"
            mask="url(#spotlight-mask)"
          />
        </svg>

        {/* Highlighted area border */}
        {targetRect && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              position: 'absolute',
              left: targetRect.x - 8,
              top: targetRect.y - 8,
              width: targetRect.width + 16,
              height: targetRect.height + 16,
              border: '3px solid #6C63FF',
              borderRadius: '12px',
              boxShadow: '0 0 0 4px rgba(124, 133, 237, 0.2), 0 0 20px rgba(124, 133, 237, 0.4)',
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Tooltip */}
        {targetRect && tooltipPosition && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              position: 'absolute',
              left: tooltipPosition.x,
              top: tooltipPosition.y,
              pointerEvents: 'auto',
              width: tooltipPosition.width,
            }}
          >
            <div
              style={{
                background: 'white',
                borderRadius: '16px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                border: '1px solid rgba(124, 133, 237, 0.2)',
                padding: window.innerWidth < 768 ? '16px' : '24px',
                width: '100%',
                position: 'relative',
              }}
            >
              {/* Character */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  position: 'absolute',
                  top: '-40px',
                  left: '24px',
                }}
              >
                <img src={littleVAvatar} alt="AI Assistant" style={{ width: '48px', height: '48px' }} />
              </motion.div>

              {/* Close button */}
              <button
                onClick={handleSkip}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-muted)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#F3F4F6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <X size={18} />
              </button>

              {/* Content */}
              <div style={{ marginTop: '32px' }}>
                {/* Progress indicator */}
                <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
                  {steps.map((_, index) => (
                    <div
                      key={index}
                      style={{
                        flex: 1,
                        height: '3px',
                        borderRadius: '2px',
                        background: index === currentStep ? '#6C63FF' : '#E5E7EB',
                        transition: 'all 0.3s ease',
                      }}
                    />
                  ))}
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    fontSize: '20px',
                    lineHeight: '28px',
                    color: 'var(--text-primary)',
                    marginBottom: '8px',
                  }}
                >
                  {step.title}
                </h3>

                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '15px',
                    lineHeight: '22px',
                    color: 'var(--text-muted)',
                    marginBottom: '20px',
                  }}
                >
                  {step.description}
                </p>

                {/* Navigation */}
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'space-between' }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      color: '#9CA3AF',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {currentStep + 1} of {steps.length}
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {currentStep === 0 && (
                      <button
                        onClick={handleSkip}
                        style={{
                          padding: '10px 20px',
                          borderRadius: '100px',
                          border: '1px solid #E5E7EB',
                          background: 'white',
                          color: 'var(--text-muted)',
                          fontFamily: 'var(--font-sans)',
                          fontWeight: 600,
                          fontSize: '14px',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#F9FAFB';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'white';
                        }}
                      >
                        Skip Tour
                      </button>
                    )}
                    <button
                      onClick={handleNext}
                      style={{
                        padding: '10px 24px',
                        borderRadius: '100px',
                        border: 'none',
                        background: '#6C63FF',
                        color: 'white',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 600,
                        fontSize: '14px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'all 0.2s ease',
                        boxShadow: '0 4px 12px rgba(124, 133, 237, 0.3)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 6px 16px rgba(124, 133, 237, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(124, 133, 237, 0.3)';
                      }}
                    >
                      {currentStep === steps.length - 1 ? 'Finish' : 'Next'}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Arrow pointing to target */}
              {renderArrow(step.position)}
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

// Get safe area insets for PWA/mobile
function getSafeAreaInsets() {
  const style = getComputedStyle(document.documentElement);
  return {
    top: parseInt(style.getPropertyValue('--sat') || '0') || 0,
    bottom: parseInt(style.getPropertyValue('--sab') || '0') || 0,
    left: parseInt(style.getPropertyValue('--sal') || '0') || 0,
    right: parseInt(style.getPropertyValue('--sar') || '0') || 0,
  };
}

// Check if running as PWA
function isPWA() {
  return window.matchMedia('(display-mode: standalone)').matches ||
         (window.navigator as any).standalone === true;
}

// Helper function to calculate tooltip position with mobile/PWA support
function getTooltipPosition(
  targetRect: DOMRect | null,
  position: 'top' | 'bottom' | 'left' | 'right'
): { x: number; y: number; width: number } | null {
  if (!targetRect) return null;

  const offset = 16;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const isMobile = viewportWidth < 768;

  // Responsive tooltip width
  const tooltipWidth = isMobile ? Math.min(320, viewportWidth - 32) : 360;
  const tooltipHeight = 200;

  // Safe area padding
  const safeInsets = getSafeAreaInsets();
  const safeTop = Math.max(16, safeInsets.top + 8);
  const safeBottom = Math.max(16, safeInsets.bottom + 8);
  const safeLeft = Math.max(16, safeInsets.left + 8);
  const safeRight = Math.max(16, safeInsets.right + 8);

  let x = 0;
  let y = 0;

  // On mobile, always position below or center for better visibility
  const effectivePosition = isMobile ? 'bottom' : position;

  switch (effectivePosition) {
    case 'top':
      x = targetRect.left + targetRect.width / 2 - tooltipWidth / 2;
      y = targetRect.top - tooltipHeight - offset;
      break;
    case 'bottom':
      x = targetRect.left + targetRect.width / 2 - tooltipWidth / 2;
      y = targetRect.bottom + offset;
      break;
    case 'left':
      x = targetRect.left - tooltipWidth - offset;
      y = targetRect.top + targetRect.height / 2 - tooltipHeight / 2;
      break;
    case 'right':
      x = targetRect.right + offset;
      y = targetRect.top + targetRect.height / 2 - tooltipHeight / 2;
      break;
    default:
      x = targetRect.left + targetRect.width / 2 - tooltipWidth / 2;
      y = targetRect.bottom + offset;
  }

  // Clamp to viewport with safe areas
  x = Math.max(safeLeft, Math.min(x, viewportWidth - tooltipWidth - safeRight));
  y = Math.max(safeTop, Math.min(y, viewportHeight - tooltipHeight - safeBottom));

  // If tooltip would be off-screen vertically, center it
  if (y < safeTop || y + tooltipHeight > viewportHeight - safeBottom) {
    y = Math.max(safeTop, (viewportHeight - tooltipHeight) / 2);
  }

  return { x, y, width: tooltipWidth };
}

// Helper function to render arrow pointing to target
function renderArrow(position: 'top' | 'bottom' | 'left' | 'right') {
  const arrowStyles: React.CSSProperties = {
    position: 'absolute',
    width: 0,
    height: 0,
  };

  switch (position) {
    case 'top':
      return (
        <div
          style={{
            ...arrowStyles,
            bottom: '-10px',
            left: '50%',
            transform: 'translateX(-50%)',
            borderLeft: '10px solid transparent',
            borderRight: '10px solid transparent',
            borderTop: '10px solid white',
          }}
        />
      );
    case 'bottom':
      return (
        <div
          style={{
            ...arrowStyles,
            top: '-10px',
            left: '50%',
            transform: 'translateX(-50%)',
            borderLeft: '10px solid transparent',
            borderRight: '10px solid transparent',
            borderBottom: '10px solid white',
          }}
        />
      );
    case 'left':
      return (
        <div
          style={{
            ...arrowStyles,
            right: '-10px',
            top: '50%',
            transform: 'translateY(-50%)',
            borderTop: '10px solid transparent',
            borderBottom: '10px solid transparent',
            borderLeft: '10px solid white',
          }}
        />
      );
    case 'right':
      return (
        <div
          style={{
            ...arrowStyles,
            left: '-10px',
            top: '50%',
            transform: 'translateY(-50%)',
            borderTop: '10px solid transparent',
            borderBottom: '10px solid transparent',
            borderRight: '10px solid white',
          }}
        />
      );
  }
}