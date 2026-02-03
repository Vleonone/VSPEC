/**
 * RichTextEditor - GitBook-style WYSIWYG Editor
 * Visual editing without markdown symbols
 */

import { useCallback, useState, useRef, useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import { StarterKit } from '@tiptap/starter-kit';
import { Underline } from '@tiptap/extension-underline';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import { Highlight } from '@tiptap/extension-highlight';
import { Link } from '@tiptap/extension-link';
import { TextAlign } from '@tiptap/extension-text-align';
import { Image } from '@tiptap/extension-image';
import { Placeholder } from '@tiptap/extension-placeholder';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Code,
  Link as LinkIcon,
  Image as ImageIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Quote,
  Heading1,
  Heading2,
  Heading3,
  Undo,
  Redo,
  Type,
  Highlighter,
  Palette,
  X,
  Check,
  Upload,
  ExternalLink,
  Crown,
} from 'lucide-react';
import { logger } from '../../../lib/logger';

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  colors: {
    bg: string;
    surface: string;
    text: string;
    textSecondary: string;
    textMuted: string;
    border: string;
    accent: string;
    accentBg: string;
  };
  isPro?: boolean;
  onImageUpload?: (file: File) => Promise<string>;
}

// Predefined colors for text and highlight
const TEXT_COLORS = [
  '#000000', '#434343', '#666666', '#999999',
  '#DC2626', '#EA580C', '#D97706', '#CA8A04',
  '#65A30D', '#16A34A', '#059669', '#0D9488',
  '#0891B2', '#0284C7', '#2563EB', '#4F46E5',
  '#7C3AED', '#9333EA', '#C026D3', '#DB2777',
];

const HIGHLIGHT_COLORS = [
  'transparent',
  '#FEF3C7', '#FEE2E2', '#DBEAFE', '#D1FAE5',
  '#E9D5FF', '#FCE7F3', '#CFFAFE', '#FEF9C3',
];

