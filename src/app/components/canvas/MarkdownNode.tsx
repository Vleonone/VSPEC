/**
 * Markdown Node - Rich text editing node for Canvas
 * Supports live markdown preview with professional dark theme
 */

import React, { memo, useState, useRef, useEffect, useMemo } from 'react';
import { Handle, Position, NodeResizer, type NodeProps } from '@xyflow/react';
import {
  FileText,
  Edit3,
  Eye,
  Bold,
  Italic,
  List,
  ListOrdered,
  Link2,
  Code,
  Quote,
  Heading1,
  Heading2,
  Heading3,
  CheckSquare,
  Minus,
} from 'lucide-react';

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
  accent: '#6C63FF',
  success: '#3FB950',
  warning: '#D29922',
  info: '#58A6FF',
};

// Font stack for markdown content
const fontStack = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const monoFontStack = 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Monaco, Consolas, monospace';

// Simple markdown to HTML converter
function parseMarkdown(text: string): string {
  let html = text;

  // Escape HTML
  html = html.replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // Headers
  html = html.replace(/^### (.+)$/gm, `<h3 style="font-size:14px;font-weight:600;margin:12px 0 8px;color:#E6EDF3;font-family:${fontStack}">$1</h3>`);
  html = html.replace(/^## (.+)$/gm, `<h2 style="font-size:16px;font-weight:600;margin:14px 0 8px;color:#E6EDF3;font-family:${fontStack}">$1</h2>`);
  html = html.replace(/^# (.+)$/gm, `<h1 style="font-size:18px;font-weight:700;margin:16px 0 10px;color:#E6EDF3;font-family:${fontStack}">$1</h1>`);

  // Bold and italic
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong style="font-weight:600">$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em style="font-style:italic">$1</em>');
  html = html.replace(/_(.+?)_/g, '<em style="font-style:italic">$1</em>');

  // Code blocks
  html = html.replace(/```[\s\S]*?```/g, (match) => {
    const code = match.slice(3, -3).trim();
    return `<pre style="background:#161B22;padding:12px;border-radius:6px;overflow-x:auto;font-family:${monoFontStack};font-size:12px;margin:8px 0"><code>${code}</code></pre>`;
  });

  // Inline code
  html = html.replace(/`([^`]+)`/g, `<code style="background:#30363D;padding:2px 6px;border-radius:4px;font-family:${monoFontStack};font-size:12px">$1</code>`);

  // Blockquotes
  html = html.replace(/^&gt; (.+)$/gm, '<blockquote style="border-left:3px solid #6C63FF;padding-left:12px;margin:8px 0;color:#8B949E">$1</blockquote>');

  // Horizontal rule
  html = html.replace(/^---$/gm, '<hr style="border:none;border-top:1px solid #30363D;margin:16px 0"/>');

  // Unordered lists
  html = html.replace(/^[-*] (.+)$/gm, '<li style="margin:4px 0;padding-left:4px">$1</li>');

  // Ordered lists
  html = html.replace(/^\d+\. (.+)$/gm, '<li style="margin:4px 0;padding-left:4px">$1</li>');

  // Checkboxes
  html = html.replace(/\[ \] (.+)/g, '<div style="display:flex;align-items:center;gap:8px;margin:4px 0"><input type="checkbox" disabled style="accent-color:#6C63FF"/><span>$1</span></div>');
  html = html.replace(/\[x\] (.+)/gi, '<div style="display:flex;align-items:center;gap:8px;margin:4px 0"><input type="checkbox" checked disabled style="accent-color:#6C63FF"/><span style="text-decoration:line-through;opacity:0.7">$1</span></div>');

  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color:#58A6FF;text-decoration:none">$1</a>');

  // Wrap consecutive list items
  html = html.replace(/(<li[^>]*>.*<\/li>\n?)+/g, '<ul style="margin:8px 0;padding-left:20px">$&</ul>');

  // Line breaks
  html = html.replace(/\n\n/g, '</p><p style="margin:8px 0">');
  html = html.replace(/\n/g, '<br/>');

  // Wrap in paragraph if not already wrapped
  if (!html.startsWith('<')) {
    html = `<p style="margin:8px 0">${html}</p>`;
  }

  return html;
}

// Formatting toolbar button
interface ToolbarButtonProps {
  icon: React.ReactNode;
  tooltip: string;
  onClick: () => void;
  active?: boolean;
}

function ToolbarButton({ icon, tooltip, onClick, active }: ToolbarButtonProps) {
  return (
    <button
      onClick={onClick}
      title={tooltip}
      style={{
        width: '28px',
        height: '28px',
        borderRadius: '4px',
        border: 'none',
        background: active ? colors.bgHover : 'transparent',
        color: active ? colors.accent : colors.textSecondary,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.15s ease',
      }}
    >
      {icon}
    </button>
  );
}

interface MarkdownNodeData {
  label: string;
  content?: string;
  color?: string;
  width?: number;
  height?: number;
}

function MarkdownNode({ data, selected, id }: NodeProps) {
  const nodeData = data as MarkdownNodeData;
  const [isEditing, setIsEditing] = useState(!nodeData.content);
  const [content, setContent] = useState(nodeData.content || '# Welcome\n\nStart typing your **markdown** content here.\n\n- Item 1\n- Item 2\n\n> A quote');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const color = nodeData.color || colors.accent;
  const width = nodeData.width || 320;
  const height = nodeData.height || 240;

  // Rendered HTML from markdown
  const renderedHtml = useMemo(() => parseMarkdown(content), [content]);

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isEditing]);

  // Insert formatting at cursor
  const insertFormat = (before: string, after: string = '') => {
    if (!textareaRef.current) return;

    const start = textareaRef.current.selectionStart;
    const end = textareaRef.current.selectionEnd;
    const selectedText = content.substring(start, end);

    const newContent =
      content.substring(0, start) +
      before +
      (selectedText || 'text') +
      after +
      content.substring(end);

    setContent(newContent);

    // Restore cursor position
    setTimeout(() => {
      if (textareaRef.current) {
        const newPos = start + before.length + (selectedText || 'text').length;
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(
          selectedText ? start + before.length : start + before.length,
          selectedText ? start + before.length + selectedText.length : newPos
        );
      }
    }, 0);
  };

  // Formatting actions
  const formatBold = () => insertFormat('**', '**');
  const formatItalic = () => insertFormat('*', '*');
  const formatCode = () => insertFormat('`', '`');
  const formatLink = () => insertFormat('[', '](url)');
  const formatH1 = () => insertFormat('# ', '\n');
  const formatH2 = () => insertFormat('## ', '\n');
  const formatH3 = () => insertFormat('### ', '\n');
  const formatList = () => insertFormat('- ', '\n');
  const formatOrderedList = () => insertFormat('1. ', '\n');
  const formatQuote = () => insertFormat('> ', '\n');
  const formatCheckbox = () => insertFormat('[ ] ', '\n');
  const formatHr = () => insertFormat('\n---\n', '');

  return (
    <>
      <NodeResizer
        color={color}
        isVisible={selected}
        minWidth={240}
        minHeight={160}
        handleStyle={{ width: 8, height: 8 }}
      />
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
            minHeight: `${height}px`,
            background: colors.bgTertiary,
            borderRadius: '12px',
            border: `2px solid ${selected ? color : colors.borderPrimary}`,
            boxShadow: selected
              ? `0 0 0 2px ${color}25, 0 8px 24px rgba(0,0,0,0.5)`
              : '0 4px 16px rgba(0,0,0,0.4)',
            overflow: 'hidden',
            transition: 'all 0.2s ease',
          }}
        >
          {/* Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 12px',
            background: colors.bgSecondary,
            borderBottom: `1px solid ${colors.borderPrimary}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '6px',
                background: `${color}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <FileText size={14} color={color} />
              </div>
              <span style={{
                fontSize: '12px',
                fontWeight: 600,
                color: colors.textPrimary,
              }}>
                {nodeData.label || 'Markdown'}
              </span>
            </div>

            {/* View Toggle */}
            <div style={{
              display: 'flex',
              background: colors.bgTertiary,
              borderRadius: '6px',
              padding: '2px',
            }}>
              <button
                onClick={() => setIsEditing(true)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  border: 'none',
                  background: isEditing ? colors.bgHover : 'transparent',
                  color: isEditing ? colors.textPrimary : colors.textMuted,
                  fontSize: '11px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                <Edit3 size={12} />
                Edit
              </button>
              <button
                onClick={() => setIsEditing(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  border: 'none',
                  background: !isEditing ? colors.bgHover : 'transparent',
                  color: !isEditing ? colors.textPrimary : colors.textMuted,
                  fontSize: '11px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                <Eye size={12} />
                Preview
              </button>
            </div>
          </div>

          {/* Formatting Toolbar (only in edit mode) */}
          {isEditing && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2px',
              padding: '6px 8px',
              borderBottom: `1px solid ${colors.borderPrimary}`,
              background: colors.bgSecondary,
              flexWrap: 'wrap',
            }}>
              <ToolbarButton icon={<Heading1 size={14} />} tooltip="Heading 1" onClick={formatH1} />
              <ToolbarButton icon={<Heading2 size={14} />} tooltip="Heading 2" onClick={formatH2} />
              <ToolbarButton icon={<Heading3 size={14} />} tooltip="Heading 3" onClick={formatH3} />
              <div style={{ width: '1px', height: '20px', background: colors.borderPrimary, margin: '0 4px' }} />
              <ToolbarButton icon={<Bold size={14} />} tooltip="Bold (Ctrl+B)" onClick={formatBold} />
              <ToolbarButton icon={<Italic size={14} />} tooltip="Italic (Ctrl+I)" onClick={formatItalic} />
              <ToolbarButton icon={<Code size={14} />} tooltip="Inline Code" onClick={formatCode} />
              <ToolbarButton icon={<Link2 size={14} />} tooltip="Link" onClick={formatLink} />
              <div style={{ width: '1px', height: '20px', background: colors.borderPrimary, margin: '0 4px' }} />
              <ToolbarButton icon={<List size={14} />} tooltip="Bullet List" onClick={formatList} />
              <ToolbarButton icon={<ListOrdered size={14} />} tooltip="Numbered List" onClick={formatOrderedList} />
              <ToolbarButton icon={<CheckSquare size={14} />} tooltip="Checkbox" onClick={formatCheckbox} />
              <ToolbarButton icon={<Quote size={14} />} tooltip="Quote" onClick={formatQuote} />
              <ToolbarButton icon={<Minus size={14} />} tooltip="Divider" onClick={formatHr} />
            </div>
          )}

          {/* Content Area */}
          <div style={{
            height: `${height - (isEditing ? 110 : 60)}px`,
            overflow: 'auto',
          }}>
            {isEditing ? (
              <textarea
                ref={textareaRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onKeyDown={(e) => {
                  // Keyboard shortcuts
                  if (e.ctrlKey || e.metaKey) {
                    if (e.key === 'b') {
                      e.preventDefault();
                      formatBold();
                    } else if (e.key === 'i') {
                      e.preventDefault();
                      formatItalic();
                    } else if (e.key === 'k') {
                      e.preventDefault();
                      formatLink();
                    }
                  }
                }}
                placeholder="Type your markdown here..."
                style={{
                  width: '100%',
                  height: '100%',
                  padding: '12px',
                  background: 'transparent',
                  border: 'none',
                  color: colors.textPrimary,
                  fontSize: '13px',
                  lineHeight: 1.6,
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                  resize: 'none',
                  outline: 'none',
                }}
                spellCheck={false}
              />
            ) : (
              <div
                style={{
                  padding: '12px',
                  fontSize: '13px',
                  lineHeight: 1.6,
                  color: colors.textPrimary,
                  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                }}
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
              />
            )}
          </div>

          {/* Footer with stats */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '6px 12px',
            borderTop: `1px solid ${colors.borderPrimary}`,
            background: colors.bgSecondary,
          }}>
            <span style={{
              fontSize: '10px',
              color: colors.textMuted,
            }}>
              {content.split(/\s+/).filter(w => w).length} words
            </span>
            <span style={{
              fontSize: '10px',
              color: colors.textMuted,
            }}>
              {content.length} chars
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export default memo(MarkdownNode);
