/**
 * Coming Soon Modal
 * A reusable modal for features that are not yet implemented
 */

import { X, Rocket, Bell, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature: string;
  description?: string;
  expectedDate?: string;
}

export function ComingSoonModal({
  isOpen,
  onClose,
  feature,
  description,
  expectedDate
}: ComingSoonModalProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNotify = () => {
    if (email) {
      // In production, send to backend
      localStorage.setItem(`notify_${feature.toLowerCase().replace(/\s+/g, '_')}`, email);
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
        onClose();
      }, 2000);
    }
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
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
          >
            <div
              className="bg-white rounded-2xl shadow-2xl overflow-hidden mx-4"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {/* Header with gradient */}
              <div
                className="relative px-6 pt-8 pb-6"
                style={{
                  background: 'linear-gradient(135deg, #7C85ED 0%, #6366F1 100%)'
                }}
              >
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4 text-white" />
                </button>

                <div className="flex items-center justify-center mb-4">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                    <Rocket className="w-8 h-8 text-white" />
                  </div>
                </div>

                <h2 className="text-xl font-bold text-white text-center">
                  Coming Soon
                </h2>
                <p className="text-white/80 text-center mt-1 text-sm">
                  {feature}
                </p>
              </div>

              {/* Content */}
              <div className="px-6 py-6">
                {subscribed ? (
                  <div className="text-center py-4">
                    <div className="w-12 h-12 mx-auto mb-3 bg-green-100 rounded-full flex items-center justify-center">
                      <Bell className="w-6 h-6 text-green-600" />
                    </div>
                    <p className="text-green-700 font-medium">
                      You'll be notified when this feature launches!
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="text-gray-600 text-center text-sm mb-4">
                      {description || `We're working hard to bring you ${feature}. Stay tuned for updates!`}
                    </p>

                    {expectedDate && (
                      <div className="text-center mb-4">
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                          Expected: {expectedDate}
                        </span>
                      </div>
                    )}

                    {/* Email notification signup */}
                    <div className="space-y-3">
                      <p className="text-xs text-gray-500 text-center">
                        Get notified when it's ready:
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your@email.com"
                          className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                        />
                        <button
                          onClick={handleNotify}
                          disabled={!email}
                          className="px-4 py-2.5 bg-[#7C85ED] text-white rounded-lg text-sm font-medium hover:bg-[#6B74DC] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                        >
                          Notify Me
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Footer */}
              <div className="px-6 pb-6">
                <button
                  onClick={onClose}
                  className="w-full py-2.5 text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors"
                >
                  Maybe Later
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default ComingSoonModal;