export function RichTextEditor({ content, onChange, colors, isPro = false, onImageUpload }: RichTextEditorProps) {
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [showImageDialog, setShowImageDialog] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [showTextColorPicker, setShowTextColorPicker] = useState(false);
  const [showHighlightPicker, setShowHighlightPicker] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    // Prevent duplicate extension warning in React Strict Mode
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
        // Disable extensions included in StarterKit v3 that we configure separately
        link: false,
        underline: false,
      }),
      Underline,
      TextStyle,
      Color,
      Highlight.configure({
        multicolor: true,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-link',
        },
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'editor-image',
        },
      }),
      Placeholder.configure({
        placeholder: 'Start typing your document...',
      }),
    ],
    content: content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'rich-text-editor-content',
        style: 'font-family: Inter, sans-serif; line-height: 1.8; outline: none; min-height: 400px;',
      },
    },
  });

  // Update editor text color when theme changes
  useEffect(() => {
    if (editor) {
      editor.view.dom.style.color = colors.text;
    }
  }, [editor, colors.text]);

  // CRITICAL: Update editor content when prop changes (e.g., when switching documents)
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      // Use setTimeout to avoid React state update conflicts
      setTimeout(() => {
        editor.commands.setContent(content, false);
      }, 0);
    }
  }, [editor, content]);

  // Handle link insertion
  const handleSetLink = useCallback(() => {
    if (!editor) return;

    if (linkUrl) {
      const url = linkUrl.startsWith('http') ? linkUrl : `https://${linkUrl}`;
      editor
        .chain()
        .focus()
        .extendMarkRange('link')
        .setLink({ href: url })
        .run();
    } else {
      editor.chain().focus().unsetLink().run();
    }
    setShowLinkInput(false);
    setLinkUrl('');
  }, [editor, linkUrl]);

  // Handle image URL insertion
  const handleInsertImage = useCallback(() => {
    if (!editor || !imageUrl) return;
    const url = imageUrl.startsWith('http') ? imageUrl : `https://${imageUrl}`;
    editor.chain().focus().setImage({ src: url }).run();
    setShowImageDialog(false);
    setImageUrl('');
  }, [editor, imageUrl]);

  // Handle image file upload (PRO only)
  const handleImageUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onImageUpload) return;

    setIsUploading(true);
    try {
      const url = await onImageUpload(file);
      editor?.chain().focus().setImage({ src: url }).run();
      setShowImageDialog(false);
    } catch (error) {
      logger.error('Failed to upload image:', error);
    } finally {
      setIsUploading(false);
    }
  }, [editor, onImageUpload]);

  // Toolbar button component
  const ToolbarButton = useCallback(({
    icon: Icon,
    title,
    isActive = false,
    onClick,
    disabled = false,
  }: {
    icon: typeof Bold;
    title: string;
    isActive?: boolean;
    onClick: () => void;
    disabled?: boolean;
  }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        padding: '6px',
        background: isActive ? colors.accentBg : 'transparent',
        border: 'none',
        borderRadius: '4px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        color: isActive ? colors.accent : colors.textSecondary,
        display: 'flex',
        alignItems: 'center',
        transition: 'all 0.15s ease',
        opacity: disabled ? 0.5 : 1,
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.background = colors.accentBg;
          e.currentTarget.style.color = colors.accent;
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = colors.textSecondary;
        }
      }}
    >
      <Icon size={16} />
    </button>
  ), [colors]);

  const Divider = () => (
    <div style={{
      width: '1px',
      height: '20px',
      background: colors.border,
      margin: '0 4px',
    }} />
  );

  if (!editor) return null;

  return (
    <div style={{ position: 'relative' }}>
      {/* Main Toolbar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '8px 12px',
          background: colors.surface,
          borderRadius: '8px',
          marginBottom: '16px',
          gap: '2px',
          flexWrap: 'wrap',
          border: `1px solid ${colors.border}`,
        }}
      >
        {/* Undo/Redo */}
        <ToolbarButton
          icon={Undo}
          title="Undo"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
        />
        <ToolbarButton
          icon={Redo}
          title="Redo"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
        />

        <Divider />

        {/* Headings */}
        <ToolbarButton
          icon={Heading1}
          title="Heading 1"
          isActive={editor.isActive('heading', { level: 1 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        />
        <ToolbarButton
          icon={Heading2}
          title="Heading 2"
          isActive={editor.isActive('heading', { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        />
        <ToolbarButton
          icon={Heading3}
          title="Heading 3"
          isActive={editor.isActive('heading', { level: 3 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        />
        <ToolbarButton
          icon={Type}
          title="Paragraph"
          isActive={editor.isActive('paragraph') && !editor.isActive('heading')}
          onClick={() => editor.chain().focus().setParagraph().run()}
        />

        <Divider />

        {/* Text formatting */}
        <ToolbarButton
          icon={Bold}
          title="Bold"
          isActive={editor.isActive('bold')}
          onClick={() => editor.chain().focus().toggleBold().run()}
        />
        <ToolbarButton
          icon={Italic}
          title="Italic"
          isActive={editor.isActive('italic')}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        />
        <ToolbarButton
          icon={UnderlineIcon}
          title="Underline"
          isActive={editor.isActive('underline')}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        />
        <ToolbarButton
          icon={Strikethrough}
          title="Strikethrough"
          isActive={editor.isActive('strike')}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        />
        <ToolbarButton
          icon={Code}
          title="Inline Code"
          isActive={editor.isActive('code')}
          onClick={() => editor.chain().focus().toggleCode().run()}
        />

        <Divider />

        {/* Text Color */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => {
              setShowTextColorPicker(!showTextColorPicker);
              setShowHighlightPicker(false);
            }}
            title="Text Color"
            style={{
              padding: '6px',
              background: showTextColorPicker ? colors.accentBg : 'transparent',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              color: colors.textSecondary,
              display: 'flex',
              alignItems: 'center',
              transition: 'all 0.15s ease',
            }}
          >
            <Palette size={16} />
          </button>
          {showTextColorPicker && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              marginTop: '4px',
              background: colors.surface,
              border: `1px solid ${colors.border}`,
              borderRadius: '8px',
              padding: '8px',
              zIndex: 100,
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                gap: '4px',
              }}>
                {TEXT_COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      editor.chain().focus().setColor(color).run();
                      setShowTextColorPicker(false);
                    }}
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '4px',
                      background: color,
                      border: `1px solid ${colors.border}`,
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Highlight Color */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => {
              setShowHighlightPicker(!showHighlightPicker);
              setShowTextColorPicker(false);
            }}
            title="Highlight"
            style={{
              padding: '6px',
              background: showHighlightPicker ? colors.accentBg : 'transparent',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              color: colors.textSecondary,
              display: 'flex',
              alignItems: 'center',
              transition: 'all 0.15s ease',
            }}
          >
            <Highlighter size={16} />
          </button>
          {showHighlightPicker && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              marginTop: '4px',
              background: colors.surface,
              border: `1px solid ${colors.border}`,
              borderRadius: '8px',
              padding: '8px',
              zIndex: 100,
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '4px',
              }}>
                {HIGHLIGHT_COLORS.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (color === 'transparent') {
                        editor.chain().focus().unsetHighlight().run();
                      } else {
                        editor.chain().focus().toggleHighlight({ color }).run();
                      }
                      setShowHighlightPicker(false);
                    }}
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '4px',
                      background: color === 'transparent' ? colors.surface : color,
                      border: `1px solid ${colors.border}`,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {color === 'transparent' && <X size={12} color={colors.textMuted} />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <Divider />

        {/* Alignment */}
        <ToolbarButton
          icon={AlignLeft}
          title="Align Left"
          isActive={editor.isActive({ textAlign: 'left' })}
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
        />
        <ToolbarButton
          icon={AlignCenter}
          title="Align Center"
          isActive={editor.isActive({ textAlign: 'center' })}
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
        />
        <ToolbarButton
          icon={AlignRight}
          title="Align Right"
          isActive={editor.isActive({ textAlign: 'right' })}
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
        />

        <Divider />

        {/* Lists */}
        <ToolbarButton
          icon={List}
          title="Bullet List"
          isActive={editor.isActive('bulletList')}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        />
        <ToolbarButton
          icon={ListOrdered}
          title="Numbered List"
          isActive={editor.isActive('orderedList')}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        />
        <ToolbarButton
          icon={Quote}
          title="Blockquote"
          isActive={editor.isActive('blockquote')}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        />

        <Divider />

        {/* Link */}
        <div style={{ position: 'relative' }}>
          <ToolbarButton
            icon={LinkIcon}
            title="Insert Link"
            isActive={editor.isActive('link')}
            onClick={() => {
              if (editor.isActive('link')) {
                editor.chain().focus().unsetLink().run();
              } else {
                setShowLinkInput(true);
              }
            }}
          />
          {showLinkInput && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              marginTop: '4px',
              background: colors.surface,
              border: `1px solid ${colors.border}`,
              borderRadius: '8px',
              padding: '12px',
              zIndex: 100,
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              width: '280px',
            }}>
              <div style={{ marginBottom: '8px', fontSize: '12px', fontWeight: 600, color: colors.text }}>
                Insert Link
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="url"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="Enter URL..."
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleSetLink()}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    background: colors.bg,
                    border: `1px solid ${colors.border}`,
                    borderRadius: '6px',
                    fontSize: '13px',
                    color: colors.text,
                    outline: 'none',
                  }}
                />
                <button
                  onClick={handleSetLink}
                  style={{
                    padding: '8px',
                    background: colors.accent,
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <Check size={16} />
                </button>
                <button
                  onClick={() => {
                    setShowLinkInput(false);
                    setLinkUrl('');
                  }}
                  style={{
                    padding: '8px',
                    background: 'transparent',
                    border: `1px solid ${colors.border}`,
                    borderRadius: '6px',
                    cursor: 'pointer',
                    color: colors.textSecondary,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Image */}
        <div style={{ position: 'relative' }}>
          <ToolbarButton
            icon={ImageIcon}
            title="Insert Image"
            onClick={() => setShowImageDialog(true)}
          />
          {showImageDialog && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              marginTop: '4px',
              background: colors.surface,
              border: `1px solid ${colors.border}`,
              borderRadius: '12px',
              padding: '16px',
              zIndex: 100,
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              width: '320px',
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px',
              }}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: colors.text }}>
                  Insert Image
                </div>
                <button
                  onClick={() => {
                    setShowImageDialog(false);
                    setImageUrl('');
                  }}
                  style={{
                    padding: '4px',
                    background: 'transparent',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    color: colors.textMuted,
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              {/* URL Input - Available for all users */}
              <div style={{ marginBottom: '16px' }}>
                <div style={{
                  fontSize: '12px',
                  fontWeight: 500,
                  color: colors.textSecondary,
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}>
                  <ExternalLink size={14} />
                  Image URL
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    onKeyDown={(e) => e.key === 'Enter' && handleInsertImage()}
                    style={{
                      flex: 1,
                      padding: '10px 12px',
                      background: colors.bg,
                      border: `1px solid ${colors.border}`,
                      borderRadius: '6px',
                      fontSize: '13px',
                      color: colors.text,
                      outline: 'none',
                    }}
                  />
                  <button
                    onClick={handleInsertImage}
                    disabled={!imageUrl}
                    style={{
                      padding: '10px 16px',
                      background: imageUrl ? colors.accent : colors.border,
                      border: 'none',
                      borderRadius: '6px',
                      cursor: imageUrl ? 'pointer' : 'not-allowed',
                      color: '#fff',
                      fontSize: '13px',
                      fontWeight: 500,
                    }}
                  >
                    Insert
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '16px',
              }}>
                <div style={{ flex: 1, height: '1px', background: colors.border }} />
                <span style={{ fontSize: '12px', color: colors.textMuted }}>or</span>
                <div style={{ flex: 1, height: '1px', background: colors.border }} />
              </div>

              {/* Upload - PRO only */}
              <div style={{ position: 'relative' }}>
                {!isPro && (
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: `${colors.surface}95`,
                    borderRadius: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1,
                  }}>
                    <Crown size={20} color="#F59E0B" style={{ marginBottom: '8px' }} />
                    <span style={{ fontSize: '12px', fontWeight: 600, color: colors.text }}>
                      PRO Feature
                    </span>
                    <span style={{ fontSize: '11px', color: colors.textMuted }}>
                      Upgrade to upload images
                    </span>
                  </div>
                )}
                <div
                  onClick={() => isPro && fileInputRef.current?.click()}
                  style={{
                    padding: '20px',
                    border: `2px dashed ${colors.border}`,
                    borderRadius: '8px',
                    textAlign: 'center',
                    cursor: isPro ? 'pointer' : 'default',
                    opacity: isPro ? 1 : 0.5,
                  }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                  <Upload size={24} color={colors.textMuted} style={{ marginBottom: '8px' }} />
                  <div style={{ fontSize: '13px', color: colors.text, marginBottom: '4px' }}>
                    {isUploading ? 'Uploading...' : 'Click to upload'}
                  </div>
                  <div style={{ fontSize: '11px', color: colors.textMuted }}>
                    PNG, JPG, GIF up to 5MB
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Editor Content */}
      <EditorContent
        editor={editor}
        style={{
          minHeight: '400px',
        }}
      />

      {/* Editor Styles - EXPLICIT COLORS FOR DARK MODE COMPATIBILITY */}
      <style>{`
        .rich-text-editor-content {
          outline: none;
          color: ${colors.text};
        }

        .rich-text-editor-content p {
          margin: 0 0 1em 0;
          color: ${colors.text};
        }

        .rich-text-editor-content h1 {
          font-size: 2em;
          font-weight: 700;
          margin: 1.5em 0 0.5em 0;
          color: ${colors.text};
        }

        .rich-text-editor-content h2 {
          font-size: 1.5em;
          font-weight: 600;
          margin: 1.25em 0 0.5em 0;
          color: ${colors.text};
        }

        .rich-text-editor-content h3 {
          font-size: 1.25em;
          font-weight: 600;
          margin: 1em 0 0.5em 0;
          color: ${colors.text};
        }

        .rich-text-editor-content ul,
        .rich-text-editor-content ol {
          padding-left: 1.5em;
          margin: 0 0 1em 0;
          color: ${colors.text};
        }

        .rich-text-editor-content li {
          margin: 0.25em 0;
          color: ${colors.text};
        }

        .rich-text-editor-content blockquote {
          border-left: 3px solid ${colors.accent};
          margin: 1em 0;
          padding: 0.5em 0 0.5em 1em;
          color: ${colors.textSecondary};
          font-style: italic;
        }

        .rich-text-editor-content code {
          background: ${colors.accentBg};
          padding: 0.2em 0.4em;
          border-radius: 4px;
          font-family: 'Fira Code', monospace;
          font-size: 0.9em;
          color: ${colors.accent};
        }

        .rich-text-editor-content pre {
          background: ${colors.bg};
          padding: 1em;
          border-radius: 8px;
          overflow-x: auto;
          margin: 1em 0;
        }

        .rich-text-editor-content pre code {
          background: none;
          padding: 0;
          color: ${colors.text};
        }

        .rich-text-editor-content .text-link {
          color: ${colors.accent};
          text-decoration: underline;
          cursor: pointer;
        }

        .rich-text-editor-content .editor-image {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          margin: 1em 0;
        }

        .rich-text-editor-content p.is-editor-empty:first-child::before {
          content: attr(data-placeholder);
          float: left;
          color: ${colors.textMuted};
          pointer-events: none;
          height: 0;
        }

        .ProseMirror-focused {
          outline: none;
        }

        /* Ensure TipTap selection is visible in dark mode */
        .ProseMirror ::selection {
          background: ${colors.accentBg};
        }
      `}</style>
    </div>
  );
}

