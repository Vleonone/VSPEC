/**
 * Document Node - Document Card Node (Dark Theme)
 * For representing documents, chapters, and core content
 * Obsidian-style dark theme design
 */

import React, { memo, useState } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { FileText, MoreHorizontal, Trash2, Edit2, Copy, Link2 } from 'lucide-react';

// Dark theme colors
const colors = {
  bgPrimary: '#0D1117',
  bgSecondary: '#161B22',
  bgTertiary: '#21262D',
  bgHover: '#30363D',
  borderPrimary: '#30363D',
  borderSecondary: '#21262D',
  textPrimary: '#E6EDF3',
  textSecondary: '#8B949E',
  textMuted: '#6E7681',
  accent: '#6C63FF',
  error: '#F85149',
};

interface DocumentNodeData {
  label: string;
  color?: string;
  description?: string;
  shape?: 'default' | 'rounded' | 'diamond';
  icon?: React.ReactNode;
  isInitial?: boolean;
}

function DocumentNode({ data, selected }: NodeProps) {
  const nodeData = data as DocumentNodeData;
  const [showMenu, setShowMenu] = useState(false);
  const color = nodeData.color || colors.accent;
  const shape = nodeData.shape || 'default';

  const getBorderRadius = () => {
    switch (shape) {
      case 'rounded': return '24px';
      case 'diamond': return '4px';
      default: return '12px';
    }
  };

  const getTransform = () => {
    if (shape === 'diamond') return 'rotate(45deg)';
    return 'none';
  };

  const getInnerTransform = () => {
    if (shape === 'diamond') return 'rotate(-45deg)';
    return 'none';
  };

  return (
    <div
      style={{
        position: 'relative',
        minWidth: '140px',
        maxWidth: '280px',
        transform: getTransform(),
      }}
    >
      {/* Initial State Badge */}
      {nodeData.isInitial && (
        <div
          style={{
            position: 'absolute',
            top: '-8px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: color,
            color: 'white',
            fontSize: '9px',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            padding: '2px 8px',
            borderRadius: '4px',
            whiteSpace: 'nowrap',
            zIndex: 1,
          }}
        >
          Initial State
        </div>
      )}

      {/* Connection Handles */}
      <Handle
        type="target"
        position={Position.Top}
        style={{
          background: color,
          border: `2px solid ${colors.bgSecondary}`,
          width: '10px',
          height: '10px',
          transform: shape === 'diamond' ? 'rotate(-45deg)' : 'none',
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
          transform: shape === 'diamond' ? 'rotate(-45deg)' : 'none',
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
          transform: shape === 'diamond' ? 'rotate(-45deg)' : 'none',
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
          transform: shape === 'diamond' ? 'rotate(-45deg)' : 'none',
        }}
      />

      {/* Node Body */}
      <div
        style={{
          background: colors.bgTertiary,
          borderRadius: getBorderRadius(),
          border: `2px solid ${selected ? color : colors.borderPrimary}`,
          boxShadow: selected
            ? `0 0 0 2px ${color}30, 0 8px 24px rgba(0,0,0,0.4)`
            : '0 4px 12px rgba(0,0,0,0.3)',
          padding: shape === 'diamond' ? '20px' : '14px 16px',
          transition: 'all 0.2s ease',
          cursor: 'grab',
        }}
      >
        <div style={{ transform: getInnerTransform() }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: nodeData.description ? '8px' : '0',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: color,
              flexShrink: 0,
            }}>
              {nodeData.icon || <FileText size={16} />}
            </div>
            <span style={{
              fontSize: '14px',
              fontWeight: 600,
              color: colors.textPrimary,
              flex: 1,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}>
              {nodeData.label}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '4px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: colors.textMuted,
                opacity: selected ? 1 : 0,
                transition: 'opacity 0.2s',
              }}
            >
              <MoreHorizontal size={14} />
            </button>
          </div>

          {/* Description */}
          {nodeData.description && (
            <p style={{
              fontSize: '12px',
              color: colors.textSecondary,
              margin: 0,
              lineHeight: 1.4,
            }}>
              {nodeData.description}
            </p>
          )}

          {/* Color Indicator */}
          <div style={{
            position: 'absolute',
            left: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            width: '3px',
            height: '40%',
            background: color,
            borderRadius: '0 2px 2px 0',
          }} />
        </div>
      </div>

      {/* Context Menu */}
      {showMenu && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            marginTop: '4px',
            background: colors.bgSecondary,
            borderRadius: '8px',
            border: `1px solid ${colors.borderPrimary}`,
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
            padding: '4px',
            zIndex: 10,
            minWidth: '120px',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <MenuButton icon={<Edit2 size={14} />} label="Edit" />
          <MenuButton icon={<Copy size={14} />} label="Copy" />
          <MenuButton icon={<Link2 size={14} />} label="Link" />
          <div style={{ height: '1px', background: colors.borderPrimary, margin: '4px 0' }} />
          <MenuButton icon={<Trash2 size={14} />} label="Delete" danger />
        </div>
      )}
    </div>
  );
}

function MenuButton({
  icon,
  label,
  danger,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  danger?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '100%',
        padding: '8px 12px',
        borderRadius: '4px',
        border: 'none',
        background: 'transparent',
        color: danger ? colors.error : colors.textSecondary,
        fontSize: '13px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        textAlign: 'left',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = danger ? `${colors.error}15` : colors.bgHover;
        e.currentTarget.style.color = danger ? colors.error : colors.textPrimary;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'transparent';
        e.currentTarget.style.color = danger ? colors.error : colors.textSecondary;
      }}
    >
      {icon}
      {label}
    </button>
  );
}

export default memo(DocumentNode);
