/**
 * WorkspaceTour - Step-by-step Product Tour for Workspace
 * A comprehensive guided tour highlighting all workspace features
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
  Plus,
  Sparkles,
  Globe,
  Save,
  Search,
  Settings,
  FolderPlus,
  Download,
  Users,
  Layout,
  FileStack,
  Lock,
  PanelLeft,
  PanelRight,
  Keyboard,
  Zap
} from 'lucide-react';

interface TourStep {
  id: string;
  title: string;
  description: string;
  target?: string; // CSS selector for the target element
  position: 'top' | 'bottom' | 'left' | 'right' | 'center';
  icon: React.ReactNode;
  highlight?: boolean;
}

interface WorkspaceTourProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

// Define all tour steps
const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to VSPEC Workspace',
    description: 'This is your professional document editing workspace. Let us guide you through all the powerful features available. This tour will show you how to create, edit, and manage your documents efficiently.',
    position: 'center',
    icon: <Sparkles size={24} />,
  },
  {
    id: 'file-tree',
    title: 'Document File Tree',
    description: 'Your documents are organized in a tree structure on the left panel. You can create folders, sub-documents, and organize your work hierarchically. Right-click any document for more options like rename, lock, or create sub-documents.',
    target: '[data-tour="file-tree"]',
    position: 'right',
    icon: <FileText size={24} />,
    highlight: true,
  },
  {
    id: 'create-document',
    title: 'Create New Documents',
    description: 'Click the "+" button to create a new document. You can also use keyboard shortcut Cmd+N (Mac) or Ctrl+N (Windows) to quickly create documents.',
    target: '[data-tour="create-doc"]',
    position: 'bottom',
    icon: <Plus size={24} />,
    highlight: true,
  },
  {
    id: 'create-folder',
    title: 'Organize with Folders',
    description: 'Click the folder icon to create new folders. Organize your documents into categories like "API Docs", "Product Specs", or "Technical Docs" for better management.',
    target: '[data-tour="create-folder"]',
    position: 'bottom',
    icon: <FolderPlus size={24} />,
    highlight: true,
  },
  {
    id: 'editor-tabs',
    title: 'Multi-Tab Editing',
    description: 'Open multiple documents in tabs for easy switching. Click the "+" in the tab bar to create a new document, or click the "×" to close a tab. Modified documents show a dot indicator.',
    target: '[data-tour="tab-bar"]',
    position: 'bottom',
    icon: <Layout size={24} />,
    highlight: true,
  },
  {
    id: 'toolbar',
    title: 'Rich Formatting Toolbar',
    description: 'Use the toolbar to format your documents with headings, bold, italic, lists, links, and more. All standard Markdown formatting is supported with real-time preview.',
    target: '[data-tour="toolbar"]',
    position: 'bottom',
    icon: <FileText size={24} />,
    highlight: true,
  },
  {
    id: 'templates-canvas',
    title: 'Templates & Canvas',
    description: 'Access pre-built document templates or use the visual Canvas for diagram creation. These quick-access buttons let you jumpstart your documentation workflow.',
    target: '[data-tour="quick-access"]',
    position: 'bottom',
    icon: <FileStack size={24} />,
    highlight: true,
  },
  {
    id: 'ai-tools',
    title: 'AI Tools Dropdown',
    description: 'Access powerful AI features: Document Processor for bulk operations, Structure Graph for visualization, and Template Marketplace. More AI tools coming soon!',
    target: '[data-tour="ai-tools"]',
    position: 'bottom',
    icon: <Zap size={24} />,
    highlight: true,
  },
  {
    id: 'save-publish',
    title: 'Save & Publish',
    description: 'Documents auto-save every 3 seconds. Click "Save" for manual save, or "Publish" to make your document publicly accessible with a shareable link.',
    target: '[data-tour="save-publish"]',
    position: 'bottom',
    icon: <Globe size={24} />,
    highlight: true,
  },
  {
    id: 'ai-panel',
    title: 'AI Assistant Panel',
    description: 'The right panel contains two powerful tabs: AI Proofreading for automatic error detection and fixes, and VSPEC Assistant for AI-powered writing help, analysis, and document operations.',
    target: '[data-tour="ai-panel"]',
    position: 'left',
    icon: <Sparkles size={24} />,
    highlight: true,
  },
  {
    id: 'panel-toggle',
    title: 'Toggle Panels',
    description: 'Use these buttons to show/hide the left file tree or right AI panel. Customize your workspace layout based on your current task. Use keyboard shortcuts for faster access.',
    target: '[data-tour="panel-toggle"]',
    position: 'bottom',
    icon: <PanelLeft size={24} />,
    highlight: true,
  },
  {
    id: 'search',
    title: 'Global Search',
    description: 'Press Cmd+K (Mac) or Ctrl+K (Windows) to open the Command Palette. Search for documents, run commands, or access any feature instantly.',
    target: '[data-tour="search"]',
    position: 'bottom',
    icon: <Search size={24} />,
    highlight: true,
  },
  {
    id: 'keyboard-shortcuts',
    title: 'Keyboard Shortcuts',
    description: 'VSPEC supports extensive keyboard shortcuts for power users:\n• Cmd+N: New document\n• Cmd+S: Save\n• Cmd+K: Command Palette\n• Cmd+/: Toggle AI Panel\n\nPress Cmd+? to view all shortcuts.',
    position: 'center',
    icon: <Keyboard size={24} />,
  },
  {
    id: 'complete',
    title: 'You\'re All Set!',
    description: 'You now know the essentials of VSPEC Workspace. Start creating amazing documentation with AI assistance. If you need help, click the "?" icon or press Cmd+? for support.',
    position: 'center',
    icon: <Sparkles size={24} />,
  },
];

export default function WorkspaceTour({ isOpen, onClose, onComplete }: WorkspaceTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0, width: 360 });
  const [highlightRect, setHighlightRect] = useState<DOMRect | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const step = TOUR_STEPS[currentStep];
  const totalSteps = TOUR_STEPS.length;
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  // Calculate tooltip position based on target element
  const calculatePosition = useCallback(() => {
    if (!step.target || step.position === 'center') {
      setHighlightRect(null);
      return;
    }

    const targetEl = document.querySelector(step.target);
    if (!targetEl) {
      setHighlightRect(null);
      return;
    }

    const rect = targetEl.getBoundingClientRect();
    setHighlightRect(rect);

    // Responsive tooltip dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const isMobile = viewportWidth < 768;
    const tooltipWidth = isMobile ? Math.min(320, viewportWidth - 32) : 360;
    const tooltipHeight = 200;
    const padding = 16;
    const safeMargin = 16;

    let top = 0;
    let left = 0;

    // On mobile, prefer bottom/center positions
    const effectivePosition = isMobile ? 'bottom' : step.position;

    switch (effectivePosition) {
      case 'top':
        top = rect.top - tooltipHeight - padding;
        left = rect.left + rect.width / 2 - tooltipWidth / 2;
        break;
      case 'bottom':
        top = rect.bottom + padding;
        left = rect.left + rect.width / 2 - tooltipWidth / 2;
        break;
      case 'left':
        top = rect.top + rect.height / 2 - tooltipHeight / 2;
        left = rect.left - tooltipWidth - padding;
        break;
      case 'right':
        top = rect.top + rect.height / 2 - tooltipHeight / 2;
        left = rect.right + padding;
        break;
    }

    // Keep tooltip within viewport with safe margins
    left = Math.max(safeMargin, Math.min(left, viewportWidth - tooltipWidth - safeMargin));

    // Adjust vertical position if out of bounds
    if (top < safeMargin) {
      top = rect.bottom + padding;
    }
    if (top + tooltipHeight > viewportHeight - safeMargin) {
      top = rect.top - tooltipHeight - padding;
    }
    top = Math.max(safeMargin, Math.min(top, viewportHeight - tooltipHeight - safeMargin));

    setTooltipPosition({ top, left, width: tooltipWidth });
  }, [step]);

  useEffect(() => {
    if (isOpen) {
      calculatePosition();
      window.addEventListener('resize', calculatePosition);
      return () => window.removeEventListener('resize', calculatePosition);
    }
  }, [isOpen, currentStep, calculatePosition]);

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (!isFirstStep) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSkip = () => {
    onClose();
  };

  if (!isOpen) return null;

  const isCenterPosition = step.position === 'center' || !step.target;

  return (
    <AnimatePresence>
      <div style={{ position: 'fixed', inset: 0, zIndex: 99999 }}>
        {/* Overlay with spotlight effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(2px)',
          }}
          onClick={handleSkip}
        />

        {/* Highlight box for target element */}
        {highlightRect && step.highlight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              position: 'fixed',
              top: highlightRect.top - 4,
              left: highlightRect.left - 4,
              width: highlightRect.width + 8,
              height: highlightRect.height + 8,
              border: '2px solid #7C85ED',
              borderRadius: '8px',
              boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.75), 0 0 20px rgba(124, 133, 237, 0.5)',
              pointerEvents: 'none',
              zIndex: 100000,
            }}
          />
        )}

        {/* Tooltip */}
        <motion.div
          ref={tooltipRef}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          style={{
            position: 'fixed',
            top: isCenterPosition ? '50%' : tooltipPosition.top,
            left: isCenterPosition ? '50%' : tooltipPosition.left,
            transform: isCenterPosition ? 'translate(-50%, -50%)' : 'none',
            width: isCenterPosition ? Math.min(360, window.innerWidth - 32) : tooltipPosition.width,
            maxWidth: 'calc(100vw - 32px)',
            background: '#1F2937',
            borderRadius: '12px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
            overflow: 'hidden',
            zIndex: 100001,
          }}
        >
          {/* Header with step indicator */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          }}>
            <span style={{
              fontSize: '13px',
              fontWeight: 600,
              color: '#9CA3AF',
            }}>
              {currentStep + 1} / {totalSteps}
            </span>
            <button
              onClick={handleSkip}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: '#9CA3AF',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '4px',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#9CA3AF'}
            >
              <X size={18} />
            </button>
          </div>

          {/* Content */}
          <div style={{ padding: '20px' }}>
            {/* Icon */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '12px',
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'rgba(124, 133, 237, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#7C85ED',
              }}>
                {step.icon}
              </div>
              <h3 style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#F9FAFB',
                margin: 0,
              }}>
                {step.title}
              </h3>
            </div>

            {/* Description */}
            <p style={{
              fontSize: '14px',
              lineHeight: 1.6,
              color: '#D1D5DB',
              margin: 0,
              whiteSpace: 'pre-line',
            }}>
              {step.description}
            </p>
          </div>

          {/* Footer with navigation */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'rgba(0, 0, 0, 0.2)',
          }}>
            {/* Skip / Learn more */}
            <button
              onClick={handleSkip}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: '#9CA3AF',
                fontSize: '13px',
                padding: '6px 12px',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#9CA3AF'}
            >
              Skip tour
            </button>

            {/* Navigation buttons */}
            <div style={{ display: 'flex', gap: '8px' }}>
              {!isFirstStep && (
                <button
                  onClick={handlePrev}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '8px 16px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    color: '#F9FAFB',
                    fontSize: '13px',
                    fontWeight: 500,
                  }}
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>
              )}
              <button
                onClick={handleNext}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '8px 16px',
                  background: '#10B981',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: '#fff',
                  fontSize: '13px',
                  fontWeight: 500,
                }}
              >
                {isLastStep ? 'Get Started' : 'Next'}
                {!isLastStep && <ChevronRight size={16} />}
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{
            height: '3px',
            background: 'rgba(255, 255, 255, 0.1)',
          }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
              style={{
                height: '100%',
                background: '#10B981',
              }}
            />
          </div>
        </motion.div>

        {/* Arrow pointer for non-center positions */}
        {!isCenterPosition && highlightRect && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              position: 'fixed',
              width: 0,
              height: 0,
              zIndex: 100002,
              ...(step.position === 'bottom' && {
                top: highlightRect.bottom + 8,
                left: highlightRect.left + highlightRect.width / 2 - 8,
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderBottom: '8px solid #1F2937',
              }),
              ...(step.position === 'top' && {
                top: highlightRect.top - 16,
                left: highlightRect.left + highlightRect.width / 2 - 8,
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderTop: '8px solid #1F2937',
              }),
              ...(step.position === 'left' && {
                top: highlightRect.top + highlightRect.height / 2 - 8,
                left: highlightRect.left - 16,
                borderTop: '8px solid transparent',
                borderBottom: '8px solid transparent',
                borderLeft: '8px solid #1F2937',
              }),
              ...(step.position === 'right' && {
                top: highlightRect.top + highlightRect.height / 2 - 8,
                left: highlightRect.right + 8,
                borderTop: '8px solid transparent',
                borderBottom: '8px solid transparent',
                borderRight: '8px solid #1F2937',
              }),
            }}
          />
        )}
      </div>
    </AnimatePresence>
  );
}
