/**
 * WelcomeBanner - Friendly first-time user welcome
 * Shows only once per context (dashboard, editor, etc.)
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, FileText, PenTool, Layers } from 'lucide-react';

interface WelcomeBannerProps {
  context: 'dashboard' | 'editor' | 'documents';
  onDismiss?: () => void;
}

const WELCOME_MESSAGES = {
  dashboard: {
    title: 'Welcome to VSPEC',
    message: 'Your AI-powered documentation workspace is ready. Create, manage, and collaborate on technical documents with ease.',
    icon: Sparkles,
    tips: [
      'Create your first document from the workspace',
      'Use templates to get started quickly',
      'AI assistance is available in the editor'
    ]
  },
  editor: {
    title: 'Welcome to the Editor',
    message: 'Write with AI-powered assistance. Get real-time suggestions, error detection, and formatting help.',
    icon: PenTool,
    tips: [
      'Use the AI panel on the right for suggestions',
      'Click "Structure" to visualize your document',
      'Right-click for formatting options'
    ]
  },
  documents: {
    title: 'Your Document Library',
    message: 'All your documents in one place. Search, filter, and organize your work efficiently.',
    icon: FileText,
    tips: [
      'Star important documents for quick access',
      'Use categories to filter documents',
      'Create new documents with the + button'
    ]
  }
};

export default function WelcomeBanner({ context, onDismiss }: WelcomeBannerProps) {
  const storageKey = `vspec_welcome_seen_${context}`;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has seen this welcome message
    const hasSeen = localStorage.getItem(storageKey);
    if (!hasSeen) {
      // Small delay for smoother appearance
      const timer = setTimeout(() => setIsVisible(true), 500);
      return () => clearTimeout(timer);
    }
  }, [storageKey]);

  const handleDismiss = () => {
    localStorage.setItem(storageKey, 'true');
    setIsVisible(false);
    onDismiss?.();
  };

  const config = WELCOME_MESSAGES[context];
  const Icon = config.icon;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <div
            className="relative overflow-hidden rounded-xl"
            style={{
              background: 'linear-gradient(135deg, rgba(124, 133, 237, 0.08) 0%, rgba(124, 133, 237, 0.02) 100%)',
              border: '1px solid rgba(124, 133, 237, 0.2)'
            }}
          >
            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/50 transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>

            <div className="p-6">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(124, 133, 237, 0.15)' }}
                >
                  <Icon className="w-6 h-6 text-[#7C85ED]" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 pr-8">
                  <h3
                    className="text-lg font-semibold text-gray-900 mb-1"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {config.title}
                  </h3>
                  <p
                    className="text-sm text-gray-600 mb-4"
                    style={{ fontFamily: 'Inter, sans-serif', lineHeight: '1.5' }}
                  >
                    {config.message}
                  </p>

                  {/* Tips */}
                  <div className="flex flex-wrap gap-2">
                    {config.tips.map((tip, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium"
                        style={{
                          background: 'white',
                          color: '#6B7280',
                          border: '1px solid #E5E7EB',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        {tip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Get Started Button */}
              <div className="mt-4 flex justify-end">
                <button
                  onClick={handleDismiss}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors"
                  style={{
                    background: '#7C85ED',
                    fontFamily: 'Inter, sans-serif'
                  }}
                >
                  Got it, let's go!
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
