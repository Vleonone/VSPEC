/**
 * InteractiveDemoPanel - Interactive product demo showcase for landing page
 * Displays a step-by-step demonstration of VSPEC's core features
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Declare dotlottie-wc web component for TypeScript
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'dotlottie-wc': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
        src?: string;
        autoplay?: boolean;
        loop?: boolean;
      }, HTMLElement>;
    }
  }
}
import DemoProgress from './DemoProgress';
import DocumentUploadAnimation from './animations/DocumentUploadAnimation';
import AIScanAnimation from './animations/AIScanAnimation';
import ErrorFixAnimation from './animations/ErrorFixAnimation';
import OrganizeAnimation from './animations/OrganizeAnimation';
import CompletionAnimation from './animations/CompletionAnimation';
import { useResponsive } from '../../hooks/useResponsive';

interface DemoStep {
  id: number;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  duration: number; // in milliseconds
}

const DEMO_STEPS: DemoStep[] = [
  {
    id: 0,
    title: '上传文档',
    titleEn: 'Upload Document',
    description: '将您的文档拖入工作区，支持多种格式',
    descriptionEn: 'Drag your document into the workspace',
    duration: 2000, // 2s
  },
  {
    id: 1,
    title: 'AI 智能分析',
    titleEn: 'AI Analysis',
    description: '智能扫描文档内容，识别问题区域',
    descriptionEn: 'Smart scanning to identify issues',
    duration: 2500, // 2.5s
  },
  {
    id: 2,
    title: '自动纠错',
    titleEn: 'Auto Correction',
    description: '自动检测并修复语法和格式错误',
    descriptionEn: 'Automatically detect and fix errors',
    duration: 2500, // 2.5s
  },
  {
    id: 3,
    title: '智能整理',
    titleEn: 'Smart Organize',
    description: '优化文档结构，重新排列内容',
    descriptionEn: 'Optimize structure and reorganize content',
    duration: 2000, // 2s
  },
  {
    id: 4,
    title: '完成',
    titleEn: 'Complete',
    description: '文档已优化完成，可以导出使用',
    descriptionEn: 'Document optimized and ready to export',
    duration: 1000, // 1s
  },
];

export default function InteractiveDemoPanel() {
  const navigate = useNavigate();
  const { isMobile, isTablet } = useResponsive();
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [stepProgress, setStepProgress] = useState(0);

  const totalSteps = DEMO_STEPS.length;
  const currentStepData = DEMO_STEPS[currentStep];

  // Auto-advance when playing
  useEffect(() => {
    if (!isPlaying) return;

    const stepDuration = currentStepData.duration;
    const progressInterval = 50; // Update progress every 50ms
    let elapsed = 0;

    const timer = setInterval(() => {
      elapsed += progressInterval;
      setStepProgress((elapsed / stepDuration) * 100);

      if (elapsed >= stepDuration) {
        if (currentStep < totalSteps - 1) {
          setDirection('forward');
          setCurrentStep((prev) => prev + 1);
          setStepProgress(0);
        } else {
          setIsPlaying(false);
          setStepProgress(100);
        }
      }
    }, progressInterval);

    return () => clearInterval(timer);
  }, [isPlaying, currentStep, currentStepData.duration, totalSteps]);

  const goToStep = useCallback((step: number) => {
    setDirection(step > currentStep ? 'forward' : 'backward');
    setCurrentStep(step);
    setStepProgress(0);
    setIsPlaying(false);
  }, [currentStep]);

  const goNext = useCallback(() => {
    if (currentStep < totalSteps - 1) {
      setDirection('forward');
      setCurrentStep((prev) => prev + 1);
      setStepProgress(0);
    }
  }, [currentStep, totalSteps]);

  const goPrev = useCallback(() => {
    if (currentStep > 0) {
      setDirection('backward');
      setCurrentStep((prev) => prev - 1);
      setStepProgress(0);
    }
  }, [currentStep]);

  const togglePlay = useCallback(() => {
    if (currentStep === totalSteps - 1 && !isPlaying) {
      // Reset to beginning if at end
      setCurrentStep(0);
      setStepProgress(0);
    }
    setIsPlaying((prev) => !prev);
  }, [currentStep, totalSteps, isPlaying]);

  const renderAnimation = () => {
    const animationProps = {
      isActive: true,
      onComplete: () => {},
      compact: isMobile, // Hide sidebars on mobile for better visibility
    };

    switch (currentStep) {
      case 0:
        return <DocumentUploadAnimation {...animationProps} />;
      case 1:
        return <AIScanAnimation {...animationProps} />;
      case 2:
        return <ErrorFixAnimation {...animationProps} />;
      case 3:
        return <OrganizeAnimation {...animationProps} />;
      case 4:
        return <CompletionAnimation {...animationProps} />;
      default:
        return null;
    }
  };

  const slideVariants = {
    enter: (direction: string) => ({
      x: direction === 'forward' ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: string) => ({
      x: direction === 'forward' ? -100 : 100,
      opacity: 0,
    }),
  };

  // Load dotlottie-wc script (already loaded in index.html, this is a fallback)
  useEffect(() => {
    // Check if script is already loaded
    const existingScript = document.querySelector('script[src*="dotlottie-wc"]');
    if (existingScript) return;

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-wc@0.8.11/dist/dotlottie-wc.js';
    script.type = 'module';
    document.head.appendChild(script);
    return () => {
      if (script.parentNode) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <section
      id="demo"
      className="relative"
      style={{
        paddingTop: isMobile ? '60px' : '100px',
        paddingBottom: isMobile ? '60px' : '100px',
        background: 'linear-gradient(180deg, rgba(124, 133, 237, 0.05) 0%, rgba(250, 250, 250, 0) 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Lottie Background Animation - Full section coverage, behind all content */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '100%',
          opacity: 0.12,
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <dotlottie-wc
          src="https://lottie.host/b2cf1eb4-8cfd-4b13-9bbd-88af1bb15a4e/Vgyj5JaUG3.lottie"
          style={{
            width: '150%',
            height: '150%',
            minWidth: isMobile ? '100%' : '800px',
            minHeight: isMobile ? '100%' : '800px',
          }}
          autoplay
          loop
        />
      </div>
      <div
        className="max-w-6xl mx-auto"
        style={{
          paddingLeft: isMobile ? '20px' : '24px',
          position: 'relative',
          zIndex: 1,
          paddingRight: isMobile ? '20px' : '24px',
        }}
      >
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            textAlign: 'center',
            marginBottom: isMobile ? '40px' : '60px',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: isMobile ? '28px' : isTablet ? '36px' : '48px',
              lineHeight: 1.2,
              color: 'var(--text-primary)',
              margin: '0 0 16px 0',
              letterSpacing: '0.02em',
            }}
          >
            See VSPEC in Action
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: isMobile ? '16px' : '18px',
              color: 'var(--text-muted)',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            Watch how VSPEC transforms your documents with AI-powered analysis
          </p>
        </motion.div>

        {/* Demo Container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            gap: isMobile ? '20px' : '48px',
            alignItems: 'stretch',
            background: '#FFFFFF',
            borderRadius: isMobile ? '16px' : '24px',
            padding: isMobile ? '20px' : '40px',
            boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            maxWidth: '100%',
            overflow: 'visible',
          }}
        >
          {/* Mobile Progress Dots */}
          {isMobile && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '10px',
                marginBottom: '12px',
                padding: '8px 0',
              }}
            >
              {DEMO_STEPS.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => goToStep(index)}
                  style={{
                    width: index === currentStep ? '28px' : '10px',
                    height: '10px',
                    borderRadius: '5px',
                    background: index === currentStep ? '#7C85ED' : '#E5E7EB',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    padding: 0,
                    minHeight: '10px',
                    minWidth: index === currentStep ? '28px' : '10px',
                  }}
                  aria-label={`Go to step ${index + 1}: ${step.titleEn}`}
                />
              ))}
            </div>
          )}

          {/* Left Side - Progress & Info (hidden on mobile) */}
          <div
            style={{
              flex: '0 0 240px',
              display: isMobile ? 'none' : 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            {/* Progress Indicator */}
            <DemoProgress
              steps={DEMO_STEPS}
              currentStep={currentStep}
              onStepClick={goToStep}
              stepProgress={stepProgress}
            />

            {/* Step Info */}
            <div
              style={{
                padding: '20px',
                background: 'rgba(124, 133, 237, 0.06)',
                borderRadius: '16px',
              }}
            >
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#7C85ED',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Step {currentStep + 1} of {totalSteps}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: '20px',
                  color: 'var(--text-primary)',
                  margin: '0 0 8px 0',
                }}
              >
                {currentStepData.titleEn}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  color: 'var(--text-muted)',
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {currentStepData.descriptionEn}
              </p>
            </div>

            {/* Control Buttons */}
            <div
              style={{
                display: 'flex',
                gap: '12px',
                alignItems: 'center',
              }}
            >
              <button
                onClick={goPrev}
                disabled={currentStep === 0}
                aria-label="Previous step"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  border: '1px solid rgba(0, 0, 0, 0.1)',
                  background: '#FFFFFF',
                  cursor: currentStep === 0 ? 'not-allowed' : 'pointer',
                  opacity: currentStep === 0 ? 0.5 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                }}
              >
                <ChevronLeft size={20} color="var(--text-primary)" />
              </button>

              <button
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause demo' : (currentStep === totalSteps - 1 ? 'Replay demo' : 'Play demo')}
                style={{
                  flex: 1,
                  height: '44px',
                  borderRadius: '12px',
                  border: 'none',
                  background: isPlaying ? 'rgba(124, 133, 237, 0.1)' : '#7C85ED',
                  color: isPlaying ? '#7C85ED' : '#FFFFFF',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 600,
                  fontSize: '14px',
                  transition: 'all 0.2s ease',
                }}
              >
                {isPlaying ? (
                  <>
                    <Pause size={18} />
                    Pause
                  </>
                ) : (
                  <>
                    <Play size={18} />
                    {currentStep === totalSteps - 1 ? 'Replay' : 'Play'}
                  </>
                )}
              </button>

              <button
                onClick={goNext}
                disabled={currentStep === totalSteps - 1}
                aria-label="Next step"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  border: '1px solid rgba(0, 0, 0, 0.1)',
                  background: '#FFFFFF',
                  cursor: currentStep === totalSteps - 1 ? 'not-allowed' : 'pointer',
                  opacity: currentStep === totalSteps - 1 ? 0.5 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                }}
              >
                <ChevronRight size={20} color="var(--text-primary)" />
              </button>
            </div>

            {/* CTA Button - Show after completion */}
            {currentStep === totalSteps - 1 && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => navigate('/signup')}
                style={{
                  width: '100%',
                  height: '48px',
                  borderRadius: '12px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #7C85ED 0%, #6366F1 100%)',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 600,
                  fontSize: '16px',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 12px rgba(124, 133, 237, 0.3)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(124, 133, 237, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(124, 133, 237, 0.3)';
                }}
              >
                Get Started Free
              </motion.button>
            )}
          </div>

          {/* Right Side - Animation Display */}
          <div
            style={{
              flex: 1,
              minHeight: isMobile ? '400px' : '400px',
              maxHeight: isMobile ? '500px' : 'none',
              background: 'linear-gradient(135deg, #FAFAFA 0%, #F5F5F7 100%)',
              borderRadius: isMobile ? '12px' : '16px',
              overflow: 'hidden',
              position: 'relative',
              border: '1px solid rgba(0, 0, 0, 0.04)',
            }}
          >
            {/* Mock Browser Chrome */}
            <div
              style={{
                height: '40px',
                background: '#FFFFFF',
                borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 16px',
                gap: '8px',
              }}
            >
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: '#FF5F57',
                }}
              />
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: '#FFBD2E',
                }}
              />
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: '#28CA41',
                }}
              />
              <div
                style={{
                  flex: 1,
                  height: '24px',
                  background: 'rgba(0, 0, 0, 0.04)',
                  borderRadius: '6px',
                  marginLeft: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-mono, monospace)',
                  }}
                >
                  vspec.app
                </span>
              </div>
            </div>

            {/* Animation Container */}
            <div
              style={{
                height: 'calc(100% - 40px)',
                position: 'relative',
                overflow: 'hidden',
                minHeight: isMobile ? '360px' : '360px',
              }}
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentStep}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: 'spring', stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: isMobile ? '12px' : '24px',
                    width: '100%',
                    height: '100%',
                  }}
                >
                  <div style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: isMobile ? 'scale(0.95)' : 'scale(1)',
                  }}>
                    {renderAnimation()}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Controls */}
          {isMobile && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                marginTop: '20px',
                width: '100%',
              }}
            >
              {/* Step Info */}
              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#7C85ED',
                    marginBottom: '4px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  Step {currentStep + 1} of {totalSteps}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: '18px',
                    color: 'var(--text-primary)',
                    margin: '0 0 4px 0',
                  }}
                >
                  {currentStepData.titleEn}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '14px',
                    color: 'var(--text-muted)',
                    margin: 0,
                  }}
                >
                  {currentStepData.descriptionEn}
                </p>
              </div>

              {/* Control Buttons */}
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <button
                  onClick={goPrev}
                  disabled={currentStep === 0}
                  aria-label="Previous step"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                    background: '#FFFFFF',
                    cursor: currentStep === 0 ? 'not-allowed' : 'pointer',
                    opacity: currentStep === 0 ? 0.5 : 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronLeft size={20} color="var(--text-primary)" />
                </button>

                <button
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause demo' : (currentStep === totalSteps - 1 ? 'Replay demo' : 'Play demo')}
                  style={{
                    flex: 1,
                    maxWidth: '150px',
                    height: '44px',
                    borderRadius: '12px',
                    border: 'none',
                    background: isPlaying ? 'rgba(124, 133, 237, 0.1)' : '#7C85ED',
                    color: isPlaying ? '#7C85ED' : '#FFFFFF',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '14px',
                  }}
                >
                  {isPlaying ? (
                    <>
                      <Pause size={18} />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play size={18} />
                      {currentStep === totalSteps - 1 ? 'Replay' : 'Play'}
                    </>
                  )}
                </button>

                <button
                  onClick={goNext}
                  disabled={currentStep === totalSteps - 1}
                  aria-label="Next step"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                    background: '#FFFFFF',
                    cursor: currentStep === totalSteps - 1 ? 'not-allowed' : 'pointer',
                    opacity: currentStep === totalSteps - 1 ? 0.5 : 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronRight size={20} color="var(--text-primary)" />
                </button>
              </div>

              {/* CTA Button */}
              {currentStep === totalSteps - 1 && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  onClick={() => navigate('/signup')}
                  style={{
                    width: '100%',
                    height: '48px',
                    borderRadius: '12px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #7C85ED 0%, #6366F1 100%)',
                    color: '#FFFFFF',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '16px',
                    boxShadow: '0 4px 12px rgba(124, 133, 237, 0.3)',
                  }}
                >
                  Get Started Free
                </motion.button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
