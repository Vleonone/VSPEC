/**
 * VSPEC Documentation - Clean White Theme
 * Light theme, minimal colors, no icon containers
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Search,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Copy,
  Check,
  ExternalLink,
  Play,
  BookOpen,
  FileText,
  Code,
  Users,
  Layers,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { useResponsive } from '../hooks/useResponsive';
import VspecLogo from '../components/VspecLogo';

// Ecosystem products - ordered as requested
const ecosystemProducts = [
  { id: 'velon', name: 'VELON', url: 'https://velon.one', external: true },
  { id: 'vdid', name: 'VDID', url: 'https://vdid.io', external: true },
  { id: 'vwork', name: 'VWORK', url: 'https://velon.work', external: true },
  { id: 'rtpx', name: 'RTPX', url: 'https://rtpx.io', external: true },
  { id: 'velgoo', name: 'VELGOO', url: 'https://velgoo.cc', external: true },
  { id: 'vspec', name: 'VSPEC', url: null, current: true },
];

// Documentation navigation
const docNavItems = [
  { id: 'docs', label: 'Documentation', icon: FileText },
  { id: 'api', label: 'API', icon: Code },
  { id: 'guides', label: 'Guides', icon: BookOpen },
  { id: 'support', label: 'Support', icon: Users },
];

// Tree node type - supports 5 levels of nesting
interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

// Documentation content for each page
const docContent: Record<string, {
  title: string;
  breadcrumb: string[];
  sections: Array<{
    title?: string;
    content?: string;
    code?: string;
    list?: string[];
  }>;
}> = {
  'introduction': {
    title: 'Introduction to VSPEC',
    breadcrumb: ['Getting Started', 'Introduction'],
    sections: [
      {
        content: 'VSPEC is a modern documentation platform powered by AI. It helps teams create, manage, and publish professional documentation with intelligent assistance at every step.',
      },
      {
        title: 'What is VSPEC?',
        content: 'VSPEC combines a powerful editor with AI capabilities to streamline your documentation workflow:',
        list: [
          'AI-powered writing assistance and proofreading',
          'Real-time collaboration with team members',
          'Smart templates for common document types',
          'One-click publishing and sharing',
          'Version control and change tracking',
        ],
      },
      {
        title: 'Key Features',
        content: 'VSPEC offers a comprehensive set of features designed for modern documentation needs:',
        list: [
          'Rich text editor with markdown support',
          'AI review for grammar, style, and structure',
          'Team workspaces with role-based permissions',
          'Export to PDF, HTML, and Markdown',
          'Integration with VDID for authentication',
        ],
      },
    ],
  },
  'quickstart': {
    title: 'Quick Start Guide',
    breadcrumb: ['Getting Started', 'Quick Start'],
    sections: [
      {
        content: 'Get started with VSPEC in just a few minutes. Follow these steps to create your first document.',
      },
      {
        title: 'Step 1: Create an Account',
        content: 'Sign up for VSPEC using your email or VDID account. VDID provides seamless authentication across the Velon ecosystem.',
      },
      {
        title: 'Step 2: Create a Document',
        content: 'From your dashboard, click "New Document" to open the editor. You can start from scratch or choose a template.',
      },
      {
        title: 'Step 3: Write with AI Assistance',
        content: 'As you write, VSPEC\'s AI assistant helps with:',
        list: [
          'Grammar and spelling corrections',
          'Style improvements and suggestions',
          'Structure optimization',
          'Consistency checks across your document',
        ],
      },
      {
        title: 'Step 4: Publish & Share',
        content: 'When you\'re ready, publish your document with one click. Share via link or export to various formats.',
      },
    ],
  },
  'installation': {
    title: 'Installation & Setup',
    breadcrumb: ['Getting Started', 'Installation'],
    sections: [
      {
        content: 'VSPEC is a cloud-based platform that requires no installation. Simply access it through your web browser.',
      },
      {
        title: 'Browser Requirements',
        content: 'VSPEC works best with modern browsers:',
        list: [
          'Google Chrome (recommended)',
          'Mozilla Firefox',
          'Microsoft Edge',
          'Safari 14+',
        ],
      },
      {
        title: 'For Developers',
        content: 'If you want to integrate VSPEC with your development workflow, install our CLI tool:',
        code: 'npm install -g @vspec/cli',
      },
      {
        title: 'API Access',
        content: 'For programmatic access, generate an API key from your Settings page. See the API Reference section for detailed documentation.',
      },
    ],
  },
  'documents': {
    title: 'Working with Documents',
    breadcrumb: ['Core Concepts', 'Documents'],
    sections: [
      {
        content: 'Documents are the core of VSPEC. Learn how to create, organize, and manage your documentation.',
      },
      {
        title: 'Document Types',
        content: 'VSPEC supports various document formats:',
        list: [
          'Technical Documentation',
          'API References',
          'User Guides',
          'Knowledge Base Articles',
          'Meeting Notes',
          'Project Specifications',
        ],
      },
      {
        title: 'Organization',
        content: 'Keep your documents organized with folders and tags. Use the search feature to quickly find any document in your workspace.',
      },
      {
        title: 'Version History',
        content: 'Every change is automatically saved. Access version history to view previous versions, compare changes, or restore earlier content.',
      },
    ],
  },
  'ai-review': {
    title: 'AI Review System',
    breadcrumb: ['Core Concepts', 'AI Review'],
    sections: [
      {
        content: 'VSPEC\'s AI Review system analyzes your documents and provides intelligent suggestions for improvement.',
      },
      {
        title: 'Review Categories',
        content: 'The AI reviews your content across multiple dimensions:',
        list: [
          'Grammar & Spelling - Catch errors and typos',
          'Style & Tone - Ensure consistent voice',
          'Clarity - Improve readability',
          'Structure - Optimize document organization',
          'Completeness - Identify missing information',
        ],
      },
      {
        title: 'How to Use',
        content: 'Click the "AI Review" button in the editor toolbar. The AI will analyze your document and display suggestions in the sidebar. Accept, modify, or dismiss each suggestion.',
      },
      {
        title: 'Customization',
        content: 'Configure review preferences in Settings to match your team\'s style guide and documentation standards.',
      },
    ],
  },
  'collaboration': {
    title: 'Collaboration Overview',
    breadcrumb: ['Core Concepts', 'Collaboration'],
    sections: [
      {
        content: 'VSPEC makes it easy to work with your team on documentation projects.',
      },
      {
        title: 'Team Features',
        content: 'Collaborate effectively with these features:',
        list: [
          'Real-time co-editing',
          'Comments and annotations',
          'Review workflows',
          'Role-based access control',
          'Activity tracking',
        ],
      },
    ],
  },
  'real-time': {
    title: 'Real-time Editing',
    breadcrumb: ['Core Concepts', 'Collaboration', 'Real-time Editing'],
    sections: [
      {
        content: 'Multiple team members can edit the same document simultaneously with real-time synchronization.',
      },
      {
        title: 'How It Works',
        content: 'Changes are synced instantly across all connected users. Each user\'s cursor is visible with their name, making collaboration seamless.',
      },
      {
        title: 'Conflict Resolution',
        content: 'VSPEC automatically handles edit conflicts. If two users edit the same section simultaneously, changes are merged intelligently.',
      },
    ],
  },
  'comments': {
    title: 'Comments & Reviews',
    breadcrumb: ['Core Concepts', 'Collaboration', 'Comments & Reviews'],
    sections: [
      {
        content: 'Use comments to provide feedback and have discussions within your documents.',
      },
      {
        title: 'Adding Comments',
        content: 'Select any text and click the comment icon to add a comment. Tag team members using @mentions to notify them.',
      },
      {
        title: 'Review Workflows',
        content: 'Set up review processes where documents must be approved before publishing. Reviewers can approve, request changes, or leave feedback.',
      },
    ],
  },
  'permissions': {
    title: 'Permissions & Access',
    breadcrumb: ['Core Concepts', 'Collaboration', 'Permissions'],
    sections: [
      {
        content: 'Control who can view and edit your documents with role-based permissions.',
      },
      {
        title: 'Permission Levels',
        content: 'VSPEC offers granular permission control:',
        list: [
          'Owner - Full control including deletion',
          'Editor - Can edit and comment',
          'Commenter - Can view and comment only',
          'Viewer - Read-only access',
        ],
      },
      {
        title: 'Sharing Options',
        content: 'Share documents via direct invite, shareable links, or make them publicly accessible.',
      },
    ],
  },
  'templates': {
    title: 'Using Templates',
    breadcrumb: ['Core Concepts', 'Templates'],
    sections: [
      {
        content: 'Templates help you create professional documents quickly with pre-designed structures.',
      },
      {
        title: 'Available Templates',
        content: 'VSPEC includes templates for:',
        list: [
          'API Documentation',
          'User Manuals',
          'Technical Specs',
          'Release Notes',
          'Meeting Minutes',
          'Project Proposals',
        ],
      },
      {
        title: 'Custom Templates',
        content: 'Create your own templates from any document. Save time by reusing structures that work for your team.',
      },
    ],
  },
  'authentication': {
    title: 'API Authentication',
    breadcrumb: ['API Reference', 'Authentication'],
    sections: [
      {
        content: 'Authenticate your API requests using API keys or OAuth tokens.',
      },
      {
        title: 'API Keys',
        content: 'Generate API keys from your Settings page. Include the key in the Authorization header:',
        code: 'Authorization: Bearer YOUR_API_KEY',
      },
      {
        title: 'OAuth Integration',
        content: 'For user-facing applications, use OAuth 2.0 with VDID. This allows users to authorize your app without sharing credentials.',
      },
      {
        title: 'Rate Limits',
        content: 'API requests are rate-limited based on your plan. Check response headers for current limits and usage.',
      },
    ],
  },
  'endpoints': {
    title: 'API Endpoints Overview',
    breadcrumb: ['API Reference', 'Endpoints'],
    sections: [
      {
        content: 'The VSPEC API provides RESTful endpoints for managing documents, users, and teams programmatically.',
      },
      {
        title: 'Base URL',
        code: 'https://api.vspec.app/v1',
      },
      {
        title: 'Available Endpoints',
        content: 'Explore the following API sections:',
        list: [
          'Documents API - CRUD operations for documents',
          'Users API - User management and profiles',
          'Teams API - Team and workspace management',
        ],
      },
    ],
  },
  'documents-api': {
    title: 'Documents API',
    breadcrumb: ['API Reference', 'Endpoints', 'Documents API'],
    sections: [
      {
        title: 'List Documents',
        code: 'GET /documents',
        content: 'Returns a paginated list of documents in your workspace.',
      },
      {
        title: 'Get Document',
        code: 'GET /documents/:id',
        content: 'Retrieve a specific document by ID.',
      },
      {
        title: 'Create Document',
        code: 'POST /documents',
        content: 'Create a new document. Include title and optional content in the request body.',
      },
      {
        title: 'Update Document',
        code: 'PUT /documents/:id',
        content: 'Update an existing document.',
      },
      {
        title: 'Delete Document',
        code: 'DELETE /documents/:id',
        content: 'Permanently delete a document.',
      },
    ],
  },
  'users-api': {
    title: 'Users API',
    breadcrumb: ['API Reference', 'Endpoints', 'Users API'],
    sections: [
      {
        title: 'Get Current User',
        code: 'GET /users/me',
        content: 'Returns the authenticated user\'s profile.',
      },
      {
        title: 'Update Profile',
        code: 'PUT /users/me',
        content: 'Update the current user\'s profile information.',
      },
      {
        title: 'List Team Members',
        code: 'GET /users',
        content: 'List all users in your workspace (requires admin permissions).',
      },
    ],
  },
  'teams-api': {
    title: 'Teams API',
    breadcrumb: ['API Reference', 'Endpoints', 'Teams API'],
    sections: [
      {
        title: 'List Teams',
        code: 'GET /teams',
        content: 'Returns all teams the user belongs to.',
      },
      {
        title: 'Create Team',
        code: 'POST /teams',
        content: 'Create a new team workspace.',
      },
      {
        title: 'Invite Member',
        code: 'POST /teams/:id/invites',
        content: 'Send an invitation to join the team.',
      },
    ],
  },
  'webhooks': {
    title: 'Webhooks',
    breadcrumb: ['API Reference', 'Webhooks'],
    sections: [
      {
        content: 'Receive real-time notifications when events occur in your workspace.',
      },
      {
        title: 'Supported Events',
        list: [
          'document.created',
          'document.updated',
          'document.deleted',
          'document.published',
          'comment.created',
          'team.member_added',
        ],
      },
      {
        title: 'Webhook Payload',
        content: 'Each webhook delivers a JSON payload containing the event type, timestamp, and relevant data.',
      },
    ],
  },
  'vdid-auth': {
    title: 'VDID Authentication',
    breadcrumb: ['Integrations', 'VDID Authentication'],
    sections: [
      {
        content: 'VDID provides unified authentication across the Velon ecosystem.',
      },
      {
        title: 'Benefits',
        list: [
          'Single sign-on across all Velon products',
          'Secure OAuth 2.0 implementation',
          'Profile synchronization',
          'Team management integration',
        ],
      },
      {
        title: 'Implementation',
        content: 'Use the VDID SDK or standard OAuth 2.0 flow to authenticate users in your application.',
      },
    ],
  },
  'git-sync': {
    title: 'Git Sync',
    breadcrumb: ['Integrations', 'Git Sync'],
    sections: [
      {
        content: 'Synchronize your VSPEC documents with Git repositories.',
      },
      {
        title: 'Supported Platforms',
        list: [
          'GitHub',
          'GitLab',
          'Bitbucket',
        ],
      },
      {
        title: 'Setup',
        content: 'Connect your repository from Settings > Integrations. Choose which documents to sync and configure automatic push on save.',
      },
    ],
  },
  'export': {
    title: 'Export Options',
    breadcrumb: ['Integrations', 'Export Options'],
    sections: [
      {
        content: 'Export your documents in various formats for different use cases.',
      },
      {
        title: 'Available Formats',
        list: [
          'PDF - Professional printable documents',
          'HTML - Web-ready content',
          'Markdown - Developer-friendly format',
          'DOCX - Microsoft Word compatible',
          'JSON - Structured data export',
        ],
      },
      {
        title: 'Batch Export',
        content: 'Export multiple documents at once from the Documents page. Select documents and choose "Export" from the actions menu.',
      },
    ],
  },
};

// Sidebar documentation tree - supports nested children up to 5 levels
const sidebarTree: TreeNode[] = [
  {
    id: 'getting-started',
    label: 'Getting Started',
    children: [
      { id: 'introduction', label: 'Introduction' },
      { id: 'quickstart', label: 'Quick Start' },
      { id: 'installation', label: 'Installation' },
    ],
  },
  {
    id: 'core-concepts',
    label: 'Core Concepts',
    children: [
      { id: 'documents', label: 'Documents' },
      { id: 'ai-review', label: 'AI Review' },
      { 
        id: 'collaboration', 
        label: 'Collaboration',
        children: [
          { id: 'real-time', label: 'Real-time Editing' },
          { id: 'comments', label: 'Comments & Reviews' },
          { id: 'permissions', label: 'Permissions' },
        ],
      },
      { id: 'templates', label: 'Templates' },
    ],
  },
  {
    id: 'api-reference',
    label: 'API Reference',
    children: [
      { id: 'authentication', label: 'Authentication' },
      { 
        id: 'endpoints', 
        label: 'Endpoints',
        children: [
          { id: 'documents-api', label: 'Documents API' },
          { id: 'users-api', label: 'Users API' },
          { id: 'teams-api', label: 'Teams API' },
        ],
      },
      { id: 'webhooks', label: 'Webhooks' },
    ],
  },
  {
    id: 'integrations',
    label: 'Integrations',
    children: [
      { id: 'vdid-auth', label: 'VDID Authentication' },
      { id: 'git-sync', label: 'Git Sync' },
      { id: 'export', label: 'Export Options' },
    ],
  },
];

// Recursive TreeItem component with connection lines
interface TreeItemProps {
  node: TreeNode;
  level: number;
  activeDoc: string;
  setActiveDoc: (id: string) => void;
  expandedSections: string[];
  toggleSection: (id: string) => void;
  colors: Record<string, string>;
  isMobile: boolean;
  setIsSidebarOpen: (open: boolean) => void;
}

function TreeItem({ node, level, activeDoc, setActiveDoc, expandedSections, toggleSection, colors, isMobile, setIsSidebarOpen }: TreeItemProps) {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expandedSections.includes(node.id);
  const isActive = activeDoc === node.id;
  const indent = 12 + level * 16; // Base indent + level offset
  
  return (
    <div style={{ position: 'relative' }}>
      {/* Connection line for nested items */}
      {level > 0 && (
        <div style={{
          position: 'absolute',
          left: `${12 + (level - 1) * 16 + 6}px`,
          top: 0,
          bottom: hasChildren && isExpanded ? 0 : '50%',
          width: '1px',
          background: colors.border,
        }} />
      )}
      
      {/* Horizontal connector */}
      {level > 0 && (
        <div style={{
          position: 'absolute',
          left: `${12 + (level - 1) * 16 + 6}px`,
          top: '50%',
          width: '10px',
          height: '1px',
          background: colors.border,
        }} />
      )}
      
      <button
        onClick={() => {
          if (hasChildren) {
            toggleSection(node.id);
          } else {
            setActiveDoc(node.id);
            if (isMobile) setIsSidebarOpen(false);
          }
        }}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: `8px 12px 8px ${indent}px`,
          background: isActive ? colors.surface : 'transparent',
          border: 'none',
          borderLeft: isActive && !hasChildren ? `2px solid ${colors.accent}` : '2px solid transparent',
          cursor: 'pointer',
          fontSize: level === 0 ? '13px' : '14px',
          fontWeight: level === 0 ? 600 : (isActive ? 500 : 400),
          color: level === 0 ? colors.textSecondary : (isActive ? colors.text : colors.textSecondary),
          textTransform: level === 0 ? 'uppercase' : 'none',
          letterSpacing: level === 0 ? '0.05em' : 'normal',
          textAlign: 'left',
          transition: 'all 0.15s ease',
        }}
        onMouseEnter={(e) => {
          if (!isActive) {
            e.currentTarget.style.background = colors.surface;
            e.currentTarget.style.color = colors.text;
          }
        }}
        onMouseLeave={(e) => {
          if (!isActive) {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = level === 0 ? colors.textSecondary : colors.textSecondary;
          }
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {level > 0 && !hasChildren && (
            <FileText size={14} color={isActive ? colors.accent : colors.textMuted} strokeWidth={1.5} />
          )}
          {node.label}
        </span>
        {hasChildren && (
          <ChevronDown 
            size={14} 
            style={{
              transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)',
              transition: 'transform 0.2s ease',
            }}
          />
        )}
      </button>
      
      {/* Render children recursively */}
      {hasChildren && isExpanded && (
        <div style={{ position: 'relative' }}>
          {node.children!.map((child, idx) => (
            <TreeItem
              key={child.id}
              node={child}
              level={Math.min(level + 1, 4)} // Max 5 levels (0-4)
              activeDoc={activeDoc}
              setActiveDoc={setActiveDoc}
              expandedSections={expandedSections}
              toggleSection={toggleSection}
              colors={colors}
              isMobile={isMobile}
              setIsSidebarOpen={setIsSidebarOpen}
            />
          ))}
        </div>
      )}
    </div>
  );
  }
  
