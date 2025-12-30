import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
  content: string;
  theme?: 'light' | 'sepia' | 'soft-dark';
}

export function MarkdownRenderer({ content, theme = 'light' }: MarkdownRendererProps) {
  const getLinkColor = () => {
    switch (theme) {
      case 'sepia':
        return '#8B7355';
      case 'soft-dark':
        return '#6C63FF';
      default:
        return '#6C63FF';
    }
  };

  const getCodeTheme = () => {
    if ((theme === 'soft-dark' || theme === 'dark')) {
      return vscDarkPlus;
    }
    return {
      ...vscDarkPlus,
      'pre[class*="language-"]': {
        background: theme === 'sepia' ? '#F4ECD8' : '#F5F5F5',
        color: theme === 'sepia' ? '#3E2723' : '#1A1A1A',
      },
      'code[class*="language-"]': {
        background: theme === 'sepia' ? '#F4ECD8' : '#F5F5F5',
        color: theme === 'sepia' ? '#3E2723' : '#1A1A1A',
      }
    };
  };

  return (
    <div style={{
      fontFamily: 'Inter, sans-serif',
      lineHeight: '1.7',
      fontSize: '15px'
    }}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Code blocks with syntax highlighting
          code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            const language = match ? match[1] : '';
            
            return !inline && language ? (
              <div style={{
                position: 'relative',
                margin: '16px 0',
                borderRadius: '8px',
                overflow: 'hidden',
                border: '1px solid rgba(124, 133, 237, 0.2)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
              }}>
                {/* Language label */}
                <div style={{
                  background: 'rgba(124, 133, 237, 0.1)',
                  padding: '6px 12px',
                  fontSize: '11px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  color: '#6C63FF',
                  borderBottom: '1px solid rgba(124, 133, 237, 0.1)'
                }}>
                  {language}
                </div>
                
                <SyntaxHighlighter
                  style={getCodeTheme()}
                  language={language}
                  PreTag="div"
                  customStyle={{
                    margin: 0,
                    padding: '16px',
                    fontSize: '13px',
                    lineHeight: '1.6',
                    fontFamily: 'Monaco, Menlo, Consolas, monospace',
                    background: theme === 'sepia' ? '#FBF6EA' : (theme === 'soft-dark' || theme === 'dark') ? '#2A2A2A' : '#FAFAFA'
                  }}
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              </div>
            ) : (
              <code
                className={className}
                style={{
                  background: theme === 'sepia' ? '#EDE3D1' : (theme === 'soft-dark' || theme === 'dark') ? '#3A3A3A' : '#F0F0F0',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '13px',
                  fontFamily: 'Monaco, Menlo, Consolas, monospace',
                  color: '#6C63FF',
                  border: '1px solid rgba(124, 133, 237, 0.15)'
                }}
                {...props}
              >
                {children}
              </code>
            );
          },
          
          // Links with external link icon
          a({ node, children, href, ...props }) {
            const isExternal = href?.startsWith('http');
            
            return (
              <a
                href={href}
                style={{
                  color: getLinkColor(),
                  textDecoration: 'underline',
                  textDecorationStyle: 'dotted',
                  textUnderlineOffset: '3px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontWeight: 500,
                  transition: 'all 0.2s ease'
                }}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                onMouseEnter={(e) => {
                  e.currentTarget.style.textDecorationStyle = 'solid';
                  e.currentTarget.style.opacity = '0.8';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.textDecorationStyle = 'dotted';
                  e.currentTarget.style.opacity = '1';
                }}
                {...props}
              >
                {children}
                {isExternal && (
                  <ExternalLink style={{ width: '12px', height: '12px' }} />
                )}
              </a>
            );
          },
          
          // Headings
          h1: ({ children }) => (
            <h1 style={{
              fontSize: '28px',
              fontWeight: 700,
              marginTop: '32px',
              marginBottom: '16px',
              color: theme === 'sepia' ? '#3E2723' : (theme === 'soft-dark' || theme === 'dark') ? '#E0E0E0' : '#1A1A1A',
              borderBottom: `2px solid rgba(124, 133, 237, 0.2)`,
              paddingBottom: '8px'
            }}>
              {children}
            </h1>
          ),
          
          h2: ({ children }) => (
            <h2 style={{
              fontSize: '22px',
              fontWeight: 600,
              marginTop: '28px',
              marginBottom: '12px',
              color: theme === 'sepia' ? '#3E2723' : (theme === 'soft-dark' || theme === 'dark') ? '#E0E0E0' : '#1A1A1A'
            }}>
              {children}
            </h2>
          ),
          
          h3: ({ children }) => (
            <h3 style={{
              fontSize: '18px',
              fontWeight: 600,
              marginTop: '24px',
              marginBottom: '10px',
              color: theme === 'sepia' ? '#3E2723' : (theme === 'soft-dark' || theme === 'dark') ? '#E0E0E0' : '#1A1A1A'
            }}>
              {children}
            </h3>
          ),
          
          // Blockquote
          blockquote: ({ children }) => (
            <blockquote style={{
              borderLeft: `4px solid ${getLinkColor()}`,
              padding: '12px 16px',
              margin: '16px 0',
              background: theme === 'sepia' ? '#FBF6EA' : (theme === 'soft-dark' || theme === 'dark') ? '#252525' : '#F9FAFB',
              borderRadius: '0 4px 4px 0',
              fontStyle: 'italic',
              color: theme === 'sepia' ? '#6D4C41' : (theme === 'soft-dark' || theme === 'dark') ? '#9CA3AF' : '#6B7280'
            }}>
              {children}
            </blockquote>
          ),
          
          // Lists
          ul: ({ children }) => (
            <ul style={{
              paddingLeft: '24px',
              margin: '12px 0',
              listStyleType: 'disc'
            }}>
              {children}
            </ul>
          ),
          
          ol: ({ children }) => (
            <ol style={{
              paddingLeft: '24px',
              margin: '12px 0',
              listStyleType: 'decimal'
            }}>
              {children}
            </ol>
          ),
          
          li: ({ children }) => (
            <li style={{
              marginBottom: '6px',
              lineHeight: '1.7'
            }}>
              {children}
            </li>
          ),
          
          // Table
          table: ({ children }) => (
            <div style={{ overflowX: 'auto', margin: '16px 0' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                border: '1px solid rgba(124, 133, 237, 0.2)',
                borderRadius: '8px',
                overflow: 'hidden'
              }}>
                {children}
              </table>
            </div>
          ),
          
          thead: ({ children }) => (
            <thead style={{
              background: 'rgba(124, 133, 237, 0.1)',
              borderBottom: '2px solid rgba(124, 133, 237, 0.3)'
            }}>
              {children}
            </thead>
          ),
          
          th: ({ children }) => (
            <th style={{
              padding: '12px',
              textAlign: 'left',
              fontWeight: 600,
              fontSize: '13px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              color: '#6C63FF'
            }}>
              {children}
            </th>
          ),
          
          td: ({ children }) => (
            <td style={{
              padding: '12px',
              borderBottom: '1px solid rgba(124, 133, 237, 0.1)'
            }}>
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
      
      {/* Backlinks indicator - shows if there are [[links]] in content */}
      {content.includes('[[') && content.includes(']]') && (
        <div style={{
          marginTop: '24px',
          padding: '12px',
          background: 'rgba(124, 133, 237, 0.05)',
          border: '1px solid rgba(124, 133, 237, 0.2)',
          borderRadius: '8px',
          fontSize: '13px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#6C63FF',
            fontWeight: 600,
            marginBottom: '6px'
          }}>
            <ArrowLeft style={{ width: '14px', height: '14px' }} />
            <span>Backlinks</span>
          </div>
          <p style={{
            margin: 0,
            color: theme === 'sepia' ? '#6D4C41' : (theme === 'soft-dark' || theme === 'dark') ? '#9CA3AF' : '#6B7280',
            fontSize: '12px'
          }}>
            This document contains internal wiki-style links. Click to navigate.
          </p>
        </div>
      )}
    </div>
  );
}
