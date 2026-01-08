/**
 * ProcessingAnimation - Generic processing/loading animation
 * Can be used for any loading state throughout the app
 */

import React from 'react';
import Lottie from 'lottie-react';

// Inline Lottie animation data for processing
const processingAnimationData = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 60,
  w: 100,
  h: 100,
  nm: 'Processing',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Dot 1',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [30, 50, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [100, 100, 100], e: [140, 140, 100] },
            { t: 10, s: [140, 140, 100], e: [100, 100, 100] },
            { t: 20, s: [100, 100, 100] }
          ]
        }
      },
      ao: 0,
      shapes: [
        {
          ty: 'el',
          s: { a: 0, k: [12, 12] },
          p: { a: 0, k: [0, 0] },
          nm: 'Ellipse'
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
      op: 60,
      st: 0
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Dot 2',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [50, 50, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 10, s: [100, 100, 100], e: [140, 140, 100] },
            { t: 20, s: [140, 140, 100], e: [100, 100, 100] },
            { t: 30, s: [100, 100, 100] }
          ]
        }
      },
      ao: 0,
      shapes: [
        {
          ty: 'el',
          s: { a: 0, k: [12, 12] },
          p: { a: 0, k: [0, 0] },
          nm: 'Ellipse'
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
      op: 60,
      st: 0
    },
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Dot 3',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [70, 50, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 20, s: [100, 100, 100], e: [140, 140, 100] },
            { t: 30, s: [140, 140, 100], e: [100, 100, 100] },
            { t: 40, s: [100, 100, 100] }
          ]
        }
      },
      ao: 0,
      shapes: [
        {
          ty: 'el',
          s: { a: 0, k: [12, 12] },
          p: { a: 0, k: [0, 0] },
          nm: 'Ellipse'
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
      op: 60,
      st: 0
    }
  ]
};

interface ProcessingAnimationProps {
  size?: number;
  className?: string;
}

export default function ProcessingAnimation({
  size = 60,
  className,
}: ProcessingAnimationProps) {
  return (
    <Lottie
      animationData={processingAnimationData}
      loop
      autoplay
      style={{ width: size, height: size }}
      className={className}
    />
  );
}
