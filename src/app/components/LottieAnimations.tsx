/**
 * LottieAnimations - Reusable Lottie animation components
 * For success, error, loading, and page transition states
 */

import Lottie from 'lottie-react';
import { motion, AnimatePresence } from 'motion/react';

// Success animation data (checkmark)
const successAnimationData = {
  v: "5.7.4",
  fr: 60,
  ip: 0,
  op: 60,
  w: 200,
  h: 200,
  nm: "Success",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Check",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ind: 0,
              ty: "sh",
              ks: {
                a: 1,
                k: [
                  {
                    i: { x: 0.2, y: 1 },
                    o: { x: 0.8, y: 0 },
                    t: 15,
                    s: [{ c: false, v: [[-30, 0], [-30, 0], [-30, 0]], i: [[0, 0], [0, 0], [0, 0]], o: [[0, 0], [0, 0], [0, 0]] }]
                  },
                  {
                    i: { x: 0.2, y: 1 },
                    o: { x: 0.8, y: 0 },
                    t: 30,
                    s: [{ c: false, v: [[-30, 0], [-10, 20], [-10, 20]], i: [[0, 0], [0, 0], [0, 0]], o: [[0, 0], [0, 0], [0, 0]] }]
                  },
                  {
                    t: 45,
                    s: [{ c: false, v: [[-30, 0], [-10, 20], [30, -20]], i: [[0, 0], [0, 0], [0, 0]], o: [[0, 0], [0, 0], [0, 0]] }]
                  }
                ]
              }
            },
            {
              ty: "st",
              c: { a: 0, k: [0.486, 0.522, 0.929, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 8 },
              lc: 2,
              lj: 2
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 }
            }
          ],
          nm: "Check Mark"
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Circle",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { i: { x: [0.2], y: [1] }, o: { x: [0.8], y: [0] }, t: 0, s: [0, 0, 100] },
            { t: 20, s: [100, 100, 100] }
          ]
        }
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [80, 80] },
          nm: "Ellipse Path 1"
        },
        {
          ty: "st",
          c: { a: 0, k: [0.486, 0.522, 0.929, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 4 }
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.486, 0.522, 0.929, 0.1] },
          o: { a: 0, k: 100 }
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    }
  ]
};

// Error animation data (X mark)
const errorAnimationData = {
  v: "5.7.4",
  fr: 60,
  ip: 0,
  op: 60,
  w: 200,
  h: 200,
  nm: "Error",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "X Mark",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ind: 0,
              ty: "sh",
              ks: {
                a: 1,
                k: [
                  {
                    i: { x: 0.2, y: 1 },
                    o: { x: 0.8, y: 0 },
                    t: 20,
                    s: [{ c: false, v: [[-20, -20], [-20, -20]], i: [[0, 0], [0, 0]], o: [[0, 0], [0, 0]] }]
                  },
                  {
                    t: 40,
                    s: [{ c: false, v: [[-20, -20], [20, 20]], i: [[0, 0], [0, 0]], o: [[0, 0], [0, 0]] }]
                  }
                ]
              }
            },
            {
              ty: "st",
              c: { a: 0, k: [0.937, 0.267, 0.267, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 6 },
              lc: 2
            }
          ],
          nm: "Line 1"
        },
        {
          ty: "gr",
          it: [
            {
              ind: 0,
              ty: "sh",
              ks: {
                a: 1,
                k: [
                  {
                    i: { x: 0.2, y: 1 },
                    o: { x: 0.8, y: 0 },
                    t: 25,
                    s: [{ c: false, v: [[20, -20], [20, -20]], i: [[0, 0], [0, 0]], o: [[0, 0], [0, 0]] }]
                  },
                  {
                    t: 45,
                    s: [{ c: false, v: [[20, -20], [-20, 20]], i: [[0, 0], [0, 0]], o: [[0, 0], [0, 0]] }]
                  }
                ]
              }
            },
            {
              ty: "st",
              c: { a: 0, k: [0.937, 0.267, 0.267, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 6 },
              lc: 2
            }
          ],
          nm: "Line 2"
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Circle",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { i: { x: [0.2], y: [1] }, o: { x: [0.8], y: [0] }, t: 0, s: [0, 0, 100] },
            { t: 20, s: [100, 100, 100] }
          ]
        }
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [80, 80] },
          nm: "Ellipse Path 1"
        },
        {
          ty: "st",
          c: { a: 0, k: [0.937, 0.267, 0.267, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 4 }
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.937, 0.267, 0.267, 0.1] },
          o: { a: 0, k: 100 }
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    }
  ]
};

