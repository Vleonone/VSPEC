/**
 * SuccessAnimation - Checkmark success animation
 * Used for completion states and confirmations
 */

import React from 'react';
import Lottie from 'lottie-react';

// Inline Lottie animation data for success checkmark
const successAnimationData = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 60,
  w: 100,
  h: 100,
  nm: 'Success',
  ddd: 0,
  assets: [],
  layers: [
    // Circle
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Circle',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [50, 50, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [0, 0, 100], e: [110, 110, 100] },
            { t: 15, s: [110, 110, 100], e: [100, 100, 100] },
            { t: 20, s: [100, 100, 100] }
          ]
        }
      },
      ao: 0,
      shapes: [
        {
          ty: 'el',
          s: { a: 0, k: [60, 60] },
          p: { a: 0, k: [0, 0] },
          nm: 'Ellipse'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.063, 0.725, 0.506, 1] },
          o: { a: 0, k: 100 },
          r: 1,
          nm: 'Fill'
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    },
    // Checkmark
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Checkmark',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [50, 50, 0] },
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
              v: [[-12, 0], [-4, 8], [12, -8]],
              i: [[0, 0], [0, 0], [0, 0]],
              o: [[0, 0], [0, 0], [0, 0]]
            }
          },
          nm: 'Path'
        },
        {
          ty: 'st',
          c: { a: 0, k: [1, 1, 1, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 4 },
          lc: 2,
          lj: 2,
          nm: 'Stroke'
        },
        {
          ty: 'tm',
          s: { a: 0, k: 0 },
          e: {
            a: 1,
            k: [
              { t: 15, s: [0], e: [100] },
              { t: 35, s: [100] }
            ]
          },
          o: { a: 0, k: 0 },
          m: 1,
          nm: 'Trim Paths'
        }
      ],
      ip: 0,
      op: 60,
      st: 0
    }
  ]
};

interface SuccessAnimationProps {
  size?: number;
  className?: string;
  onComplete?: () => void;
}

export default function SuccessAnimation({
  size = 80,
  className,
  onComplete,
}: SuccessAnimationProps) {
  return (
    <Lottie
      animationData={successAnimationData}
      loop={false}
      autoplay
      style={{ width: size, height: size }}
      className={className}
      onComplete={onComplete}
    />
  );
}
