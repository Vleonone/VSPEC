/**
 * Text Node - Text Label Node (Dark Theme)
 * For simple text annotations and labels
 * Obsidian-style dark theme design
 */

import React, { memo, useState, useRef, useEffect } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';

// Dark theme colors
const colors = {
  bgPrimary: '#0D1117',
  bgSecondary: '#161B22',
  bgTertiary: '#21262D',
  bgHover: '#30363D',
  borderPrimary: '#30363D',
  textPrimary: '#E6EDF3',
  textSecondary: '#8B949E',
  accent: '#7C85ED',
};

interface TextNodeData {
  label: string;
  color?: string;
  fontSize?: number;
  editable?: boolean;
}

function TextNode({ data, selected }: NodeProps) {
  const nodeData = data as TextNodeData;
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(nodeData.label);
  const inputRef = useRef<HTMLInputElement>(null);
  const color = nodeData.color || colors.textSecondary;
  const fontSize = nodeData.fontSize || 14;

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    // TODO: Update node data
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setIsEditing(false);
    }
    if (e.key === 'Escape') {
      setText(nodeData.label);
      setIsEditing(false);
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        minWidth: '60px',
        maxWidth: '200px',
      }}
      onDoubleClick={handleDoubleClick}
    >
      {/* Connection Handles */}
      <Handle
        type="target"
        position={Position.Top}
        style={{
          background: color,
          border: `2px solid ${colors.bgSecondary}`,
          width: '8px',
          height: '8px',
        }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        style={{
          background: color,
          border: `2px solid ${colors.bgSecondary}`,
          width: '8px',
          height: '8px',
        }}
      />
      <Handle
        type="target"
        position={Position.Left}
        style={{
          background: color,
          border: `2px solid ${colors.bgSecondary}`,
          width: '8px',
          height: '8px',
        }}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={{
          background: color,
          border: `2px solid ${colors.bgSecondary}`,
          width: '8px',
          height: '8px',
        }}
      />

      {/* Node Body */}
      <div
        style={{
          background: selected ? `${color}15` : colors.bgTertiary,
          borderRadius: '8px',
          border: `1.5px solid ${selected ? color : colors.borderPrimary}`,
          padding: '8px 14px',
          boxShadow: selected
            ? `0 0 0 2px ${color}25, 0 4px 12px rgba(0,0,0,0.3)`
            : '0 2px 8px rgba(0,0,0,0.2)',
          transition: 'all 0.2s ease',
          cursor: 'grab',
        }}
      >
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            style={{
              border: 'none',
              background: 'transparent',
              fontSize: `${fontSize}px`,
              fontWeight: 500,
              color: colors.textPrimary,
              outline: 'none',
              width: '100%',
              minWidth: '50px',
            }}
          />
        ) : (
          <span
            style={{
              fontSize: `${fontSize}px`,
              fontWeight: 500,
              color: colors.textPrimary,
              whiteSpace: 'nowrap',
            }}
          >
            {text}
          </span>
        )}

        {/* Left Color Bar */}
        <div
          style={{
            position: 'absolute',
            left: '-1px',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '3px',
            height: '50%',
            background: color,
            borderRadius: '0 2px 2px 0',
          }}
        />
      </div>
    </div>
  );
}

export default memo(TextNode);
