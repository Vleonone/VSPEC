/**
 * SpotlightTour - Non-intrusive guided tour component
 * Shows tooltip below target elements without overlay/mask
 * User can interact freely while viewing tips
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface TourStep {
  /** CSS selector for target element */
  target: string;
  /** Step title */
  title: string;
  /** Step description */
  description: string;
  /** Tooltip position relative to target */
  position?: 'top' | 'bottom' | 'left' | 'right';
}

interface SpotlightTourProps {
  /** Tour steps configuration */
  steps: TourStep[];
  /** localStorage key to track completion */
  storageKey: string;
  /** Callback when tour completes */
  onComplete?: () => void;
  /** Delay before showing tour (ms) */
  delay?: number;
  /** Only show for authenticated users */
  requireAuth?: boolean;
}

interface TooltipPosition {
  top: number;
  left: number;
  arrowPosition: 'top' | 'bottom' | 'left' | 'right';
  width?: number;
}

export function SpotlightTour({
  steps,
  storageKey,
  onComplete,
  delay = 800,
  requireAuth = true
}: SpotlightTourProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<TooltipPosition | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  // Check if tour should show
  useEffect(() => {
    const hasCompleted = localStorage.getItem(storageKey);

    if (requireAuth) {
      const authMethod = localStorage.getItem('auth_method');
      const vdidUser = localStorage.getItem('vdid_user');
      const isAuthenticated = !!authMethod || !!vdidUser;

      if (!isAuthenticated || hasCompleted) return;
    } else if (hasCompleted) {
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [storageKey, delay, requireAuth]);

  // Find target element and calculate position with mobile/PWA support
  const updateTargetPosition = useCallback(() => {
    if (!isVisible || currentStep >= steps.length) return;

    const step = steps[currentStep];
    const element = document.querySelector(step.target);

    if (element) {
      const rect = element.getBoundingClientRect();
      setTargetRect(rect);

      // Responsive tooltip width
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const isMobile = viewportWidth < 768;
      const tooltipWidth = isMobile ? Math.min(320, viewportWidth - 32) : 340;
      const tooltipHeight = 160;

      // Safe margins
      const safeMargin = 16;
      const padding = 12;

      // On mobile, prefer bottom position for better visibility
      const position = isMobile ? 'bottom' : (step.position || 'bottom');

      let top = 0;
      let left = 0;
      let arrowPosition: 'top' | 'bottom' | 'left' | 'right' = 'top';

      switch (position) {
        case 'top':
          top = rect.top - padding - tooltipHeight;
          left = rect.left + rect.width / 2 - tooltipWidth / 2;
          arrowPosition = 'bottom';
          break;
        case 'bottom':
        default:
          top = rect.bottom + padding;
          left = rect.left + rect.width / 2 - tooltipWidth / 2;
          arrowPosition = 'top';
          break;
        case 'left':
          top = rect.top + rect.height / 2 - tooltipHeight / 2;
          left = rect.left - tooltipWidth - padding;
          arrowPosition = 'right';
          break;
        case 'right':
          top = rect.top + rect.height / 2 - tooltipHeight / 2;
          left = rect.right + padding;
          arrowPosition = 'left';
          break;
      }

      // Keep tooltip within viewport with safe margins
      left = Math.max(safeMargin, Math.min(left, viewportWidth - tooltipWidth - safeMargin));

      // Adjust vertical position if out of bounds
      if (top < safeMargin) {
        top = rect.bottom + padding;
        arrowPosition = 'top';
      }
      if (top + tooltipHeight > viewportHeight - safeMargin) {
        top = rect.top - tooltipHeight - padding;
        arrowPosition = 'bottom';
      }
      // Final clamp
      top = Math.max(safeMargin, Math.min(top, viewportHeight - tooltipHeight - safeMargin));

      setTooltipPosition({ top, left, arrowPosition, width: tooltipWidth });
    } else {
      setTargetRect(null);
      setTooltipPosition(null);
    }
  }, [isVisible, currentStep, steps]);

  // Update position on step change and resize
  useEffect(() => {
    updateTargetPosition();

    const handleResize = () => updateTargetPosition();
    const handleScroll = () => updateTargetPosition();

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, true);

    const interval = setInterval(updateTargetPosition, 500);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll, true);
      clearInterval(interval);
    };
  }, [updateTargetPosition]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    localStorage.setItem(storageKey, 'true');
    setIsVisible(false);
    onComplete?.();
  };

  const handleSkip = () => {
    localStorage.setItem(storageKey, 'true');
    setIsVisible(false);
    onComplete?.();
  };

  if (!isVisible || steps.length === 0) return null;

  const step = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;

  // Arrow styles based on position
  const getArrowStyles = (position: 'top' | 'bottom' | 'left' | 'right') => {
    const base = {
      position: 'absolute' as const,
      width: 0,
      height: 0,
      borderStyle: 'solid',
    };

    switch (position) {
      case 'top':
        return {
          ...base,
          top: -8,
          left: '50%',
          transform: 'translateX(-50%)',
          borderWidth: '0 8px 8px 8px',
          borderColor: 'transparent transparent #1F2937 transparent',
        };
      case 'bottom':
        return {
          ...base,
          bottom: -8,
          left: '50%',
          transform: 'translateX(-50%)',
          borderWidth: '8px 8px 0 8px',
          borderColor: '#1F2937 transparent transparent transparent',
        };
      case 'left':
        return {
          ...base,
          left: -8,
          top: '50%',
          transform: 'translateY(-50%)',
          borderWidth: '8px 8px 8px 0',
          borderColor: 'transparent #1F2937 transparent transparent',
        };
      case 'right':
        return {
          ...base,
          right: -8,
          top: '50%',
          transform: 'translateY(-50%)',
          borderWidth: '8px 0 8px 8px',
          borderColor: 'transparent transparent transparent #1F2937',
        };
    }
  };

  return createPortal(
    <AnimatePresence>
      {isVisible && tooltipPosition && (
        <>
          {/* Highlight border around target - no overlay */}
          {targetRect && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'fixed',
                left: targetRect.left - 4,
                top: targetRect.top - 4,
                width: targetRect.width + 8,
                height: targetRect.height + 8,
                border: '2px solid #10B981',
                borderRadius: '12px',
                boxShadow: '0 0 0 4px rgba(16, 185, 129, 0.15)',
                pointerEvents: 'none',
                zIndex: 9998,
              }}
            />
          )}

          {/* Tooltip - positioned below element */}
          <motion.div
            ref={tooltipRef}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            style={{
              position: 'fixed',
              top: tooltipPosition.top,
              left: tooltipPosition.left,
              zIndex: 9999,
              width: tooltipPosition.width || 340,
              maxWidth: 'calc(100vw - 32px)',
              background: '#1F2937',
              borderRadius: '12px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
              overflow: 'hidden',
            }}
          >
            {/* Arrow */}
            <div style={getArrowStyles(tooltipPosition.arrowPosition)} />

            {/* Header */}
            <div style={{
              padding: '14px 16px 10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <span style={{
                fontSize: '13px',
                fontWeight: 600,
                color: '#9CA3AF',
                fontFamily: 'Inter, sans-serif',
              }}>
                {currentStep + 1} / {steps.length}
              </span>
              <button
                onClick={handleSkip}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px',
                  color: '#9CA3AF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                aria-label="Close tour"
              >
                <X style={{ width: 18, height: 18 }} />
              </button>
            </div>

            {/* Content */}
            <div style={{ padding: '0 16px 14px' }}>
              <h3 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: '#FFFFFF',
                marginBottom: '6px',
                fontFamily: 'Inter, sans-serif',
              }}>
                {step.title}
              </h3>
              <p style={{
                fontSize: '13px',
                lineHeight: 1.5,
                color: '#D1D5DB',
                margin: 0,
                fontFamily: 'Inter, sans-serif',
              }}>
                {step.description}
              </p>
            </div>

            {/* Footer */}
            <div style={{
              padding: '10px 16px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
            }}>
              <button
                onClick={handlePrevious}
                disabled={currentStep === 0}
                style={{
                  padding: '6px 12px',
                  fontSize: '13px',
                  fontWeight: 500,
                  fontFamily: 'Inter, sans-serif',
                  background: 'transparent',
                  border: '1px solid #4B5563',
                  borderRadius: '6px',
                  color: currentStep === 0 ? '#6B7280' : '#FFFFFF',
                  cursor: currentStep === 0 ? 'not-allowed' : 'pointer',
                  opacity: currentStep === 0 ? 0.5 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                Previous
              </button>

              <button
                onClick={handleNext}
                style={{
                  padding: '6px 16px',
                  fontSize: '13px',
                  fontWeight: 600,
                  fontFamily: 'Inter, sans-serif',
                  background: '#10B981',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {isLastStep ? 'Finish' : 'Next'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default SpotlightTour;
