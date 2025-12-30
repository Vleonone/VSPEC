/**
 * Smooth Edge - Smooth Bezier Curve (Dark Theme)
 * Elegant curved connection with Obsidian-style design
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
  textPrimary: '#E6EDF3',
  accent: '#6C63FF',
};

export default function SmoothEdge({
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
  selected,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    curvature: 0.25,
  });

  const edgeColor = (style?.stroke as string) || colors.accent;

  return (
    <>
      {/* Glow effect (when selected) */}
      {selected && (
        <path
          d={edgePath}
          fill="none"
          stroke={edgeColor}
          strokeWidth={10}
          strokeOpacity={0.2}
          style={{ filter: 'blur(6px)' }}
        />
      )}

      {/* Main line */}
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          stroke: edgeColor,
          strokeWidth: selected ? 2.5 : 2,
          transition: 'stroke-width 0.2s ease',
          ...style,
        }}
      />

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
              cursor: 'pointer',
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
