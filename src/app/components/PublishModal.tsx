/**
 * PublishModal Component - GitBook-style Document Publishing
 * Features: URL slug, visibility, tags, cover image
 */

import React, { useState, useCallback, useMemo } from 'react';
import {
  X,
  Globe,
  Lock,
  Link2,
  Eye,
  EyeOff,
  Tag,
  Image,
  Loader2,
  CheckCircle,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  Search,
  Shield,
  ChevronDown,
  ChevronUp,
  Key,
  Share2,
  FileText,
} from 'lucide-react';
import { useResponsive } from '../hooks/useResponsive';
import { useTranslation } from '../stores/i18nStore';

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (options: PublishOptions) => Promise<void>;
  documentTitle: string;
  currentSlug?: string;
  isPublished?: boolean;
  publishedUrl?: string;
  colors: {
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    accent: string;
  };
}

export interface PublishOptions {
  slug: string;
  urlScheme: 'docs' | 'page' | 'post';
  visibility: 'public' | 'unlisted' | 'private';
  tags: string[];
  coverImage?: string;
  description?: string;
  theme: 'default' | 'minimal' | 'docs' | 'blog';
  // SEO settings
  seo?: {
    metaTitle?: string;        // Custom page title for search
    metaDescription?: string;  // Meta description for search
    ogImage?: string;          // Open Graph image URL
    canonicalUrl?: string;     // Canonical URL
    noIndex?: boolean;         // Hide from search engines
  };
  // Password protection
  password?: string;           // Password for protected access
}

// URL path schemes (base config, descriptions added with i18n)
const URL_SCHEMES_BASE = [
  { id: 'docs', prefix: '/docs/', example: 'api-reference' },
  { id: 'page', prefix: '/p/', example: 'my-article' },
  { id: 'post', prefix: '/post/', example: 'welcome-post' },
] as const;

