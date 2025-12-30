/**
 * Image Node - Image Node (Dark Theme)
 * For displaying images, charts, and visual content
 * Obsidian-style dark theme design
 */

import React, { memo, useState } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Image, Upload, Link2, X } from 'lucide-react';

// Dark theme colors
const colors = {
  bgPrimary: '#0D1117',
  bgSecondary: '#161B22',
  bgTertiary: '#21262D',
  bgHover: '#30363D',
  borderPrimary: '#30363D',
  textPrimary: '#E6EDF3',
  textSecondary: '#8B949E',
  textMuted: '#6E7681',
  accent: '#7C85ED',
};

interface ImageNodeData {
  label: string;
  imageUrl?: string;
  color?: string;
  width?: number;
  height?: number;
}

function ImageNode({ data, selected }: NodeProps) {
  const nodeData = data as ImageNodeData;
  const [showUpload, setShowUpload] = useState(!nodeData.imageUrl);
  const [imageUrl, setImageUrl] = useState(nodeData.imageUrl || '');
  const [urlInput, setUrlInput] = useState('');
  const color = nodeData.color || colors.accent;
  const width = nodeData.width || 200;
  const height = nodeData.height || 150;

  const handleUrlSubmit = () => {
    if (urlInput) {
      setImageUrl(urlInput);
      setShowUpload(false);
    }
  };

  return (
    <div style={{ position: 'relative' }}>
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
          width: `${width}px`,
          background: colors.bgTertiary,
          borderRadius: '12px',
          border: `2px solid ${selected ? color : colors.borderPrimary}`,
          boxShadow: selected
            ? `0 0 0 2px ${color}25, 0 8px 24px rgba(0,0,0,0.4)`
            : '0 4px 12px rgba(0,0,0,0.3)',
          overflow: 'hidden',
          transition: 'all 0.2s ease',
        }}
      >
        {/* Image or Upload Area */}
        {imageUrl && !showUpload ? (
          <div style={{ position: 'relative' }}>
            <img
              src={imageUrl}
              alt={nodeData.label}
              style={{
                width: '100%',
                height: `${height}px`,
                objectFit: 'cover',
                display: 'block',
              }}
              onError={() => setShowUpload(true)}
            />
            {selected && (
              <button
                onClick={() => setShowUpload(true)}
                style={{
                  position: 'absolute',
                  top: '8px',
                  right: '8px',
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  border: 'none',
                  background: 'rgba(0,0,0,0.6)',
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={14} />
              </button>
            )}
          </div>
        ) : (
          <div
            style={{
              height: `${height}px`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
              background: colors.bgSecondary,
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: `${color}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: color,
                marginBottom: '12px',
              }}
            >
              <Image size={24} />
            </div>

            {/* URL Input */}
            <div style={{ display: 'flex', gap: '4px', width: '100%' }}>
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="Paste image URL"
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  borderRadius: '6px',
                  border: `1px solid ${colors.borderPrimary}`,
                  background: colors.bgTertiary,
                  color: colors.textPrimary,
                  fontSize: '12px',
                  outline: 'none',
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleUrlSubmit()}
              />
              <button
                onClick={handleUrlSubmit}
                style={{
                  padding: '8px',
                  borderRadius: '6px',
                  border: 'none',
                  background: color,
                  color: 'white',
                  cursor: 'pointer',
                }}
              >
                <Link2 size={14} />
              </button>
            </div>

            <div style={{
              fontSize: '11px',
              color: colors.textMuted,
              marginTop: '8px',
            }}>
              or drag and drop image here
            </div>
          </div>
        )}

        {/* Label */}
        <div style={{
          padding: '10px 12px',
          borderTop: `1px solid ${colors.borderPrimary}`,
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}>
          <Image size={12} color={colors.textMuted} />
          <span style={{
            fontSize: '12px',
            fontWeight: 500,
            color: colors.textSecondary,
          }}>
            {nodeData.label}
          </span>
        </div>
      </div>
    </div>
  );
}

export default memo(ImageNode);