// Loading animation data (spinning dots)
const loadingAnimationData = {
  v: "5.7.4",
  fr: 60,
  ip: 0,
  op: 60,
  w: 200,
  h: 200,
  nm: "Loading",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Dots",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] }, t: 0, s: [0] },
            { t: 60, s: [360] }
          ]
        },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, -35] },
          s: { a: 0, k: [12, 12] },
          nm: "Dot 1"
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.486, 0.522, 0.929, 1] },
          o: { a: 0, k: 100 }
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Dots 2",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] }, t: 0, s: [30] },
            { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] }, t: 30, s: [100] },
            { t: 60, s: [30] }
          ]
        },
        r: {
          a: 1,
          k: [
            { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] }, t: 0, s: [120] },
            { t: 60, s: [480] }
          ]
        },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, -35] },
          s: { a: 0, k: [12, 12] },
          nm: "Dot 2"
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.486, 0.522, 0.929, 0.6] },
          o: { a: 0, k: 100 }
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    },
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: "Dots 3",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] }, t: 0, s: [20] },
            { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] }, t: 30, s: [60] },
            { t: 60, s: [20] }
          ]
        },
        r: {
          a: 1,
          k: [
            { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] }, t: 0, s: [240] },
            { t: 60, s: [600] }
          ]
        },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, -35] },
          s: { a: 0, k: [12, 12] },
          nm: "Dot 3"
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.486, 0.522, 0.929, 0.3] },
          o: { a: 0, k: 100 }
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    }
  ]
};

// Component interfaces
interface AnimationProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

interface ToastProps extends AnimationProps {
  message: string;
  isVisible: boolean;
  onClose?: () => void;
  duration?: number;
}

// Success Animation
export function SuccessAnimation({ size = 80, className, style }: AnimationProps) {
  return (
    <div className={className} style={{ width: size, height: size, ...style }}>
      <Lottie
        animationData={successAnimationData}
        loop={false}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}

// Error Animation
export function ErrorAnimation({ size = 80, className, style }: AnimationProps) {
  return (
    <div className={className} style={{ width: size, height: size, ...style }}>
      <Lottie
        animationData={errorAnimationData}
        loop={false}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}

// Loading Animation
export function LoadingAnimation({ size = 60, className, style }: AnimationProps) {
  return (
    <div className={className} style={{ width: size, height: size, ...style }}>
      <Lottie
        animationData={loadingAnimationData}
        loop={true}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}

// Success Toast
export function SuccessToast({ message, isVisible, onClose, duration = 3000, size = 48 }: ToastProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          style={{
            position: 'fixed',
            bottom: '32px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '16px 24px',
            background: '#FFFFFF',
            borderRadius: '16px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
            border: '1px solid rgba(124, 133, 237, 0.2)',
            zIndex: 10000,
          }}
          onClick={onClose}
        >
          <SuccessAnimation size={size} />
          <span style={{ fontSize: '15px', fontWeight: 500, color: '#1A1A1A' }}>
            {message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Error Toast
export function ErrorToast({ message, isVisible, onClose, duration = 4000, size = 48 }: ToastProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          style={{
            position: 'fixed',
            bottom: '32px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '16px 24px',
            background: '#FFFFFF',
            borderRadius: '16px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            zIndex: 10000,
          }}
          onClick={onClose}
        >
          <ErrorAnimation size={size} />
          <span style={{ fontSize: '15px', fontWeight: 500, color: '#1A1A1A' }}>
            {message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Full-screen Loading Overlay
export function LoadingOverlay({ message = 'Loading...', isVisible }: { message?: string; isVisible: boolean }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'fixed',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(8px)',
            zIndex: 10000,
          }}
        >
          <LoadingAnimation size={80} />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              marginTop: '16px',
              fontSize: '15px',
              fontWeight: 500,
              color: '#6B7280',
            }}
          >
            {message}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Page Transition Wrapper
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{
        type: 'spring',
        damping: 20,
        stiffness: 100,
      }}
    >
      {children}
    </motion.div>
  );
}

// Slide-in Page Transition (horizontal)
export function SlidePageTransition({ children, direction = 'right' }: { children: React.ReactNode; direction?: 'left' | 'right' }) {
  const xOffset = direction === 'right' ? 100 : -100;

  return (
    <motion.div
      initial={{ opacity: 0, x: xOffset }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -xOffset }}
      transition={{
        type: 'spring',
        damping: 25,
        stiffness: 120,
      }}
    >
      {children}
    </motion.div>
  );
}

// Export all
export default {
  SuccessAnimation,
  ErrorAnimation,
  LoadingAnimation,
  SuccessToast,
  ErrorToast,
  LoadingOverlay,
  PageTransition,
  SlidePageTransition,
};
