/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * VSPEC Parametric Wireframe Hourglass Visualization
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * 
 * A symmetrical parametric wireframe surface shaped like an hourglass,
 * with smooth continuous topology, thin glowing grid lines, no solid surfaces,
 * dark black background, and subtle neon purple energy glow at center.
 * 
 * Scientific visualization style • Futuristic system field
 * Minimal • Calm • Precise
 */

import React from 'react';

interface ParametricWireframeHourglassProps {
  width?: number;
  height?: number;
  glowIntensity?: number;
}

export default function ParametricWireframeHourglass({
  width = 800,
  height = 800,
  glowIntensity = 0.6
}: ParametricWireframeHourglassProps) {
  // Generate parametric hourglass surface points
  const generateHourglassPoints = () => {
    const segments = 32; // Horizontal segments
    const rings = 40; // Vertical rings
    const paths: string[] = [];
    
    // Generate horizontal circles (rings)
    for (let i = 0; i < rings; i++) {
      const t = i / (rings - 1); // 0 to 1
      const y = (t - 0.5) * height * 0.8; // Vertical position
      
      // Hourglass radius function: r = a + b * (y^2)
      // Narrowest at center (y=0), wider at top and bottom
      const normalizedY = (t - 0.5) * 2; // -1 to 1
      const radius = width * 0.15 * (1 + 2 * normalizedY * normalizedY); // Parametric radius
      
      let pathData = '';
      for (let j = 0; j <= segments; j++) {
        const angle = (j / segments) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        // 3D to 2D projection (isometric)
        const projX = x - z * 0.5;
        const projY = y - (x + z) * 0.25;
        
        if (j === 0) {
          pathData += `M ${width / 2 + projX} ${height / 2 + projY}`;
        } else {
          pathData += ` L ${width / 2 + projX} ${height / 2 + projY}`;
        }
      }
      
      paths.push(pathData);
    }
    
    // Generate vertical lines (meridians)
    for (let j = 0; j < segments; j++) {
      const angle = (j / segments) * Math.PI * 2;
      let pathData = '';
      
      for (let i = 0; i < rings; i++) {
        const t = i / (rings - 1);
        const y = (t - 0.5) * height * 0.8;
        
        const normalizedY = (t - 0.5) * 2;
        const radius = width * 0.15 * (1 + 2 * normalizedY * normalizedY);
        
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        const projX = x - z * 0.5;
        const projY = y - (x + z) * 0.25;
        
        if (i === 0) {
          pathData += `M ${width / 2 + projX} ${height / 2 + projY}`;
        } else {
          pathData += ` L ${width / 2 + projX} ${height / 2 + projY}`;
        }
      }
      
      paths.push(pathData);
    }
    
    return paths;
  };

  const paths = generateHourglassPoints();

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        background: '#000000',
        display: 'block'
      }}
    >
      <defs>
        {/* Glowing effect for grid lines */}
        <filter id="wireframe-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        {/* Stronger glow for center */}
        <filter id="center-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        {/* Radial gradient for center energy glow */}
        <radialGradient id="center-energy" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#7C85ED" stopOpacity={glowIntensity * 0.4} />
          <stop offset="30%" stopColor="#7C85ED" stopOpacity={glowIntensity * 0.2} />
          <stop offset="60%" stopColor="#7C85ED" stopOpacity={glowIntensity * 0.05} />
          <stop offset="100%" stopColor="#7C85ED" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Center energy glow background */}
      <circle
        cx={width / 2}
        cy={height / 2}
        r={width * 0.2}
        fill="url(#center-energy)"
        filter="url(#center-glow)"
      />

      {/* Wireframe grid lines */}
      <g>
        {paths.map((pathData, index) => {
          // Calculate distance from center for opacity gradient
          const isCenterRing = index < 40 && (index >= 18 && index <= 22);
          const opacity = isCenterRing ? 0.8 : 0.4;
          const strokeWidth = isCenterRing ? 0.8 : 0.5;

          return (
            <path
              key={index}
              d={pathData}
              fill="none"
              stroke="#7C85ED"
              strokeWidth={strokeWidth}
              strokeOpacity={opacity}
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#wireframe-glow)"
            />
          );
        })}
      </g>

      {/* Subtle center point glow */}
      <circle
        cx={width / 2}
        cy={height / 2}
        r={4}
        fill="#7C85ED"
        opacity={glowIntensity * 0.8}
        filter="url(#center-glow)"
      />
    </svg>
  );
}
