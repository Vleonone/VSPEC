/**
 * Animated Edge - Dynamic Flowing Line (Dark Theme)
 * Connection line with flowing animation effect
 * Obsidian-style dark theme design
 */

import React from 'react';
import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  type EdgeProps,
} from '@xyflow/react';

// Dark theme colors
const colors = {
  bgSecondary: '#161B22',
  bgTertiary: '#21262D',
  borderPrimary: '#30363D',
  borderSecondary: '#21262D',
  textPrimary: '#E6EDF3',
  textSecondary: '#8B949E',
  accent: '#7C85ED',
};

export default function AnimatedEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  label,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      {/* Base static line */}
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          ...style,
          stroke: colors.borderPrimary,
          strokeWidth: 3,
        }}
      />

      {/* Animated line overlay */}
      <path
        id={id}
        d={edgePath}
        fill="none"
        stroke={colors.accent}
        strokeWidth={2}
        strokeDasharray="8 4"
        markerEnd={markerEnd}
        style={{
          animation: 'flowAnimation 1s linear infinite',
        }}
      />

      {/* Animation keyframes */}
      <style>
        {`
          @keyframes flowAnimation {
            from {
              stroke-dashoffset: 24;
            }
            to {
              stroke-dashoffset: 0;
            }
          }
        `}
      </style>

      {/* Label */}
      {label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
              fontSize: '11px',
              fontWeight: 500,
              background: colors.bgTertiary,
              padding: '3px 8px',
              borderRadius: '4px',
              border: `1px solid ${colors.borderPrimary}`,
              color: colors.textPrimary,
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
              pointerEvents: 'all',
            }}
            className="nodrag nopan"
          >
            {label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}
