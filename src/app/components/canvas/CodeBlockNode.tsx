/**
 * Code Block Node - Syntax highlighted code block for Canvas
 * Supports multiple languages with professional dark theme
 */

import React, { memo, useState, useRef, useEffect } from 'react';
import { Handle, Position, NodeResizer, type NodeProps } from '@xyflow/react';
import { Code, Copy, Check, ChevronDown, Play, Terminal } from 'lucide-react';

// Dark theme colors (matching Obsidian style)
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
  success: '#3FB950',
  error: '#F85149',
  warning: '#D29922',
};

// Syntax highlighting colors (GitHub Dark theme inspired)
const syntaxColors = {
  keyword: '#FF7B72',      // if, else, return, const, let
  string: '#A5D6FF',       // "string", 'string'
  number: '#79C0FF',       // 123, 45.67
  comment: '#8B949E',      // // comment
  function: '#D2A8FF',     // functionName()
  variable: '#FFA657',     // variable names
  operator: '#79C0FF',     // =, +, -, etc.
  type: '#7EE787',         // Type names
  property: '#79C0FF',     // object.property
  punctuation: '#E6EDF3',  // brackets, semicolons
};

// Supported languages
const languages = [
  { id: 'javascript', name: 'JavaScript', alias: ['js'] },
  { id: 'typescript', name: 'TypeScript', alias: ['ts'] },
  { id: 'python', name: 'Python', alias: ['py'] },
  { id: 'html', name: 'HTML' },
  { id: 'css', name: 'CSS' },
  { id: 'json', name: 'JSON' },
  { id: 'markdown', name: 'Markdown', alias: ['md'] },
  { id: 'sql', name: 'SQL' },
  { id: 'bash', name: 'Bash', alias: ['shell', 'sh'] },
  { id: 'go', name: 'Go' },
  { id: 'rust', name: 'Rust' },
  { id: 'java', name: 'Java' },
  { id: 'csharp', name: 'C#', alias: ['cs'] },
  { id: 'cpp', name: 'C++' },
  { id: 'ruby', name: 'Ruby', alias: ['rb'] },
  { id: 'php', name: 'PHP' },
  { id: 'swift', name: 'Swift' },
  { id: 'kotlin', name: 'Kotlin' },
  { id: 'yaml', name: 'YAML' },
  { id: 'text', name: 'Plain Text' },
];

