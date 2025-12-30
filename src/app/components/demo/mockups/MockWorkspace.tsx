/**
 * MockWorkspace - Realistic VSPEC workspace mockup for demo
 * Simulates the actual workspace layout with file tree, editor, and AI panel
 */

import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Folder,
  FolderOpen,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Search,
  Plus,
  Settings,
  MoreHorizontal,
  Bold,
  Italic,
  List,
  Code,
  Send,
  Check,
  AlertCircle,
  Wand2,
} from 'lucide-react';
import VspecLogo from '../../VspecLogo';

interface MockWorkspaceProps {
  // Content to display in the editor area
  editorContent?: React.ReactNode;
  // Content to display in the AI panel
  aiPanelContent?: React.ReactNode;
  // Whether to show the AI panel
  showAIPanel?: boolean;
  // Highlight specific areas
  highlightEditor?: boolean;
  highlightFileTree?: boolean;
  highlightAIPanel?: boolean;
  // Active file in the tree
  activeFile?: string;
  // Files with issues
  filesWithIssues?: string[];
  // Compact mode for mobile - hides sidebars
  compact?: boolean;
}

// Mock file tree data
const FILE_TREE = [
  {
    id: 'docs',
    name: 'Documents',
    type: 'folder' as const,
    isOpen: true,
    children: [
      { id: 'api-spec', name: 'API Specification.md', type: 'file' as const },
      { id: 'product-req', name: 'Product Requirements.md', type: 'file' as const },
      { id: 'tech-design', name: 'Technical Design.md', type: 'file' as const },
    ],
  },
  {
    id: 'contracts',
    name: 'Contracts',
    type: 'folder' as const,
    isOpen: false,
    children: [
      { id: 'nda', name: 'NDA Template.md', type: 'file' as const },
      { id: 'service', name: 'Service Agreement.md', type: 'file' as const },
    ],
  },
];

export default function MockWorkspace({
  editorContent,
  aiPanelContent,
  showAIPanel = true,
  highlightEditor = false,
  highlightFileTree = false,
  highlightAIPanel = false,
  activeFile = 'api-spec',
  filesWithIssues = [],
  compact = false,
}: MockWorkspaceProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#FAFAFA',
        borderRadius: '8px',
        overflow: 'hidden',
        // Mobile: use smaller, simpler layout without complex scaling
        minWidth: compact ? '240px' : 'auto',
        maxWidth: '100%',
        minHeight: compact ? '180px' : 'auto',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          height: '36px',
          background: '#FFFFFF',
          borderBottom: '1px solid #E5E5E5',
          display: 'flex',
          alignItems: 'center',
          padding: '0 12px',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <VspecLogo size={18} />
          <span style={{ fontSize: '11px', fontWeight: 600, color: '#1A1A1A' }}>
            VSPEC
          </span>
        </div>
        <div
          style={{
            flex: 1,
            height: '24px',
            background: '#F5F5F5',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            padding: '0 8px',
            gap: '4px',
          }}
        >
          <Search size={12} color="#9CA3AF" />
          <span style={{ fontSize: '10px', color: '#9CA3AF' }}>Search...</span>
        </div>
        <Settings size={14} color="#6B7280" />
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* File Tree Sidebar - Hidden on mobile compact mode for better visibility */}
        {!compact && (
          <motion.div
            animate={{
              boxShadow: highlightFileTree
                ? '0 0 0 2px rgba(124, 133, 237, 0.5)'
                : 'none',
            }}
            style={{
              width: '140px',
              background: '#F5F5F5',
              borderRight: '1px solid #E5E5E5',
              overflow: 'hidden',
              borderRadius: highlightFileTree ? '4px' : '0',
            }}
          >
          {/* Sidebar Header */}
          <div
            style={{
              height: '32px',
              padding: '0 8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid #E5E5E5',
            }}
          >
            <span style={{ fontSize: '10px', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase' }}>
              Files
            </span>
            <Plus size={12} color="#6B7280" />
          </div>

          {/* File Tree */}
          <div style={{ padding: '4px' }}>
            {FILE_TREE.map((item) => (
              <FileTreeItem
                key={item.id}
                item={item}
                activeFile={activeFile}
                filesWithIssues={filesWithIssues}
                level={0}
              />
            ))}
          </div>
        </motion.div>
        )}

        {/* Editor Area */}
        <motion.div
          animate={{
            boxShadow: highlightEditor
              ? '0 0 0 2px rgba(124, 133, 237, 0.5)'
              : 'none',
          }}
          style={{
            flex: 1,
            background: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            borderRadius: highlightEditor ? '4px' : '0',
          }}
        >
          {/* Editor Tabs */}
          <div
            style={{
              height: '28px',
              background: '#F5F5F5',
              borderBottom: '1px solid #E5E5E5',
              display: 'flex',
              alignItems: 'center',
              padding: '0 4px',
            }}
          >
            <div
              style={{
                height: '24px',
                padding: '0 10px',
                background: '#FFFFFF',
                borderRadius: '4px 4px 0 0',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '10px',
                fontWeight: 500,
                color: '#1A1A1A',
                borderBottom: '2px solid #7C85ED',
              }}
            >
              <FileText size={10} color="#7C85ED" />
              API Specification.md
            </div>
          </div>

          {/* Editor Toolbar */}
          <div
            style={{
              height: '28px',
              borderBottom: '1px solid #E5E5E5',
              display: 'flex',
              alignItems: 'center',
              padding: '0 8px',
              gap: '4px',
            }}
          >
            <Bold size={12} color="#6B7280" />
            <Italic size={12} color="#6B7280" />
            <List size={12} color="#6B7280" />
            <Code size={12} color="#6B7280" />
            <div style={{ flex: 1 }} />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '2px 6px',
                background: 'rgba(124, 133, 237, 0.1)',
                borderRadius: '4px',
              }}
            >
              <Sparkles size={10} color="#7C85ED" />
              <span style={{ fontSize: '9px', color: '#7C85ED', fontWeight: 500 }}>AI</span>
            </div>
          </div>

          {/* Editor Content */}
          <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
            {editorContent || <DefaultEditorContent />}
          </div>
        </motion.div>

        {/* AI Panel - Hidden on mobile compact mode for better visibility */}
        {showAIPanel && !compact && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{
              width: 160,
              opacity: 1,
              boxShadow: highlightAIPanel
                ? '0 0 0 2px rgba(124, 133, 237, 0.5)'
                : 'none',
            }}
            style={{
              background: '#FFFFFF',
              borderLeft: '1px solid #E5E5E5',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              borderRadius: highlightAIPanel ? '4px' : '0',
            }}
          >
            {/* AI Panel Header */}
            <div
              style={{
                height: '32px',
                padding: '0 8px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                borderBottom: '1px solid #E5E5E5',
                background: 'linear-gradient(135deg, rgba(124, 133, 237, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)',
              }}
            >
              <Sparkles size={12} color="#7C85ED" />
              <span style={{ fontSize: '10px', fontWeight: 600, color: '#7C85ED' }}>
                AI Assistant
              </span>
            </div>

            {/* AI Panel Content */}
            <div style={{ flex: 1, overflow: 'hidden' }}>
              {aiPanelContent || <DefaultAIPanelContent />}
            </div>
          </motion.div>
        )}
      </div>

      {/* Status Bar */}
      <div
        style={{
          height: '22px',
          background: '#F5F5F5',
          borderTop: '1px solid #E5E5E5',
          display: 'flex',
          alignItems: 'center',
          padding: '0 8px',
          gap: '12px',
          fontSize: '9px',
          color: '#9CA3AF',
        }}
      >
        <span>Markdown</span>
        <span>UTF-8</span>
        <div style={{ flex: 1 }} />
        <span style={{ color: '#10B981' }}>Ready</span>
      </div>
    </div>
  );
}

