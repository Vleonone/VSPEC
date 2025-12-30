/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * VSPEC Simple Wireframe Hourglass (Embeddable)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * 
 * Simplified version for embedding in other pages
 * Responsive • Minimal • Scientific visualization
 */

import React from 'react';

interface WireframeHourglassSimpleProps {
  size?: number;
  animate?: boolean;
}

export default function WireframeHourglassSimple({
  size = 400,
  animate = false
}: WireframeHourglassSimpleProps) {
  // Generate simplified hourglass paths
  const generatePaths = () => {
    const segments = 24;
    const rings = 28;
    const paths: string[] = [];
    
    // Horizontal circles
    for (let i = 0; i < rings; i++) {
      const t = i / (rings - 1);
      const y = (t - 0.5) * size * 0.75;
      const normalizedY = (t - 0.5) * 2;
      const radius = size * 0.12 * (1 + 2.5 * normalizedY * normalizedY);
      
      let pathData = '';
      for (let j = 0; j <= segments; j++) {
        const angle = (j / segments) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const projX = x - z * 0.5;
        const projY = y - (x + z) * 0.25;
        
        pathData += (j === 0 ? 'M' : ' L') + ` ${size / 2 + projX} ${size / 2 + projY}`;
      }
      paths.push(pathData);
    }
    
    // Vertical lines (every other one for simplicity)
    for (let j = 0; j < segments; j += 2) {
      const angle = (j / segments) * Math.PI * 2;
      let pathData = '';
      
      for (let i = 0; i < rings; i++) {
        const t = i / (rings - 1);
        const y = (t - 0.5) * size * 0.75;
        const normalizedY = (t - 0.5) * 2;
        const radius = size * 0.12 * (1 + 2.5 * normalizedY * normalizedY);
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const projX = x - z * 0.5;
        const projY = y - (x + z) * 0.25;
        
        pathData += (i === 0 ? 'M' : ' L') + ` ${size / 2 + projX} ${size / 2 + projY}`;
      }
      paths.push(pathData);
    }
    
    return paths;
  };

  const paths = generatePaths();

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        background: 'transparent',
        display: 'block'
      }}
    >
      <defs>
        <filter id={`simple-glow-${size}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        <radialGradient id={`simple-energy-${size}`} cx="50%" cy="50%">
          <stop offset="0%" stopColor="#6C63FF" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#6C63FF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#6C63FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Center glow */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size * 0.15}
        fill={`url(#simple-energy-${size})`}
      />

      {/* Wireframe */}
      <g style={{
        animation: animate ? 'wireframe-rotate 20s linear infinite' : 'none'
      }}>
        {paths.map((pathData, index) => (
          <path
            key={index}
            d={pathData}
            fill="none"
            stroke="#6C63FF"
            strokeWidth={0.5}
            strokeOpacity={0.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#simple-glow-${size})`}
          />
        ))}
      </g>

      {/* Center point */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={2}
        fill="#6C63FF"
        opacity={0.6}
      />

      {animate && (
        <style>
          {`
            @keyframes wireframe-rotate {
              from { transform: rotate(0deg); transform-origin: center; }
              to { transform: rotate(360deg); transform-origin: center; }
            }
          `}
        </style>
      )}
    </svg>
  );
}
