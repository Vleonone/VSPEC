import { useState } from 'react';
import { Globe, Lock, Link2, X, Check, Eye, Share2, Copy, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface PublishPanelProps {
  documentId: string;
  currentTitle?: string;
  currentSlug?: string;
  currentVisibility?: 'private' | 'unlisted' | 'public';
  onClose: () => void;
  onPublish: (data: PublishData) => void;
}

interface PublishData {
  title: string;
  slug: string;
  visibility: 'private' | 'unlisted' | 'public';
  description?: string;
  tags?: string[];
}

export default function PublishPanel({
  documentId,
  currentTitle = '',
  currentSlug = '',
  currentVisibility = 'private',
  onClose,
  onPublish
}: PublishPanelProps) {
  const [visibility, setVisibility] = useState<'private' | 'unlisted' | 'public'>(currentVisibility);
  const [title, setTitle] = useState(currentTitle);
  const [slug, setSlug] = useState(currentSlug || generateSlug(currentTitle));
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const username = 'alice'; // Get from current user
  const publicUrl = `https://vspec.app/@${username}/${slug}`;

  function generateSlug(text: string): string {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!currentSlug) {
      setSlug(generateSlug(value));
    }
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePublish = () => {
    onPublish({
      title,
      slug,
      visibility,
      description,
      tags
    });
  };

  const visibilityOptions = [
    {
      value: 'private' as const,
      icon: Lock,
      label: 'Private',
      description: 'Only you can see this document',
      color: 'var(--text-muted)'
    },
    {
      value: 'unlisted' as const,
      icon: Link2,
      label: 'Unlisted',
      description: 'Anyone with the link can view',
      color: '#FFAA00'
    },
    {
      value: 'public' as const,
      icon: Globe,
      label: 'Public',
      description: 'Visible in Vspec Gallery',
      color: '#7C85ED'
    }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(8px)'
      }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl mx-4"
        style={{
          background: 'var(--color-surface)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.16)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between p-6 border-b"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <h2 style={{
            fontSize: '24px',
            fontWeight: 700,
            color: 'var(--color-text-primary)'
          }}>
            Publish Document
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg transition-colors"
            style={{
              background: 'var(--color-bg-subtle)',
              color: 'var(--color-text-secondary)'
            }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Visibility Options */}
          <div>
            <label style={{
              display: 'block',
              fontSize: 'var(--font-functional-size)',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--spacing-sm)'
            }}>
              Visibility
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {visibilityOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = visibility === option.value;
                
                return (
                  <button
                    key={option.value}
                    onClick={() => setVisibility(option.value)}
                    className="p-4 rounded-xl text-left transition-all duration-300"
                    style={{
                      background: isSelected ? 'var(--color-bg-subtle)' : 'transparent',
                      border: `2px solid ${isSelected ? option.color : 'var(--color-border)'}`,
                      boxShadow: isSelected ? `0 4px 16px ${option.color}20` : 'none'
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <Icon
                        className="w-5 h-5 flex-shrink-0 mt-0.5"
                        style={{ color: option.color }}
                      />
                      <div className="flex-1">
                        <div style={{
                          fontSize: 'var(--font-functional-size)',
                          fontWeight: 600,
                          color: 'var(--color-text-primary)',
                          marginBottom: '4px'
                        }}>
                          {option.label}
                        </div>
                        <div style={{
                          fontSize: 'var(--text-xs)',
                          color: 'var(--color-text-secondary)',
                          lineHeight: '1.4'
                        }}>
                          {option.description}
                        </div>
                      </div>
                      {isSelected && (
                        <Check className="w-5 h-5 flex-shrink-0" style={{ color: option.color }} />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title */}
          <div>
            <label style={{
              display: 'block',
              fontSize: 'var(--font-functional-size)',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--spacing-sm)'
            }}>
              Title
            </label>
            <Input
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g., Deep Learning Research Paper"
              style={{
                fontSize: 'var(--font-functional-size)'
              }}
            />
          </div>

          {/* URL Slug */}
          {visibility !== 'private' && (
            <div>
              <label style={{
                display: 'block',
                fontSize: 'var(--font-functional-size)',
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                marginBottom: 'var(--spacing-sm)'
              }}>
                Public URL
              </label>
              <div className="flex items-center gap-2">
                <div
                  className="flex-1 flex items-center gap-2 px-4 py-3 rounded-lg"
                  style={{
                    background: 'var(--color-bg-subtle)',
                    border: '1px solid var(--color-border)'
                  }}
                >
                  <span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                    vspec.app/@{username}/
                  </span>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(generateSlug(e.target.value))}
                    className="flex-1 bg-transparent outline-none"
                    style={{
                      color: 'var(--color-text-primary)',
                      fontSize: 'var(--text-sm)'
                    }}
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyUrl}
                  style={{
                    background: copied ? 'var(--color-primary)' : 'transparent',
                    borderColor: copied ? 'var(--color-primary)' : 'var(--color-border)',
                    color: copied ? '#FFFFFF' : 'var(--color-text-primary)'
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              {visibility === 'public' && (
                <div className="flex items-center gap-2 mt-2">
                  <Eye className="w-4 h-4" style={{ color: 'var(--color-text-muted)' }} />
                  <span style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-text-muted)'
                  }}>
                    This document will appear in Vspec Gallery and your public profile
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Description (for public docs) */}
          {visibility === 'public' && (
            <div>
              <label style={{
                display: 'block',
                fontSize: 'var(--font-functional-size)',
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                marginBottom: 'var(--spacing-sm)'
              }}>
                Description (Optional)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief summary of your document..."
                rows={3}
                className="w-full px-4 py-3 rounded-lg resize-none"
                style={{
                  background: 'var(--color-bg-subtle)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text-primary)',
                  fontSize: 'var(--font-functional-size)',
                  outline: 'none'
                }}
              />
            </div>
          )}

          {/* Gallery Preview (if public) */}
          {visibility === 'public' && (
            <div
              className="p-4 rounded-lg"
              style={{
                background: 'var(--color-bg-subtle)',
                border: '1px solid var(--color-border)'
              }}
            >
              <div className="flex items-start gap-3 mb-3">
                <Share2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: 'var(--color-primary)' }} />
                <div>
                  <div style={{
                    fontSize: 'var(--font-functional-size)',
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    marginBottom: '4px'
                  }}>
                    Your document will be discoverable
                  </div>
                  <div style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-text-secondary)',
                    lineHeight: '1.5'
                  }}>
                    Public documents appear in Vspec Gallery where anyone can discover,
                    read, and comment on your work.
                  </div>
                </div>
              </div>
              <a
                href="/explore"
                target="_blank"
                className="inline-flex items-center gap-2 text-sm transition-colors"
                style={{
                  color: 'var(--color-primary)',
                  fontWeight: 500
                }}
              >
                Preview Gallery
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between p-6 border-t"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <Button
            variant="ghost"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            onClick={handlePublish}
            disabled={!title || !slug}
            style={{
              background: 'var(--color-primary)',
              borderColor: 'var(--color-primary)',
              opacity: (!title || !slug) ? 0.5 : 1
            }}
          >
            <Globe className="w-4 h-4 mr-2" />
            {visibility === 'private' ? 'Save as Private' : 'Publish Document'}
          </Button>
        </div>
      </div>
    </div>
  );
}