// File Tree Item Component
function FileTreeItem({
  item,
  activeFile,
  filesWithIssues,
  level,
}: {
  item: any;
  activeFile: string;
  filesWithIssues: string[];
  level: number;
}) {
  const isFolder = item.type === 'folder';
  const isActive = item.id === activeFile;
  const hasIssue = filesWithIssues.includes(item.id);

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          padding: '3px 4px',
          paddingLeft: `${4 + level * 8}px`,
          borderRadius: '4px',
          background: isActive ? 'rgba(124, 133, 237, 0.15)' : 'transparent',
          cursor: 'pointer',
        }}
      >
        {isFolder ? (
          <>
            {item.isOpen ? (
              <ChevronDown size={10} color="#6B7280" />
            ) : (
              <ChevronRight size={10} color="#6B7280" />
            )}
            {item.isOpen ? (
              <FolderOpen size={10} color="#F59E0B" />
            ) : (
              <Folder size={10} color="#F59E0B" />
            )}
          </>
        ) : (
          <>
            <div style={{ width: '10px' }} />
            <FileText size={10} color={isActive ? '#7C85ED' : '#6B7280'} />
          </>
        )}
        <span
          style={{
            fontSize: '9px',
            color: isActive ? '#7C85ED' : '#1A1A1A',
            fontWeight: isActive ? 500 : 400,
            flex: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {item.name}
        </span>
        {hasIssue && (
          <div
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#EF4444',
            }}
          />
        )}
      </div>
      {isFolder && item.isOpen && item.children && (
        <div>
          {item.children.map((child: any) => (
            <FileTreeItem
              key={child.id}
              item={child}
              activeFile={activeFile}
              filesWithIssues={filesWithIssues}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Default Editor Content
function DefaultEditorContent() {
  return (
    <div style={{ padding: '12px', fontSize: '10px', lineHeight: 1.6, color: '#1A1A1A' }}>
      <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>
        # API Specification
      </div>
      <div style={{ color: '#6B7280', marginBottom: '8px' }}>
        ## Overview
      </div>
      <div style={{ marginBottom: '4px' }}>
        This document describes the REST API endpoints...
      </div>
      <div style={{ marginBottom: '4px' }}>
        The API uses JSON for request and response bodies.
      </div>
    </div>
  );
}

// Default AI Panel Content
function DefaultAIPanelContent() {
  return (
    <div style={{ padding: '8px' }}>
      <div
        style={{
          padding: '8px',
          background: '#F5F5F5',
          borderRadius: '6px',
          fontSize: '9px',
          color: '#6B7280',
          marginBottom: '8px',
        }}
      >
        Ask AI to help with your document...
      </div>
      <div
        style={{
          display: 'flex',
          gap: '4px',
          padding: '6px',
          background: '#F5F5F5',
          borderRadius: '6px',
        }}
      >
        <input
          style={{
            flex: 1,
            border: 'none',
            background: 'transparent',
            fontSize: '9px',
            outline: 'none',
          }}
          placeholder="Type a message..."
          disabled
        />
        <Send size={10} color="#9CA3AF" />
      </div>
    </div>
  );
}
