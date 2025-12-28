/**
 * NewWorkspace Page - Obsidian-style Document Workspace
 * Integrated file tree, editor, and AI panel workspace
 */

import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import WorkspaceLayout from '../components/workspace/WorkspaceLayout';
import { FileTree } from '../components/workspace/FileTree';
import AIPanel from '../components/workspace/AIPanel';
import WorkspaceTour from '../components/workspace/WorkspaceTour';
import IndustryTemplateSelector from '../components/IndustryTemplateSelector';
import { RichTextEditor, markdownToHtml, htmlToMarkdown } from '../components/workspace/RichTextEditor';
import DocumentStructurePanel from '../components/workspace/DocumentStructurePanel';
import { useDocumentStore } from '../stores/documentStore';
import { useWorkspaceStore } from '../stores/workspaceStore';
import useSubscription from '../hooks/useSubscription';
import { supabase } from '../../lib/supabase';
import {
  FileText,
  X,
  Plus,
  Save,
  Eye,
  Edit3,
  Download,
  ChevronDown,
  FileType,
  FileText as FileWord,
  Sparkles,
  Zap,
  FileSearch,
  Mic,
  Workflow,
  Users,
  Globe,
  Network,
  Layout,
  FileStack,
  CheckCircle,
  Loader2,
  Lock,
  ShieldAlert,
  Sun,
  Moon,
  Palette,
  Command,
  Search,
  Settings,
  Keyboard,
  Upload,
  LogOut,
  Home,
  GitBranch,
  PanelRightClose,
  PanelRightOpen,
  Layers
} from 'lucide-react';

// Theme colors matching WorkspaceLayout
const THEME_COLORS = {
  light: {
    bg: '#FAFAFA',
    sidebar: '#F5F5F5',
    surface: '#FFFFFF',
    border: '#E5E5E5',
    borderHover: '#D0D0D0',
    text: '#1A1A1A',
    textSecondary: '#6B7280',
    textMuted: '#9CA3AF',
    accent: '#7C85ED',
    accentBg: 'rgba(124, 133, 237, 0.1)',
  },
  dark: {
    bg: '#0D1117',
    sidebar: '#161B22',
    surface: '#21262D',
    border: '#30363D',
    borderHover: '#484F58',
    text: '#E6EDF3',
    textSecondary: '#8B949E',
    textMuted: '#6E7681',
    accent: '#7C85ED',
    accentBg: 'rgba(124, 133, 237, 0.15)',
  },
  sepia: {
    bg: '#F4ECD8',
    sidebar: '#EDE3D1',
    surface: '#FBF6EA',
    border: '#D7CCC8',
    borderHover: '#BCAAA4',
    text: '#3E2723',
    textSecondary: '#6D4C41',
    textMuted: '#8D6E63',
    accent: '#8B7355',
    accentBg: 'rgba(139, 115, 85, 0.1)',
  },
};

export default function NewWorkspace() {
  const { effectiveTheme, openTabs, activeTabId, closeTabSimple, setActiveTabSimple, openDocumentTab } = useWorkspaceStore();
  const { documents, activeDocId, setActiveDocument, initializeDefaultDocuments } = useDocumentStore();

  // Initialize default documents for new users
  useEffect(() => {
    initializeDefaultDocuments();
  }, [initializeDefaultDocuments]);

  // Onboarding state - check if user has seen the onboarding
  const [showOnboarding, setShowOnboarding] = useState(() => {
    const hasSeenOnboarding = localStorage.getItem('vspec-onboarding-completed');
    return !hasSeenOnboarding;
  });

  const handleOnboardingComplete = useCallback(() => {
    localStorage.setItem('vspec-onboarding-completed', 'true');
    setShowOnboarding(false);
  }, []);

  const handleOnboardingClose = useCallback(() => {
    localStorage.setItem('vspec-onboarding-completed', 'true');
    setShowOnboarding(false);
  }, []);

  // Convert workspace theme to match our color keys
  const themeKey = effectiveTheme === 'soft-dark' ? 'dark' : effectiveTheme;
  const colors = THEME_COLORS[themeKey as keyof typeof THEME_COLORS] || THEME_COLORS.light;

  // Simplified color object for components
  const componentColors = {
    background: colors.bg,
    surface: colors.surface,
    text: colors.text,
    textSecondary: colors.textSecondary,
    border: colors.border,
    accent: colors.accent,
  };

  // Get current active document
  const activeDoc = useMemo(() =>
    documents.find(d => d.id === activeDocId),
    [documents, activeDocId]
  );

  const handleFileSelect = useCallback((docId: string) => {
    const doc = documents.find(d => d.id === docId);
    setActiveDocument(docId);
    if (doc) {
      openDocumentTab(docId, doc.title);
    }
  }, [setActiveDocument, documents, openDocumentTab]);

  // Left file tree
  const leftSidebar = (
    <FileTree colors={componentColors} onFileSelect={handleFileSelect} />
  );

  // Main editor area
  const mainContent = (
    <EditorArea
      colors={colors}
      activeDoc={activeDoc}
      openTabs={openTabs}
      activeTabId={activeTabId}
      closeTab={closeTabSimple}
      setActiveTab={setActiveTabSimple}
    />
  );

  // Right AI panel
  const rightPanel = (
    <AIPanel colors={componentColors} />
  );

  // Bottom status bar
  const statusBar = (
    <StatusBar colors={colors} activeDoc={activeDoc} />
  );

  return (
    <DndProvider backend={HTML5Backend}>
      <WorkspaceLayout
        leftSidebar={leftSidebar}
        mainContent={mainContent}
        rightPanel={rightPanel}
        statusBar={statusBar}
      />

      {/* Workspace Tour for new users */}
      <WorkspaceTour
        isOpen={showOnboarding}
        onClose={handleOnboardingClose}
        onComplete={handleOnboardingComplete}
      />
    </DndProvider>
  );
}

