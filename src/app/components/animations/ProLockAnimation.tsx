/**
 * ProLockAnimation - Premium lock/unlock animation for Pro features
 * Shows a beautiful animated lock that shakes and glows when clicked
 */

import React, { useState, useCallback } from 'react';
import Lottie from 'lottie-react';
import { motion, AnimatePresence } from 'motion/react';

// Lottie animation data for animated lock
const lockAnimationData = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 90,
  w: 100,
  h: 100,
  nm: 'Pro Lock',
  ddd: 0,
  assets: [],
  layers: [
    // Glow effect circle
    {
      ddd: 0,
      ind: 0,
      ty: 4,
      nm: 'Glow',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [40] },
            { t: 20, s: [40], e: [20] },
            { t: 40, s: [20], e: [40] },
            { t: 60, s: [40], e: [0] },
            { t: 90, s: [0] }
          ]
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [50, 50, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [80, 80, 100], e: [120, 120, 100] },
            { t: 45, s: [120, 120, 100], e: [80, 80, 100] },
            { t: 90, s: [80, 80, 100] }
          ]
        }
      },
      ao: 0,
      shapes: [
        {
          ty: 'el',
          s: { a: 0, k: [60, 60] },
          p: { a: 0, k: [0, 0] },
          nm: 'Glow Circle'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.486, 0.522, 0.929, 1] },
          o: { a: 0, k: 100 },
          r: 1,
          nm: 'Fill'
        }
      ],
      ip: 0,
      op: 90,
      st: 0
    },
    // Lock body
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Lock Body',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [-8] },
            { t: 10, s: [-8], e: [8] },
            { t: 20, s: [8], e: [-6] },
            { t: 30, s: [-6], e: [6] },
            { t: 40, s: [6], e: [-3] },
            { t: 50, s: [-3], e: [3] },
            { t: 60, s: [3], e: [0] },
            { t: 70, s: [0] }
          ]
        },
        p: { a: 0, k: [50, 55, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: 'rc',
          d: 1,
          s: { a: 0, k: [28, 22] },
          p: { a: 0, k: [0, 0] },
          r: { a: 0, k: 4 },
          nm: 'Lock Rectangle'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.486, 0.522, 0.929, 1] },
          o: { a: 0, k: 100 },
          r: 1,
          nm: 'Fill'
        }
      ],
      ip: 0,
      op: 90,
      st: 0
    },
    // Lock shackle (curved top part)
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Shackle',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [-8] },
            { t: 10, s: [-8], e: [8] },
            { t: 20, s: [8], e: [-6] },
            { t: 30, s: [-6], e: [6] },
            { t: 40, s: [6], e: [-3] },
            { t: 50, s: [-3], e: [3] },
            { t: 60, s: [3], e: [0] },
            { t: 70, s: [0] }
          ]
        },
        p: { a: 0, k: [50, 40, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: 'sh',
          ks: {
            a: 0,
            k: {
              c: false,
              v: [[-8, 10], [-8, 0], [0, -8], [8, 0], [8, 10]],
              i: [[0, 0], [0, 0], [-6, 0], [0, 0], [0, 0]],
              o: [[0, 0], [0, -6], [0, 0], [6, 0], [0, 0]]
            }
          },
          nm: 'Shackle Path'
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.486, 0.522, 0.929, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 4 },
          lc: 2,
          lj: 2,
          nm: 'Stroke'
        }
      ],
      ip: 0,
      op: 90,
      st: 0
    },
    // Keyhole
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Keyhole',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [50, 55, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: 'el',
          s: { a: 0, k: [6, 6] },
          p: { a: 0, k: [0, -2] },
          nm: 'Keyhole Circle'
        },
        {
          ty: 'sh',
          ks: {
            a: 0,
            k: {
              c: true,
              v: [[-2, 0], [2, 0], [1, 5], [-1, 5]],
              i: [[0, 0], [0, 0], [0, 0], [0, 0]],
              o: [[0, 0], [0, 0], [0, 0], [0, 0]]
            }
          },
          nm: 'Keyhole Triangle'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.902, 0.929, 0.965, 1] },
          o: { a: 0, k: 100 },
          r: 1,
          nm: 'Fill'
        }
      ],
      ip: 0,
      op: 90,
      st: 0
    },
    // Sparkles
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: 'Sparkle 1',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 20, s: [0], e: [100] },
            { t: 35, s: [100], e: [0] },
            { t: 50, s: [0] }
          ]
        },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 20, s: [70, 35, 0], e: [80, 25, 0] },
            { t: 50, s: [80, 25, 0] }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 20, s: [0, 0, 100], e: [100, 100, 100] },
            { t: 35, s: [100, 100, 100], e: [0, 0, 100] },
            { t: 50, s: [0, 0, 100] }
          ]
        }
      },
      ao: 0,
      shapes: [
        {
          ty: 'sr',
          sy: 1,
          d: 1,
          pt: { a: 0, k: 4 },
          p: { a: 0, k: [0, 0] },
          r: { a: 0, k: 0 },
          ir: { a: 0, k: 2 },
          is: { a: 0, k: 0 },
          or: { a: 0, k: 5 },
          os: { a: 0, k: 0 },
          nm: 'Star'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [1, 0.85, 0.4, 1] },
          o: { a: 0, k: 100 },
          r: 1,
          nm: 'Fill'
        }
      ],
      ip: 0,
      op: 90,
      st: 0
    },
    {
      ddd: 0,
      ind: 5,
      ty: 4,
      nm: 'Sparkle 2',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 30, s: [0], e: [100] },
            { t: 45, s: [100], e: [0] },
            { t: 60, s: [0] }
          ]
        },
        r: { a: 0, k: 45 },
        p: {
          a: 1,
          k: [
            { t: 30, s: [30, 30, 0], e: [20, 20, 0] },
            { t: 60, s: [20, 20, 0] }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 30, s: [0, 0, 100], e: [100, 100, 100] },
            { t: 45, s: [100, 100, 100], e: [0, 0, 100] },
            { t: 60, s: [0, 0, 100] }
          ]
        }
      },
      ao: 0,
      shapes: [
        {
          ty: 'sr',
          sy: 1,
          d: 1,
          pt: { a: 0, k: 4 },
          p: { a: 0, k: [0, 0] },
          r: { a: 0, k: 0 },
          ir: { a: 0, k: 2 },
          is: { a: 0, k: 0 },
          or: { a: 0, k: 4 },
          os: { a: 0, k: 0 },
          nm: 'Star'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [1, 0.85, 0.4, 1] },
          o: { a: 0, k: 100 },
          r: 1,
          nm: 'Fill'
        }
      ],
      ip: 0,
      op: 90,
      st: 0
    }
  ]
};

