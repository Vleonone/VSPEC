/**
 * Preview Toggle Component
 * Switches between edit and preview modes
 *
 * ⚠️ FROZEN: DO NOT AUTO-FIX COLORS
 * These colors are intentionally set for dark mode compatibility.
 * Uses CSS variables for theme support.
 */

import { Eye, Edit3 } from 'lucide-react';

interface PreviewToggleProps {
  isPreview: boolean;
  onToggle: () => void;
}

export default function PreviewToggle({ isPreview, onToggle }: PreviewToggleProps) {
  return (
    <button
      onClick={onToggle}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 16px',
        borderRadius: '8px',
        // FROZEN: Use CSS variables for dark mode support
        border: `1px solid ${isPreview ? '#6C63FF' : 'var(--color-border, #E5E7EB)'}`,
        background: isPreview ? 'rgba(124, 133, 237, 0.1)' : 'var(--color-surface, #FFFFFF)',
        color: isPreview ? '#6C63FF' : 'var(--text-secondary, #6B7280)',
        fontSize: '14px',
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all 0.2s',
        boxShadow: isPreview ? '0 2px 8px rgba(124, 133, 237, 0.15)' : 'none'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#6C63FF';
        e.currentTarget.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = isPreview ? '#6C63FF' : 'var(--color-border, #E5E7EB)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {isPreview ? (
        <>
          <Eye style={{ width: '16px', height: '16px' }} />
          Preview
        </>
      ) : (
        <>
          <Edit3 style={{ width: '16px', height: '16px' }} />
          Edit
        </>
      )}
    </button>
  );
}
