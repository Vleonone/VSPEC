/**
 * Link Embed Node - Rich link preview card for Canvas
 * Fetches and displays URL metadata with professional dark theme
 */

import React, { memo, useState, useEffect, useRef } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Link2, ExternalLink, Globe, RefreshCw, X, Image, FileText, Video, Music } from 'lucide-react';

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
  success: '#3FB950',
  error: '#F85149',
  info: '#58A6FF',
};

// URL metadata interface
interface LinkMetadata {
  title?: string;
  description?: string;
  image?: string;
  siteName?: string;
  favicon?: string;
  type?: 'website' | 'article' | 'video' | 'music' | 'image';
  author?: string;
  publishedTime?: string;
}

// Mock metadata fetcher (in production, use a backend API)
async function fetchLinkMetadata(url: string): Promise<LinkMetadata> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // Parse domain for demo
  let domain = '';
  try {
    domain = new URL(url).hostname.replace('www.', '');
  } catch {
    domain = url;
  }

  // Generate mock metadata based on URL patterns
  const lowerUrl = url.toLowerCase();

  if (lowerUrl.includes('github.com')) {
    return {
      title: 'GitHub Repository',
      description: 'Build and ship software on the world\'s largest development platform.',
      siteName: 'GitHub',
      favicon: 'https://github.com/favicon.ico',
      type: 'website',
    };
  }

  if (lowerUrl.includes('youtube.com') || lowerUrl.includes('youtu.be')) {
    return {
      title: 'YouTube Video',
      description: 'Watch, share and enjoy videos on YouTube.',
      siteName: 'YouTube',
      type: 'video',
      image: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    };
  }

  if (lowerUrl.includes('twitter.com') || lowerUrl.includes('x.com')) {
    return {
      title: 'Post on X',
      description: 'Join the conversation on X.',
      siteName: 'X (Twitter)',
      type: 'article',
    };
  }

  if (lowerUrl.includes('medium.com')) {
    return {
      title: 'Medium Article',
      description: 'Where good ideas find you. Read and share new perspectives.',
      siteName: 'Medium',
      type: 'article',
    };
  }

  if (lowerUrl.includes('notion.')) {
    return {
      title: 'Notion Page',
      description: 'Your connected workspace for wiki, docs & projects.',
      siteName: 'Notion',
      type: 'website',
    };
  }

  // Default metadata
  return {
    title: domain ? `Link to ${domain}` : 'External Link',
    description: 'Click to visit this link.',
    siteName: domain,
    type: 'website',
  };
}

// Get icon based on link type
function getTypeIcon(type?: string) {
  switch (type) {
    case 'video': return Video;
    case 'music': return Music;
    case 'image': return Image;
    case 'article': return FileText;
    default: return Globe;
  }
}

interface LinkEmbedNodeData {
  label: string;
  url?: string;
  color?: string;
  width?: number;
  compact?: boolean;
}

