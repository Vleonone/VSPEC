/**
 * UserOnboardingGuide - Dashboard-specific onboarding dialog
 * Shows for first-time registered users entering the Dashboard
 * Explains each major feature area clearly
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  FileText,
  PenTool,
  Sparkles,
  Layout,
  FolderOpen,
  CheckCircle,
  Brain,
  Users,
  GitBranch,
  Layers
} from 'lucide-react';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: React.ElementType;
  color: string;
}

const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to your Dashboard',
    description: 'This is your command center for managing all documentation. Let me show you around the key features.',
    features: [
      'Quick access to all your documents',
      'Real-time activity monitoring',
      'AI-powered insights at a glance'
    ],
    icon: Sparkles,
    color: '#7C85ED'
  },
  {
    id: 'quick-actions',
    title: 'Quick Actions',
    description: 'Start working immediately with these shortcuts. Each card takes you directly to a key feature.',
    features: [
      'New Document - Create a fresh document instantly',
      'My Documents - Browse and manage all your files',
      'Templates - Start from 100+ professional templates',
      'AI Canvas - Visual planning and mind mapping'
    ],
    icon: Layout,
    color: '#10B981'
  },
  {
    id: 'ai-features',
    title: 'AI-Powered Features',
    description: 'VSPEC uses advanced AI to help you write better documentation faster.',
    features: [
      'Smart Proofreading - Grammar, style, and logic analysis',
      'Structure Analysis - Document organization insights',
      'AI Assistant - Ask questions, get suggestions',
      'Auto-formatting - Consistent professional formatting'
    ],
    icon: Brain,
    color: '#8B5CF6'
  },
  {
    id: 'documents',
    title: 'Document Management',
    description: 'All your documents organized in one place. Search, filter, and organize with ease.',
    features: [
      'Recent Documents - Quick access to your latest work',
      'Folders - Organize by project or category',
      'Search - Find any document instantly',
      'Version History - Track all changes'
    ],
    icon: FolderOpen,
    color: '#F59E0B'
  },
  {
    id: 'collaboration',
    title: 'Collaboration & Publishing',
    description: 'Work with your team and share your documentation with the world.',
    features: [
      'Team Workspace - Collaborate in real-time',
      'Comments & Reviews - Get feedback on your work',
      'Publish & Share - One-click public sharing',
      'Export - PDF, HTML, Markdown and more'
    ],
    icon: Users,
    color: '#EC4899'
  },
  {
    id: 'ready',
    title: 'You\'re All Set!',
    description: 'You now know the basics. Start by creating your first document or exploring templates.',
    features: [
      'Click "New Document" to start writing',
      'Visit "Templates" for ready-made formats',
      'Check "Settings" to customize your experience'
    ],
    icon: CheckCircle,
    color: '#10B981'
  }
];

interface UserOnboardingGuideProps {
  onComplete?: () => void;
}

export default function UserOnboardingGuide({ onComplete }: UserOnboardingGuideProps) {
  const STORAGE_KEY = 'vspec_dashboard_onboarding_complete';
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Check if user is authenticated and hasn't completed onboarding
    const authMethod = localStorage.getItem('auth_method');
    const vdidUser = localStorage.getItem('vdid_user');
    const hasCompleted = localStorage.getItem(STORAGE_KEY);
    const isAuthenticated = !!authMethod || !!vdidUser;

    if (isAuthenticated && !hasCompleted) {
      // Small delay for page to load
      const timer = setTimeout(() => setIsVisible(true), 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleNext = () => {
    if (currentStep < ONBOARDING_STEPS.length - 1) {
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
    localStorage.setItem(STORAGE_KEY, 'true');
    setIsVisible(false);
    onComplete?.();
  };

  const handleSkip = () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    setIsVisible(false);
    onComplete?.();
  };

  const step = ONBOARDING_STEPS[currentStep];
  const Icon = step.icon;
  const isLastStep = currentStep === ONBOARDING_STEPS.length - 1;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
          style={{ background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)' }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Skip Button */}
            <button
              onClick={handleSkip}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 transition-colors z-10"
              title="Skip tour"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>

            {/* Progress Bar */}
            <div className="h-1.5 bg-gray-100">
              <motion.div
                className="h-full"
                style={{ background: step.color }}
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / ONBOARDING_STEPS.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Step Counter */}
              <div className="flex items-center gap-2 mb-6">
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: `${step.color}15`,
                    color: step.color,
                    fontFamily: 'Inter, sans-serif'
                  }}
                >
                  Step {currentStep + 1} of {ONBOARDING_STEPS.length}
                </span>
              </div>

              {/* Icon and Title */}
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: `${step.color}15` }}
                >
                  <Icon className="w-8 h-8" style={{ color: step.color }} />
                </div>

                {/* Title */}
                <h2
                  className="text-2xl font-bold text-gray-900 mb-3"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {step.title}
                </h2>

                {/* Description */}
                <p
                  className="text-gray-600 mb-6"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', lineHeight: '1.6' }}
                >
                  {step.description}
                </p>

                {/* Feature List */}
                <div className="space-y-3 mb-6">
                  {step.features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: `${step.color}15` }}
                      >
                        <CheckCircle className="w-3 h-3" style={{ color: step.color }} />
                      </div>
                      <span
                        className="text-gray-700"
                        style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}
                      >
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Step Indicators */}
              <div className="flex justify-center gap-2 mb-6">
                {ONBOARDING_STEPS.map((s, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentStep(index)}
                    aria-label={`Go to step ${index + 1}: ${s.title}`}
                    className="transition-all duration-200"
                    style={{
                      width: index === currentStep ? '24px' : '8px',
                      height: '8px',
                      borderRadius: '4px',
                      background: index === currentStep ? step.color : '#E5E7EB'
                    }}
                  />
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center gap-3">
                {currentStep > 0 && (
                  <button
                    onClick={handlePrevious}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                )}
                <div className="flex-1" />
                {!isLastStep && (
                  <button
                    onClick={handleSkip}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Skip Tour
                  </button>
                )}
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium text-white transition-colors"
                  style={{
                    background: step.color,
                    fontFamily: 'Inter, sans-serif'
                  }}
                >
                  {isLastStep ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Start Using VSPEC
                    </>
                  ) : (
                    <>
                      Next
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