export function PublishModal({
  isOpen,
  onClose,
  onPublish,
  documentTitle,
  currentSlug,
  isPublished = false,
  publishedUrl,
  colors
}: PublishModalProps) {
  // Responsive
  const { isMobile, isTablet } = useResponsive();
  const isCompact = isMobile || isTablet;

  // i18n
  const { t } = useTranslation();

  // Create localized URL_SCHEMES
  const URL_SCHEMES = useMemo(() => [
    { id: 'docs', prefix: '/docs/', desc: t.workspace.publishModal.docStyle, example: 'api-reference' },
    { id: 'page', prefix: '/p/', desc: t.workspace.publishModal.pageStyle, example: 'my-article' },
    { id: 'post', prefix: '/post/', desc: t.workspace.publishModal.postStyle, example: 'welcome-post' },
  ] as const, [t]);

  // Create localized PUBLISH_THEMES
  const PUBLISH_THEMES = useMemo(() => [
    { id: 'default', name: t.workspace.publishModal.standardTheme, desc: t.workspace.publishModal.standardThemeDesc, preview: '📄' },
    { id: 'minimal', name: t.workspace.publishModal.minimalTheme, desc: t.workspace.publishModal.minimalThemeDesc, preview: '✨' },
    { id: 'docs', name: t.workspace.publishModal.docsTheme, desc: t.workspace.publishModal.docsThemeDesc, preview: '📚' },
    { id: 'blog', name: t.workspace.publishModal.blogTheme, desc: t.workspace.publishModal.blogThemeDesc, preview: '📝' },
  ] as const, [t]);

  // Generate initial slug from title
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const [slug, setSlug] = useState(currentSlug || generateSlug(documentTitle));
  const [urlScheme, setUrlScheme] = useState<'docs' | 'page' | 'post'>('docs');
  const [visibility, setVisibility] = useState<'public' | 'unlisted' | 'private'>('public');
  const [theme, setTheme] = useState<'default' | 'minimal' | 'docs' | 'blog'>('default');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // SEO settings state
  const [showSeoSettings, setShowSeoSettings] = useState(false);
  const [seoMetaTitle, setSeoMetaTitle] = useState('');
  const [seoMetaDescription, setSeoMetaDescription] = useState('');
  const [seoOgImage, setSeoOgImage] = useState('');
  const [seoNoIndex, setSeoNoIndex] = useState(false);

  // Password protection state
  const [showPasswordProtection, setShowPasswordProtection] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Computed URL
  const previewUrl = useMemo(() => {
    const baseUrl = window.location.origin;
    const scheme = URL_SCHEMES.find(s => s.id === urlScheme);
    return `${baseUrl}${scheme?.prefix || '/docs/'}${slug}`;
  }, [slug, urlScheme]);

  // Handle slug change
  const handleSlugChange = (value: string) => {
    // Only allow URL-safe characters
    const sanitized = value
      .toLowerCase()
      .replace(/[^\w-]/g, '-')
      .replace(/-+/g, '-');
    setSlug(sanitized);
  };

  // Add tag
  const addTag = useCallback(() => {
    const tag = tagInput.trim().toLowerCase();
    if (tag && !tags.includes(tag) && tags.length < 5) {
      setTags([...tags, tag]);
      setTagInput('');
    }
  }, [tagInput, tags]);

  // Remove tag
  const removeTag = useCallback((tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  }, [tags]);

  // Handle key press for tag input
  const handleTagKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    }
  };

  // Copy URL
  const copyUrl = useCallback(() => {
    navigator.clipboard.writeText(previewUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [previewUrl]);

  // Handle publish
  const handlePublish = async () => {
    if (!slug.trim()) {
      setError('Please enter a URL slug');
      return;
    }

    // Validate password if set
    if (password && password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsPublishing(true);
    setError(null);

    try {
      await onPublish({
        slug,
        urlScheme,
        visibility,
        tags,
        description,
        theme,
        seo: {
          metaTitle: seoMetaTitle || undefined,
          metaDescription: seoMetaDescription || undefined,
          ogImage: seoOgImage || undefined,
          noIndex: seoNoIndex,
        },
        password: password || undefined,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to publish');
    } finally {
      setIsPublishing(false);
    }
  };

  if (!isOpen) return null;

  const inputStyle = {
    width: '100%',
    padding: isCompact ? '12px 14px' : '10px 12px',
    borderRadius: '8px',
    border: `1px solid ${colors.border}`,
    background: colors.background,
    color: colors.text,
    fontSize: isCompact ? '16px' : '13px', // Prevent iOS zoom on focus
    outline: 'none',
    transition: 'border-color 0.15s ease',
  };

  const labelStyle = {
    display: 'block',
    fontSize: isCompact ? '13px' : '12px',
    fontWeight: 600 as const,
    color: colors.text,
    marginBottom: '8px',
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: isMobile ? colors.surface : 'rgba(0, 0, 0, 0.6)',
        display: 'flex',
        alignItems: isMobile ? 'stretch' : 'center',
        justifyContent: 'center',
        zIndex: 10000,
        padding: isMobile ? 0 : '20px',
      }}
      onClick={(e) => e.target === e.currentTarget && !isMobile && onClose()}
    >
      <div
        style={{
          background: colors.surface,
          borderRadius: isMobile ? 0 : '16px',
          width: '100%',
          maxWidth: isMobile ? '100%' : '480px',
          height: isMobile ? '100%' : 'auto',
          maxHeight: isMobile ? '100%' : '90vh',
          overflow: 'hidden',
          boxShadow: isMobile ? 'none' : '0 25px 80px rgba(0, 0, 0, 0.4)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: `1px solid ${colors.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: `linear-gradient(135deg, ${colors.accent}, #A78BFA)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Globe size={18} color="#FFF" />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: colors.text }}>
                {isPublished ? t.workspace.publishModal.updateTitle : t.workspace.publishModal.title}
              </h2>
              <p style={{ margin: 0, fontSize: '12px', color: colors.textSecondary }}>
                {documentTitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: colors.textSecondary,
              padding: '8px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div
          style={{
            padding: isCompact ? '16px' : '24px',
            overflowY: 'auto',
            flex: isMobile ? 1 : 'none',
            maxHeight: isMobile ? 'none' : 'calc(90vh - 180px)',
          }}
        >
          {/* URL Path Type */}
          <div style={{ marginBottom: '16px' }}>
            <label style={labelStyle}>
              <Link2 size={12} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              {t.workspace.publishModal.urlType}
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {URL_SCHEMES.map((scheme) => (
                <button
                  key={scheme.id}
                  onClick={() => setUrlScheme(scheme.id as typeof urlScheme)}
                  style={{
                    flex: 1,
                    padding: isCompact ? '10px 8px' : '10px 12px',
                    background: urlScheme === scheme.id ? `${colors.accent}15` : colors.background,
                    border: `1px solid ${urlScheme === scheme.id ? colors.accent : colors.border}`,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: urlScheme === scheme.id ? colors.accent : colors.text,
                    fontFamily: 'monospace',
                  }}>
                    {scheme.prefix}
                  </div>
                  <div style={{
                    fontSize: '10px',
                    color: colors.textSecondary,
                    marginTop: '2px',
                  }}>
                    {scheme.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* URL Slug */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>
              {t.workspace.publishModal.slug}
            </label>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0',
                background: colors.background,
                border: `1px solid ${colors.border}`,
                borderRadius: '8px',
                overflow: 'hidden',
              }}
            >
              <span
                style={{
                  padding: '10px 12px',
                  fontSize: '12px',
                  color: colors.accent,
                  background: `${colors.accent}10`,
                  borderRight: `1px solid ${colors.border}`,
                  whiteSpace: 'nowrap',
                  fontFamily: 'monospace',
                  fontWeight: 500,
                }}
              >
                {URL_SCHEMES.find(s => s.id === urlScheme)?.prefix || '/docs/'}
              </span>
              <input
                type="text"
                value={slug}
                onChange={(e) => handleSlugChange(e.target.value)}
                placeholder="my-document"
                style={{
                  ...inputStyle,
                  border: 'none',
                  borderRadius: 0,
                  fontFamily: 'monospace',
                }}
              />
              <button
                onClick={copyUrl}
                style={{
                  padding: '10px 12px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: copied ? '#10B981' : colors.textSecondary,
                  display: 'flex',
                  alignItems: 'center',
                }}
                title="Copy link"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
            <p style={{
              fontSize: '11px',
              color: colors.accent,
              marginTop: '8px',
              padding: '8px 10px',
              background: `${colors.accent}08`,
              borderRadius: '6px',
              fontFamily: 'monospace',
            }}>
              {previewUrl}
            </p>
          </div>

          {/* Visibility */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>
              <Eye size={12} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              {t.workspace.publishModal.visibility}
            </label>
            <div style={{ display: 'flex', gap: isCompact ? '6px' : '8px' }}>
              {[
                { value: 'public', label: t.workspace.publishModal.public, icon: Globe, desc: t.workspace.publishModal.publicDesc },
                { value: 'unlisted', label: t.workspace.publishModal.unlisted, icon: Link2, desc: t.workspace.publishModal.unlistedDesc },
                { value: 'private', label: t.workspace.publishModal.private, icon: Lock, desc: t.workspace.publishModal.privateDesc },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setVisibility(option.value as typeof visibility)}
                  style={{
                    flex: 1,
                    padding: isCompact ? '10px 8px' : '12px',
                    background: visibility === option.value ? `${colors.accent}15` : colors.background,
                    border: `1px solid ${visibility === option.value ? colors.accent : colors.border}`,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.15s ease',
                    minHeight: isCompact ? '60px' : 'auto',
                  }}
                >
                  <option.icon
                    size={isCompact ? 18 : 16}
                    style={{
                      color: visibility === option.value ? colors.accent : colors.textSecondary,
                      marginBottom: '4px',
                    }}
                  />
                  <div style={{
                    fontSize: isCompact ? '11px' : '12px',
                    fontWeight: 500,
                    color: visibility === option.value ? colors.accent : colors.text,
                  }}>
                    {option.label}
                  </div>
                  {!isCompact && (
                    <div style={{ fontSize: '10px', color: colors.textSecondary, marginTop: '2px' }}>
                      {option.desc}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Theme/Style */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>
              <Image size={12} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              {t.workspace.publishModal.publishStyle}
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
              {PUBLISH_THEMES.map((themeOption) => (
                <button
                  key={themeOption.id}
                  onClick={() => setTheme(themeOption.id)}
                  style={{
                    padding: '14px 12px',
                    background: theme === themeOption.id ? `${colors.accent}15` : colors.background,
                    border: `1px solid ${theme === themeOption.id ? colors.accent : colors.border}`,
                    borderRadius: '10px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s ease',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                  }}
                >
                  <span style={{ fontSize: '20px' }}>{themeOption.preview}</span>
                  <div>
                    <div style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: theme === themeOption.id ? colors.accent : colors.text,
                    }}>
                      {themeOption.name}
                    </div>
                    <div style={{
                      fontSize: '11px',
                      color: colors.textSecondary,
                      marginTop: '2px',
                    }}>
                      {themeOption.desc}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>
              <Tag size={12} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              {t.workspace.publishModal.tags} <span style={{ fontWeight: 400, color: colors.textSecondary }}>({t.workspace.publishModal.tagsMax})</span>
            </label>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px',
                padding: '8px 10px',
                background: colors.background,
                border: `1px solid ${colors.border}`,
                borderRadius: '8px',
                minHeight: '42px',
              }}
            >
              {tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '4px 8px',
                    background: `${colors.accent}20`,
                    color: colors.accent,
                    borderRadius: '4px',
                    fontSize: '12px',
                  }}
                >
                  {tag}
                  <button
                    onClick={() => removeTag(tag)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      color: colors.accent,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
              {tags.length < 5 && (
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyPress}
                  onBlur={addTag}
                  placeholder={tags.length === 0 ? t.workspace.publishModal.addTags : ''}
                  style={{
                    flex: 1,
                    minWidth: '80px',
                    padding: '4px',
                    border: 'none',
                    background: 'transparent',
                    color: colors.text,
                    fontSize: '12px',
                    outline: 'none',
                  }}
                />
              )}
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>
              <Sparkles size={12} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              {t.workspace.publishModal.description} <span style={{ fontWeight: 400, color: colors.textSecondary }}>({t.workspace.publishModal.optional})</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.workspace.publishModal.brieflyDescribe}
              maxLength={200}
              style={{
                ...inputStyle,
                minHeight: '60px',
                resize: 'vertical',
                fontFamily: 'inherit',
              }}
            />
            <p style={{ fontSize: '11px', color: colors.textSecondary, marginTop: '4px', textAlign: 'right' }}>
              {description.length}/200
            </p>
          </div>

          {/* SEO Settings (Collapsible) */}
          <div style={{ marginBottom: '20px' }}>
            <button
              onClick={() => setShowSeoSettings(!showSeoSettings)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                background: colors.background,
                border: `1px solid ${colors.border}`,
                borderRadius: '8px',
                cursor: 'pointer',
                color: colors.text,
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 500 }}>
                <Search size={14} color={colors.accent} />
                {t.workspace.publishModal.seoSettings}
                <span style={{ fontSize: '11px', color: colors.textSecondary, fontWeight: 400 }}>
                  ({t.workspace.publishModal.optional})
                </span>
              </span>
              {showSeoSettings ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            {showSeoSettings && (
              <div style={{
                padding: '16px',
                background: colors.background,
                border: `1px solid ${colors.border}`,
                borderTop: 'none',
                borderRadius: '0 0 8px 8px',
              }}>
                {/* Meta Title */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ ...labelStyle, fontSize: '11px' }}>
                    {t.workspace.publishModal.metaTitle}
                  </label>
                  <input
                    type="text"
                    value={seoMetaTitle}
                    onChange={(e) => setSeoMetaTitle(e.target.value)}
                    placeholder={documentTitle}
                    maxLength={60}
                    style={inputStyle}
                  />
                  <p style={{ fontSize: '10px', color: colors.textSecondary, marginTop: '4px' }}>
                    {seoMetaTitle.length}/60 · {t.workspace.publishModal.customTitleForSearch}
                  </p>
                </div>

                {/* Meta Description */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ ...labelStyle, fontSize: '11px' }}>
                    {t.workspace.publishModal.metaDescription}
                  </label>
                  <textarea
                    value={seoMetaDescription}
                    onChange={(e) => setSeoMetaDescription(e.target.value)}
                    placeholder={t.workspace.publishModal.brieflyDescribe}
                    maxLength={160}
                    style={{
                      ...inputStyle,
                      minHeight: '48px',
                      resize: 'vertical',
                      fontFamily: 'inherit',
                    }}
                  />
                  <p style={{ fontSize: '10px', color: colors.textSecondary, marginTop: '4px' }}>
                    {seoMetaDescription.length}/160 · {t.workspace.publishModal.summaryForSearchEngines}
                  </p>
                </div>

                {/* OG Image */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ ...labelStyle, fontSize: '11px' }}>
                    <Share2 size={11} style={{ marginRight: '4px' }} />
                    {t.workspace.publishModal.socialShareImage}
                  </label>
                  <input
                    type="url"
                    value={seoOgImage}
                    onChange={(e) => setSeoOgImage(e.target.value)}
                    placeholder="https://example.com/image.png"
                    style={inputStyle}
                  />
                  <p style={{ fontSize: '10px', color: colors.textSecondary, marginTop: '4px' }}>
                    {t.workspace.publishModal.recommended} · {t.workspace.publishModal.shownWhenShared}
                  </p>
                </div>

                {/* No Index Toggle */}
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                  padding: '10px 12px',
                  background: seoNoIndex ? `${colors.accent}10` : 'transparent',
                  border: `1px solid ${seoNoIndex ? colors.accent : colors.border}`,
                  borderRadius: '8px',
                }}>
                  <input
                    type="checkbox"
                    checked={seoNoIndex}
                    onChange={(e) => setSeoNoIndex(e.target.checked)}
                    style={{ accentColor: colors.accent, width: '16px', height: '16px' }}
                  />
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 500, color: colors.text }}>
                      {t.workspace.publishModal.hideFromSearch}
                    </div>
                    <div style={{ fontSize: '10px', color: colors.textSecondary }}>
                      {t.workspace.publishModal.addNoindex}
                    </div>
                  </div>
                </label>
              </div>
            )}
          </div>

          {/* Password Protection (Collapsible) */}
          <div style={{ marginBottom: '20px' }}>
            <button
              onClick={() => setShowPasswordProtection(!showPasswordProtection)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                background: password ? `${colors.accent}10` : colors.background,
                border: `1px solid ${password ? colors.accent : colors.border}`,
                borderRadius: showPasswordProtection ? '8px 8px 0 0' : '8px',
                cursor: 'pointer',
                color: colors.text,
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 500 }}>
                <Shield size={14} color={password ? colors.accent : colors.textSecondary} />
                {t.workspace.publishModal.passwordProtection}
                {password && (
                  <span style={{
                    fontSize: '10px',
                    padding: '2px 6px',
                    background: colors.accent,
                    color: '#FFF',
                    borderRadius: '4px',
                  }}>
                    {t.workspace.publishModal.enabled}
                  </span>
                )}
              </span>
              {showPasswordProtection ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            {showPasswordProtection && (
              <div style={{
                padding: '16px',
                background: colors.background,
                border: `1px solid ${colors.border}`,
                borderTop: 'none',
                borderRadius: '0 0 8px 8px',
              }}>
                <p style={{ fontSize: '11px', color: colors.textSecondary, marginBottom: '12px' }}>
                  {t.workspace.publishModal.requirePassword}
                </p>

                {/* Password Input */}
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ ...labelStyle, fontSize: '11px' }}>
                    <Key size={11} style={{ marginRight: '4px' }} />
                    {t.workspace.publishModal.password}
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t.workspace.publishModal.enterPassword}
                      style={{ ...inputStyle, paddingRight: '40px' }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: 'absolute',
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: colors.textSecondary,
                        padding: '4px',
                      }}
                    >
                      {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password Input */}
                <div>
                  <label style={{ ...labelStyle, fontSize: '11px' }}>
                    {t.workspace.publishModal.confirmPassword}
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={t.workspace.publishModal.confirmPassword}
                    style={{
                      ...inputStyle,
                      borderColor: confirmPassword && password !== confirmPassword ? '#EF4444' : colors.border,
                    }}
                  />
                  {confirmPassword && password !== confirmPassword && (
                    <p style={{ fontSize: '11px', color: '#EF4444', marginTop: '4px' }}>
                      {t.workspace.publishModal.passwordsDoNotMatch}
                    </p>
                  )}
                </div>

                {/* Clear Password */}
                {password && (
                  <button
                    onClick={() => {
                      setPassword('');
                      setConfirmPassword('');
                    }}
                    style={{
                      marginTop: '12px',
                      padding: '8px 12px',
                      background: 'transparent',
                      border: `1px solid ${colors.border}`,
                      borderRadius: '6px',
                      cursor: 'pointer',
                      color: colors.textSecondary,
                      fontSize: '12px',
                      width: '100%',
                    }}
                  >
                    {t.workspace.publishModal.removePasswordProtection}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Error */}
          {error && (
            <div
              style={{
                padding: '12px',
                background: 'rgba(239, 68, 68, 0.1)',
                borderRadius: '8px',
                color: '#EF4444',
                fontSize: '13px',
                marginBottom: '16px',
              }}
            >
              {error}
            </div>
          )}

          {/* Published URL (if already published) */}
          {isPublished && publishedUrl && (
            <div
              style={{
                padding: '12px',
                background: 'rgba(16, 185, 129, 0.1)',
                borderRadius: '8px',
                marginBottom: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={14} style={{ color: '#10B981' }} />
                <span style={{ fontSize: '12px', color: '#10B981', fontWeight: 500 }}>
                  {t.workspace.publishModal.published}
                </span>
              </div>
              <a
                href={publishedUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                  color: colors.accent,
                  marginTop: '6px',
                  textDecoration: 'none',
                }}
              >
                {publishedUrl}
                <ExternalLink size={12} />
              </a>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: isCompact ? '16px' : '16px 24px',
            paddingBottom: isMobile ? 'calc(16px + env(safe-area-inset-bottom))' : '16px',
            borderTop: `1px solid ${colors.border}`,
            display: 'flex',
            gap: '12px',
            justifyContent: isMobile ? 'stretch' : 'flex-end',
            flexDirection: isMobile ? 'column-reverse' : 'row',
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: isCompact ? '14px 20px' : '10px 20px',
              background: 'transparent',
              border: `1px solid ${colors.border}`,
              borderRadius: '8px',
              cursor: 'pointer',
              color: colors.text,
              fontSize: isCompact ? '15px' : '13px',
              fontWeight: 500,
              width: isMobile ? '100%' : 'auto',
            }}
          >
            {t.workspace.publishModal.cancel}
          </button>
          <button
            onClick={handlePublish}
            disabled={isPublishing || !slug.trim()}
            style={{
              padding: isCompact ? '14px 24px' : '10px 24px',
              background: isPublishing ? colors.textSecondary : colors.accent,
              border: 'none',
              borderRadius: '8px',
              cursor: isPublishing ? 'not-allowed' : 'pointer',
              color: '#FFF',
              fontSize: isCompact ? '15px' : '13px',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              opacity: !slug.trim() ? 0.5 : 1,
              width: isMobile ? '100%' : 'auto',
            }}
          >
            {isPublishing ? (
              <>
                <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />
                {t.workspace.publishModal.publishing}
              </>
            ) : (
              <>
                <Globe size={14} />
                {isPublished ? t.workspace.publishModal.update : t.workspace.publishModal.publishNow}
              </>
            )}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default PublishModal;
