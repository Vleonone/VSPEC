/**
 * VSPEC Documentation - Dynamic Markdown Docs
 * Loads documentation from docs/ directory at build time via Vite
 * Dark purple-gray theme (Stripe/Linear style)
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {
  Search,
  ChevronRight,
  ChevronDown,
  Menu,
  Copy,
  Check,
  ExternalLink,
  FileText,
  ArrowLeft,
  FolderOpen,
  Loader2,
} from 'lucide-react';
import { useResponsive } from '../hooks/useResponsive';
import VspecLogo from '../components/VspecLogo';
import {
  buildNavigation,
  buildLookup,
  loadDocContent,
  extractHeadings,
  type DocCategory,
  type DocHeading,
} from '../utils/docsLoader';

// ── Static Data ────────────────────────────────────────────────

const ecosystemProducts = [
  { id: 'velon', name: 'VELON', url: 'https://velon.one', external: true },
  { id: 'vdid', name: 'VDID', url: 'https://vdid.io', external: true },
  { id: 'vwork', name: 'VWORK', url: 'https://velon.work', external: true },
  { id: 'rtpx', name: 'RTPX', url: 'https://rtpx.io', external: true },
  { id: 'velgoo', name: 'VELGOO', url: 'https://velgoo.cc', external: true },
  { id: 'vspec', name: 'VSPEC', url: null as string | null, current: true },
];

// Build navigation once at module level
const docsNavigation = buildNavigation();
const docLookup = buildLookup(docsNavigation);
const defaultDocId = docsNavigation[0]?.items[0]?.id || '';

// ── Colors ─────────────────────────────────────────────────────

const colors = {
  bg: '#0F0F12',
  bgHeader: '#0A0A0D',
  surface: '#1A1A2E',
  surfaceHover: '#252540',
  surfaceActive: '#2A2A4A',
  border: '#2D2D45',
  borderHover: '#3D3D5C',
  text: '#F0F0F5',
  textSecondary: '#A0A0B8',
  textMuted: '#6B6B85',
  accent: '#7C85ED',
  accentHover: '#8B94F5',
  accentDim: 'rgba(124, 133, 237, 0.15)',
  codeBlock: '#16162A',
  codeBorder: '#2A2A45',
};

// ── Markdown Components ────────────────────────────────────────

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
    .replace(/^-|-$/g, '');
}

const markdownComponents = {
  h1: ({ children }: { children?: React.ReactNode }) => {
    const text = String(children || '');
    return (
      <h1
        id={slugify(text)}
        style={{
          fontSize: '32px',
          fontWeight: 700,
          marginTop: '40px',
          marginBottom: '20px',
          color: colors.text,
          borderBottom: `2px solid ${colors.border}`,
          paddingBottom: '12px',
          letterSpacing: '-0.02em',
          scrollMarginTop: '160px',
        }}
      >
        {children}
      </h1>
    );
  },

  h2: ({ children }: { children?: React.ReactNode }) => {
    const text = String(children || '');
    return (
      <h2
        id={slugify(text)}
        style={{
          fontSize: '24px',
          fontWeight: 600,
          marginTop: '36px',
          marginBottom: '16px',
          color: colors.text,
          letterSpacing: '-0.01em',
          scrollMarginTop: '160px',
        }}
      >
        {children}
      </h2>
    );
  },

  h3: ({ children }: { children?: React.ReactNode }) => {
    const text = String(children || '');
    return (
      <h3
        id={slugify(text)}
        style={{
          fontSize: '20px',
          fontWeight: 600,
          marginTop: '28px',
          marginBottom: '12px',
          color: colors.text,
          scrollMarginTop: '160px',
        }}
      >
        {children}
      </h3>
    );
  },

  p: ({ children }: { children?: React.ReactNode }) => (
    <p style={{ fontSize: '15px', color: colors.textSecondary, lineHeight: 1.8, marginBottom: '16px' }}>
      {children}
    </p>
  ),

  blockquote: ({ children }: { children?: React.ReactNode }) => (
    <blockquote
      style={{
        borderLeft: `4px solid ${colors.accent}`,
        padding: '12px 20px',
        margin: '20px 0',
        background: colors.accentDim,
        borderRadius: '0 8px 8px 0',
        color: colors.textSecondary,
        fontStyle: 'italic',
      }}
    >
      {children}
    </blockquote>
  ),

  ul: ({ children }: { children?: React.ReactNode }) => (
    <ul style={{ paddingLeft: '24px', margin: '12px 0', color: colors.textSecondary, lineHeight: 1.8 }}>
      {children}
    </ul>
  ),

  ol: ({ children }: { children?: React.ReactNode }) => (
    <ol style={{ paddingLeft: '24px', margin: '12px 0', color: colors.textSecondary, lineHeight: 1.8 }}>
      {children}
    </ol>
  ),

  li: ({ children }: { children?: React.ReactNode }) => (
    <li style={{ marginBottom: '6px' }}>{children}</li>
  ),

  a: ({ children, href, ...props }: { children?: React.ReactNode; href?: string }) => {
    const isExternal = href?.startsWith('http');
    return (
      <a
        href={href}
        style={{
          color: colors.accent,
          textDecoration: 'underline',
          textDecorationStyle: 'dotted',
          textUnderlineOffset: '3px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          fontWeight: 500,
        }}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {children}
        {isExternal && <ExternalLink style={{ width: '12px', height: '12px' }} />}
      </a>
    );
  },

  code({ className, children, ...props }: { className?: string; children?: React.ReactNode }) {
    const match = /language-(\w+)/.exec(className || '');
    const language = match ? match[1] : '';
    const codeString = String(children).replace(/\n$/, '');
    const isInline = !className && !codeString.includes('\n');

    if (isInline) {
      return (
        <code
          style={{
            background: 'rgba(124, 133, 237, 0.15)',
            padding: '2px 6px',
            borderRadius: '4px',
            fontSize: '13px',
            fontFamily: 'JetBrains Mono, Monaco, Menlo, Consolas, monospace',
            color: colors.accent,
            border: `1px solid ${colors.codeBorder}`,
          }}
          {...props}
        >
          {children}
        </code>
      );
    }

    return (
      <div
        style={{
          position: 'relative',
          margin: '20px 0',
          borderRadius: '12px',
          overflow: 'hidden',
          border: `1px solid ${colors.codeBorder}`,
          boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
        }}
      >
        {language && (
          <div
            style={{
              background: 'rgba(124, 133, 237, 0.1)',
              padding: '6px 16px',
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              color: colors.accent,
              borderBottom: `1px solid ${colors.codeBorder}`,
            }}
          >
            {language}
          </div>
        )}
        <SyntaxHighlighter
          style={vscDarkPlus}
          language={language || 'text'}
          PreTag="div"
          customStyle={{
            margin: 0,
            padding: '16px',
            fontSize: '13px',
            lineHeight: '1.6',
            fontFamily: 'JetBrains Mono, Monaco, Menlo, Consolas, monospace',
            background: colors.codeBlock,
          }}
          {...props}
        >
          {codeString}
        </SyntaxHighlighter>
      </div>
    );
  },

  table: ({ children }: { children?: React.ReactNode }) => (
    <div style={{ overflowX: 'auto', margin: '20px 0', borderRadius: '8px', border: `1px solid ${colors.border}` }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>{children}</table>
    </div>
  ),

  thead: ({ children }: { children?: React.ReactNode }) => (
    <thead style={{ background: colors.accentDim, borderBottom: `2px solid ${colors.border}` }}>
      {children}
    </thead>
  ),

  th: ({ children }: { children?: React.ReactNode }) => (
    <th
      style={{
        padding: '12px 16px',
        textAlign: 'left',
        fontWeight: 600,
        fontSize: '13px',
        color: colors.accent,
        letterSpacing: '0.3px',
      }}
    >
      {children}
    </th>
  ),

  td: ({ children }: { children?: React.ReactNode }) => (
    <td
      style={{
        padding: '12px 16px',
        borderBottom: `1px solid ${colors.border}`,
        fontSize: '14px',
        color: colors.textSecondary,
      }}
    >
      {children}
    </td>
  ),

  hr: () => (
    <hr style={{ border: 'none', borderTop: `1px solid ${colors.border}`, margin: '32px 0' }} />
  ),

  strong: ({ children }: { children?: React.ReactNode }) => (
    <strong style={{ color: colors.text, fontWeight: 600 }}>{children}</strong>
  ),

  img: ({ src, alt }: { src?: string; alt?: string }) => (
    <img
      src={src}
      alt={alt || ''}
      style={{ maxWidth: '100%', borderRadius: '8px', margin: '16px 0', border: `1px solid ${colors.border}` }}
    />
  ),
};

// ── Main Component ─────────────────────────────────────────────

export default function Docs() {
  const { isMobile, isTablet } = useResponsive();
  const [activeDocId, setActiveDocId] = useState(defaultDocId);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(
    docsNavigation.map((c) => c.id)
  );
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [markdownContent, setMarkdownContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  const activeDoc = docLookup.get(activeDocId);
  const headings = useMemo(() => extractHeadings(markdownContent), [markdownContent]);

  // Load content when doc changes
  useEffect(() => {
    const doc = docLookup.get(activeDocId);
    if (!doc) return;

    setLoading(true);
    loadDocContent(doc.filePath).then((content) => {
      setMarkdownContent(content);
      setLoading(false);
    });
  }, [activeDocId]);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearch(true);
      }
      if (e.key === 'Escape') setShowSearch(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleCategory = (catId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  };

  // Search results (title matching)
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    const results: { id: string; label: string; category: string }[] = [];
    for (const cat of docsNavigation) {
      for (const item of cat.items) {
        if (item.label.toLowerCase().includes(q) || item.id.includes(q)) {
          results.push({ id: item.id, label: item.label, category: cat.label });
        }
      }
    }
    return results;
  }, [searchQuery]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // ── Render ─────────────────────────────────────────────────

  return (
    <div
      style={{
        minHeight: '100vh',
        background: colors.bg,
        fontFamily: 'var(--font-sans)',
        color: colors.text,
      }}
    >
      {/* ═══════ TOP HEADER ═══════ */}
      <header
        style={{
          borderBottom: `1px solid ${colors.border}`,
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: colors.bgHeader,
          backdropFilter: 'blur(12px)',
        }}
      >
        {/* Primary Nav */}
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            padding: isMobile ? '12px 16px' : '14px 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Left: Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {isMobile && (
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                style={{ padding: '8px', background: 'transparent', border: 'none', cursor: 'pointer' }}
              >
                <Menu size={20} color={colors.textSecondary} />
              </button>
            )}
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <VspecLogo size={36} variant="accent" />
              <span
                style={{
                  fontWeight: 700,
                  fontSize: '20px',
                  color: colors.accent,
                  letterSpacing: '-0.02em',
                  fontFamily: 'Inter, system-ui, sans-serif',
                }}
              >
                VSPEC
              </span>
              <span
                style={{
                  marginLeft: '8px',
                  padding: '4px 10px',
                  background: colors.accentDim,
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: colors.accent,
                  letterSpacing: '0.02em',
                }}
              >
                DOCS
              </span>
            </Link>
          </div>

          {/* Right: Search + Home + CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {!isMobile && (
              <button
                onClick={() => setShowSearch(true)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: `1px solid ${colors.border}`,
                  background: colors.surface,
                  color: colors.textSecondary,
                  fontSize: '14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = colors.borderHover; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = colors.border; }}
              >
                <Search size={14} />
                Search
                <span
                  style={{
                    padding: '2px 6px',
                    background: colors.border,
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: 600,
                  }}
                >
                  ⌘K
                </span>
              </button>
            )}
            <Link to="/" style={{ textDecoration: 'none' }}>
              <button
                style={{
                  padding: '8px 12px',
                  background: 'transparent',
                  border: `1px solid ${colors.border}`,
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: colors.textSecondary,
                  fontSize: '13px',
                  fontWeight: 500,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = colors.borderHover;
                  e.currentTarget.style.color = colors.text;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.border;
                  e.currentTarget.style.color = colors.textSecondary;
                }}
              >
                <ArrowLeft size={14} strokeWidth={1.5} />
                Home
              </button>
            </Link>
            <Link to="/login" style={{ textDecoration: 'none' }}>
              <button
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: colors.accent,
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = colors.accentHover; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = colors.accent; }}
              >
                Get Started
              </button>
            </Link>
          </div>
        </div>

        {/* ═══════ ECOSYSTEM NAV ═══════ */}
        <div style={{ borderTop: `1px solid ${colors.border}`, borderBottom: `1px solid ${colors.border}`, background: colors.surface }}>
          <div
            style={{
              maxWidth: '1440px',
              margin: '0 auto',
              padding: isMobile ? '0 16px' : '0 32px',
              display: 'flex',
              alignItems: 'center',
              overflowX: 'auto',
            }}
          >
            {ecosystemProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => {
                  if (product.external && product.url) window.open(product.url, '_blank');
                }}
                style={{
                  padding: '14px 20px',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: product.current ? `2px solid ${colors.text}` : '2px solid transparent',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: product.current ? 600 : 500,
                  color: product.current ? colors.text : colors.textSecondary,
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => { if (!product.current) e.currentTarget.style.color = colors.text; }}
                onMouseLeave={(e) => { if (!product.current) e.currentTarget.style.color = colors.textSecondary; }}
              >
                {product.name}
                {product.external && <ExternalLink size={12} />}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* ═══════ MAIN LAYOUT ═══════ */}
      <div style={{ maxWidth: '1440px', margin: '0 auto', display: 'flex', minHeight: 'calc(100vh - 100px)' }}>
        {/* Mobile overlay */}
        {isMobile && isSidebarOpen && (
          <div
            onClick={() => setIsSidebarOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(4px)',
              WebkitBackdropFilter: 'blur(4px)',
              zIndex: 100,
            }}
          />
        )}

        {/* ═══════ LEFT SIDEBAR ═══════ */}
        <aside
          style={{
            width: isMobile ? '280px' : isTablet ? '240px' : '280px',
            flexShrink: 0,
            background: colors.surface,
            borderRight: `1px solid ${colors.border}`,
            padding: '20px 0',
            overflowY: 'auto',
            position: isMobile ? 'fixed' : 'sticky',
            left: isMobile ? (isSidebarOpen ? 0 : '-280px') : 'auto',
            top: isMobile ? 0 : '100px',
            bottom: isMobile ? 0 : 'auto',
            height: isMobile ? '100vh' : 'calc(100vh - 100px)',
            zIndex: 101,
            transition: isMobile ? 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
            boxShadow: isMobile && isSidebarOpen ? '2px 0 12px rgba(0,0,0,0.3)' : 'none',
          }}
        >
          {/* Mobile search button */}
          {isMobile && (
            <div style={{ padding: '0 16px 16px' }}>
              <button
                onClick={() => { setShowSearch(true); setIsSidebarOpen(false); }}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: `1px solid ${colors.border}`,
                  background: colors.bg,
                  color: colors.textMuted,
                  fontSize: '14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Search size={14} />
                Search docs...
              </button>
            </div>
          )}

          {/* Navigation categories */}
          {docsNavigation.map((category) => (
            <div key={category.id} style={{ marginBottom: '4px' }}>
              {/* Category header */}
              <button
                onClick={() => toggleCategory(category.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 20px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  color: colors.textMuted,
                  textAlign: 'left',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {category.id === 'documentation' ? (
                    <FileText size={13} strokeWidth={1.5} />
                  ) : (
                    <FolderOpen size={13} strokeWidth={1.5} />
                  )}
                  {category.label}
                  <span style={{ fontSize: '10px', opacity: 0.6 }}>({category.items.length})</span>
                </span>
                <ChevronDown
                  size={12}
                  style={{
                    transform: expandedCategories.includes(category.id) ? 'rotate(0deg)' : 'rotate(-90deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>

              {/* Category items */}
              {expandedCategories.includes(category.id) && (
                <div>
                  {category.items.map((item) => {
                    const isActive = activeDocId === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveDocId(item.id);
                          if (isMobile) setIsSidebarOpen(false);
                        }}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '8px 20px 8px 40px',
                          background: isActive ? colors.surfaceActive : 'transparent',
                          border: 'none',
                          borderLeft: isActive ? `2px solid ${colors.accent}` : '2px solid transparent',
                          cursor: 'pointer',
                          fontSize: '13px',
                          fontWeight: isActive ? 500 : 400,
                          color: isActive ? colors.text : colors.textSecondary,
                          textAlign: 'left',
                          transition: 'all 0.15s ease',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        onMouseEnter={(e) => {
                          if (!isActive) {
                            e.currentTarget.style.background = colors.surfaceHover;
                            e.currentTarget.style.color = colors.text;
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = colors.textSecondary;
                          }
                        }}
                      >
                        <FileText
                          size={13}
                          color={isActive ? colors.accent : colors.textMuted}
                          strokeWidth={1.5}
                          style={{ flexShrink: 0 }}
                        />
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </aside>

        {/* ═══════ MAIN CONTENT ═══════ */}
        <main
          style={{
            flex: 1,
            minWidth: 0,
            maxWidth: '900px',
            padding: isMobile ? '32px 20px' : isTablet ? '48px 40px' : '48px 64px',
          }}
        >
          {/* Breadcrumb */}
          {activeDoc && (
            <nav
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: '24px',
                fontSize: '14px',
                color: colors.textMuted,
                flexWrap: 'wrap',
              }}
            >
              <span>Docs</span>
              <ChevronRight size={14} style={{ opacity: 0.5 }} />
              <span>{activeDoc.category}</span>
              <ChevronRight size={14} style={{ opacity: 0.5 }} />
              <span style={{ fontWeight: 500, color: colors.textSecondary }}>{activeDoc.label}</span>
            </nav>
          )}

          {/* Loading state */}
          {loading ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '80px 0',
                color: colors.textMuted,
                gap: '12px',
              }}
            >
              <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
              <span>Loading document...</span>
              <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
            </div>
          ) : (
            /* Markdown content */
            <div style={{ maxWidth: '760px' }}>
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={markdownComponents as never}
              >
                {markdownContent}
              </ReactMarkdown>
            </div>
          )}
        </main>

        {/* ═══════ RIGHT SIDEBAR - TOC ═══════ */}
        {!isMobile && !isTablet && headings.length > 0 && !loading && (
          <aside
            style={{
              width: '220px',
              flexShrink: 0,
              padding: '48px 24px 48px 16px',
              position: 'sticky',
              top: '100px',
              height: 'fit-content',
              maxHeight: 'calc(100vh - 100px)',
              overflowY: 'auto',
            }}
          >
            <div
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: colors.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.8px',
                marginBottom: '16px',
              }}
            >
              On This Page
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {headings.map((heading, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    const el = document.getElementById(heading.id);
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  style={{
                    fontSize: '13px',
                    color: colors.textMuted,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    padding: '6px 0 6px 12px',
                    paddingLeft: heading.level === 3 ? '24px' : '12px',
                    lineHeight: 1.4,
                    borderLeft: `2px solid transparent`,
                    transition: 'all 0.15s ease',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = colors.text;
                    e.currentTarget.style.borderLeftColor = colors.accent;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = colors.textMuted;
                    e.currentTarget.style.borderLeftColor = 'transparent';
                  }}
                >
                  {heading.text}
                </button>
              ))}
            </nav>

            {/* Copy Link */}
            <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: `1px solid ${colors.border}` }}>
              <button
                onClick={handleCopyLink}
                style={{
                  fontSize: '13px',
                  color: colors.textMuted,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                {copiedLink ? <Check size={12} /> : <Copy size={12} strokeWidth={1.5} />}
                {copiedLink ? 'Copied!' : 'Copy Link'}
              </button>
            </div>
          </aside>
        )}
      </div>

      {/* ═══════ SEARCH MODAL ═══════ */}
      <AnimatePresence>
        {showSearch && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSearch(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(4px)',
                zIndex: 200,
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              style={{
                position: 'fixed',
                top: '20%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 'calc(100% - 32px)',
                maxWidth: '600px',
                background: colors.surface,
                borderRadius: '16px',
                boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
                zIndex: 201,
                border: `1px solid ${colors.border}`,
              }}
            >
              {/* Search Input */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px 20px',
                  borderBottom: `1px solid ${colors.border}`,
                }}
              >
                <Search size={20} style={{ color: colors.textMuted, flexShrink: 0 }} />
                <input
                  type="text"
                  placeholder="Search documentation..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    fontSize: '16px',
                    color: colors.text,
                    fontFamily: 'var(--font-sans)',
                  }}
                />
                <button
                  onClick={() => setShowSearch(false)}
                  style={{
                    padding: '4px 8px',
                    background: colors.border,
                    border: 'none',
                    borderRadius: '4px',
                    color: colors.textSecondary,
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  ESC
                </button>
              </div>

              {/* Search Results */}
              <div style={{ padding: '12px', maxHeight: '400px', overflowY: 'auto' }}>
                {searchQuery.trim() === '' ? (
                  <div style={{ padding: '24px', textAlign: 'center', color: colors.textMuted, fontSize: '14px' }}>
                    Type to search documentation...
                  </div>
                ) : searchResults.length > 0 ? (
                  searchResults.map((result) => (
                    <button
                      key={result.id}
                      onClick={() => {
                        setActiveDocId(result.id);
                        setShowSearch(false);
                        setSearchQuery('');
                      }}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: 'transparent',
                        border: 'none',
                        borderRadius: '8px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = colors.surfaceHover; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                    >
                      <div style={{ fontSize: '14px', fontWeight: 500, color: colors.text, marginBottom: '4px' }}>
                        {result.label}
                      </div>
                      <div style={{ fontSize: '12px', color: colors.textMuted }}>{result.category}</div>
                    </button>
                  ))
                ) : (
                  <div style={{ padding: '24px', textAlign: 'center', color: colors.textMuted, fontSize: '14px' }}>
                    No results found for &ldquo;{searchQuery}&rdquo;
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