interface ProLockAnimationProps {
  size?: number;
  onClick?: () => void;
  showUpgradeModal?: boolean;
  onUpgrade?: () => void;
  label?: string;
}

export default function ProLockAnimation({
  size = 32,
  onClick,
  showUpgradeModal = true,
  onUpgrade,
  label = 'Pro Feature',
}: ProLockAnimationProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleClick = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsAnimating(false);
      if (showUpgradeModal) {
        setShowModal(true);
      }
      onClick?.();
    }, 1000);
  }, [onClick, showUpgradeModal]);

  const handleUpgrade = useCallback(() => {
    setShowModal(false);
    if (onUpgrade) {
      onUpgrade();
    } else {
      window.location.href = '/pricing';
    }
  }, [onUpgrade]);

  return (
    <>
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          position: 'relative',
        }}
      >
        {isAnimating ? (
          <Lottie
            animationData={lockAnimationData}
            loop={false}
            autoplay
            style={{ width: size, height: size }}
          />
        ) : (
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" fill="#6C63FF" />
              <path
                d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11"
                stroke="#6C63FF"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="12" cy="15" r="1.5" fill="#E6EDF3" />
              <path d="M12 16.5V18.5" stroke="#E6EDF3" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </motion.div>
        )}
      </motion.button>

      {/* Upgrade Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0, 0, 0, 0.7)',
                zIndex: 9999,
                backdropFilter: 'blur(4px)',
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'linear-gradient(135deg, #1a1f2e, #252b3d)',
                borderRadius: '20px',
                padding: '32px',
                width: '340px',
                boxShadow: '0 25px 80px rgba(124, 133, 237, 0.3)',
                border: '1px solid rgba(124, 133, 237, 0.3)',
                zIndex: 10000,
                textAlign: 'center',
              }}
            >
              {/* Crown Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                style={{
                  width: '80px',
                  height: '80px',
                  margin: '0 auto 24px',
                  background: 'linear-gradient(135deg, #6C63FF, #A78BFA)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 32px rgba(124, 133, 237, 0.4)',
                }}
              >
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 17L5 8L9 12L12 5L15 12L19 8L21 17H3Z"
                    fill="#FFD700"
                    stroke="#FFD700"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <circle cx="5" cy="19" r="1" fill="#FFD700" />
                  <circle cx="12" cy="19" r="1" fill="#FFD700" />
                  <circle cx="19" cy="19" r="1" fill="#FFD700" />
                </svg>
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                style={{
                  margin: '0 0 12px',
                  fontSize: '22px',
                  fontWeight: 700,
                  color: '#E6EDF3',
                }}
              >
                Upgrade to Pro
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                style={{
                  margin: '0 0 24px',
                  fontSize: '14px',
                  color: '#8B949E',
                  lineHeight: 1.6,
                }}
              >
                <strong style={{ color: '#6C63FF' }}>{label}</strong> is a Pro feature.
                Upgrade now to unlock unlimited AI power and more!
              </motion.p>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                style={{
                  textAlign: 'left',
                  marginBottom: '24px',
                  padding: '16px',
                  background: 'rgba(124, 133, 237, 0.1)',
                  borderRadius: '12px',
                }}
              >
                {['Unlimited AI operations', 'Batch processing', 'Writing assistant', 'Semantic search'].map((feature, i) => (
                  <div
                    key={feature}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: i < 3 ? '8px' : 0,
                      fontSize: '13px',
                      color: '#E6EDF3',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" fill="#3FB950" fillOpacity="0.2" />
                      <path d="M8 12L11 15L16 9" stroke="#3FB950" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {feature}
                  </div>
                ))}
              </motion.div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowModal(false)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    background: 'transparent',
                    border: '1px solid #30363D',
                    borderRadius: '10px',
                    color: '#8B949E',
                    fontSize: '14px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  Maybe Later
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleUpgrade}
                  style={{
                    flex: 1,
                    padding: '12px',
                    background: 'linear-gradient(135deg, #6C63FF, #A78BFA)',
                    border: 'none',
                    borderRadius: '10px',
                    color: '#FFF',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    boxShadow: '0 4px 16px rgba(124, 133, 237, 0.4)',
                  }}
                >
                  Upgrade Now
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
