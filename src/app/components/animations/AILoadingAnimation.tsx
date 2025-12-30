/**
 * AILoadingAnimation - Animated loading indicator for AI processing
 * Uses Lottie for smooth animations
 */

import React from 'react';
import Lottie from 'lottie-react';

// Inline Lottie animation data for AI loading
const aiLoadingAnimationData = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 120,
  w: 200,
  h: 200,
  nm: 'AI Loading',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Circle 1',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [360] },
            { t: 120, s: [360] }
          ]
        },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: 'el',
          s: { a: 0, k: [60, 60] },
          p: { a: 0, k: [0, 0] },
          nm: 'Ellipse Path 1'
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.486, 0.522, 0.929, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 4 },
          lc: 2,
          lj: 1,
          ml: 4,
          d: [
            { n: 'd', nm: 'dash', v: { a: 0, k: 30 } },
            { n: 'g', nm: 'gap', v: { a: 0, k: 60 } },
            { n: 'o', nm: 'offset', v: { a: 1, k: [{ t: 0, s: [0], e: [120] }, { t: 120, s: [120] }] } }
          ],
          nm: 'Stroke 1'
        }
      ],
      ip: 0,
      op: 120,
      st: 0
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Circle 2',
      sr: 1,
      ks: {
        o: { a: 0, k: 60 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [-360] },
            { t: 120, s: [-360] }
          ]
        },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: 'el',
          s: { a: 0, k: [80, 80] },
          p: { a: 0, k: [0, 0] },
          nm: 'Ellipse Path 1'
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.392, 0.4, 0.945, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 3 },
          lc: 2,
          lj: 1,
          ml: 4,
          d: [
            { n: 'd', nm: 'dash', v: { a: 0, k: 20 } },
            { n: 'g', nm: 'gap', v: { a: 0, k: 40 } },
            { n: 'o', nm: 'offset', v: { a: 1, k: [{ t: 0, s: [0], e: [-80] }, { t: 120, s: [-80] }] } }
          ],
          nm: 'Stroke 1'
        }
      ],
      ip: 0,
      op: 120,
      st: 0
    },
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Sparkle',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [100], e: [30] },
            { t: 30, s: [30], e: [100] },
            { t: 60, s: [100], e: [30] },
            { t: 90, s: [30], e: [100] },
            { t: 120, s: [100] }
          ]
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [100, 100, 100], e: [80, 80, 100] },
            { t: 30, s: [80, 80, 100], e: [110, 110, 100] },
            { t: 60, s: [110, 110, 100], e: [90, 90, 100] },
            { t: 90, s: [90, 90, 100], e: [100, 100, 100] },
            { t: 120, s: [100, 100, 100] }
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
          ir: { a: 0, k: 6 },
          is: { a: 0, k: 0 },
          or: { a: 0, k: 15 },
          os: { a: 0, k: 0 },
          ix: 1,
          nm: 'Polystar Path 1'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.486, 0.522, 0.929, 1] },
          o: { a: 0, k: 100 },
          r: 1,
          nm: 'Fill 1'
        }
      ],
      ip: 0,
      op: 120,
      st: 0
    }
  ]
};

interface AILoadingAnimationProps {
  size?: number;
  className?: string;
}

export default function AILoadingAnimation({
  size = 120,
  className,
}: AILoadingAnimationProps) {
  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
      <Lottie
        animationData={aiLoadingAnimationData}
        loop
        autoplay
        style={{ width: size, height: size }}
      />
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        <div style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: '#7C85ED',
          animation: 'pulse 1.4s ease-in-out infinite',
        }} />
        <div style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: '#7C85ED',
          animation: 'pulse 1.4s ease-in-out 0.2s infinite',
        }} />
        <div style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: '#7C85ED',
          animation: 'pulse 1.4s ease-in-out 0.4s infinite',
        }} />
      </div>
      <style>
        {`
          @keyframes pulse {
            0%, 80%, 100% {
              transform: scale(1);
              opacity: 0.5;
            }
            40% {
              transform: scale(1.3);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}
