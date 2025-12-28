/**
 * OnboardingFlow - New User Onboarding
 *
 * A 3-step onboarding flow that introduces users to VSPEC:
 * 1. Welcome - Brief intro and value proposition
 * 2. Create - Create first document
 * 3. AI Power - Try AI analysis
 *
 * Shows on first login, can be dismissed or completed.
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Sparkles,
  Rocket,
  ChevronRight,
  ChevronLeft,
  X,
  Check,
  Keyboard,
  Command,
} from 'lucide-react';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
  tips?: string[];
}

interface OnboardingFlowProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
  userName?: string;
}

export default function OnboardingFlow({
  isOpen,
  onClose,
  onComplete,
  userName = 'there',
}: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const steps: OnboardingStep[] = [
    {
      id: 'welcome',
      title: `Welcome to VSPEC, ${userName}!`,
      description:
        'VSPEC is your AI-powered documentation platform. Create, analyze, and publish professional documents in minutes.',
      icon: <Rocket className="w-8 h-8" />,
      tips: [
        'Write in Markdown with real-time preview',
        'AI analyzes and fixes your documents',
        'Publish with one click',
      ],
    },
    {
      id: 'create',
      title: 'Create Your First Document',
      description:
        'Use the Command Palette (Cmd+K) to quickly create new documents. Try typing "new" to see available options.',
      icon: <FileText className="w-8 h-8" />,
      tips: [
        'Cmd+K opens the Command Palette',
        'Cmd+N creates a new document',
        'Start with a template or blank doc',
      ],
      action: {
        label: 'Try Cmd+K',
        onClick: () => {
          // Trigger command palette
          const event = new KeyboardEvent('keydown', {
            key: 'k',
            metaKey: true,
            bubbles: true,
          });
          document.dispatchEvent(event);
        },
      },
    },
    {
      id: 'ai',
      title: 'Experience AI Power',
      description:
        'Select any text and use AI to analyze, fix, or improve it. The AI Action Layer on the right helps you work smarter.',
      icon: <Sparkles className="w-8 h-8" />,
      tips: [
        'Cmd+Shift+A runs AI analysis',
        'One-click fix for all issues (PRO)',
        'Translate to multiple languages',
      ],
    },
  ];

  const handleNext = () => {
    setCompletedSteps(prev => new Set([...prev, currentStep]));
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onClose();
  };

  if (!isOpen) return null;

  const step = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={handleSkip}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Progress Bar */}
          <div className="h-1 bg-gray-100">
            <motion.div
              className="h-full bg-[#7C85ED]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Close Button */}
          <button
            onClick={handleSkip}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Content */}
          <div className="p-8">
            {/* Step Indicators */}
            <div className="flex items-center justify-center gap-2 mb-8">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`
                    w-2.5 h-2.5 rounded-full transition-all
                    ${index === currentStep
                      ? 'bg-[#7C85ED] w-8'
                      : completedSteps.has(index)
                        ? 'bg-green-500'
                        : 'bg-gray-200'
                    }
                  `}
                />
              ))}
            </div>

            {/* Icon */}
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center mb-6"
            >
              <div className="w-20 h-20 bg-[#7C85ED]/10 rounded-2xl flex items-center justify-center text-[#7C85ED]">
                {step.icon}
              </div>
            </motion.div>

            {/* Title & Description */}
            <motion.div
              key={`content-${step.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center mb-8"
            >
              <h2
                className="text-2xl font-bold text-gray-900 mb-3"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {step.title}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </motion.div>

            {/* Tips */}
            {step.tips && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-50 rounded-xl p-4 mb-8"
              >
                <div className="space-y-3">
                  {step.tips.map((tip, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-[#7C85ED]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#7C85ED]" />
                      </div>
                      <span className="text-sm text-gray-600">{tip}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Action Button (optional) */}
            {step.action && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                onClick={step.action.onClick}
                className="w-full mb-4 py-3 px-4 border-2 border-dashed border-[#7C85ED] text-[#7C85ED] rounded-xl font-medium hover:bg-[#7C85ED]/5 transition-colors flex items-center justify-center gap-2"
              >
                <Keyboard className="w-4 h-4" />
                {step.action.label}
              </motion.button>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={handlePrev}
                disabled={currentStep === 0}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg transition-colors
                  ${currentStep === 0
                    ? 'text-gray-300 cursor-not-allowed'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }
                `}
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>

              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#7C85ED] text-white rounded-lg font-medium hover:bg-[#6B74DC] transition-colors"
              >
                {isLastStep ? "Let's Go!" : 'Next'}
                {!isLastStep && <ChevronRight className="w-4 h-4" />}
              </button>
            </div>

            {/* Skip Link */}
            <div className="text-center mt-4">
              <button
                onClick={handleSkip}
                className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
              >
                Skip for now
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Hook to manage onboarding state
 */
export function useOnboarding() {
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    // Check if user has completed onboarding
    const completed = localStorage.getItem('vspec_onboarding_complete');
    if (!completed) {
      // Slight delay to let the page load
      const timer = setTimeout(() => {
        setShowOnboarding(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const completeOnboarding = () => {
    localStorage.setItem('vspec_onboarding_complete', 'true');
    setShowOnboarding(false);
  };

  const dismissOnboarding = () => {
    setShowOnboarding(false);
  };

  const resetOnboarding = () => {
    localStorage.removeItem('vspec_onboarding_complete');
    setShowOnboarding(true);
  };

  return {
    showOnboarding,
    completeOnboarding,
    dismissOnboarding,
    resetOnboarding,
  };
}
