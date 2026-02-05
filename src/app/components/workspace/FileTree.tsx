/**
 * FileTree Component - Obsidian-style file browser
 * Supports multi-select, drag-drop, AI-generated content categories
 */

import React, { useState, useCallback, useMemo, useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import {
  Folder,
  File,
  ChevronRight,
  ChevronDown,
  Plus,
  MoreHorizontal,
  Search,
  FolderPlus,
  FilePlus,
  Sparkles,
  Check,
  Square,
  CheckSquare,
  Clock,
  Star,
  Trash2,
  Edit3,
  Copy,
  Move,
  Tag,
  Upload,
  Lock,
  Unlock,
  SortAsc,
  FolderTree,
  Settings2,
  RotateCcw
} from 'lucide-react';
import { useDocumentStore } from '../../stores/documentStore';
import type { Document, Folder as FolderType } from '../../types/document';
import { useWorkspaceStore } from '../../stores/workspaceStore';
import { useTranslation } from '../../stores/i18nStore';
import { logger } from '../../../lib/logger';

interface FileTreeProps {
  colors: {
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    accent: string;
  };
  onFileSelect?: (docId: string) => void;
}

// System folder icons and colors (names are translated in component)
const SYSTEM_FOLDER_CONFIG = [
  { id: 'ai-generated', icon: Sparkles, color: '#7C85ED' },
  { id: 'recent', icon: Clock, color: '#F59E0B' },
  { id: 'favorites', icon: Star, color: '#EF4444' },
  { id: 'trash', icon: Trash2, color: '#6B7280' },
] as const;

export function FileTree({ colors, onFileSelect }: FileTreeProps) {
  const { t } = useTranslation();

  // Create system folders with translated names
  const SYSTEM_FOLDERS = useMemo(() => [
    { id: 'ai-generated', name: t.workspace.sidebar.aiGenerated, icon: Sparkles, color: '#7C85ED' },
    { id: 'recent', name: t.workspace.sidebar.recent, icon: Clock, color: '#F59E0B' },
    { id: 'favorites', name: t.workspace.sidebar.favorites, icon: Star, color: '#EF4444' },
    { id: 'trash', name: t.workspace.sidebar.trash, icon: Trash2, color: '#6B7280' },
  ], [t]);
  const {
    documents,
    folders,
    selectedDocIds,
    isMultiSelectMode,
    toggleDocumentSelection,
    toggleMultiSelectMode,
    selectAllDocuments,
    clearSelection,
    setActiveDocument,
    activeDocId,
    addFolder,
    addDocument,
    deleteDocument,
    duplicateDocument,
    updateDocument,
    deleteFolder,
    renameFolder,
    moveDocumentToFolder,
    reorderDocument,
    reorderFolder,
    lockDocument,
    unlockDocument,
    removeDocumentLock,
    isDocumentUnlockedInSession,
    createSubDocument,
    getChildDocuments
  } = useDocumentStore();

  const { openDocumentTab } = useWorkspaceStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['root', 'ai-generated']));
  const [expandedDocs, setExpandedDocs] = useState<Set<string>>(new Set());
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; type: 'file' | 'folder'; id: string } | null>(null);

  // Document arrangement options
  const [sortMode, setSortMode] = useState<'manual' | 'name' | 'date-new' | 'date-old'>('manual');
  const [showSubfolders, setShowSubfolders] = useState(true);
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [renamingFolderId, setRenamingFolderId] = useState<string | null>(null);
  const [folderRenameValue, setFolderRenameValue] = useState('');

  // Move modal state
  const [moveModal, setMoveModal] = useState<{
    isOpen: boolean;
    docId: string;
    docTitle: string;
  } | null>(null);
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);

  // Tags modal state
  const [tagsModal, setTagsModal] = useState<{
    isOpen: boolean;
    docId: string;
    docTitle: string;
    currentTags: string[];
  } | null>(null);
  const [tagInput, setTagInput] = useState('');

  // Drag-drop state
  const [draggedItem, setDraggedItem] = useState<{ type: 'file' | 'folder'; id: string } | null>(null);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);
  const [dropPosition, setDropPosition] = useState<'before' | 'after' | 'inside' | null>(null);

  // Batch delete confirmation modal state
  const [batchDeleteModal, setBatchDeleteModal] = useState<{
    isOpen: boolean;
    docIds: string[];
    docTitles: string[];
  } | null>(null);

  // Lock/Unlock password modal state
  const [lockModal, setLockModal] = useState<{
    isOpen: boolean;
    mode: 'lock' | 'unlock' | 'remove';
    docId: string;
    docTitle: string;
  } | null>(null);
  const [lockPassword, setLockPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [lockError, setLockError] = useState('');

  // File upload ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle file upload - supports MD, TXT, JSON, HTML, RTF
  const handleFileUpload = useCallback((files: FileList | null) => {
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      const fileName = file.name.replace(/\.[^/.]+$/, ''); // Remove extension
      const extension = file.name.split('.').pop()?.toLowerCase() || '';

      reader.onload = (e) => {
        let content = e.target?.result as string;

        // Process based on file type
        if (extension === 'json') {
          try {
            const jsonData = JSON.parse(content);
            // Format JSON nicely as markdown code block
            content = `# ${fileName}\n\n\`\`\`json\n${JSON.stringify(jsonData, null, 2)}\n\`\`\``;
          } catch {
            // Keep as raw text if JSON is invalid
          }
        } else if (extension === 'html' || extension === 'htm') {
          // Basic HTML to Markdown conversion
          content = content
            .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n')
            .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n')
            .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n')
            .replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**')
            .replace(/<b[^>]*>(.*?)<\/b>/gi, '**$1**')
            .replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*')
            .replace(/<i[^>]*>(.*?)<\/i>/gi, '*$1*')
            .replace(/<code[^>]*>(.*?)<\/code>/gi, '`$1`')
            .replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n')
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<li[^>]*>(.*?)<\/li>/gi, '- $1\n')
            .replace(/<[^>]+>/g, '') // Remove remaining tags
            .replace(/&nbsp;/g, ' ')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&')
            .trim();
        }

        const newDoc = addDocument({
          title: fileName,
          content: content || '',
          folderId: null,
          tags: [extension.toUpperCase()] // Tag with file type
        });
        if (newDoc) {
          setActiveDocument(newDoc.id);
          openDocumentTab(newDoc.id, newDoc.title);
        }
      };

      reader.onerror = () => {
        logger.error('Error reading file:', file.name);
      };

      reader.readAsText(file);
    });
  }, [addDocument, setActiveDocument, openDocumentTab]);

  // Filter search results
  const filteredDocuments = useMemo(() => {
    if (!searchQuery.trim()) return documents;
    const query = searchQuery.toLowerCase();
    return documents.filter(doc =>
      doc.title.toLowerCase().includes(query) ||
      doc.tags?.some(tag => tag.toLowerCase().includes(query))
    );
  }, [documents, searchQuery]);

  // Organize documents by folder
  const documentsByFolder = useMemo(() => {
    const grouped: Record<string, Document[]> = {
      'root': [],
      'ai-generated': [],
      'recent': [],
      'favorites': [],
      'trash': []
    };

    // Initialize user folders
    folders.forEach(f => {
      grouped[f.id] = [];
    });

    filteredDocuments.forEach(doc => {
      if (doc.isDeleted) {
        grouped['trash'].push(doc);
      } else if (doc.isAIGenerated) {
        grouped['ai-generated'].push(doc);
      } else if (doc.isFavorite) {
        grouped['favorites'].push(doc);
      } else if (showSubfolders && doc.folderId && grouped[doc.folderId]) {
        // Only put in subfolder if showSubfolders is enabled
        grouped[doc.folderId].push(doc);
      } else {
        // Put in root if no subfolder or showSubfolders is disabled
        grouped['root'].push(doc);
      }
    });

    // Recent - documents edited in the last 7 days
    const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    grouped['recent'] = filteredDocuments
      .filter(doc => !doc.isDeleted && doc.updatedAt > oneWeekAgo)
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .slice(0, 10);

    // Sort documents within each folder based on sortMode
    Object.keys(grouped).forEach(key => {
      grouped[key].sort((a, b) => {
        switch (sortMode) {
          case 'name':
            return a.title.localeCompare(b.title);
          case 'date-new':
            return b.updatedAt - a.updatedAt;
          case 'date-old':
            return a.updatedAt - b.updatedAt;
          case 'manual':
          default:
            return (a.order || 0) - (b.order || 0);
        }
      });
    });

    return grouped;
  }, [filteredDocuments, folders, sortMode, showSubfolders]);

  // Sort folders by order for proper drag-drop ordering
  const sortedFolders = useMemo(() => {
    return [...folders].sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [folders]);

  const toggleFolder = useCallback((folderId: string) => {
    setExpandedFolders(prev => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  }, []);

  const toggleDocExpand = useCallback((docId: string) => {
    setExpandedDocs(prev => {
      const next = new Set(prev);
      if (next.has(docId)) {
        next.delete(docId);
      } else {
        next.add(docId);
      }
      return next;
    });
  }, []);

  const handleFileClick = useCallback((doc: Document, e: React.MouseEvent) => {
    if (isMultiSelectMode) {
      toggleDocumentSelection(doc.id);
    } else if (e.ctrlKey || e.metaKey) {
      // Ctrl/Cmd + Click to enter multi-select mode
      toggleMultiSelectMode();
      toggleDocumentSelection(doc.id);
    } else {
      setActiveDocument(doc.id);
      openDocumentTab(doc.id, doc.title);
      onFileSelect?.(doc.id);
    }
  }, [isMultiSelectMode, toggleDocumentSelection, toggleMultiSelectMode, setActiveDocument, openDocumentTab, onFileSelect]);

  const handleContextMenu = useCallback((e: React.MouseEvent, type: 'file' | 'folder', id: string) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, type, id });
  }, []);

  const closeContextMenu = useCallback(() => {
    setContextMenu(null);
  }, []);

  const handleCreateFolder = useCallback(() => {
    if (newFolderName.trim()) {
      addFolder({
        name: newFolderName.trim(),
        parentId: null
      });
      setNewFolderName('');
      setIsCreatingFolder(false);
    }
  }, [newFolderName, addFolder]);

  const handleCreateDocument = useCallback((folderId?: string) => {
    const newDoc = addDocument({
      title: 'Untitled Document',
      content: '',
      folderId: folderId || null,
      tags: []
    });
    if (newDoc) {
      setActiveDocument(newDoc.id);
      openDocumentTab(newDoc.id, newDoc.title);
      setRenamingId(newDoc.id);
      setRenameValue(newDoc.title);
    }
  }, [addDocument, setActiveDocument, openDocumentTab]);

  // Handle lock modal actions
  const openLockModal = useCallback((docId: string, mode: 'lock' | 'unlock' | 'remove') => {
    const doc = documents.find(d => d.id === docId);
    if (doc) {
      setLockModal({
        isOpen: true,
        mode,
        docId,
        docTitle: doc.title
      });
      setLockPassword('');
      setConfirmPassword('');
      setLockError('');
    }
  }, [documents]);

  const closeLockModal = useCallback(() => {
    setLockModal(null);
    setLockPassword('');
    setConfirmPassword('');
    setLockError('');
  }, []);

  const handleLockSubmit = useCallback(() => {
    if (!lockModal) return;

    if (lockModal.mode === 'lock') {
      // Locking: require password and confirmation
      if (!lockPassword) {
        setLockError('Please enter a password');
        return;
      }
      if (lockPassword.length < 4) {
        setLockError('Password must be at least 4 characters');
        return;
      }
      if (lockPassword !== confirmPassword) {
        setLockError('Passwords do not match');
        return;
      }
      lockDocument(lockModal.docId, lockPassword);
      closeLockModal();
    } else if (lockModal.mode === 'unlock') {
      // Unlocking: verify password for session access
      const success = unlockDocument(lockModal.docId, lockPassword);
      if (success) {
        closeLockModal();
      } else {
        setLockError('Incorrect password');
      }
    } else if (lockModal.mode === 'remove') {
      // Remove lock: verify password and remove lock entirely
      const success = removeDocumentLock(lockModal.docId, lockPassword);
      if (success) {
        closeLockModal();
      } else {
        setLockError('Incorrect password');
      }
    }
  }, [lockModal, lockPassword, confirmPassword, lockDocument, unlockDocument, removeDocumentLock, closeLockModal]);

  // Move modal handlers
  const openMoveModal = useCallback((docId: string) => {
    const doc = documents.find(d => d.id === docId);
    if (doc) {
      setMoveModal({
        isOpen: true,
        docId,
        docTitle: doc.title
      });
      setSelectedFolderId(doc.folderId || null);
    }
  }, [documents]);

  const closeMoveModal = useCallback(() => {
    setMoveModal(null);
    setSelectedFolderId(null);
  }, []);

  const handleMoveSubmit = useCallback(() => {
    if (moveModal) {
      moveDocumentToFolder(moveModal.docId, selectedFolderId);
      closeMoveModal();
    }
  }, [moveModal, selectedFolderId, moveDocumentToFolder, closeMoveModal]);

  // Tags modal handlers
  const openTagsModal = useCallback((docId: string) => {
    const doc = documents.find(d => d.id === docId);
    if (doc) {
      setTagsModal({
        isOpen: true,
        docId,
        docTitle: doc.title,
        currentTags: doc.tags || []
      });
      setTagInput('');
    }
  }, [documents]);

  const closeTagsModal = useCallback(() => {
    setTagsModal(null);
    setTagInput('');
  }, []);

  const handleAddTag = useCallback(() => {
    if (tagsModal && tagInput.trim()) {
      const newTags = [...tagsModal.currentTags];
      if (!newTags.includes(tagInput.trim())) {
        newTags.push(tagInput.trim());
        setTagsModal({ ...tagsModal, currentTags: newTags });
      }
      setTagInput('');
    }
  }, [tagsModal, tagInput]);

  const handleRemoveTag = useCallback((tagToRemove: string) => {
    if (tagsModal) {
      setTagsModal({
        ...tagsModal,
        currentTags: tagsModal.currentTags.filter(t => t !== tagToRemove)
      });
    }
  }, [tagsModal]);

  const handleSaveTags = useCallback(() => {
    if (tagsModal) {
      updateDocument(tagsModal.docId, { tags: tagsModal.currentTags });
      closeTagsModal();
    }
  }, [tagsModal, updateDocument, closeTagsModal]);

  // Handle folder rename
  const handleFolderRename = useCallback((folderId: string, newName: string) => {
    if (newName.trim()) {
      renameFolder(folderId, newName.trim());
    }
    setRenamingFolderId(null);
    setFolderRenameValue('');
  }, [renameFolder]);

  // Handle copy document
  const handleCopyDocument = useCallback((docId: string) => {
    const newId = duplicateDocument(docId);
    if (newId) {
      const newDoc = documents.find(d => d.id === newId);
      if (newDoc) {
        setActiveDocument(newId);
        openDocumentTab(newId, newDoc.title);
      }
    }
  }, [duplicateDocument, documents, setActiveDocument, openDocumentTab]);

  // Handle toggle favorite
  const handleToggleFavorite = useCallback((docId: string) => {
    const doc = documents.find(d => d.id === docId);
    if (doc) {
      updateDocument(docId, { isFavorite: !doc.isFavorite });
    }
  }, [documents, updateDocument]);

  // Handle delete document
  const handleDeleteDocument = useCallback((docId: string) => {
    deleteDocument(docId);
  }, [deleteDocument]);

  // Handle delete folder
  const handleDeleteFolder = useCallback((folderId: string) => {
    deleteFolder(folderId);
  }, [deleteFolder]);

  // Handle batch delete - open confirmation modal
  const openBatchDeleteModal = useCallback(() => {
    if (selectedDocIds.length === 0) return;

    const selectedDocs = documents.filter(d => selectedDocIds.includes(d.id));
    setBatchDeleteModal({
      isOpen: true,
      docIds: selectedDocIds,
      docTitles: selectedDocs.map(d => d.title)
    });
  }, [selectedDocIds, documents]);

  const closeBatchDeleteModal = useCallback(() => {
    setBatchDeleteModal(null);
  }, []);

  const handleBatchDeleteConfirm = useCallback(() => {
    if (!batchDeleteModal) return;

    // Delete all selected documents
    batchDeleteModal.docIds.forEach(docId => {
      deleteDocument(docId);
    });

    // Clear selection and close modal
    clearSelection();
    closeBatchDeleteModal();

    // Exit multi-select mode
    if (isMultiSelectMode) {
      toggleMultiSelectMode();
    }
  }, [batchDeleteModal, deleteDocument, clearSelection, closeBatchDeleteModal, isMultiSelectMode, toggleMultiSelectMode]);

  // Drag handlers for documents
  const handleDragStart = useCallback((e: React.DragEvent, type: 'file' | 'folder', id: string) => {
    setDraggedItem({ type, id });
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', JSON.stringify({ type, id }));
    // Add dragging class for visual feedback
    (e.target as HTMLElement).style.opacity = '0.5';
  }, []);

  const handleDragEnd = useCallback((e: React.DragEvent) => {
    setDraggedItem(null);
    setDropTargetId(null);
    setDropPosition(null);
    (e.target as HTMLElement).style.opacity = '1';
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, targetId: string, targetType: 'file' | 'folder') => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedItem || draggedItem.id === targetId) return;

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const y = e.clientY - rect.top;
    const height = rect.height;

    // Determine drop position based on mouse position
    if (targetType === 'folder') {
      if (y < height * 0.25) {
        setDropPosition('before');
      } else if (y > height * 0.75) {
        setDropPosition('after');
      } else {
        setDropPosition('inside');
      }
    } else {
      setDropPosition(y < height / 2 ? 'before' : 'after');
    }

    setDropTargetId(targetId);
    e.dataTransfer.dropEffect = 'move';
  }, [draggedItem]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    // Only clear if leaving the actual element (not a child)
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (!e.currentTarget.contains(relatedTarget)) {
      setDropTargetId(null);
      setDropPosition(null);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, targetId: string, targetType: 'file' | 'folder') => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedItem || draggedItem.id === targetId) {
      setDraggedItem(null);
      setDropTargetId(null);
      setDropPosition(null);
      return;
    }

    if (draggedItem.type === 'file') {
      if (targetType === 'folder' && dropPosition === 'inside') {
        // Move document to folder
        moveDocumentToFolder(draggedItem.id, targetId === 'root' ? null : targetId);
      } else if (targetType === 'file' && dropPosition) {
        // Reorder document
        reorderDocument(draggedItem.id, targetId, dropPosition as 'before' | 'after');
      }
    } else if (draggedItem.type === 'folder' && targetType === 'folder' && dropPosition) {
      // Reorder folder
      if (dropPosition !== 'inside') {
        reorderFolder(draggedItem.id, targetId, dropPosition as 'before' | 'after');
      }
    }

    setDraggedItem(null);
    setDropTargetId(null);
    setDropPosition(null);
  }, [draggedItem, dropPosition, moveDocumentToFolder, reorderDocument, reorderFolder]);

  // Tree line color
  const treeLineColor = 'rgba(124, 133, 237, 0.3)';

  // Render tree lines
  const renderTreeLines = (level: number, isLastChild: boolean, parentHasMore: boolean[]) => {
    if (level === 0) return null;

    const lines: React.ReactNode[] = [];

    // Vertical lines for parent levels
    for (let i = 0; i < level - 1; i++) {
      if (parentHasMore[i]) {
        lines.push(
          <div
            key={`v-${i}`}
            style={{
              position: 'absolute',
              left: `${i * 16 + 20}px`,
              top: 0,
              bottom: 0,
              width: '1px',
              background: treeLineColor
            }}
          />
        );
      }
    }

    // Vertical line for current level (L-shape or T-shape)
    lines.push(
      <div
        key="v-current"
        style={{
          position: 'absolute',
          left: `${(level - 1) * 16 + 20}px`,
          top: 0,
          height: isLastChild ? '50%' : '100%',
          width: '1px',
          background: treeLineColor
        }}
      />
    );

    // Horizontal connector
    lines.push(
      <div
        key="h"
        style={{
          position: 'absolute',
          left: `${(level - 1) * 16 + 20}px`,
          top: '50%',
          width: '12px',
          height: '1px',
          background: treeLineColor
        }}
      />
    );

    return lines;
  };

  // Render file item with tree support
  const renderFileItem = (doc: Document, level: number = 0, isLastChild: boolean = false, parentHasMore: boolean[] = []) => {
    const isSelected = selectedDocIds.includes(doc.id);
    const isActive = activeDocId === doc.id;
    const isRenaming = renamingId === doc.id;
    const childDocs = getChildDocuments(doc.id);
    const hasChildren = childDocs.length > 0;
    const isExpanded = expandedDocs.has(doc.id);
    const isDropTarget = dropTargetId === doc.id;
    const isDragging = draggedItem?.id === doc.id;

    // Drop indicator styles
    const dropIndicatorStyle = isDropTarget && dropPosition ? {
      boxShadow: dropPosition === 'before'
        ? `inset 0 2px 0 0 ${colors.accent}`
        : `inset 0 -2px 0 0 ${colors.accent}`,
    } : {};

    return (
      <div key={doc.id}>
        <div
          draggable={!isRenaming}
          onDragStart={(e) => handleDragStart(e, 'file', doc.id)}
          onDragEnd={handleDragEnd}
          onDragOver={(e) => handleDragOver(e, doc.id, 'file')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, doc.id, 'file')}
          onClick={(e) => handleFileClick(doc, e)}
          onContextMenu={(e) => handleContextMenu(e, 'file', doc.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 8px',
            paddingLeft: `${level * 16 + 28}px`,
            borderRadius: '4px',
            cursor: isDragging ? 'grabbing' : 'pointer',
            background: isActive ? `${colors.accent}20` : isSelected ? `${colors.accent}10` : 'transparent',
            borderLeft: isActive ? `2px solid ${colors.accent}` : '2px solid transparent',
            transition: 'all 0.15s ease',
            position: 'relative',
            opacity: isDragging ? 0.5 : 1,
            ...dropIndicatorStyle
          }}
          onMouseEnter={(e) => {
            if (!isActive && !isSelected) {
              e.currentTarget.style.background = `${colors.text}08`;
            }
          }}
          onMouseLeave={(e) => {
            if (!isActive && !isSelected) {
              e.currentTarget.style.background = 'transparent';
            }
          }}
        >
          {/* Tree lines */}
          {renderTreeLines(level, isLastChild, parentHasMore)}

          {/* Multi-select checkbox */}
          {isMultiSelectMode && (
            <div style={{ flexShrink: 0 }}>
              {isSelected ? (
                <CheckSquare size={14} color={colors.accent} />
              ) : (
                <Square size={14} color={colors.textSecondary} />
              )}
            </div>
          )}

          {/* Expand/collapse for documents with children */}
          {hasChildren ? (
            <div
              onClick={(e) => {
                e.stopPropagation();
                toggleDocExpand(doc.id);
              }}
              style={{
                flexShrink: 0,
                cursor: 'pointer',
                transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                transition: 'transform 0.15s ease',
                color: colors.textSecondary
              }}
            >
              <ChevronRight size={14} />
            </div>
          ) : (
            <div style={{ width: 14, flexShrink: 0 }} />
          )}

          {/* File icon */}
          <File size={14} color={doc.isAIGenerated ? '#7C85ED' : colors.textSecondary} />

          {/* File name */}
          {isRenaming ? (
            <input
              autoFocus
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              onBlur={() => {
                // Save the new title on blur
                if (renameValue.trim() && renameValue.trim() !== doc.title) {
                  updateDocument(doc.id, { title: renameValue.trim() });
                }
                setRenamingId(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  // Save the new title on Enter
                  if (renameValue.trim() && renameValue.trim() !== doc.title) {
                    updateDocument(doc.id, { title: renameValue.trim() });
                  }
                  setRenamingId(null);
                } else if (e.key === 'Escape') {
                  // Cancel - restore original title
                  setRenameValue(doc.title);
                  setRenamingId(null);
                }
              }}
              onClick={(e) => e.stopPropagation()}
              style={{
                flex: 1,
                background: colors.surface,
                border: `1px solid ${colors.accent}`,
                borderRadius: '4px',
                padding: '2px 6px',
                fontSize: '13px',
                color: colors.text,
                outline: 'none'
              }}
            />
          ) : (
            <span
              style={{
                flex: 1,
                fontSize: '13px',
                color: colors.text,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}
            >
              {doc.title}
            </span>
          )}

          {/* Lock icon */}
          {doc.isLocked && (
            <Lock size={12} color="#DC2626" style={{ flexShrink: 0 }} />
          )}

          {/* AI badge */}
          {doc.isAIGenerated && (
            <Sparkles size={12} color="#7C85ED" style={{ flexShrink: 0 }} />
          )}

          {/* Favorite badge */}
          {doc.isFavorite && !doc.isAIGenerated && (
            <Star size={12} color="#F59E0B" fill="#F59E0B" style={{ flexShrink: 0 }} />
          )}
        </div>

        {/* Render child documents */}
        {hasChildren && isExpanded && (
          <div>
            {childDocs.map((child, index) =>
              renderFileItem(
                child,
                level + 1,
                index === childDocs.length - 1,
                [...parentHasMore, index < childDocs.length - 1]
              )
            )}
          </div>
        )}
      </div>
    );
  };

  // Render folder
  const renderFolder = (folder: { id: string; name: string; icon?: any; color?: string }, isSystem = false) => {
    const isExpanded = expandedFolders.has(folder.id);
    const docs = documentsByFolder[folder.id] || [];
    const Icon = folder.icon || Folder;
    const iconColor = folder.color || colors.textSecondary;
    const isDropTarget = dropTargetId === folder.id;
    const isDragging = draggedItem?.id === folder.id;

    // Always show system folders with helpful hints
    const getEmptyHint = (folderId: string) => {
      switch (folderId) {
        case 'ai-generated': return t.workspace.sidebar.aiGeneratedDesc;
        case 'favorites': return `⭐ ${t.workspace.sidebar.favoritesDesc}`;
        case 'recent': return t.workspace.sidebar.recentDesc;
        case 'trash': return t.workspace.sidebar.trashDesc;
        default: return t.workspace.sidebar.dragFilesHere;
      }
    };

    // Drop indicator styles for folder
    const dropIndicatorStyle = isDropTarget && dropPosition ? {
      boxShadow: dropPosition === 'before'
        ? `inset 0 2px 0 0 ${colors.accent}`
        : dropPosition === 'after'
          ? `inset 0 -2px 0 0 ${colors.accent}`
          : `inset 0 0 0 2px ${colors.accent}`,
      background: dropPosition === 'inside' ? `${colors.accent}10` : undefined,
    } : {};

    return (
      <div key={folder.id} style={{ marginBottom: '2px' }}>
        <div
          draggable={!isSystem && renamingFolderId !== folder.id}
          onDragStart={(e) => !isSystem && handleDragStart(e, 'folder', folder.id)}
          onDragEnd={handleDragEnd}
          onDragOver={(e) => handleDragOver(e, folder.id, 'folder')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, folder.id, 'folder')}
          onClick={() => toggleFolder(folder.id)}
          onContextMenu={(e) => !isSystem && handleContextMenu(e, 'folder', folder.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 8px',
            borderRadius: '4px',
            cursor: isDragging ? 'grabbing' : 'pointer',
            userSelect: 'none',
            transition: 'background 0.15s ease',
            opacity: isDragging ? 0.5 : 1,
            ...dropIndicatorStyle
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = `${colors.text}08`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          <div style={{
            transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
            transition: 'transform 0.15s ease',
            color: colors.textSecondary
          }}>
            <ChevronRight size={14} />
          </div>
          <Icon size={14} color={iconColor} />
          {renamingFolderId === folder.id ? (
            <input
              autoFocus
              value={folderRenameValue}
              onChange={(e) => setFolderRenameValue(e.target.value)}
              onBlur={() => handleFolderRename(folder.id, folderRenameValue)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleFolderRename(folder.id, folderRenameValue);
                } else if (e.key === 'Escape') {
                  setRenamingFolderId(null);
                  setFolderRenameValue('');
                }
              }}
              onClick={(e) => e.stopPropagation()}
              style={{
                flex: 1,
                background: colors.surface,
                border: `1px solid ${colors.accent}`,
                borderRadius: '4px',
                padding: '2px 6px',
                fontSize: '13px',
                color: colors.text,
                outline: 'none'
              }}
            />
          ) : (
            <span style={{
              flex: 1,
              fontSize: '13px',
              fontWeight: 500,
              color: colors.text
            }}>
              {folder.name}
            </span>
          )}
          <span style={{
            fontSize: '11px',
            color: colors.textSecondary,
            background: `${colors.text}08`,
            padding: '1px 6px',
            borderRadius: '10px'
          }}>
            {docs.length}
          </span>
        </div>

        {/* Expanded file list */}
        {isExpanded && (
          <div style={{ marginLeft: '8px' }}>
            {docs.map(doc => renderFileItem(doc))}
            {docs.length === 0 && (
              <div style={{
                padding: '8px 28px',
                fontSize: '11px',
                color: colors.textSecondary,
                fontStyle: 'italic',
                opacity: 0.8
              }}>
                {getEmptyHint(folder.id)}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      data-tour="file-tree"
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: colors.background
      }}
      onClick={closeContextMenu}
    >
      {/* Top toolbar */}
      <div style={{
        padding: '12px',
        borderBottom: `1px solid ${colors.border}`,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        {/* Search box */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: colors.surface,
          border: `1px solid ${colors.border}`,
          borderRadius: '6px',
          padding: '6px 10px'
        }}>
          <Search size={14} color={colors.textSecondary} />
          <input
            type="text"
            placeholder={t.workspace.sidebar.searchDocuments}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '13px',
              color: colors.text
            }}
          />
        </div>

        {/* Action buttons */}
        <div style={{
          display: 'flex',
          gap: '4px'
        }}>
          <button
            data-tour="create-doc"
            onClick={() => handleCreateDocument()}
            title="New Document"
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '6px',
              background: colors.accent,
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 500
            }}
          >
            <FilePlus size={14} />
            New
          </button>
          <button
            data-tour="create-folder"
            onClick={() => setIsCreatingFolder(true)}
            title="New Folder"
            style={{
              padding: '6px 10px',
              background: colors.surface,
              color: colors.text,
              border: `1px solid ${colors.border}`,
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <FolderPlus size={14} />
          </button>
          <button
            onClick={toggleMultiSelectMode}
            title={isMultiSelectMode ? 'Exit Multi-select' : 'Multi-select Mode'}
            style={{
              padding: '6px 10px',
              background: isMultiSelectMode ? `${colors.accent}20` : colors.surface,
              color: isMultiSelectMode ? colors.accent : colors.text,
              border: `1px solid ${isMultiSelectMode ? colors.accent : colors.border}`,
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <CheckSquare size={14} />
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            title="Upload Document"
            style={{
              padding: '6px 10px',
              background: colors.surface,
              color: colors.text,
              border: `1px solid ${colors.border}`,
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Upload size={14} />
          </button>
          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".md,.txt,.json,.html,.htm,.rtf,.xml,.csv"
            multiple
            onChange={(e) => handleFileUpload(e.target.files)}
            style={{ display: 'none' }}
          />
        </div>

        {/* Sort and Display Options */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginTop: '4px'
        }}>
          {/* Sort dropdown */}
          <div style={{ position: 'relative', flex: 1 }}>
            <button
              onClick={() => setShowSortMenu(!showSortMenu)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 10px',
                background: colors.surface,
                color: colors.text,
                border: `1px solid ${colors.border}`,
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              <SortAsc size={14} color={colors.textSecondary} />
              <span style={{ flex: 1, textAlign: 'left' }}>
                {sortMode === 'manual' ? t.workspace.sidebar.manualOrder :
                 sortMode === 'name' ? t.workspace.sidebar.byName :
                 sortMode === 'date-new' ? t.workspace.sidebar.newestFirst : t.workspace.sidebar.oldestFirst}
              </span>
              <ChevronDown size={14} color={colors.textSecondary} />
            </button>

            {/* Sort dropdown menu */}
            {showSortMenu && (
              <>
                <div
                  onClick={() => setShowSortMenu(false)}
                  style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 50
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  marginTop: '4px',
                  background: colors.surface,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  zIndex: 51,
                  overflow: 'hidden'
                }}>
                  {[
                    { value: 'manual', label: t.workspace.sidebar.manualOrder, desc: t.workspace.sidebar.dragToReorder },
                    { value: 'name', label: t.workspace.sidebar.byName, desc: t.workspace.sidebar.aToZ },
                    { value: 'date-new', label: t.workspace.sidebar.newestFirst, desc: t.workspace.sidebar.recentlyUpdated },
                    { value: 'date-old', label: t.workspace.sidebar.oldestFirst, desc: t.workspace.sidebar.earliestUpdated }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSortMode(option.value as typeof sortMode);
                        setShowSortMenu(false);
                      }}
                      style={{
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        padding: '8px 12px',
                        background: sortMode === option.value ? `${colors.accent}10` : 'transparent',
                        border: 'none',
                        borderBottom: `1px solid ${colors.border}`,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <span style={{
                        fontSize: '13px',
                        fontWeight: sortMode === option.value ? 500 : 400,
                        color: sortMode === option.value ? colors.accent : colors.text
                      }}>
                        {option.label}
                      </span>
                      <span style={{
                        fontSize: '11px',
                        color: colors.textSecondary
                      }}>
                        {option.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Show subfolders toggle */}
          <button
            onClick={() => setShowSubfolders(!showSubfolders)}
            title={showSubfolders ? 'Hide subfolders' : 'Show subfolders'}
            style={{
              padding: '6px 10px',
              background: showSubfolders ? `${colors.accent}20` : colors.surface,
              color: showSubfolders ? colors.accent : colors.textSecondary,
              border: `1px solid ${showSubfolders ? colors.accent : colors.border}`,
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '12px'
            }}
          >
            <FolderTree size={14} />
          </button>
        </div>

        {/* Multi-select toolbar */}
        {isMultiSelectMode && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px',
            background: `${colors.accent}10`,
            borderRadius: '6px',
            fontSize: '12px'
          }}>
            <span style={{ color: colors.text }}>
              <strong style={{ color: colors.accent }}>{selectedDocIds.length}</strong> selected
            </span>
            <div style={{ flex: 1 }} />
            <button
              onClick={selectAllDocuments}
              style={{
                padding: '4px 8px',
                background: 'transparent',
                color: colors.accent,
                border: 'none',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              Select All
            </button>
            <button
              onClick={clearSelection}
              style={{
                padding: '4px 8px',
                background: 'transparent',
                color: colors.textSecondary,
                border: 'none',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              Clear
            </button>
            {selectedDocIds.length > 0 && (
              <button
                onClick={openBatchDeleteModal}
                style={{
                  padding: '4px 8px',
                  background: '#EF4444',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Trash2 size={12} />
                Delete
              </button>
            )}
          </div>
        )}

        {/* New folder input */}
        {isCreatingFolder && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <input
              autoFocus
              type="text"
              placeholder="Folder name"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCreateFolder();
                if (e.key === 'Escape') {
                  setIsCreatingFolder(false);
                  setNewFolderName('');
                }
              }}
              style={{
                flex: 1,
                padding: '6px 10px',
                background: colors.surface,
                border: `1px solid ${colors.accent}`,
                borderRadius: '4px',
                fontSize: '13px',
                color: colors.text,
                outline: 'none'
              }}
            />
            <button
              onClick={handleCreateFolder}
              style={{
                padding: '6px',
                background: colors.accent,
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              <Check size={14} />
            </button>
          </div>
        )}
      </div>

      {/* File tree content */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '8px'
      }}>
        {/* System categories */}
        <div style={{ marginBottom: '16px' }}>
          {SYSTEM_FOLDERS.map(folder => renderFolder(folder, true))}
        </div>

        {/* Divider */}
        <div style={{
          height: '1px',
          background: colors.border,
          margin: '8px 0'
        }} />

        {/* User folders */}
        <div style={{ marginBottom: '8px' }}>
          <div style={{
            padding: '4px 8px',
            fontSize: '11px',
            fontWeight: 600,
            color: colors.textSecondary,
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            My Documents
          </div>

          {/* Root documents */}
          {renderFolder({ id: 'root', name: 'All Documents', icon: Folder })}

          {/* User-created folders - sorted by order (only show when showSubfolders is true) */}
          {showSubfolders && sortedFolders.map(folder => renderFolder(folder))}
        </div>
      </div>

      {/* Bottom status bar */}
      <div style={{
        padding: '8px 12px',
        borderTop: `1px solid ${colors.border}`,
        fontSize: '11px',
        color: colors.textSecondary,
        display: 'flex',
        justifyContent: 'space-between'
      }}>
        <span>{documents.filter(d => !d.isDeleted).length} documents</span>
        {selectedDocIds.length > 0 && (
          <span style={{ color: colors.accent }}>
            {selectedDocIds.length} selected
          </span>
        )}
      </div>

      {/* Context menu */}
      {contextMenu && (
        <>
          <div
            onClick={closeContextMenu}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100
            }}
          />
          <div
            style={{
              position: 'fixed',
              left: contextMenu.x,
              top: contextMenu.y,
              zIndex: 101,
              background: colors.surface,
              border: `1px solid ${colors.border}`,
              borderRadius: '8px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              padding: '4px',
              minWidth: '160px'
            }}
          >
            {contextMenu.type === 'file' && (() => {
              const doc = documents.find(d => d.id === contextMenu.id);

              // If document is in trash, show only Restore and Permanent Delete options
              if (doc?.isDeleted) {
                return (
                  <>
                    <ContextMenuItem icon={RotateCcw} label={t.workspace.contextMenu.restore} colors={colors} onClick={() => {
                      // Restore document from trash
                      if (doc) {
                        const { updateDocument } = useDocumentStore.getState();
                        updateDocument(contextMenu.id, { isDeleted: false });
                      }
                      closeContextMenu();
                    }} />
                    <div style={{ height: '1px', background: colors.border, margin: '4px 0' }} />
                    <ContextMenuItem icon={Trash2} label={t.workspace.contextMenu.deletePermanently} colors={colors} onClick={() => {
                      // Permanently delete document
                      const { permanentDeleteDocument } = useDocumentStore.getState();
                      if (permanentDeleteDocument) {
                        permanentDeleteDocument(contextMenu.id);
                      }
                      closeContextMenu();
                    }} danger />
                  </>
                );
              }

              // Normal document context menu
              return (
                <>
                  <ContextMenuItem icon={Edit3} label={t.workspace.contextMenu.rename} colors={colors} onClick={() => {
                    setRenamingId(contextMenu.id);
                    if (doc) setRenameValue(doc.title);
                    closeContextMenu();
                  }} />
                  <ContextMenuItem icon={FilePlus} label={t.workspace.contextMenu.createSubDocument} colors={colors} onClick={() => {
                    const newId = createSubDocument(contextMenu.id, t.workspace.contextMenu.newDocument);
                    setExpandedDocs(prev => new Set([...prev, contextMenu.id]));
                    setActiveDocument(newId);
                    const newDoc = documents.find(d => d.id === newId);
                    if (newDoc) openDocumentTab(newId, newDoc.title);
                    closeContextMenu();
                  }} />
                  <div style={{ height: '1px', background: colors.border, margin: '4px 0' }} />
                  <ContextMenuItem icon={Copy} label={t.workspace.contextMenu.copy} colors={colors} onClick={() => {
                    handleCopyDocument(contextMenu.id);
                    closeContextMenu();
                  }} />
                  <ContextMenuItem icon={Move} label={t.workspace.contextMenu.moveTo} colors={colors} onClick={() => {
                    openMoveModal(contextMenu.id);
                    closeContextMenu();
                  }} />
                  <ContextMenuItem
                    icon={Star}
                    label={doc?.isFavorite ? t.workspace.contextMenu.removeFromFavorites : t.workspace.contextMenu.addToFavorites}
                    colors={colors}
                    onClick={() => {
                      handleToggleFavorite(contextMenu.id);
                      closeContextMenu();
                    }}
                  />
                  <ContextMenuItem icon={Tag} label={t.workspace.contextMenu.addTags} colors={colors} onClick={() => {
                    openTagsModal(contextMenu.id);
                    closeContextMenu();
                  }} />
                  <div style={{ height: '1px', background: colors.border, margin: '4px 0' }} />
                  {doc?.isLocked ? (
                    <>
                      <ContextMenuItem
                        icon={Unlock}
                        label={t.workspace.contextMenu.unlockSession}
                        colors={colors}
                        onClick={() => {
                          openLockModal(contextMenu.id, 'unlock');
                          closeContextMenu();
                        }}
                      />
                      <ContextMenuItem
                        icon={Lock}
                        label={t.workspace.contextMenu.removeLock}
                        colors={colors}
                        onClick={() => {
                          openLockModal(contextMenu.id, 'remove');
                          closeContextMenu();
                        }}
                      />
                    </>
                  ) : (
                    <ContextMenuItem
                      icon={Lock}
                      label={t.workspace.contextMenu.lockWithPassword}
                      colors={colors}
                      onClick={() => {
                        openLockModal(contextMenu.id, 'lock');
                        closeContextMenu();
                      }}
                    />
                  )}
                  <div style={{ height: '1px', background: colors.border, margin: '4px 0' }} />
                  <ContextMenuItem icon={Trash2} label={t.workspace.contextMenu.delete} colors={colors} onClick={() => {
                    handleDeleteDocument(contextMenu.id);
                    closeContextMenu();
                  }} danger />
                </>
              );
            })()}
            {contextMenu.type === 'folder' && (
              <>
                <ContextMenuItem icon={Edit3} label={t.workspace.contextMenu.rename} colors={colors} onClick={() => {
                  const folder = folders.find(f => f.id === contextMenu.id);
                  if (folder) {
                    setRenamingFolderId(contextMenu.id);
                    setFolderRenameValue(folder.name);
                  }
                  closeContextMenu();
                }} />
                <ContextMenuItem icon={FilePlus} label={t.workspace.contextMenu.newDocument} colors={colors} onClick={() => {
                  handleCreateDocument(contextMenu.id);
                  closeContextMenu();
                }} />
                <div style={{ height: '1px', background: colors.border, margin: '4px 0' }} />
                <ContextMenuItem icon={Trash2} label={t.workspace.contextMenu.deleteFolder} colors={colors} onClick={() => {
                  handleDeleteFolder(contextMenu.id);
                  closeContextMenu();
                }} danger />
              </>
            )}
          </div>
        </>
      )}

      {/* Lock/Unlock Password Modal */}
      {lockModal && (
        <>
          <div
            onClick={closeLockModal}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.5)',
              zIndex: 200
            }}
          />
          <div
            style={{
              position: 'fixed',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
              zIndex: 201,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                background: colors.surface,
                borderRadius: '12px',
                padding: '24px',
                width: '100%',
                maxWidth: '320px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                pointerEvents: 'auto',
              }}
            >
            <h3 style={{
              margin: '0 0 8px 0',
              fontSize: '18px',
              fontWeight: 600,
              color: colors.text,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Lock size={20} color={colors.accent} />
              {lockModal.mode === 'lock' ? t.workspace.contextMenu.lockDocument :
               lockModal.mode === 'unlock' ? t.workspace.contextMenu.unlockDocument : t.workspace.contextMenu.removeDocLock}
            </h3>
            <p style={{
              margin: '0 0 16px 0',
              fontSize: '13px',
              color: colors.textSecondary
            }}>
              {lockModal.mode === 'lock'
                ? `${t.workspace.publishModal.setPasswordFor} "${lockModal.docTitle}"`
                : `${lockModal.mode === 'unlock' ? t.workspace.publishModal.enterPasswordFor : t.workspace.publishModal.removePasswordFor} "${lockModal.docTitle}"`
              }
            </p>

            {lockError && (
              <div style={{
                padding: '8px 12px',
                background: '#FEE2E2',
                borderRadius: '6px',
                color: '#DC2626',
                fontSize: '13px',
                marginBottom: '12px'
              }}>
                {lockError}
              </div>
            )}

            <div style={{ marginBottom: '12px' }}>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 500,
                color: colors.textSecondary,
                marginBottom: '4px'
              }}>
                {t.workspace.publishModal.password}
              </label>
              <input
                type="password"
                value={lockPassword}
                onChange={(e) => setLockPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLockSubmit()}
                autoFocus
                placeholder={t.workspace.publishModal.enterPassword}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: colors.background,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  fontSize: '14px',
                  color: colors.text,
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            {lockModal.mode === 'lock' && (
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: colors.textSecondary,
                  marginBottom: '4px'
                }}>
                  {t.workspace.publishModal.confirmPassword}
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLockSubmit()}
                  placeholder={t.workspace.publishModal.confirmPassword}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: colors.background,
                    border: `1px solid ${colors.border}`,
                    borderRadius: '6px',
                    fontSize: '14px',
                    color: colors.text,
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            )}

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={closeLockModal}
                style={{
                  padding: '8px 16px',
                  background: 'transparent',
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: colors.text,
                  fontSize: '13px'
                }}
              >
                {t.workspace.publishModal.cancel}
              </button>
              <button
                onClick={handleLockSubmit}
                style={{
                  padding: '8px 16px',
                  background: lockModal.mode === 'remove' ? '#DC2626' : colors.accent,
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: '#fff',
                  fontSize: '13px',
                  fontWeight: 500
                }}
              >
                {lockModal.mode === 'lock' ? t.workspace.contextMenu.lockDocument :
                 lockModal.mode === 'unlock' ? t.workspace.contextMenu.unlockDocument : t.workspace.contextMenu.removeDocLock}
              </button>
            </div>
            </div>
          </div>
        </>
      )}

      {/* Move Modal */}
      {moveModal && (
        <>
          <div
            onClick={closeMoveModal}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.5)',
              zIndex: 200
            }}
          />
          <div
            style={{
              position: 'fixed',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
              zIndex: 201,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                background: colors.surface,
                borderRadius: '12px',
                padding: '24px',
                width: '100%',
                maxWidth: '320px',
                maxHeight: '400px',
                overflowY: 'auto',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                pointerEvents: 'auto',
              }}
            >
            <h3 style={{
              margin: '0 0 8px 0',
              fontSize: '18px',
              fontWeight: 600,
              color: colors.text,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Move size={20} color={colors.accent} />
              {t.workspace.contextMenu.moveDocument}
            </h3>
            <p style={{
              margin: '0 0 16px 0',
              fontSize: '13px',
              color: colors.textSecondary
            }}>
              {t.workspace.contextMenu.selectFolder} "{moveModal.docTitle}"
            </p>

            <div style={{
              maxHeight: '200px',
              overflowY: 'auto',
              marginBottom: '16px',
              border: `1px solid ${colors.border}`,
              borderRadius: '8px'
            }}>
              {/* Root option */}
              <div
                onClick={() => setSelectedFolderId(null)}
                style={{
                  padding: '10px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  background: selectedFolderId === null ? `${colors.accent}20` : 'transparent',
                  borderBottom: `1px solid ${colors.border}`
                }}
              >
                <Folder size={16} color={colors.textSecondary} />
                <span style={{ fontSize: '13px', color: colors.text }}>{t.workspace.contextMenu.rootNoFolder}</span>
                {selectedFolderId === null && (
                  <Check size={16} color={colors.accent} style={{ marginLeft: 'auto' }} />
                )}
              </div>

              {/* User folders - sorted by order */}
              {sortedFolders.map(folder => (
                <div
                  key={folder.id}
                  onClick={() => setSelectedFolderId(folder.id)}
                  style={{
                    padding: '10px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    background: selectedFolderId === folder.id ? `${colors.accent}20` : 'transparent',
                    borderBottom: `1px solid ${colors.border}`
                  }}
                >
                  <Folder size={16} color={colors.textSecondary} />
                  <span style={{ fontSize: '13px', color: colors.text }}>{folder.name}</span>
                  {selectedFolderId === folder.id && (
                    <Check size={16} color={colors.accent} style={{ marginLeft: 'auto' }} />
                  )}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={closeMoveModal}
                style={{
                  padding: '8px 16px',
                  background: 'transparent',
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: colors.text,
                  fontSize: '13px'
                }}
              >
                {t.workspace.publishModal.cancel}
              </button>
              <button
                onClick={handleMoveSubmit}
                style={{
                  padding: '8px 16px',
                  background: colors.accent,
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: '#fff',
                  fontSize: '13px',
                  fontWeight: 500
                }}
              >
                {t.workspace.contextMenu.move}
              </button>
            </div>
            </div>
          </div>
        </>
      )}

      {/* Tags Modal */}
      {tagsModal && (
        <>
          <div
            onClick={closeTagsModal}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.5)',
              zIndex: 200
            }}
          />
          <div
            style={{
              position: 'fixed',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
              zIndex: 201,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                background: colors.surface,
                borderRadius: '12px',
                padding: '24px',
                width: '100%',
                maxWidth: '360px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                pointerEvents: 'auto',
              }}
            >
            <h3 style={{
              margin: '0 0 8px 0',
              fontSize: '18px',
              fontWeight: 600,
              color: colors.text,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Tag size={20} color={colors.accent} />
              {t.workspace.contextMenu.manageTags}
            </h3>
            <p style={{
              margin: '0 0 16px 0',
              fontSize: '13px',
              color: colors.textSecondary
            }}>
              {t.workspace.contextMenu.addRemoveTags} "{tagsModal.docTitle}"
            </p>

            {/* Current tags */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '16px',
              minHeight: '32px'
            }}>
              {tagsModal.currentTags.length === 0 ? (
                <span style={{ fontSize: '12px', color: colors.textSecondary, fontStyle: 'italic' }}>
                  {t.workspace.contextMenu.noTagsAdded}
                </span>
              ) : (
                tagsModal.currentTags.map(tag => (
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
                      fontSize: '12px'
                    }}
                  >
                    {tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        color: colors.accent,
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      ×
                    </button>
                  </span>
                ))
              )}
            </div>

            {/* Add tag input */}
            <div style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '16px'
            }}>
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
                placeholder={t.workspace.contextMenu.enterTagName}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  background: colors.background,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  fontSize: '13px',
                  color: colors.text,
                  outline: 'none'
                }}
              />
              <button
                onClick={handleAddTag}
                disabled={!tagInput.trim()}
                style={{
                  padding: '8px 12px',
                  background: tagInput.trim() ? colors.accent : colors.border,
                  border: 'none',
                  borderRadius: '6px',
                  cursor: tagInput.trim() ? 'pointer' : 'not-allowed',
                  color: '#fff',
                  fontSize: '13px'
                }}
              >
                {t.workspace.contextMenu.add}
              </button>
            </div>

            {/* AI Auto-Tag Button */}
            <button
              onClick={() => {
                // AI auto-tag: generate suggested tags from document content
                const doc = documents.find(d => d.id === tagsModal?.docId);
                if (!doc) return;

                // Simple keyword extraction (in production, use AI service)
                const content = doc.content.toLowerCase();
                const commonTags = [
                  'api', 'documentation', 'guide', 'tutorial', 'reference',
                  'technical', 'product', 'feature', 'update', 'changelog',
                  'design', 'architecture', 'backend', 'frontend', 'database',
                  'security', 'performance', 'testing', 'deployment', 'integration'
                ];

                const suggestedTags = commonTags.filter(tag =>
                  content.includes(tag) && !tagsModal?.currentTags.includes(tag)
                ).slice(0, 3);

                if (suggestedTags.length > 0 && tagsModal) {
                  setTagsModal({
                    ...tagsModal,
                    currentTags: [...tagsModal.currentTags, ...suggestedTags]
                  });
                }
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '10px',
                background: `linear-gradient(135deg, ${colors.accent}15, ${colors.accent}25)`,
                border: `1px solid ${colors.accent}40`,
                borderRadius: '8px',
                cursor: 'pointer',
                color: colors.accent,
                fontSize: '13px',
                fontWeight: 500,
                marginBottom: '16px',
              }}
            >
              <Sparkles size={14} />
              {t.workspace.contextMenu.aiAutoTag}
            </button>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={closeTagsModal}
                style={{
                  padding: '8px 16px',
                  background: 'transparent',
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: colors.text,
                  fontSize: '13px'
                }}
              >
                {t.workspace.publishModal.cancel}
              </button>
              <button
                onClick={handleSaveTags}
                style={{
                  padding: '8px 16px',
                  background: colors.accent,
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: '#fff',
                  fontSize: '13px',
                  fontWeight: 500
                }}
              >
                {t.workspace.contextMenu.saveTags}
              </button>
            </div>
            </div>
          </div>
        </>
      )}

      {/* Batch Delete Confirmation Modal */}
      {batchDeleteModal && (
        <>
          <div
            onClick={closeBatchDeleteModal}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.5)',
              zIndex: 200
            }}
          />
          <div
            style={{
              position: 'fixed',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
              zIndex: 201,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                background: colors.surface,
                borderRadius: '12px',
                padding: '24px',
                width: '100%',
                maxWidth: '400px',
                maxHeight: '500px',
                overflowY: 'auto',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                pointerEvents: 'auto',
              }}
            >
            <h3 style={{
              margin: '0 0 8px 0',
              fontSize: '18px',
              fontWeight: 600,
              color: '#EF4444',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Trash2 size={20} />
              {t.workspace.contextMenu.confirmBatchDelete}
            </h3>
            <p style={{
              margin: '0 0 16px 0',
              fontSize: '13px',
              color: colors.textSecondary
            }}>
              {t.workspace.contextMenu.batchDeleteDesc}
            </p>

            {/* Document list preview */}
            <div style={{
              maxHeight: '200px',
              overflowY: 'auto',
              marginBottom: '16px',
              border: `1px solid ${colors.border}`,
              borderRadius: '8px',
              background: colors.background
            }}>
              {batchDeleteModal.docTitles.map((title, index) => (
                <div
                  key={batchDeleteModal.docIds[index]}
                  style={{
                    padding: '10px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    borderBottom: index < batchDeleteModal.docTitles.length - 1 ? `1px solid ${colors.border}` : 'none'
                  }}
                >
                  <File size={14} color={colors.textSecondary} />
                  <span style={{
                    fontSize: '13px',
                    color: colors.text,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {title}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={closeBatchDeleteModal}
                style={{
                  padding: '10px 20px',
                  background: 'transparent',
                  border: `1px solid ${colors.border}`,
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: colors.text,
                  fontSize: '14px'
                }}
              >
                {t.workspace.publishModal.cancel}
              </button>
              <button
                onClick={handleBatchDeleteConfirm}
                style={{
                  padding: '10px 20px',
                  background: '#EF4444',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Trash2 size={14} />
                {t.workspace.contextMenu.deleteDocuments}
              </button>
            </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Context menu item component
function ContextMenuItem({
  icon: Icon,
  label,
  colors,
  onClick,
  danger = false
}: {
  icon: any;
  label: string;
  colors: any;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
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
        color: danger ? '#EF4444' : colors.text,
        textAlign: 'left',
        transition: 'background 0.15s ease'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = danger ? '#EF444420' : `${colors.text}08`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'transparent';
      }}
    >
      <Icon size={14} />
      {label}
    </button>
  );
}

export default FileTree;