// Simple syntax highlighter
function highlightCode(code: string, language: string): React.ReactNode[] {
  const lines = code.split('\n');

  const highlight = (text: string, lang: string): React.ReactNode => {
    // Simple regex-based highlighting
    let result = text;

    // Escape HTML
    result = result.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    if (lang === 'text') return result;

    // Comments (must be first to avoid conflicts)
    result = result.replace(
      /(\/\/.*$|#.*$|\/\*[\s\S]*?\*\/)/gm,
      `<span style="color:${syntaxColors.comment}">$1</span>`
    );

    // Strings
    result = result.replace(
      /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g,
      `<span style="color:${syntaxColors.string}">$1</span>`
    );

    // Keywords
    const keywords = 'const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|class|extends|import|export|from|async|await|try|catch|finally|throw|new|this|super|static|public|private|protected|interface|type|enum|implements|def|print|lambda|elif|pass|raise|with|as|in|is|not|and|or|True|False|None|fn|pub|impl|struct|trait|use|mod|mut|self|Self';
    result = result.replace(
      new RegExp(`\\b(${keywords})\\b`, 'g'),
      `<span style="color:${syntaxColors.keyword}">$1</span>`
    );

    // Numbers
    result = result.replace(
      /\b(\d+\.?\d*)\b/g,
      `<span style="color:${syntaxColors.number}">$1</span>`
    );

    // Function calls
    result = result.replace(
      /\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g,
      `<span style="color:${syntaxColors.function}">$1</span>(`
    );

    // Types (PascalCase)
    result = result.replace(
      /\b([A-Z][a-zA-Z0-9_]*)\b/g,
      `<span style="color:${syntaxColors.type}">$1</span>`
    );

    return <span dangerouslySetInnerHTML={{ __html: result }} />;
  };

  return lines.map((line, i) => (
    <div key={i} style={{ display: 'flex', minHeight: '20px' }}>
      <span style={{
        color: colors.textMuted,
        width: '32px',
        textAlign: 'right',
        paddingRight: '12px',
        userSelect: 'none',
        flexShrink: 0,
      }}>
        {i + 1}
      </span>
      <span style={{ flex: 1 }}>{highlight(line, language)}</span>
    </div>
  ));
}

interface CodeBlockNodeData {
  label: string;
  code?: string;
  language?: string;
  color?: string;
  width?: number;
  height?: number;
  showLineNumbers?: boolean;
  editable?: boolean;
}

function CodeBlockNode({ data, selected, id }: NodeProps) {
  const nodeData = data as CodeBlockNodeData;
  const [isEditing, setIsEditing] = useState(!nodeData.code);
  const [code, setCode] = useState(nodeData.code || '// Write your code here\nconsole.log("Hello, Canvas!");');
  const [language, setLanguage] = useState(nodeData.language || 'javascript');
  const [copied, setCopied] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const color = nodeData.color || colors.accent;
  const width = nodeData.width || 360;
  const height = nodeData.height || 200;

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isEditing]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDoubleClick = () => {
    if (nodeData.editable !== false) {
      setIsEditing(true);
    }
  };

  const currentLang = languages.find(l => l.id === language) || languages[0];

  return (
    <>
      <NodeResizer
        color={color}
        isVisible={selected}
        minWidth={280}
        minHeight={120}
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
            background: colors.bgPrimary,
            borderRadius: '12px',
            border: `2px solid ${selected ? color : colors.borderPrimary}`,
            boxShadow: selected
              ? `0 0 0 2px ${color}25, 0 8px 24px rgba(0,0,0,0.5)`
              : '0 4px 16px rgba(0,0,0,0.4)',
            overflow: 'hidden',
            transition: 'all 0.2s ease',
          }}
          onDoubleClick={handleDoubleClick}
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
                <Code size={14} color={color} />
              </div>

              {/* Language Selector */}
              <div style={{ position: 'relative' }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowLangDropdown(!showLangDropdown);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '4px 8px',
                    background: colors.bgTertiary,
                    border: `1px solid ${colors.borderPrimary}`,
                    borderRadius: '4px',
                    color: colors.textSecondary,
                    fontSize: '11px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  {currentLang.name}
                  <ChevronDown size={12} />
                </button>

                {showLangDropdown && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      marginTop: '4px',
                      background: colors.bgSecondary,
                      border: `1px solid ${colors.borderPrimary}`,
                      borderRadius: '6px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                      maxHeight: '200px',
                      overflowY: 'auto',
                      zIndex: 100,
                      minWidth: '120px',
                    }}
                    onClick={e => e.stopPropagation()}
                  >
                    {languages.map(lang => (
                      <button
                        key={lang.id}
                        onClick={() => {
                          setLanguage(lang.id);
                          setShowLangDropdown(false);
                        }}
                        style={{
                          display: 'block',
                          width: '100%',
                          padding: '8px 12px',
                          background: lang.id === language ? colors.bgHover : 'transparent',
                          border: 'none',
                          color: colors.textPrimary,
                          fontSize: '12px',
                          textAlign: 'left',
                          cursor: 'pointer',
                        }}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '4px' }}>
              <button
                onClick={handleCopy}
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  border: 'none',
                  background: copied ? `${colors.success}20` : colors.bgTertiary,
                  color: copied ? colors.success : colors.textSecondary,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                title="Copy code"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          {/* Code Content */}
          <div style={{
            padding: '12px 0',
            maxHeight: `${height - 60}px`,
            overflowY: 'auto',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
            fontSize: '13px',
            lineHeight: '1.5',
          }}>
            {isEditing ? (
              <textarea
                ref={textareaRef}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onBlur={() => setIsEditing(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setIsEditing(false);
                  }
                  // Allow Tab for indentation
                  if (e.key === 'Tab') {
                    e.preventDefault();
                    const start = e.currentTarget.selectionStart;
                    const end = e.currentTarget.selectionEnd;
                    const newCode = code.substring(0, start) + '  ' + code.substring(end);
                    setCode(newCode);
                    // Reset cursor position after state update
                    setTimeout(() => {
                      if (textareaRef.current) {
                        textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
                      }
                    }, 0);
                  }
                }}
                style={{
                  width: '100%',
                  height: `${height - 80}px`,
                  padding: '0 12px',
                  background: 'transparent',
                  border: 'none',
                  color: colors.textPrimary,
                  fontFamily: 'inherit',
                  fontSize: 'inherit',
                  lineHeight: 'inherit',
                  resize: 'none',
                  outline: 'none',
                }}
                spellCheck={false}
              />
            ) : (
              <div style={{ padding: '0 4px' }}>
                {highlightCode(code, language)}
              </div>
            )}
          </div>

          {/* Footer */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 12px',
            borderTop: `1px solid ${colors.borderPrimary}`,
            background: colors.bgSecondary,
          }}>
            <span style={{
              fontSize: '11px',
              color: colors.textMuted,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <Terminal size={12} />
              {nodeData.label || 'Code Block'}
            </span>
            <span style={{
              fontSize: '10px',
              color: colors.textMuted,
            }}>
              {code.split('\n').length} lines
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export default memo(CodeBlockNode);
