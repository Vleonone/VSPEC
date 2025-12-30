import { useState, useEffect } from 'react';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TourStep {
  title: string;
  description: string;
  target?: string; // CSS selector for highlighting
  position: 'top' | 'bottom' | 'left' | 'right' | 'center';
}

const TOUR_STEPS: TourStep[] = [
  {
    title: 'Welcome to VSPEC Demo',
    description: 'This is a fully interactive demo environment. Explore all features without signing up. Let\'s take a quick tour!',
    position: 'center'
  },
  {
    title: 'AI Error Detection Panel',
    description: 'See real-time AI suggestions and errors detected in your document. Click on any issue to jump to the specific location.',
    position: 'right'
  },
  {
    title: 'Document Editor',
    description: 'Switch between Edit and Preview modes. Use the formatting toolbar to style your content. Right-click for AI improvements.',
    position: 'top'
  },
  {
    title: 'Structure Graph',
    description: 'Click the "Structure" button to visualize your document relationships. Drag nodes to reorganize the view.',
    position: 'left'
  },
  {
    title: 'Quality Score',
    description: 'Watch your document quality score improve as you fix AI-detected issues. Aim for 80+ for production-ready docs.',
    position: 'bottom'
  }
];

export function DemoGuideTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [hasSeenTour, setHasSeenTour] = useState(false);

  useEffect(() => {
    // Check if user has seen the tour
    const seen = localStorage.getItem('vspec_demo_tour_seen');
    if (!seen) {
      // Show tour after 1 second delay
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
    setHasSeenTour(true);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('vspec_demo_tour_seen', 'true');
    setHasSeenTour(true);
  };

  const handleNext = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleClose();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    handleClose();
  };

  const currentStepData = TOUR_STEPS[currentStep];

  return (
    <>
      {/* Reopen button (bottom left) */}
      {hasSeenTour && !isOpen && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          onClick={() => setIsOpen(true)}
          style={{
            position: 'fixed',
            bottom: '24px',
            left: '24px',
            zIndex: 100,
            background: '#6C63FF',
            color: '#ffffff',
            border: 'none',
            borderRadius: '100px',
            padding: '12px 20px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(124, 133, 237, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(124, 133, 237, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(124, 133, 237, 0.4)';
          }}
        >
          <span>?</span>
          <span>Help Tour</span>
        </motion.button>
      )}

      {/* Tour Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 999,
                background: 'rgba(0, 0, 0, 0.5)',
                backdropFilter: 'blur(2px)'
              }}
              onClick={handleSkip}
            />

            {/* Tour Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 1000,
                background: '#ffffff',
                borderRadius: '16px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                width: '90%',
                maxWidth: '480px',
                overflow: 'hidden'
              }}
            >
              {/* Header */}
              <div style={{
                padding: '24px 24px 20px',
                borderBottom: '1px solid #E8E8E8'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  marginBottom: '8px'
                }}>
                  <div style={{
                    background: '#6C63FF',
                    color: '#ffffff',
                    padding: '4px 12px',
                    borderRadius: '100px',
                    fontSize: '12px',
                    fontWeight: 600,
                    fontFamily: 'Inter, sans-serif'
                  }}>
                    Step {currentStep + 1} of {TOUR_STEPS.length}
                  </div>
                  <button
                    onClick={handleSkip}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#9CA3AF',
                      padding: '4px'
                    }}
                  >
                    <X style={{ width: '20px', height: '20px' }} />
                  </button>
                </div>
                <h3 style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '24px',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  marginTop: '12px',
                  marginBottom: '0'
                }}>
                  {currentStepData.title}
                </h3>
              </div>

              {/* Content */}
              <div style={{
                padding: '24px'
              }}>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '16px',
                  lineHeight: '24px',
                  color: 'var(--text-secondary)',
                  margin: 0
                }}>
                  {currentStepData.description}
                </p>

                {/* Progress Dots */}
                <div style={{
                  display: 'flex',
                  gap: '8px',
                  marginTop: '24px',
                  justifyContent: 'center'
                }}>
                  {TOUR_STEPS.map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: i === currentStep ? '24px' : '8px',
                        height: '8px',
                        borderRadius: '100px',
                        background: i === currentStep ? '#6C63FF' : '#E0E0E0',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div style={{
                padding: '20px 24px 24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid #E8E8E8'
              }}>
                <button
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  style={{
                    background: 'transparent',
                    border: '1px solid #E0E0E0',
                    borderRadius: '100px',
                    padding: '10px 20px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: currentStep === 0 ? 'not-allowed' : 'pointer',
                    color: currentStep === 0 ? '#9CA3AF' : '#1A1A1A',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    opacity: currentStep === 0 ? 0.5 : 1
                  }}
                >
                  <ChevronLeft style={{ width: '16px', height: '16px' }} />
                  Previous
                </button>

                <button
                  onClick={handleNext}
                  style={{
                    background: '#6C63FF',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '100px',
                    padding: '10px 20px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#6B75DC';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#6C63FF';
                  }}
                >
                  {currentStep === TOUR_STEPS.length - 1 ? 'Get Started' : 'Next'}
                  <ChevronRight style={{ width: '16px', height: '16px' }} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
