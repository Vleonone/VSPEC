/**
 * EmptyCanvasAnimation - Animated placeholder for empty canvas state
 * Shows a gentle floating animation to encourage users to start
 */

import React from 'react';
import Lottie from 'lottie-react';

// Inline Lottie animation data for empty canvas
const emptyCanvasAnimationData = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 90,
  w: 300,
  h: 300,
  nm: 'Empty Canvas',
  ddd: 0,
  assets: [],
  layers: [
    // Floating document
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Document',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [-3], e: [3] },
            { t: 45, s: [3], e: [-3] },
            { t: 90, s: [-3] }
          ]
        },
        p: {
          a: 1,
          k: [
            { t: 0, s: [150, 140, 0], e: [150, 130, 0] },
            { t: 45, s: [150, 130, 0], e: [150, 140, 0] },
            { t: 90, s: [150, 140, 0] }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: 'rc',
          d: 1,
          s: { a: 0, k: [60, 70] },
          p: { a: 0, k: [0, 0] },
          r: { a: 0, k: 8 },
          nm: 'Rectangle Path 1'
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.486, 0.522, 0.929, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 2 },
          lc: 2,
          lj: 2,
          nm: 'Stroke 1'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [1, 1, 1, 1] },
          o: { a: 0, k: 100 },
          r: 1,
          nm: 'Fill 1'
        }
      ],
      ip: 0,
      op: 90,
      st: 0
    },
    // Document lines
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Lines',
      parent: 1,
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [0, 0, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          it: [
            {
              ty: 'rc',
              d: 1,
              s: { a: 0, k: [35, 4] },
              p: { a: 0, k: [0, -18] },
              r: { a: 0, k: 2 },
              nm: 'Line 1'
            },
            {
              ty: 'rc',
              d: 1,
              s: { a: 0, k: [40, 4] },
              p: { a: 0, k: [0, -6] },
              r: { a: 0, k: 2 },
              nm: 'Line 2'
            },
            {
              ty: 'rc',
              d: 1,
              s: { a: 0, k: [30, 4] },
              p: { a: 0, k: [-5, 6] },
              r: { a: 0, k: 2 },
              nm: 'Line 3'
            },
            {
              ty: 'fl',
              c: { a: 0, k: [0.898, 0.902, 0.918, 1] },
              o: { a: 0, k: 100 },
              r: 1,
              nm: 'Fill'
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 }
            }
          ],
          nm: 'Lines Group'
        }
      ],
      ip: 0,
      op: 90,
      st: 0
    },
    // Floating connection dots
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Dot 1',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [60], e: [100] },
            { t: 30, s: [100], e: [60] },
            { t: 60, s: [60], e: [100] },
            { t: 90, s: [60] }
          ]
        },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [90, 180, 0], e: [85, 175, 0] },
            { t: 45, s: [85, 175, 0], e: [90, 180, 0] },
            { t: 90, s: [90, 180, 0] }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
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
          c: { a: 0, k: [0.063, 0.725, 0.506, 1] },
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
      ind: 4,
      ty: 4,
      nm: 'Dot 2',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [100], e: [60] },
            { t: 30, s: [60], e: [100] },
            { t: 60, s: [100], e: [60] },
            { t: 90, s: [100] }
          ]
        },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [210, 180, 0], e: [215, 175, 0] },
            { t: 45, s: [215, 175, 0], e: [210, 180, 0] },
            { t: 90, s: [210, 180, 0] }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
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
          c: { a: 0, k: [0.961, 0.62, 0.043, 1] },
          o: { a: 0, k: 100 },
          r: 1,
          nm: 'Fill'
        }
      ],
      ip: 0,
      op: 90,
      st: 0
    },
    // Connection line
    {
      ddd: 0,
      ind: 5,
      ty: 4,
      nm: 'Connection',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [30], e: [60] },
            { t: 45, s: [60], e: [30] },
            { t: 90, s: [30] }
          ]
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [150, 180, 0] },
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
              v: [[-60, 0], [0, -15], [60, 0]],
              i: [[0, 0], [-20, 0], [0, 0]],
              o: [[0, 0], [20, 0], [0, 0]]
            }
          },
          nm: 'Path'
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.486, 0.522, 0.929, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 2 },
          lc: 2,
          lj: 2,
          d: [
            { n: 'd', nm: 'dash', v: { a: 0, k: 6 } },
            { n: 'g', nm: 'gap', v: { a: 0, k: 4 } }
          ],
          nm: 'Stroke'
        }
      ],
      ip: 0,
      op: 90,
      st: 0
    },
    // Sparkles
    {
      ddd: 0,
      ind: 6,
      ty: 4,
      nm: 'Sparkle 1',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [100] },
            { t: 15, s: [100], e: [0] },
            { t: 30, s: [0], e: [0] },
            { t: 60, s: [0], e: [100] },
            { t: 75, s: [100], e: [0] },
            { t: 90, s: [0] }
          ]
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [200, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [0, 0, 100], e: [100, 100, 100] },
            { t: 15, s: [100, 100, 100], e: [0, 0, 100] },
            { t: 30, s: [0, 0, 100] }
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
          ir: { a: 0, k: 3 },
          is: { a: 0, k: 0 },
          or: { a: 0, k: 8 },
          os: { a: 0, k: 0 },
          nm: 'Star'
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
    {
      ddd: 0,
      ind: 7,
      ty: 4,
      nm: 'Sparkle 2',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [0] },
            { t: 20, s: [0], e: [100] },
            { t: 35, s: [100], e: [0] },
            { t: 50, s: [0] }
          ]
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 90, 0] },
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
          or: { a: 0, k: 6 },
          os: { a: 0, k: 0 },
          nm: 'Star'
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.961, 0.62, 0.043, 1] },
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

interface EmptyCanvasAnimationProps {
  size?: number;
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function EmptyCanvasAnimation({
  size = 200,
  title = 'Your canvas is empty',
  subtitle = 'Choose a template or start adding elements',
  className,
}: EmptyCanvasAnimationProps) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
        padding: '24px',
      }}
    >
      <Lottie
        animationData={emptyCanvasAnimationData}
        loop
        autoplay
        style={{ width: size, height: size }}
      />
      <div style={{ textAlign: 'center' }}>
        <h3 style={{
          fontSize: '16px',
          fontWeight: 600,
          color: '#1F2937',
          marginBottom: '6px',
        }}>
          {title}
        </h3>
        <p style={{
          fontSize: '14px',
          color: '#6B7280',
        }}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}