// Utility function to convert HTML to Markdown for storage
export function htmlToMarkdown(html: string): string {
  let markdown = html;

  // Convert headings
  markdown = markdown.replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n\n');
  markdown = markdown.replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n\n');
  markdown = markdown.replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n\n');

  // Convert formatting
  markdown = markdown.replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**');
  markdown = markdown.replace(/<b[^>]*>(.*?)<\/b>/gi, '**$1**');
  markdown = markdown.replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*');
  markdown = markdown.replace(/<i[^>]*>(.*?)<\/i>/gi, '*$1*');
  markdown = markdown.replace(/<u[^>]*>(.*?)<\/u>/gi, '<u>$1</u>');
  markdown = markdown.replace(/<s[^>]*>(.*?)<\/s>/gi, '~~$1~~');
  markdown = markdown.replace(/<code[^>]*>(.*?)<\/code>/gi, '`$1`');

  // Convert links
  markdown = markdown.replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)');

  // Convert images
  markdown = markdown.replace(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*\/?>/gi, '![$2]($1)');
  markdown = markdown.replace(/<img[^>]*src="([^"]*)"[^>]*\/?>/gi, '![]($1)');

  // Convert lists
  markdown = markdown.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, (match, content) => {
    return content.replace(/<li[^>]*>(.*?)<\/li>/gi, '- $1\n') + '\n';
  });
  markdown = markdown.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (match, content) => {
    let index = 0;
    return content.replace(/<li[^>]*>(.*?)<\/li>/gi, () => `${++index}. $1\n`) + '\n';
  });

  // Convert blockquotes
  markdown = markdown.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (match, content) => {
    return content.split('\n').map((line: string) => `> ${line.trim()}`).join('\n') + '\n\n';
  });

  // Convert paragraphs
  markdown = markdown.replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n');

  // Convert line breaks
  markdown = markdown.replace(/<br\s*\/?>/gi, '\n');

  // Remove remaining HTML tags
  markdown = markdown.replace(/<[^>]+>/g, '');

  // Clean up extra whitespace
  markdown = markdown.replace(/\n{3,}/g, '\n\n');
  markdown = markdown.trim();

  return markdown;
}

// Utility function to convert Markdown to HTML for editor
export function markdownToHtml(markdown: string): string {
  if (!markdown) return '<p></p>';

  let html = markdown;

  // Convert headings
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

  // Convert formatting
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/~~(.+?)~~/g, '<s>$1</s>');
  html = html.replace(/`(.+?)`/g, '<code>$1</code>');

  // Convert links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  // Convert images
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />');

  // Convert blockquotes
  html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');

  // Convert unordered lists
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');

  // Convert numbered lists
  html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');

  // Convert paragraphs
  const lines = html.split('\n\n');
  html = lines.map(line => {
    if (line.trim() && !line.match(/^<[houlbi]/)) {
      return `<p>${line.replace(/\n/g, '<br/>')}</p>`;
    }
    return line;
  }).join('');

  return html || '<p></p>';
}

export default RichTextEditor;