function LinkEmbedNode({ data, selected }: NodeProps) {
  const nodeData = data as LinkEmbedNodeData;
  const [url, setUrl] = useState(nodeData.url || '');
  const [urlInput, setUrlInput] = useState('');
  const [metadata, setMetadata] = useState<LinkMetadata | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showInput, setShowInput] = useState(!nodeData.url);
  const inputRef = useRef<HTMLInputElement>(null);
  const color = nodeData.color || colors.accent;
  const width = nodeData.width || 320;
  const compact = nodeData.compact || false;

  useEffect(() => {
    if (url) {
      loadMetadata(url);
    }
  }, [url]);

  useEffect(() => {
    if (showInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showInput]);

  const loadMetadata = async (targetUrl: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLinkMetadata(targetUrl);
      setMetadata(data);
    } catch (err) {
      setError('Failed to load link preview');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitUrl = () => {
    if (urlInput) {
      // Ensure URL has protocol
      let finalUrl = urlInput;
      if (!urlInput.startsWith('http://') && !urlInput.startsWith('https://')) {
        finalUrl = 'https://' + urlInput;
      }
      setUrl(finalUrl);
      setShowInput(false);
    }
  };

  const handleOpenLink = () => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const TypeIcon = metadata ? getTypeIcon(metadata.type) : Globe;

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
            ? `0 0 0 2px ${color}25, 0 8px 24px rgba(0,0,0,0.5)`
            : '0 4px 16px rgba(0,0,0,0.4)',
          overflow: 'hidden',
          transition: 'all 0.2s ease',
          cursor: url ? 'pointer' : 'default',
        }}
        onClick={url && !showInput ? handleOpenLink : undefined}
      >
        {/* URL Input Mode */}
        {showInput ? (
          <div style={{ padding: '16px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '12px',
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: `${color}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Link2 size={18} color={color} />
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: colors.textPrimary }}>
                  Add Link
                </div>
                <div style={{ fontSize: '11px', color: colors.textMuted }}>
                  Paste a URL to embed
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                ref={inputRef}
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://example.com"
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: `1px solid ${colors.borderPrimary}`,
                  background: colors.bgSecondary,
                  color: colors.textPrimary,
                  fontSize: '13px',
                  outline: 'none',
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSubmitUrl();
                  }
                }}
              />
              <button
                onClick={handleSubmitUrl}
                disabled={!urlInput}
                style={{
                  padding: '10px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: urlInput ? color : colors.bgHover,
                  color: 'white',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: urlInput ? 'pointer' : 'not-allowed',
                  opacity: urlInput ? 1 : 0.5,
                }}
              >
                Embed
              </button>
            </div>
          </div>
        ) : loading ? (
          /* Loading State */
          <div style={{
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
          }}>
            <RefreshCw
              size={24}
              color={color}
              style={{ animation: 'spin 1s linear infinite' }}
            />
            <span style={{ fontSize: '12px', color: colors.textMuted }}>
              Loading preview...
            </span>
            <style>{`
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        ) : error ? (
          /* Error State */
          <div style={{ padding: '16px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px',
              background: `${colors.error}10`,
              borderRadius: '8px',
              marginBottom: '12px',
            }}>
              <X size={16} color={colors.error} />
              <span style={{ fontSize: '12px', color: colors.error }}>
                {error}
              </span>
            </div>
            <button
              onClick={() => setShowInput(true)}
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: '6px',
                border: `1px solid ${colors.borderPrimary}`,
                background: colors.bgSecondary,
                color: colors.textSecondary,
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Try another URL
            </button>
          </div>
        ) : metadata ? (
          /* Preview Card */
          <>
            {/* Image Preview */}
            {metadata.image && !compact && (
              <div style={{
                height: '140px',
                background: `url(${metadata.image}) center/cover`,
                borderBottom: `1px solid ${colors.borderPrimary}`,
              }} />
            )}

            {/* Content */}
            <div style={{ padding: '12px 14px' }}>
              {/* Site Info */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: '8px',
              }}>
                {metadata.favicon ? (
                  <img
                    src={metadata.favicon}
                    alt=""
                    style={{ width: '14px', height: '14px', borderRadius: '2px' }}
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                  />
                ) : (
                  <TypeIcon size={14} color={colors.textMuted} />
                )}
                <span style={{
                  fontSize: '11px',
                  color: colors.textMuted,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}>
                  {metadata.siteName || 'Link'}
                </span>
                {metadata.type && metadata.type !== 'website' && (
                  <span style={{
                    fontSize: '10px',
                    color: colors.info,
                    padding: '2px 6px',
                    background: `${colors.info}15`,
                    borderRadius: '4px',
                  }}>
                    {metadata.type}
                  </span>
                )}
              </div>

              {/* Title */}
              <div style={{
                fontSize: '14px',
                fontWeight: 600,
                color: colors.textPrimary,
                marginBottom: '6px',
                lineHeight: 1.4,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}>
                {metadata.title}
              </div>

              {/* Description */}
              {metadata.description && !compact && (
                <div style={{
                  fontSize: '12px',
                  color: colors.textSecondary,
                  lineHeight: 1.5,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  marginBottom: '8px',
                }}>
                  {metadata.description}
                </div>
              )}

              {/* URL */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 10px',
                background: colors.bgSecondary,
                borderRadius: '6px',
                marginTop: '8px',
              }}>
                <Link2 size={12} color={colors.textMuted} />
                <span style={{
                  flex: 1,
                  fontSize: '11px',
                  color: colors.textMuted,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}>
                  {url}
                </span>
                <ExternalLink size={12} color={colors.accent} />
              </div>
            </div>

            {/* Actions on hover/select */}
            {selected && (
              <div style={{
                display: 'flex',
                borderTop: `1px solid ${colors.borderPrimary}`,
              }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    loadMetadata(url);
                  }}
                  style={{
                    flex: 1,
                    padding: '10px',
                    background: 'transparent',
                    border: 'none',
                    color: colors.textSecondary,
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}
                >
                  <RefreshCw size={12} />
                  Refresh
                </button>
                <div style={{ width: '1px', background: colors.borderPrimary }} />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowInput(true);
                  }}
                  style={{
                    flex: 1,
                    padding: '10px',
                    background: 'transparent',
                    border: 'none',
                    color: colors.textSecondary,
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}
                >
                  <Link2 size={12} />
                  Change URL
                </button>
              </div>
            )}
          </>
        ) : null}
      </div>
    </div>
  );
}

export default memo(LinkEmbedNode);