export default function Docs() {
  const { isMobile, isTablet } = useResponsive();
  const [activeProduct, setActiveProduct] = useState('vspec');
  const [activeDoc, setActiveDoc] = useState('introduction');
  const [activeNav, setActiveNav] = useState('docs');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // Auto-expand all sections with children
  const [expandedSections, setExpandedSections] = useState<string[]>([
    'getting-started', 'core-concepts', 'collaboration',
    'api-reference', 'endpoints', 'integrations'
  ]);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  const toggleSection = (title: string) => {
    setExpandedSections(prev => 
      prev.includes(title) 
        ? prev.filter(s => s !== title)
        : [...prev, title]
    );
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Keyboard shortcut for search (⌘K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearch(true);
      }
      if (e.key === 'Escape') {
        setShowSearch(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Colors - Stripe/Linear Dark Purple-Gray Theme
  const colors = {
    bg: '#0F0F12',           // Deep dark background
    bgHeader: '#0A0A0D',     // Darker header
    surface: '#1A1A2E',      // Sidebar/card surface
    surfaceHover: '#252540', // Hover state
    surfaceActive: '#2A2A4A',// Active/selected state
    border: '#2D2D45',       // Subtle border
    borderHover: '#3D3D5C',  // Border hover
    text: '#F0F0F5',         // Primary text (near white)
    textSecondary: '#A0A0B8',// Secondary text
    textMuted: '#6B6B85',    // Muted text
    accent: '#7C85ED',       // Purple accent
    accentHover: '#8B94F5',  // Accent hover (lighter)
    accentDim: 'rgba(124, 133, 237, 0.15)', // Accent background
    codeBlock: '#16162A',    // Code block background
    codeBorder: '#2A2A45',   // Code block border
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: colors.bg,
      fontFamily: 'var(--font-sans)',
      color: colors.text,
    }}>
      {/* ========== TOP HEADER ========== */}
      <header style={{
        borderBottom: `1px solid ${colors.border}`,
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: colors.bgHeader,
        backdropFilter: 'blur(12px)',
      }}>
        {/* Primary Nav: Logo + Search + Actions */}
        <div style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: isMobile ? '12px 16px' : '14px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          {/* Left: Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {isMobile && (
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                style={{
                  padding: '8px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <Menu size={20} color={colors.textSecondary} />
              </button>
            )}
            
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <VspecLogo size={36} variant="accent" />
              <span style={{
                fontWeight: 700,
                fontSize: '20px',
                color: colors.accent,
                letterSpacing: '-0.02em',
                fontFamily: 'Inter, system-ui, sans-serif',
              }}>VSPEC</span>
              <span style={{
                marginLeft: '8px',
                padding: '4px 10px',
                background: colors.accentDim,
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: 600,
                color: colors.accent,
                letterSpacing: '0.02em',
              }}>DOCS</span>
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
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = colors.borderHover;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.border;
                }}
              >
                <Search size={14} />
                Search
                <span style={{
                  padding: '2px 6px',
                  background: colors.border,
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: 600,
                }}>⌘K</span>
              </button>
            )}
            
            {/* Home Button - Minimal */}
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
              <button style={{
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
              onMouseEnter={(e) => {
                e.currentTarget.style.background = colors.accentHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = colors.accent;
              }}>
                Get Started
              </button>
            </Link>
          </div>
        </div>

        {/* ========== ECOSYSTEM NAV ========== */}
        <div style={{
          borderTop: `1px solid ${colors.border}`,
          borderBottom: `1px solid ${colors.border}`,
          background: colors.surface,
        }}>
          <div style={{
            maxWidth: '1440px',
            margin: '0 auto',
            padding: isMobile ? '0 16px' : '0 32px',
            display: 'flex',
            alignItems: 'center',
            gap: '0',
            overflowX: 'auto',
          }}>
            {ecosystemProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => {
                  if (product.external && product.url) {
                    window.open(product.url, '_blank');
                  } else if (!product.current) {
                    setActiveProduct(product.id);
                  }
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
                onMouseEnter={(e) => {
                  if (!product.current) {
                    e.currentTarget.style.color = colors.text;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!product.current) {
                    e.currentTarget.style.color = colors.textSecondary;
                  }
                }}
              >
                {product.name}
                {product.external && <ExternalLink size={12} />}
              </button>
            ))}
          </div>
        </div>

        {/* ========== SECONDARY NAV (Docs/API/Guides/Support) ========== */}
        <div style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: isMobile ? '0 16px' : '0 32px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}>
          {docNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              style={{
                padding: '12px 16px',
                background: 'transparent',
                border: 'none',
                borderBottom: activeNav === item.id ? `2px solid ${colors.accent}` : '2px solid transparent',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 500,
                color: activeNav === item.id ? colors.text : colors.textSecondary,
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
              onMouseEnter={(e) => {
                if (activeNav !== item.id) {
                  e.currentTarget.style.color = colors.text;
                }
              }}
              onMouseLeave={(e) => {
                if (activeNav !== item.id) {
                  e.currentTarget.style.color = colors.textSecondary;
                }
              }}
            >
              <item.icon size={14} strokeWidth={1.5} />
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* ========== MAIN LAYOUT ========== */}
      <div style={{
        maxWidth: '1440px',
        margin: '0 auto',
        display: 'flex',
        minHeight: 'calc(100vh - 140px)',
      }}>
        {/* ========== LEFT SIDEBAR WITH IMPROVED MOBILE ========== */}
        {isMobile && isSidebarOpen && (
          <div
            onClick={() => setIsSidebarOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(4px)',
              WebkitBackdropFilter: 'blur(4px)',
              zIndex: 100,
            }}
          />
        )}
        
        {/* LEFT SIDEBAR - Navigation */}
        <aside style={{
          width: isMobile ? '280px' : (isTablet ? '240px' : '280px'),
          flexShrink: 0,
          background: colors.surface,
          borderRight: `1px solid ${colors.border}`,
          padding: '24px 0',
          overflowY: 'auto',
          position: isMobile ? 'fixed' : 'sticky',
          left: isMobile ? (isSidebarOpen ? 0 : '-280px') : 'auto',
          top: isMobile ? 0 : '140px',
          bottom: isMobile ? 0 : 'auto',
          height: isMobile ? '100vh' : 'calc(100vh - 140px)',
          zIndex: 101,
          transition: isMobile ? 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
          boxShadow: isMobile && isSidebarOpen ? '2px 0 12px rgba(0, 0, 0, 0.3)' : 'none',
        }}>
          {/* Sidebar Navigation Content - Will add navigation items here */}
          <div style={{ padding: '0 20px' }}>
            <div style={{
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              color: colors.textMuted,
              marginBottom: '12px',
            }}>
              Documentation
            </div>
            {/* Navigation items will be rendered here */}
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main style={{
          flex: 1,
          minWidth: 0,
          maxWidth: '900px',
          padding: isMobile ? '32px 24px' : (isTablet ? '48px 40px' : '64px 80px'),
          overflowY: 'auto',
        }}>
          {(() => {
            const currentDoc = docContent[activeDoc];

            // Fallback for unknown docs
            if (!currentDoc) {
              return (
                <div style={{ textAlign: 'center', padding: '48px 0' }}>
                  <h2 style={{ color: colors.text, marginBottom: '16px' }}>Content Coming Soon</h2>
                  <p style={{ color: colors.textSecondary }}>This documentation page is being written.</p>
                </div>
              );
            }

            return (
              <>
                {/* Breadcrumb - GitBook Style */}
                <nav style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginBottom: '32px',
                  fontSize: '14px',
                  color: colors.textMuted,
                  flexWrap: 'wrap',
                }}>
                  <Link 
                    to="/docs" 
                    style={{ 
                      color: colors.textMuted,
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = colors.accent}
                    onMouseLeave={(e) => e.currentTarget.style.color = colors.textMuted}
                  >
                    Documentation
                  </Link>
                  {currentDoc.breadcrumb.map((crumb, idx) => (
                    <span key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <ChevronRight size={14} style={{ opacity: 0.5 }} />
                      <span style={{ fontWeight: idx === currentDoc.breadcrumb.length - 1 ? 500 : 400 }}>
                        {crumb}
                      </span>
                    </span>
                  ))}
                </nav>

                {/* Page Title - GitBook Style */}
                <h1 style={{
                  fontSize: isMobile ? '36px' : '48px',
                  fontWeight: 700,
                  color: colors.text,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.1,
                  marginBottom: '8px',
                }}>
                  {currentDoc.title}
                </h1>
                
                {/* Optional subtitle/description */}
                {currentDoc.description && (
                  <p style={{
                    fontSize: '18px',
                    color: colors.textSecondary,
                    lineHeight: 1.6,
                    marginBottom: '48px',
                    marginTop: '16px',
                  }}>
                    {currentDoc.description}
                  </p>
                )}

                {/* Sections - GitBook Style */}
                {currentDoc.sections.map((section, idx) => (
                  <section key={idx} style={{ marginBottom: '48px' }}>
                    {section.title && (
                      <h2
                        id={section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                        style={{
                          fontSize: '28px',
                          fontWeight: 700,
                          color: colors.text,
                          marginBottom: '20px',
                          marginTop: idx === 0 ? '0' : '56px',
                          letterSpacing: '-0.02em',
                          lineHeight: 1.3,
                          scrollMarginTop: '160px',
                        }}
                      >
                        {section.title}
                      </h2>
                    )}

                    {section.code && (
                      <div style={{
                        background: '#0D1117',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        padding: isMobile ? '48px 16px 16px' : '20px',
                        marginBottom: '24px',
                        position: 'relative',
                        overflowX: 'auto',
                        WebkitOverflowScrolling: 'touch',
                        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.12)',
                      }}>
                        <button
                          onClick={() => handleCopyCode(section.code!)}
                          style={{
                            position: 'absolute',
                            top: '12px',
                            right: '12px',
                            padding: '8px 12px',
                            background: 'rgba(255, 255, 255, 0.1)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            borderRadius: '8px',
                            color: '#E6EDF3',
                            fontSize: '13px',
                            fontWeight: 500,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            zIndex: 1,
                            transition: 'all 0.2s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                          }}
                        >
                          {copiedCode ? <Check size={14} /> : <Copy size={14} />}
                          {!isMobile && (copiedCode ? 'Copied!' : 'Copy')}
                        </button>
                        <pre style={{ margin: 0, fontFamily: 'JetBrains Mono, Menlo, Monaco, Consolas, monospace' }}>
                          <code style={{ 
                            color: '#E6EDF3',
                            display: 'block',
                            whiteSpace: 'pre',
                            fontSize: isMobile ? '13px' : '14px',
                            lineHeight: 1.7,
                          }}>{section.code}</code>
                        </pre>
                      </div>
                    )}

                    {section.content && (
                      <p style={{
                        fontSize: '16px',
                        color: colors.textSecondary,
                        lineHeight: 1.8,
                        marginBottom: section.list ? '16px' : '0',
                        maxWidth: '720px',
                      }}>
                        {section.content}
                      </p>
                    )}

                    {section.list && (
                      <ul style={{
                        margin: 0,
                        paddingLeft: '28px',
                        color: colors.textSecondary,
                        fontSize: '16px',
                        lineHeight: 1.8,
                        maxWidth: '720px',
                      }}>
                        {section.list.map((item, listIdx) => (
                          <li key={listIdx} style={{ marginBottom: '8px', paddingLeft: '4px' }}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                {/* Quick Links for Introduction page - GitBook Style */}
                {activeDoc === 'introduction' && (
                  <section style={{ 
                    marginTop: '64px',
                    paddingTop: '64px',
                    borderTop: `1px solid ${colors.border}`,
                  }}>
                    <h2 style={{
                      fontSize: '24px',
                      fontWeight: 700,
                      color: colors.text,
                      marginBottom: '24px',
                      letterSpacing: '-0.02em',
                    }}>
                      Next Steps
                    </h2>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
                      gap: '20px',
                    }}>
                      {/* Quick Start - navigates to dashboard */}
                      <Link to="/dashboard" style={{ textDecoration: 'none' }}>
                        <motion.div
                          whileHover={{
                            y: -4,
                            boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
                          }}
                          style={{
                            padding: '24px',
                            background: colors.surface,
                            border: `1px solid ${colors.border}`,
                            borderRadius: '16px',
                            cursor: 'pointer',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                          }}
                        >
                          <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '10px',
                            background: `linear-gradient(135deg, ${colors.accent}, ${colors.accentLight || colors.accent})`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '16px',
                          }}>
                            <ArrowRight size={20} style={{ color: '#fff' }} />
                          </div>
                          <h3 style={{
                            fontSize: '18px',
                            fontWeight: 600,
                            color: colors.text,
                            marginBottom: '8px',
                            letterSpacing: '-0.01em',
                          }}>
                            Quick Start
                          </h3>
                          <p style={{
                            fontSize: '14px',
                            color: colors.textSecondary,
                            lineHeight: 1.6,
                            margin: 0,
                          }}>
                            Jump into your dashboard now
                          </p>
                        </motion.div>
                      </Link>
                      {/* Installation - shows installation docs */}
                      <motion.div
                        onClick={() => setActiveDoc('installation')}
                        whileHover={{
                          y: -2,
                          boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                        }}
                        style={{
                          padding: '20px',
                          background: colors.bg,
                          border: `1px solid ${colors.border}`,
                          borderRadius: '12px',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                        }}
                      >
                        <h3 style={{
                          fontSize: '16px',
                          fontWeight: 600,
                          color: colors.accent,
                          marginBottom: '8px',
                        }}>
                          Installation
                        </h3>
                        <p style={{
                          fontSize: '14px',
                          color: colors.textSecondary,
                          lineHeight: 1.5,
                          margin: 0,
                        }}>
                          Set up VSPEC for development
                        </p>
                      </motion.div>
                    </div>
                  </section>
                )}

                {/* Try Workspace CTA for quickstart page */}
                {activeDoc === 'quickstart' && (
                  <section style={{ marginTop: '32px' }}>
                    <Link to="/workspace" style={{ textDecoration: 'none' }}>
                      <motion.div
                        whileHover={{
                          y: -2,
                          boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                        }}
                        style={{
                          padding: '20px 24px',
                          background: colors.accent,
                          borderRadius: '12px',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          color: '#FFFFFF',
                          fontSize: '15px',
                          fontWeight: 600,
                        }}>
                          <Play size={18} strokeWidth={2} />
                          Launch VSPEC Workspace
                          <ChevronRight size={16} style={{ marginLeft: 'auto' }} />
                        </div>
                      </motion.div>
                    </Link>
                  </section>
                )}
              </>
            );
          })()}
        </main>

        {/* RIGHT SIDEBAR - Table of Contents (GitBook Style) */}
        {!isMobile && !isTablet && (
          <aside style={{
            width: '240px',
            flexShrink: 0,
            padding: '64px 32px 48px 24px',
            position: 'sticky',
            top: '140px',
            height: 'fit-content',
            maxHeight: 'calc(100vh - 140px)',
            overflowY: 'auto',
          }}>
            {(() => {
              const currentDoc = docContent[activeDoc];
              const tocItems = currentDoc?.sections
                ?.filter(section => section.title)
                ?.map(section => section.title!) || [];

              if (tocItems.length === 0) {
                return null;
              }

              return (
                <>
                  <div style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: colors.textMuted,
                    textTransform: 'uppercase',
                    letterSpacing: '0.8px',
                    marginBottom: '20px',
                  }}>
                    On This Page
                  </div>

                  {/* Dynamic TOC Items - GitBook Style */}
                  <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {tocItems.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          const sectionId = item.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                          const element = document.getElementById(sectionId);
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        }}
                        style={{
                          fontSize: '14px',
                          color: colors.textSecondary,
                          textDecoration: 'none',
                          paddingLeft: '16px',
                          borderLeft: `2px solid transparent`,
                          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          textAlign: 'left',
                          padding: '8px 0 8px 16px',
                          lineHeight: 1.4,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = colors.text;
                          e.currentTarget.style.borderLeftColor = colors.accent;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = colors.textSecondary;
                          e.currentTarget.style.borderLeftColor = 'transparent';
                        }}
                      >
                        {item}
                      </button>
                    ))}
                  </nav>

                  {/* Copy Link */}
                  <div style={{
                    marginTop: '32px',
                    paddingTop: '16px',
                    borderTop: `1px solid ${colors.border}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        // Could add a toast here
                      }}
                      style={{
                        fontSize: '13px',
                        color: colors.textMuted,
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    >
                      <Copy size={12} strokeWidth={1.5} />
                      Copy Link
                    </button>
                  </div>
                </>
              );
            })()}
          </aside>
        )}
      </div>

      {/* ========== SEARCH MODAL ========== */}
      <AnimatePresence>
        {showSearch && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSearch(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0, 0, 0, 0.6)',
                backdropFilter: 'blur(4px)',
                zIndex: 100,
              }}
            />
            
            {/* Search Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 'calc(100% - 32px)',
                maxWidth: '600px',
                background: colors.surface,
                borderRadius: '16px',
                boxShadow: '0 24px 64px rgba(0,0,0,0.3)',
                zIndex: 101,
                border: `1px solid ${colors.border}`,
              }}
            >
                {/* Search Input */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px 20px',
                  borderBottom: `1px solid ${colors.border}`,
                }}>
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
                <div style={{
                  padding: '12px',
                  maxHeight: '400px',
                  overflowY: 'auto',
                }}>
                  {searchQuery.trim() === '' ? (
                    <div style={{
                      padding: '24px',
                      textAlign: 'center',
                      color: colors.textMuted,
                      fontSize: '14px',
                    }}>
                      Type to search documentation...
                    </div>
                  ) : (
                    <>
                      {/* Filter matching docs */}
                      {Object.entries(docContent)
                        .filter(([_, doc]) =>
                          doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.sections.some(s =>
                            s.content?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            s.title?.toLowerCase().includes(searchQuery.toLowerCase())
                          )
                        )
                        .map(([docId, doc]) => (
                          <button
                            key={docId}
                            onClick={() => {
                              setActiveDoc(docId);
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
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = colors.surfaceHover;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'transparent';
                            }}
                          >
                            <div style={{
                              fontSize: '14px',
                              fontWeight: 500,
                              color: colors.text,
                              marginBottom: '4px',
                            }}>
                              {doc.title}
                            </div>
                            <div style={{
                              fontSize: '12px',
                              color: colors.textMuted,
                            }}>
                              {doc.breadcrumb.join(' › ')}
                            </div>
                          </button>
                        ))
                      }

                      {/* No results message */}
                      {Object.entries(docContent).filter(([_, doc]) =>
                        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        doc.sections.some(s =>
                          s.content?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.title?.toLowerCase().includes(searchQuery.toLowerCase())
                        )
                      ).length === 0 && (
                        <div style={{
                          padding: '24px',
                          textAlign: 'center',
                          color: colors.textMuted,
                          fontSize: '14px',
                        }}>
                          No results found for "{searchQuery}"
                        </div>
                      )}
                    </>
                  )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
