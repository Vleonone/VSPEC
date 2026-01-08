/**
 * Group Node - Group Container Node (Dark Theme)
 * For organizing related nodes together
 * Obsidian-style dark theme design
 */

import React, { memo } from 'react';
import { Handle, Position, type NodeProps, NodeResizer } from '@xyflow/react';
import { Box } from 'lucide-react';

// Dark theme colors
const colors = {
  bgPrimary: '#0D1117',
  bgSecondary: '#161B22',
  bgTertiary: '#21262D',
  borderPrimary: '#30363D',
  textPrimary: '#E6EDF3',
  textSecondary: '#8B949E',
  textMuted: '#6E7681',
  accent: '#7C85ED',
};

interface GroupNodeData {
  label: string;
  color?: string;
  width?: number;
  height?: number;
}

function GroupNode({ data, selected }: NodeProps) {
  const nodeData = data as GroupNodeData;
  const color = nodeData.color || colors.accent;
  const width = nodeData.width || 300;
  const height = nodeData.height || 200;

  return (
    <div
      style={{
        position: 'relative',
        width: `${width}px`,
        height: `${height}px`,
      }}
    >
      {/* Resizer */}
      <NodeResizer
        color={color}
        isVisible={selected}
        minWidth={150}
        minHeight={100}
        handleStyle={{
          width: '10px',
          height: '10px',
          borderRadius: '3px',
          background: color,
          border: `2px solid ${colors.bgSecondary}`,
        }}
      />

      {/* Connection Handles */}
      <Handle
        type="target"
        position={Position.Top}
        style={{
          background: color,
          border: `2px solid ${colors.bgSecondary}`,
          width: '10px',
          height: '10px',
        }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        style={{
          background: color,
          border: `2px solid ${colors.bgSecondary}`,
          width: '10px',
          height: '10px',
        }}
      />
      <Handle
        type="target"
        position={Position.Left}
        style={{
          background: color,
          border: `2px solid ${colors.bgSecondary}`,
          width: '10px',
          height: '10px',
        }}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={{
          background: color,
          border: `2px solid ${colors.bgSecondary}`,
          width: '10px',
          height: '10px',
        }}
      />

      {/* Node Body */}
      <div
        style={{
          width: '100%',
          height: '100%',
          background: `${color}08`,
          borderRadius: '16px',
          border: `2px dashed ${selected ? color : colors.borderPrimary}`,
          transition: 'all 0.2s ease',
        }}
      >
        {/* Header */}
        <div
          style={{
            position: 'absolute',
            top: '-12px',
            left: '16px',
            background: colors.bgSecondary,
            padding: '4px 12px',
            borderRadius: '6px',
            border: `1px solid ${colors.borderPrimary}`,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <Box size={12} color={color} />
          <span
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: color,
            }}
          >
            {nodeData.label}
          </span>
        </div>

        {/* Drop Zone Hint */}
        <div
          style={{
            position: 'absolute',
            inset: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0.4,
          }}
        >
          <span style={{
            fontSize: '13px',
            color: colors.textMuted,
            textAlign: 'center',
          }}>
            Drag and drop nodes into this group
          </span>
        </div>
      </div>
    </div>
  );
}

export default memo(GroupNode);