// Editor area component
function EditorArea({ colors, activeDoc, openTabs, activeTabId, closeTab, setActiveTab }: {
  colors: typeof THEME_COLORS.light;
  activeDoc: any;
  openTabs: Array<{ id: string; docId: string; title: string; isModified: boolean }>;
  activeTabId: string | null;
  closeTab: (tabId: string) => void;
  setActiveTab: (tabId: string) => void;
}) {
  const { documents, addDocument, updateDocument, unlockDocument, isDocumentUnlockedInSession } = useDocumentStore();
  const { openDocumentTab, theme, setTheme } = useWorkspaceStore();
  const { isPro } = useSubscription();

  // Convert stored markdown to HTML for the editor
  const [htmlContent, setHtmlContent] = useState(() =>
    markdownToHtml(activeDoc?.content || '')
  );
  const [editorMode, setEditorMode] = useState<'edit' | 'preview'>('edit');
  const [showAIToolsMenu, setShowAIToolsMenu] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved');
  const [publishStatus, setPublishStatus] = useState<'idle' | 'publishing' | 'published'>('idle');
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [showKeyboardHelp, setShowKeyboardHelp] = useState(false);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [commandSearch, setCommandSearch] = useState('');
  const commandInputRef = useRef<HTMLInputElement>(null);
  const [showStructureView, setShowStructureView] = useState(false);
  const [structureViewExpanded, setStructureViewExpanded] = useState(false);

  // Get current markdown content for structure view
  const currentMarkdownContent = useMemo(() => {
    return htmlToMarkdown(htmlContent);
  }, [htmlContent]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMod = e.metaKey || e.ctrlKey;

      // Cmd/Ctrl + S = Save
      if (isMod && e.key === 's') {
        e.preventDefault();
        if (activeDoc) {
          setSaveStatus('saving');
          const markdownContent = htmlToMarkdown(htmlContent);
          updateDocument(activeDoc.id, { content: markdownContent });
          setTimeout(() => setSaveStatus('saved'), 500);
        }
      }

      // Cmd/Ctrl + N = New document
      if (isMod && e.key === 'n') {
        e.preventDefault();
        const newDoc = addDocument({ title: 'Untitled Document' });
        openDocumentTab(newDoc.id, newDoc.title);
      }

      // Cmd/Ctrl + Shift + T = Open template selector
      if (isMod && e.shiftKey && e.key === 't') {
        e.preventDefault();
        setShowTemplateSelector(true);
      }

      // Cmd/Ctrl + E = Toggle export menu
      if (isMod && e.key === 'e') {
        e.preventDefault();
        setShowExportMenu(!showExportMenu);
      }

      // Cmd/Ctrl + P = Publish
      if (isMod && e.key === 'p' && !e.shiftKey) {
        e.preventDefault();
        if (activeDoc) setShowPublishModal(true);
      }

      // Escape = Close modals
      if (e.key === 'Escape') {
        setShowTemplateSelector(false);
        setShowPublishModal(false);
        setShowExportMenu(false);
        setShowAIToolsMenu(false);
        setShowKeyboardHelp(false);
        setShowCommandPalette(false);
      }

      // Cmd/Ctrl + / = Show keyboard shortcuts
      if (isMod && e.key === '/') {
        e.preventDefault();
        setShowKeyboardHelp(!showKeyboardHelp);
      }

      // Cmd/Ctrl + K = Command palette
      if (isMod && e.key === 'k') {
        e.preventDefault();
        setShowCommandPalette(true);
        setCommandSearch('');
        setTimeout(() => commandInputRef.current?.focus(), 100);
      }

      // Cmd/Ctrl + G = Toggle structure view
      if (isMod && e.key === 'g') {
        e.preventDefault();
        setShowStructureView(!showStructureView);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, htmlContent, updateDocument, addDocument, openDocumentTab, showExportMenu, showKeyboardHelp, showStructureView]);

  // Update HTML content when active document changes
  useEffect(() => {
    if (activeDoc?.content) {
      setHtmlContent(markdownToHtml(activeDoc.content));
    } else {
      setHtmlContent('<p></p>');
    }
  }, [activeDoc?.id]);

  // Lock state for password entry
  const [unlockPassword, setUnlockPassword] = useState('');
  const [unlockError, setUnlockError] = useState('');

  // Check if document is locked and not unlocked in session
  const isLocked = activeDoc?.isLocked && !isDocumentUnlockedInSession(activeDoc?.id);

  // Handle unlock attempt
  const handleUnlock = useCallback(() => {
    if (!activeDoc) return;
    const success = unlockDocument(activeDoc.id, unlockPassword);
    if (success) {
      setUnlockPassword('');
      setUnlockError('');
    } else {
      setUnlockError('Incorrect password. Please try again.');
    }
  }, [activeDoc, unlockPassword, unlockDocument]);

  // Create new document handler
  const handleCreateNewDocument = useCallback(() => {
    const newDoc = addDocument({ title: 'Untitled Document' });
    openDocumentTab(newDoc.id, newDoc.title);
  }, [addDocument, openDocumentTab]);

  // Create document from template
  const handleCreateFromTemplate = useCallback((template: { name: string; structure: { title: string; children?: string[] }[] }) => {
    // Generate markdown content from template structure
    let content = `# ${template.name}\n\n`;
    template.structure.forEach(section => {
      content += `## ${section.title}\n\n`;
      if (section.children) {
        section.children.forEach(child => {
          content += `### ${child}\n\n`;
          content += `_Add content for ${child} here..._\n\n`;
        });
      }
    });

    const newDoc = addDocument({
      title: template.name,
      content: content,
      tags: ['Template', template.name]
    });
    openDocumentTab(newDoc.id, newDoc.title);
    setShowTemplateSelector(false);
  }, [addDocument, openDocumentTab]);

  // Save document handler - converts HTML to markdown for storage
  const handleSave = useCallback(() => {
    if (!activeDoc) return;
    setSaveStatus('saving');
    const markdownContent = htmlToMarkdown(htmlContent);
    updateDocument(activeDoc.id, { content: markdownContent });
    setTimeout(() => setSaveStatus('saved'), 500);
  }, [activeDoc, htmlContent, updateDocument]);

  // Auto-save functionality - triggers when content changes
  useEffect(() => {
    if (!activeDoc) return;

    const currentMarkdown = htmlToMarkdown(htmlContent);
    if (currentMarkdown === activeDoc.content) return;

    setSaveStatus('unsaved');

    // Clear previous timer
    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    // Set new auto-save timer (3 seconds delay)
    autoSaveTimerRef.current = setTimeout(() => {
      if (activeDoc) {
        setSaveStatus('saving');
        updateDocument(activeDoc.id, { content: currentMarkdown });
        setTimeout(() => setSaveStatus('saved'), 500);
      }
    }, 3000);

    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [activeDoc, htmlContent, updateDocument]);

  // Publish handler
  const handlePublish = useCallback(() => {
    if (!activeDoc) return;
    setShowPublishModal(true);
  }, [activeDoc]);

  // Toast state for publish feedback
  const [publishToast, setPublishToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Confirm publish - saves document to database
  const confirmPublish = useCallback(async () => {
    if (!activeDoc) return;
    setPublishStatus('publishing');
    setPublishToast(null);

    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();

      // Save document content to store first (ensures local persistence)
      const markdownContent = htmlToMarkdown(htmlContent);
      updateDocument(activeDoc.id, {
        content: markdownContent,
        isPublished: true,
        publishedAt: new Date().toISOString()
      });

      // If user is authenticated, also save to Supabase
      if (user) {
        // Generate a URL-friendly slug from the title
        const slug = activeDoc.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') || 'untitled';

        const { error } = await supabase
          .from('documents')
          .upsert({
            id: activeDoc.id,
            title: activeDoc.title,
            slug: slug,
            content: markdownContent,
            user_id: user.id,
            visibility: 'public',
            published_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }, { onConflict: 'id' });

        if (error) {
          console.warn('Cloud save failed:', error.message);
          setPublishToast({
            message: `Document saved locally. Cloud sync failed: ${error.message}`,
            type: 'error'
          });
          setPublishStatus('idle');
          setShowPublishModal(false);
          setTimeout(() => setPublishToast(null), 5000);
          return;
        }

        // Success - published to cloud
        setPublishToast({
          message: '🎉 Document published successfully!',
          type: 'success'
        });
      } else {
        // No user - only local save
        setPublishToast({
          message: 'Document saved locally. Log in to publish to the cloud.',
          type: 'success'
        });
      }

      setPublishStatus('published');
      setShowPublishModal(false);
      setTimeout(() => {
        setPublishStatus('idle');
        setPublishToast(null);
      }, 3000);
    } catch (error) {
      console.error('Publish error:', error);
      setPublishToast({
        message: `Publish failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        type: 'error'
      });
      setPublishStatus('idle');
      setShowPublishModal(false);
      setTimeout(() => setPublishToast(null), 5000);
    }
  }, [activeDoc, htmlContent, updateDocument]);

  // Handle export functionality for different formats
  const handleExportMarkdown = useCallback(() => {
    if (!activeDoc) return;
    const markdownContent = htmlToMarkdown(htmlContent);
    const blob = new Blob([markdownContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeDoc.title || 'document'}.md`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  }, [activeDoc, htmlContent]);

  const handleExportWord = useCallback(() => {
    if (!activeDoc) return;

    const wordDoc = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"><title>${activeDoc.title}</title></head>
      <body style="font-family: Arial, sans-serif; font-size: 12pt; line-height: 1.6;">
        <h1>${activeDoc.title}</h1>
        ${htmlContent}
      </body>
      </html>
    `;

    const blob = new Blob([wordDoc], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeDoc.title || 'document'}.doc`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  }, [activeDoc, htmlContent]);

  const handleExportPDF = useCallback(() => {
    if (!activeDoc) return;

    // Open new window for printing
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>${activeDoc.title}</title>
          <style>
            body { font-family: Arial, sans-serif; font-size: 12pt; line-height: 1.6; padding: 40px; max-width: 800px; margin: 0 auto; }
            h1 { font-size: 24pt; margin-bottom: 20px; }
            h2 { font-size: 18pt; margin-top: 24px; }
            h3 { font-size: 14pt; margin-top: 20px; }
            code { background: #f4f4f4; padding: 2px 6px; border-radius: 4px; }
            img { max-width: 100%; height: auto; }
            blockquote { border-left: 3px solid #7C85ED; padding-left: 1em; color: #666; font-style: italic; }
            @media print { body { padding: 0; } }
          </style>
        </head>
        <body>
          <h1>${activeDoc.title}</h1>
          ${htmlContent}
        </body>
        </html>
      `);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
    setShowExportMenu(false);
  }, [activeDoc, htmlContent]);

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: colors.bg,
    }}>
      {/* Tab bar */}
      <div
        data-tour="tab-bar"
        style={{
          display: 'flex',
          alignItems: 'center',
          background: colors.sidebar,
          borderBottom: `1px solid ${colors.border}`,
          minHeight: '40px',
          padding: '0 8px',
          gap: '2px',
          overflowX: 'auto',
        }}
      >
        {openTabs && openTabs.map(tab => {
          const doc = documents.find(d => d.id === tab.docId);
          const isActive = tab.id === activeTabId;

          return (
            <div
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                background: isActive ? colors.surface : 'transparent',
                borderRadius: '6px 6px 0 0',
                borderBottom: isActive ? `2px solid ${colors.accent}` : '2px solid transparent',
                cursor: 'pointer',
                fontSize: '13px',
                color: isActive ? colors.text : colors.textSecondary,
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease',
              }}
            >
              <FileText size={14} />
              <span>{doc?.title || tab.title}</span>
              {tab.isModified && (
                <span style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: colors.accent
                }} />
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  closeTab(tab.id);
                }}
                style={{
                  padding: '2px',
                  background: 'transparent',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  color: colors.textMuted,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${colors.text}10`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <X size={12} />
              </button>
            </div>
          );
        })}

        {/* New tab button */}
        <button
          onClick={handleCreateNewDocument}
          title="Create New Document"
          style={{
            padding: '6px',
            background: 'transparent',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            color: colors.textMuted,
            display: 'flex',
            alignItems: 'center',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = colors.accentBg;
            e.currentTarget.style.color = colors.accent;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = colors.textMuted;
          }}
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Action Bar - Templates, Canvas, AI Tools, Save/Publish */}
      {activeDoc && (
        <div
          data-tour="toolbar"
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '8px 16px',
            background: colors.surface,
            borderBottom: `1px solid ${colors.border}`,
            gap: '8px',
            flexWrap: 'wrap',
          }}
        >

          {/* Quick access buttons */}
          <div data-tour="quick-access" style={{ display: 'flex', gap: '4px' }}>
            <Link
              to="/templates"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 10px',
                background: 'transparent',
                color: colors.textSecondary,
                border: `1px solid ${colors.border}`,
                borderRadius: '6px',
                textDecoration: 'none',
                fontSize: '12px',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors.accent;
                e.currentTarget.style.color = colors.accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = colors.border;
                e.currentTarget.style.color = colors.textSecondary;
              }}
            >
              <FileStack size={14} />
              Templates
            </Link>

            <Link
              to="/canvas"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 10px',
                background: 'transparent',
                color: colors.textSecondary,
                border: `1px solid ${colors.border}`,
                borderRadius: '6px',
                textDecoration: 'none',
                fontSize: '12px',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors.accent;
                e.currentTarget.style.color = colors.accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = colors.border;
                e.currentTarget.style.color = colors.textSecondary;
              }}
            >
              <Layout size={14} />
              Canvas
            </Link>
          </div>

          {/* AI Tools dropdown */}
          <div data-tour="ai-tools" style={{ position: 'relative', marginLeft: '8px', marginRight: '8px' }}>
            <button
              onClick={() => setShowAIToolsMenu(!showAIToolsMenu)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                background: showAIToolsMenu ? colors.accentBg : 'transparent',
                color: showAIToolsMenu ? colors.accent : colors.textSecondary,
                border: `1px solid ${showAIToolsMenu ? colors.accent : colors.border}`,
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 500,
              }}
            >
              <Sparkles size={14} />
              AI Tools
            </button>

            {showAIToolsMenu && (
              <div style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '4px',
                background: colors.surface,
                border: `1px solid ${colors.border}`,
                borderRadius: '8px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
                zIndex: 9999,
                minWidth: '220px',
                overflow: 'hidden',
              }}>
                <Link
                  to="/ai-processor"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 14px',
                    color: colors.text,
                    textDecoration: 'none',
                    fontSize: '13px',
                    transition: 'background 0.15s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = colors.accentBg}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <Zap size={16} color={colors.accent} />
                  AI Document Processor
                </Link>
                <Link
                  to="/structure-graph"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 14px',
                    color: colors.text,
                    textDecoration: 'none',
                    fontSize: '13px',
                    transition: 'background 0.15s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = colors.accentBg}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <Network size={16} color={colors.accent} />
                  Structure Graph
                </Link>
                <Link
                  to="/templates"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 14px',
                    color: colors.text,
                    textDecoration: 'none',
                    fontSize: '13px',
                    transition: 'background 0.15s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = colors.accentBg}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <FileSearch size={16} color={colors.accent} />
                  Template Marketplace
                </Link>
                <div style={{ height: '1px', background: colors.border, margin: '4px 0' }} />
                <div style={{
                  padding: '8px 14px',
                  fontSize: '11px',
                  color: colors.textSecondary,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}>
                  Coming Soon
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  color: colors.textSecondary,
                  fontSize: '13px',
                  opacity: 0.6,
                }}>
                  <Mic size={16} />
                  Brand Voice Customizer
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  color: colors.textSecondary,
                  fontSize: '13px',
                  opacity: 0.6,
                }}>
                  <Workflow size={16} />
                  AI Workflow Builder
                </div>
              </div>
            )}
          </div>

          {/* Mode toggle */}
          <div style={{ display: 'flex', gap: '4px', marginRight: '8px' }}>
            <button
              onClick={() => setEditorMode('edit')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 10px',
                background: editorMode === 'edit' ? colors.accent : 'transparent',
                color: editorMode === 'edit' ? '#fff' : colors.textSecondary,
                border: `1px solid ${editorMode === 'edit' ? colors.accent : colors.border}`,
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 500,
              }}
            >
              <Edit3 size={14} />
              Edit
            </button>
            <button
              onClick={() => setEditorMode('preview')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 10px',
                background: editorMode === 'preview' ? colors.accent : 'transparent',
                color: editorMode === 'preview' ? '#fff' : colors.textSecondary,
                border: `1px solid ${editorMode === 'preview' ? colors.accent : colors.border}`,
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 500,
              }}
            >
              <Eye size={14} />
              Preview
            </button>
          </div>

          {/* Structure View Toggle */}
          <button
            onClick={() => setShowStructureView(!showStructureView)}
            title="Toggle Structure View (⌘G)"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '6px 10px',
              background: showStructureView ? `${colors.accent}15` : 'transparent',
              color: showStructureView ? colors.accent : colors.textSecondary,
              border: `1px solid ${showStructureView ? colors.accent : colors.border}`,
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 500,
              marginRight: '8px',
              transition: 'all 0.15s ease',
            }}
          >
            <GitBranch size={14} />
            Structure
            {showStructureView ? <PanelRightClose size={12} /> : <PanelRightOpen size={12} />}
          </button>

          {/* Export dropdown */}
          <div style={{ position: 'relative', marginRight: '4px' }}>
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 10px',
                background: showExportMenu ? `${colors.accent}10` : 'transparent',
                color: showExportMenu ? colors.accent : colors.textSecondary,
                border: `1px solid ${showExportMenu ? colors.accent : colors.border}`,
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '12px',
              }}
            >
              <Download size={14} />
              Export
              <ChevronDown size={12} style={{
                transform: showExportMenu ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease'
              }} />
            </button>

            {/* Export menu dropdown */}
            {showExportMenu && (
              <>
                <div
                  onClick={() => setShowExportMenu(false)}
                  style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 99
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '4px',
                  background: colors.surface,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '8px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                  padding: '4px',
                  minWidth: '180px',
                  zIndex: 100
                }}>
                  <button
                    onClick={handleExportMarkdown}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      background: 'transparent',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: colors.text,
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = `${colors.text}08`}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <FileType size={16} color={colors.textSecondary} />
                    Markdown (.md)
                  </button>
                  <button
                    onClick={handleExportWord}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      background: 'transparent',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: colors.text,
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = `${colors.text}08`}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <FileWord size={16} color="#2B579A" />
                    Word Document (.doc)
                  </button>
                  <button
                    onClick={handleExportPDF}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      background: 'transparent',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: colors.text,
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = `${colors.text}08`}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <Download size={16} color="#E74C3C" />
                    PDF (Print to PDF)
                  </button>
                </div>
              </>
            )}
          </div>

          <Link
            to="/collaboration"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '6px 10px',
              background: 'transparent',
              color: colors.textSecondary,
              border: `1px solid ${colors.border}`,
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '12px',
              marginRight: '4px',
            }}
          >
            <Users size={14} />
            Team
          </Link>

          {/* Theme selector dropdown */}
          <div style={{ position: 'relative', marginRight: '4px' }}>
            <button
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              title="Change theme"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 10px',
                background: showThemeMenu ? `${colors.accent}10` : 'transparent',
                color: showThemeMenu ? colors.accent : colors.textSecondary,
                border: `1px solid ${showThemeMenu ? colors.accent : colors.border}`,
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '12px',
              }}
            >
              {theme === 'light' && <Sun size={14} />}
              {theme === 'dark' && <Moon size={14} />}
              {theme === 'sepia' && <Palette size={14} />}
              {theme === 'auto' && <Sun size={14} />}
              <ChevronDown size={12} style={{
                transform: showThemeMenu ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease'
              }} />
            </button>

            {/* Theme menu dropdown */}
            {showThemeMenu && (
              <>
                <div
                  onClick={() => setShowThemeMenu(false)}
                  style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 99
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '4px',
                  background: colors.surface,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '8px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                  padding: '4px',
                  minWidth: '160px',
                  zIndex: 100
                }}>
                  <button
                    onClick={() => {
                      setTheme('light');
                      setShowThemeMenu(false);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 12px',
                      background: theme === 'light' ? `${colors.accent}15` : 'transparent',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: theme === 'light' ? colors.accent : colors.text,
                      textAlign: 'left',
                      fontWeight: theme === 'light' ? 500 : 400
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = theme === 'light' ? `${colors.accent}15` : `${colors.text}08`}
                    onMouseLeave={(e) => e.currentTarget.style.background = theme === 'light' ? `${colors.accent}15` : 'transparent'}
                  >
                    <Sun size={16} color={theme === 'light' ? colors.accent : '#F59E0B'} />
                    Light
                  </button>
                  <button
                    onClick={() => {
                      setTheme('dark');
                      setShowThemeMenu(false);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 12px',
                      background: theme === 'dark' ? `${colors.accent}15` : 'transparent',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: theme === 'dark' ? colors.accent : colors.text,
                      textAlign: 'left',
                      fontWeight: theme === 'dark' ? 500 : 400
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = theme === 'dark' ? `${colors.accent}15` : `${colors.text}08`}
                    onMouseLeave={(e) => e.currentTarget.style.background = theme === 'dark' ? `${colors.accent}15` : 'transparent'}
                  >
                    <Moon size={16} color={theme === 'dark' ? colors.accent : '#6366F1'} />
                    Dark
                  </button>
                  <button
                    onClick={() => {
                      setTheme('sepia');
                      setShowThemeMenu(false);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 12px',
                      background: theme === 'sepia' ? `${colors.accent}15` : 'transparent',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: theme === 'sepia' ? colors.accent : colors.text,
                      textAlign: 'left',
                      fontWeight: theme === 'sepia' ? 500 : 400
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = theme === 'sepia' ? `${colors.accent}15` : `${colors.text}08`}
                    onMouseLeave={(e) => e.currentTarget.style.background = theme === 'sepia' ? `${colors.accent}15` : 'transparent'}
                  >
                    <Palette size={16} color={theme === 'sepia' ? colors.accent : '#8B7355'} />
                    Sepia (Comfort)
                  </button>
                </div>
              </>
            )}
          </div>

          <div data-tour="save-publish" style={{ display: 'flex', gap: '4px' }}>
            <button
              onClick={handlePublish}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 10px',
                background: publishStatus === 'published' ? '#10B98120' : 'transparent',
                color: publishStatus === 'published' ? '#10B981' : colors.textSecondary,
                border: `1px solid ${publishStatus === 'published' ? '#10B981' : colors.border}`,
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '12px',
                transition: 'all 0.2s ease',
              }}
            >
              <Globe size={14} />
              {publishStatus === 'publishing' ? 'Publishing...' : publishStatus === 'published' ? 'Published!' : 'Publish'}
            </button>

            <button
              onClick={handleSave}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                background: saveStatus === 'saving' ? colors.textSecondary : colors.accent,
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 500,
                transition: 'all 0.2s ease',
              }}
            >
              <Save size={14} />
              {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'unsaved' ? 'Save*' : 'Saved'}
            </button>
          </div>
        </div>
      )}

      {/* Editor body with optional split view */}
      <div style={{
        flex: 1,
        display: 'flex',
        overflow: 'hidden',
      }}>
        {/* Main Editor Area */}
        <div style={{
          flex: showStructureView ? '1 1 60%' : '1 1 100%',
          overflow: 'auto',
          padding: '24px',
          transition: 'flex 0.3s ease',
        }}>
        {activeDoc ? (
          isLocked ? (
            // Locked document UI
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              maxWidth: '400px',
              margin: '0 auto',
              textAlign: 'center',
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: '#FEE2E2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px',
              }}>
                <Lock size={40} color="#DC2626" />
              </div>

              <h2 style={{
                fontSize: '24px',
                fontWeight: 700,
                color: colors.text,
                marginBottom: '8px',
              }}>
                Document Locked
              </h2>

              <p style={{
                fontSize: '14px',
                color: colors.textSecondary,
                marginBottom: '24px',
                lineHeight: 1.6,
              }}>
                "{activeDoc.title}" is protected with a password. Enter the password to view and edit this document.
              </p>

              {unlockError && (
                <div style={{
                  width: '100%',
                  padding: '10px 14px',
                  background: '#FEE2E2',
                  borderRadius: '8px',
                  color: '#DC2626',
                  fontSize: '13px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}>
                  <ShieldAlert size={16} />
                  {unlockError}
                </div>
              )}

              <div style={{ width: '100%', marginBottom: '16px' }}>
                <input
                  type="password"
                  value={unlockPassword}
                  onChange={(e) => setUnlockPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
                  placeholder="Enter password"
                  autoFocus
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: colors.surface,
                    border: `1px solid ${colors.border}`,
                    borderRadius: '8px',
                    fontSize: '14px',
                    color: colors.text,
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <button
                onClick={handleUnlock}
                style={{
                  width: '100%',
                  padding: '12px 24px',
                  background: colors.accent,
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(124, 133, 237, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Lock size={16} />
                Unlock Document
              </button>

              <p style={{
                fontSize: '12px',
                color: colors.textMuted,
                marginTop: '16px',
              }}>
                Forgot password? Right-click the document in the file tree to remove the lock (requires password).
              </p>
            </div>
          ) : (
            // Normal document editor with WYSIWYG
            <div style={{
              maxWidth: '900px',
              margin: '0 auto',
            }}>
              {/* Document title */}
              <input
                type="text"
                value={activeDoc.title}
                onChange={(e) => updateDocument(activeDoc.id, { title: e.target.value })}
                style={{
                  width: '100%',
                  fontSize: '28px',
                  fontWeight: 700,
                  color: colors.text,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  marginBottom: '24px',
                  fontFamily: 'Inter, sans-serif',
                }}
                placeholder="Untitled Document"
              />

              {/* Editor / Preview Toggle */}
              {editorMode === 'preview' ? (
                // Preview Mode - Rendered HTML
                <div
                  className="prose prose-lg max-w-none"
                  style={{
                    color: colors.text,
                    lineHeight: 1.8,
                    fontSize: '16px',
                  }}
                  dangerouslySetInnerHTML={{ __html: htmlContent }}
                />
              ) : (
                // Edit Mode - WYSIWYG Rich Text Editor
                <RichTextEditor
                  content={htmlContent}
                  onChange={setHtmlContent}
                  colors={colors}
                  isPro={isPro}
                  onImageUpload={async (file) => {
                    // Validate file type and size
                    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
                    if (!allowedTypes.includes(file.type)) {
                      console.error('Unsupported image format');
                      return URL.createObjectURL(file); // Fallback
                    }
                    if (file.size > 5 * 1024 * 1024) {
                      console.error('Image size exceeds 5MB limit');
                      return URL.createObjectURL(file); // Fallback
                    }

                    try {
                      // Generate unique filename
                      const ext = file.name.split('.').pop() || 'png';
                      const fileName = `${crypto.randomUUID()}.${ext}`;
                      const filePath = `documents/${activeDoc?.id || 'uploads'}/${fileName}`;

                      // Upload to Supabase Storage
                      const { data, error } = await supabase.storage
                        .from('images')
                        .upload(filePath, file, {
                          cacheControl: '3600',
                          contentType: file.type
                        });

                      if (error) {
                        console.warn('Cloud upload failed, using local URL:', error.message);
                        return URL.createObjectURL(file);
                      }

                      // Get public URL
                      const { data: { publicUrl } } = supabase.storage
                        .from('images')
                        .getPublicUrl(filePath);

                      return publicUrl;
                    } catch (error) {
                      console.error('Image upload error:', error);
                      return URL.createObjectURL(file); // Fallback to local
                    }
                  }}
                />
              )}
            </div>
          )
        ) : (
          // Empty state
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            color: colors.textMuted,
          }}>
            <FileText size={64} style={{ marginBottom: '16px', opacity: 0.3 }} />
            <h3 style={{
              fontSize: '18px',
              fontWeight: 600,
              marginBottom: '8px',
              color: colors.textSecondary,
            }}>
              No Document Open
            </h3>
            <p style={{ fontSize: '14px', marginBottom: '24px' }}>
              Select a document from the file tree, or create a new one
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={handleCreateNewDocument}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  background: colors.accent,
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 500,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(124, 133, 237, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Plus size={18} />
                Blank Document
              </button>
              <button
                onClick={() => setShowTemplateSelector(true)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  background: 'transparent',
                  color: colors.accent,
                  border: `1px solid ${colors.accent}`,
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 500,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${colors.accent}10`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <Layers size={18} />
                From Template
              </button>
            </div>
          </div>
        )}
        </div>

        {/* Structure View Panel */}
        {showStructureView && activeDoc && !isLocked && (
          <div style={{
            flex: structureViewExpanded ? '1 1 50%' : '1 1 40%',
            minWidth: '300px',
            maxWidth: structureViewExpanded ? '60%' : '500px',
            borderLeft: `1px solid ${colors.border}`,
            transition: 'all 0.3s ease',
          }}>
            <DocumentStructurePanel
              content={currentMarkdownContent}
              documentTitle={activeDoc.title}
              onClose={() => setShowStructureView(false)}
              isExpanded={structureViewExpanded}
              onToggleExpand={() => setStructureViewExpanded(!structureViewExpanded)}
              themeColors={{
                background: colors.bg,
                surface: colors.sidebar,
                text: colors.text,
                textSecondary: colors.textSecondary,
                border: colors.border,
                accent: colors.accent,
              }}
            />
          </div>
        )}
      </div>

      {/* Publish Toast Notification */}
      {publishToast && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          padding: '12px 20px',
          borderRadius: '8px',
          background: publishToast.type === 'success' ? '#10B981' : '#DC2626',
          color: '#fff',
          fontSize: '14px',
          fontWeight: 500,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
          zIndex: 10001,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          animation: 'slideIn 0.3s ease',
        }}>
          {publishToast.type === 'success' ? <CheckCircle size={18} /> : <ShieldAlert size={18} />}
          {publishToast.message}
        </div>
      )}

      {/* Publish Modal */}
      {showPublishModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10000,
        }}>
          <div style={{
            background: colors.surface,
            borderRadius: '12px',
            padding: '24px',
            width: '400px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 600, color: colors.text, margin: 0 }}>
                Publish Document
              </h3>
              <button
                onClick={() => setShowPublishModal(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: colors.textSecondary,
                  padding: '4px',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <p style={{ color: colors.textSecondary, fontSize: '14px', marginBottom: '20px' }}>
              This will publish "{activeDoc?.title}" and make it publicly accessible. You can unpublish at any time.
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowPublishModal(false)}
                style={{
                  padding: '8px 16px',
                  background: 'transparent',
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: colors.text,
                  fontSize: '13px',
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmPublish}
                disabled={publishStatus === 'publishing'}
                style={{
                  padding: '8px 16px',
                  background: colors.accent,
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: '#fff',
                  fontSize: '13px',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  opacity: publishStatus === 'publishing' ? 0.7 : 1,
                }}
              >
                {publishStatus === 'publishing' ? (
                  <>
                    <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />
                    Publishing...
                  </>
                ) : (
                  <>
                    <CheckCircle size={14} />
                    Publish Now
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Template Selector Modal */}
      {showTemplateSelector && (
        <IndustryTemplateSelector
          onSelect={handleCreateFromTemplate}
          onCancel={() => setShowTemplateSelector(false)}
        />
      )}

      {/* Keyboard Shortcuts Help */}
      {showKeyboardHelp && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
          }}
          onClick={() => setShowKeyboardHelp(false)}
        >
          <div
            style={{
              background: colors.surface,
              borderRadius: '12px',
              padding: '24px',
              maxWidth: '400px',
              width: '90%',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: 600, color: colors.text }}>
              Keyboard Shortcuts
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { keys: '⌘/Ctrl + K', action: 'Command palette' },
                { keys: '⌘/Ctrl + S', action: 'Save document' },
                { keys: '⌘/Ctrl + N', action: 'New document' },
                { keys: '⌘/Ctrl + Shift + T', action: 'From template' },
                { keys: '⌘/Ctrl + E', action: 'Export menu' },
                { keys: '⌘/Ctrl + P', action: 'Publish' },
                { keys: '⌘/Ctrl + G', action: 'Structure view' },
                { keys: '⌘/Ctrl + /', action: 'Show shortcuts' },
                { keys: 'Escape', action: 'Close modal' },
                { keys: '─── Editor ───', action: '' },
                { keys: '⌘/Ctrl + C', action: 'Copy' },
                { keys: '⌘/Ctrl + V', action: 'Paste' },
                { keys: '⌘/Ctrl + X', action: 'Cut' },
                { keys: '⌘/Ctrl + Z', action: 'Undo' },
                { keys: '⌘/Ctrl + Shift + Z', action: 'Redo' },
                { keys: '⌘/Ctrl + B', action: 'Bold' },
                { keys: '⌘/Ctrl + I', action: 'Italic' },
                { keys: '⌘/Ctrl + U', action: 'Underline' },
              ].map(({ keys, action }) => (
                action === '' ? (
                  <div key={keys} style={{ padding: '12px 0 4px', fontSize: '11px', fontWeight: 600, color: colors.textMuted || colors.textSecondary, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {keys.replace(/─/g, '').trim()}
                  </div>
                ) : (
                <div key={keys} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${colors.border}` }}>
                  <span style={{ color: colors.textSecondary, fontSize: '13px' }}>{action}</span>
                  <kbd style={{
                    background: colors.background,
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontFamily: 'monospace',
                    color: colors.text,
                    border: `1px solid ${colors.border}`,
                  }}>{keys}</kbd>
                </div>
                )
              ))}
            </div>
            <button
              onClick={() => setShowKeyboardHelp(false)}
              style={{
                marginTop: '16px',
                width: '100%',
                padding: '10px',
                background: colors.accent,
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 500,
              }}
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* Command Palette */}
      {showCommandPalette && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            paddingTop: '15vh',
            zIndex: 100,
          }}
          onClick={() => setShowCommandPalette(false)}
        >
          <div
            style={{
              background: colors.surface,
              borderRadius: '12px',
              maxWidth: '560px',
              width: '90%',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
              overflow: 'hidden',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input */}
            <div style={{
              padding: '16px',
              borderBottom: `1px solid ${colors.border}`,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}>
              <Search size={20} style={{ color: colors.textSecondary }} />
              <input
                ref={commandInputRef}
                type="text"
                placeholder="Type a command or search..."
                value={commandSearch}
                onChange={(e) => setCommandSearch(e.target.value)}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '16px',
                  color: colors.text,
                }}
              />
              <kbd style={{
                background: colors.background,
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '11px',
                fontFamily: 'monospace',
                color: colors.textSecondary,
                border: `1px solid ${colors.border}`,
              }}>ESC</kbd>
            </div>

            {/* Commands List */}
            <div style={{ maxHeight: '400px', overflowY: 'auto', padding: '8px' }}>
              {[
                { icon: Plus, label: 'New Document', shortcut: '⌘N', action: () => { const newDoc = addDocument({ title: 'Untitled Document' }); openDocumentTab(newDoc.id, newDoc.title); setShowCommandPalette(false); } },
                { icon: Zap, label: 'From Template', shortcut: '⌘⇧T', action: () => { setShowTemplateSelector(true); setShowCommandPalette(false); } },
                { icon: Save, label: 'Save Document', shortcut: '⌘S', action: () => { if (activeDoc) { setSaveStatus('saving'); const md = htmlToMarkdown(htmlContent); updateDocument(activeDoc.id, { content: md }); setTimeout(() => setSaveStatus('saved'), 500); } setShowCommandPalette(false); } },
                { icon: Download, label: 'Export Document', shortcut: '⌘E', action: () => { setShowExportMenu(true); setShowCommandPalette(false); } },
                { icon: Globe, label: 'Publish Document', shortcut: '⌘P', action: () => { if (activeDoc) setShowPublishModal(true); setShowCommandPalette(false); } },
                { icon: GitBranch, label: 'Structure View', shortcut: '⌘G', action: () => { setShowStructureView(!showStructureView); setShowCommandPalette(false); } },
                { icon: Sparkles, label: 'AI Tools', action: () => { setShowAIToolsMenu(true); setShowCommandPalette(false); } },
                { icon: Keyboard, label: 'Keyboard Shortcuts', shortcut: '⌘/', action: () => { setShowKeyboardHelp(true); setShowCommandPalette(false); } },
                { icon: Settings, label: 'Settings', action: () => { window.location.href = '/settings'; } },
                { icon: Home, label: 'Dashboard', action: () => { window.location.href = '/dashboard'; } },
              ]
                .filter(cmd =>
                  commandSearch === '' ||
                  cmd.label.toLowerCase().includes(commandSearch.toLowerCase())
                )
                .map((cmd, idx) => (
                  <button
                    key={cmd.label}
                    onClick={cmd.action}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px',
                      background: idx === 0 && commandSearch ? colors.accentBg : 'transparent',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = colors.accentBg}
                    onMouseLeave={(e) => e.currentTarget.style.background = idx === 0 && commandSearch ? colors.accentBg : 'transparent'}
                  >
                    <cmd.icon size={18} style={{ color: colors.accent }} />
                    <span style={{ flex: 1, fontSize: '14px', color: colors.text }}>{cmd.label}</span>
                    {cmd.shortcut && (
                      <kbd style={{
                        background: colors.background,
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontFamily: 'monospace',
                        color: colors.textSecondary,
                        border: `1px solid ${colors.border}`,
                      }}>{cmd.shortcut}</kbd>
                    )}
                  </button>
                ))}

              {commandSearch && documents
                .filter(doc => doc.title.toLowerCase().includes(commandSearch.toLowerCase()))
                .slice(0, 5)
                .map(doc => (
                  <button
                    key={doc.id}
                    onClick={() => {
                      setActiveDocument(doc.id);
                      openDocumentTab(doc.id, doc.title);
                      setShowCommandPalette(false);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px',
                      background: 'transparent',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = colors.accentBg}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <FileText size={18} style={{ color: colors.textSecondary }} />
                    <span style={{ flex: 1, fontSize: '14px', color: colors.text }}>{doc.title}</span>
                    <span style={{ fontSize: '12px', color: colors.textMuted }}>Document</span>
                  </button>
                ))}
            </div>

            {/* Footer */}
            <div style={{
              padding: '12px 16px',
              borderTop: `1px solid ${colors.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '12px',
              color: colors.textSecondary,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Command size={14} />
                <span>Command Palette</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span>↑↓ Navigate</span>
                <span style={{ margin: '0 4px' }}>•</span>
                <span>↵ Select</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Status bar component
function StatusBar({ colors, activeDoc }: {
  colors: typeof THEME_COLORS.light;
  activeDoc: any;
}) {
  // Extract plain text from markdown content for character/word count
  const plainText = (activeDoc?.content || '')
    .replace(/[#*_`\[\]()>-]/g, '') // Remove markdown symbols
    .replace(/\n+/g, ' ')
    .trim();
  const charCount = plainText.length;
  const wordCount = plainText.split(/\s+/).filter(Boolean).length;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span>Characters: {charCount.toLocaleString()}</span>
        <span>Words: {wordCount.toLocaleString()}</span>
        {activeDoc?.updatedAt && (
          <span>
            Last saved: {new Date(activeDoc.updatedAt).toLocaleTimeString()}
          </span>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span style={{
          padding: '2px 8px',
          background: '#10B98120',
          color: '#10B981',
          borderRadius: '4px',
          fontSize: '11px',
        }}>
          Saved
        </span>
        <span style={{
          padding: '2px 8px',
          background: `${colors.accent}15`,
          color: colors.accent,
          borderRadius: '4px',
          fontSize: '11px',
        }}>
          Rich Text
        </span>
      </div>
    </div>
  );
}
