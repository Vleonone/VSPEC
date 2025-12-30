import React, { useState, useRef } from 'react';
import { FileText, FolderOpen, Folder, ChevronDown, ChevronRight, Lock, Star, GripVertical } from 'lucide-react';
import { DocumentContextMenu, getDocumentContextMenuItems } from './DocumentContextMenu';
import { DocumentPasswordModal } from './DocumentPasswordModal';
import { logger } from '../../lib/logger';

export interface DocTreeItem {
  id: string;
  title: string;
  type: 'folder' | 'doc';
  expanded?: boolean;
  locked?: boolean;
  favorite?: boolean;
  password?: string;
  children?: DocTreeItem[];
}

interface SimpleDocItemProps {
  item: DocTreeItem;
  level: number;
  activeDoc: string;
  onToggle: (id: string) => void;
  onSelect: (id: string) => void;
  onContextMenu: (e: React.MouseEvent, item: DocTreeItem) => void;
  isDarkBg?: boolean;
  isLastChild?: boolean;
  parentHasMore?: boolean[];
  onDragStart: (id: string) => void;
  onDragOver: (e: React.DragEvent, id: string) => void;
  onDrop: (id: string) => void;
  dragOverId: string | null;
}

function SimpleDocItem({ 
  item, 
  level, 
  activeDoc, 
  onToggle, 
  onSelect, 
  onContextMenu, 
  isDarkBg = false,
  isLastChild = false,
  parentHasMore = [],
  onDragStart,
  onDragOver,
  onDrop,
  dragOverId
}: SimpleDocItemProps) {
  const isActive = activeDoc === item.id;
  const hasChildren = item.children && item.children.length > 0;
  const isExpanded = item.expanded;
  const isDragOver = dragOverId === item.id;

  // Generate tree lines
  const renderTreeLines = () => {
    const lines: React.ReactNode[] = [];
    const lineColor = isDarkBg ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)';
    
    // Vertical lines for each parent level
    for (let i = 0; i < level; i++) {
      if (parentHasMore[i]) {
        lines.push(
          <div
            key={`vline-${i}`}
            style={{
              position: 'absolute',
              left: `${i * 16 + 16}px`,
              top: 0,
              bottom: 0,
              width: '1px',
              background: lineColor,
            }}
          />
        );
      }
    }

    // Horizontal connector line
    if (level > 0) {
      lines.push(
        <div
          key="hline"
          style={{
            position: 'absolute',
            left: `${(level - 1) * 16 + 16}px`,
            top: '50%',
            width: '12px',
            height: '1px',
            background: lineColor,
          }}
        />
      );
      
      // Corner piece (L-shape for last child, T-shape otherwise)
      lines.push(
        <div
          key="corner"
          style={{
            position: 'absolute',
            left: `${(level - 1) * 16 + 16}px`,
            top: isLastChild ? 0 : 0,
            bottom: isLastChild ? '50%' : 0,
            width: '1px',
            background: lineColor,
          }}
        />
      );
    }

    return lines;
  };

  return (
    <div>
      <div
        id={`doc-item-${item.id}`}
        draggable
        onDragStart={(e) => {
          e.dataTransfer.effectAllowed = 'move';
          onDragStart(item.id);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          onDragOver(e, item.id);
        }}
        onDrop={(e) => {
          e.preventDefault();
          onDrop(item.id);
        }}
        className={`
          flex items-center gap-1 px-2 py-1.5 rounded-md cursor-pointer
          transition-all duration-200 group relative
          ${isActive 
            ? 'bg-[#7C85ED] text-white' 
            : isDarkBg 
              ? 'text-gray-300 hover:bg-white/10' 
              : 'text-gray-700 hover:bg-gray-100'
          }
          ${isDragOver ? 'ring-2 ring-[#7C85ED] ring-opacity-50' : ''}
        `}
        style={{
          paddingLeft: `${level * 16 + 8}px`,
          marginTop: isDragOver ? '2px' : '0',
          marginBottom: isDragOver ? '2px' : '0',
        }}
        onClick={() => {
          if (item.type === 'folder') {
            onToggle(item.id);
          } else {
            onSelect(item.id);
          }
        }}
        onContextMenu={(e) => onContextMenu(e, item)}
      >
        {/* Tree connection lines */}
        {renderTreeLines()}

        {/* Drag handle */}
        <div 
          className="opacity-0 group-hover:opacity-60 transition-opacity cursor-grab active:cursor-grabbing flex-shrink-0"
          style={{ marginRight: '2px' }}
        >
          <GripVertical size={12} />
        </div>
        {hasChildren && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggle(item.id);
            }}
            className="flex-shrink-0"
          >
            {isExpanded ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
          </button>
        )}
        
        {!hasChildren && <div style={{ width: '16px' }} />}

        <div className="flex-shrink-0">
          {item.type === 'folder' ? (
            isExpanded ? (
              <FolderOpen size={16} />
            ) : (
              <Folder size={16} />
            )
          ) : (
            <FileText size={16} />
          )}
        </div>

        <span className="flex-1 truncate text-sm">
          {item.title}
        </span>

        {/* Lock icon for locked documents */}
        {item.locked && (
          <Lock 
            size={14} 
            style={{ 
              color: isActive ? 'rgba(255, 255, 255, 0.9)' : '#DC2626',
              flexShrink: 0
            }} 
          />
        )}

        {/* Star icon for favorite documents */}
        {item.favorite && (
          <Star 
            size={14} 
            style={{ 
              color: isActive ? 'rgba(255, 255, 255, 0.9)' : '#F59E0B',
              fill: isActive ? 'rgba(255, 255, 255, 0.9)' : '#F59E0B',
              flexShrink: 0
            }} 
          />
        )}
      </div>

      {hasChildren && isExpanded && (
        <div>
          {item.children?.map((child, index) => {
            const isLast = index === (item.children?.length || 0) - 1;
            const newParentHasMore = [...parentHasMore, !isLast];
            
            return (
              <SimpleDocItem
                key={child.id}
                item={child}
                level={level + 1}
                activeDoc={activeDoc}
                onToggle={onToggle}
                onSelect={onSelect}
                onContextMenu={onContextMenu}
                isDarkBg={isDarkBg}
                isLastChild={isLast}
                parentHasMore={newParentHasMore}
                onDragStart={onDragStart}
                onDragOver={onDragOver}
                onDrop={onDrop}
                dragOverId={dragOverId}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

interface SimpleDocTreeProps {
  items: DocTreeItem[];
  activeDoc: string;
  onSelect: (id: string) => void;
  isDarkBg?: boolean;
}

export function SimpleDocTree({ items: initialItems, activeDoc, onSelect, isDarkBg = false }: SimpleDocTreeProps) {
  const [items, setItems] = useState<DocTreeItem[]>(initialItems);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; item: DocTreeItem } | null>(null);
  const [passwordModal, setPasswordModal] = useState<{ 
    isOpen: boolean; 
    mode: 'set' | 'verify'; 
    item: DocTreeItem | null;
  }>({
    isOpen: false,
    mode: 'set',
    item: null
  });
  
  // Drag and drop state
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const handleDragStart = (id: string) => {
    setDraggedId(id);
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    if (draggedId && draggedId !== id) {
      setDragOverId(id);
    }
  };

  const handleDrop = (targetId: string) => {
    if (!draggedId || draggedId === targetId) {
      setDraggedId(null);
      setDragOverId(null);
      return;
    }

    // Find and move item
    const moveItem = (items: DocTreeItem[], parentId: string | null = null): { items: DocTreeItem[], draggedItem: DocTreeItem | null } => {
      let draggedItem: DocTreeItem | null = null;
      
      // First pass: remove dragged item
      const removeFromList = (list: DocTreeItem[]): DocTreeItem[] => {
        return list.filter(item => {
          if (item.id === draggedId) {
            draggedItem = item;
            return false;
          }
          if (item.children) {
            item.children = removeFromList(item.children);
          }
          return true;
        });
      };

      const newItems = removeFromList([...items]);
      
      if (!draggedItem) return { items: newItems, draggedItem: null };

      // Second pass: insert at target position
      const insertAtTarget = (list: DocTreeItem[]): DocTreeItem[] => {
        const result: DocTreeItem[] = [];
        for (const item of list) {
          if (item.id === targetId) {
            result.push(draggedItem!);
          }
          result.push({
            ...item,
            children: item.children ? insertAtTarget(item.children) : undefined
          });
        }
        return result;
      };

      return { items: insertAtTarget(newItems), draggedItem };
    };

    const { items: newItems } = moveItem(items);
    setItems(newItems);
    setDraggedId(null);
    setDragOverId(null);
  };

  const handleToggle = (id: string) => {
    const toggleItem = (items: DocTreeItem[]): DocTreeItem[] => {
      return items.map((item) => {
        if (item.id === id) {
          return { ...item, expanded: !item.expanded };
        }
        if (item.children) {
          return { ...item, children: toggleItem(item.children) };
        }
        return item;
      });
    };
    setItems(toggleItem(items));
  };

  const updateItem = (id: string, updates: Partial<DocTreeItem>) => {
    const update = (items: DocTreeItem[]): DocTreeItem[] => {
      return items.map((item) => {
        if (item.id === id) {
          return { ...item, ...updates };
        }
        if (item.children) {
          return { ...item, children: update(item.children) };
        }
        return item;
      });
    };
    setItems(update(items));
  };

  const handleContextMenu = (e: React.MouseEvent, item: DocTreeItem) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, item });
  };

  const handleContextMenuSelect = (actionId: string) => {
    if (!contextMenu) return;

    const item = contextMenu.item;

    switch (actionId) {
      case 'lock':
        setPasswordModal({ isOpen: true, mode: 'set', item });
        break;

      case 'unlock':
        if (item.password) {
          setPasswordModal({ isOpen: true, mode: 'verify', item });
        } else {
          updateItem(item.id, { locked: false, password: undefined });
        }
        break;

      case 'favorite':
        updateItem(item.id, { favorite: !item.favorite });
        break;

      case 'rename':
        const newTitle = prompt('Enter new name:', item.title);
        if (newTitle && newTitle.trim()) {
          updateItem(item.id, { title: newTitle.trim() });
        }
        break;

      case 'copy-link':
        navigator.clipboard.writeText(`https://vspec.ai/docs/${item.id}`);
        // Visual feedback - briefly highlight the item
        const el = document.getElementById(`doc-item-${item.id}`);
        if (el) {
          el.style.outline = '2px solid #7C85ED';
          setTimeout(() => el.style.outline = 'none', 500);
        }
        break;

      case 'delete':
        if (confirm(`Are you sure you want to delete "${item.title}"?`)) {
          // Remove item from tree
          const removeItem = (items: DocTreeItem[]): DocTreeItem[] => {
            return items.filter(i => {
              if (i.id === item.id) return false;
              if (i.children) i.children = removeItem(i.children);
              return true;
            });
          };
          setItems(removeItem(items));
        }
        break;

      case 'download':
        // Simulate export
        const exportData = JSON.stringify({ id: item.id, title: item.title, type: item.type }, null, 2);
        const blob = new Blob([exportData], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${item.title.replace(/\s+/g, '-').toLowerCase()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        break;

      case 'move':
        // Disabled - show nothing (feature not ready)
        logger.debug('Move feature not implemented yet');
        break;

      case 'details':
        // Could open a modal, for now log
        logger.debug('Document Details:', { id: item.id, title: item.title, type: item.type, locked: item.locked, favorite: item.favorite });
        break;

      case 'new-doc':
        // Add new document to current folder
        if (item.type === 'folder') {
          const newDoc: DocTreeItem = {
            id: `doc-${Date.now()}`,
            title: 'Untitled Document',
            type: 'doc'
          };
          const addToFolder = (items: DocTreeItem[]): DocTreeItem[] => {
            return items.map(i => {
              if (i.id === item.id && i.type === 'folder') {
                return { ...i, children: [...(i.children || []), newDoc], expanded: true };
              }
              if (i.children) return { ...i, children: addToFolder(i.children) };
              return i;
            });
          };
          setItems(addToFolder(items));
        }
        break;

      case 'new-folder':
        // Add new folder
        if (item.type === 'folder') {
          const newFolder: DocTreeItem = {
            id: `folder-${Date.now()}`,
            title: 'New Folder',
            type: 'folder',
            children: []
          };
          const addToFolder = (items: DocTreeItem[]): DocTreeItem[] => {
            return items.map(i => {
              if (i.id === item.id && i.type === 'folder') {
                return { ...i, children: [...(i.children || []), newFolder], expanded: true };
              }
              if (i.children) return { ...i, children: addToFolder(i.children) };
              return i;
            });
          };
          setItems(addToFolder(items));
        }
        break;

      default:
        logger.debug('Action:', actionId, item);
    }

    setContextMenu(null);
  };

  const handlePasswordConfirm = (password: string) => {
    if (!passwordModal.item) return;

    const item = passwordModal.item;

    if (passwordModal.mode === 'set') {
      updateItem(item.id, { 
        locked: true, 
        password: password 
      });
      // Visual feedback
      const el = document.getElementById(`doc-item-${item.id}`);
      if (el) {
        el.style.outline = '2px solid #DC2626';
        setTimeout(() => el.style.outline = 'none', 500);
      }
    } else {
      if (password === item.password) {
        updateItem(item.id, { 
          locked: false, 
          password: undefined 
        });
        // Visual feedback
        const el = document.getElementById(`doc-item-${item.id}`);
        if (el) {
          el.style.outline = '2px solid #10B981';
          setTimeout(() => el.style.outline = 'none', 500);
        }
      } else {
        // Wrong password - shake animation
        const el = document.getElementById(`doc-item-${item.id}`);
        if (el) {
          el.style.animation = 'shake 0.3s';
          setTimeout(() => el.style.animation = '', 300);
        }
        return;
      }
    }

    setPasswordModal({ isOpen: false, mode: 'set', item: null });
  };

  return (
    <>
      <div 
        className="space-y-0.5"
        onDragEnd={() => {
          setDraggedId(null);
          setDragOverId(null);
        }}
      >
        {items.map((item, index) => (
          <SimpleDocItem
            key={item.id}
            item={item}
            level={0}
            activeDoc={activeDoc}
            onToggle={handleToggle}
            onSelect={onSelect}
            onContextMenu={handleContextMenu}
            isDarkBg={isDarkBg}
            isLastChild={index === items.length - 1}
            parentHasMore={[]}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            dragOverId={dragOverId}
          />
        ))}
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <DocumentContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          items={getDocumentContextMenuItems(
            contextMenu.item.type === 'folder',
            contextMenu.item.locked || false,
            contextMenu.item.favorite || false
          )}
          onSelect={handleContextMenuSelect}
          onClose={() => setContextMenu(null)}
        />
      )}

      {/* Password Modal */}
      <DocumentPasswordModal
        isOpen={passwordModal.isOpen}
        mode={passwordModal.mode}
        documentTitle={passwordModal.item?.title || ''}
        onClose={() => setPasswordModal({ isOpen: false, mode: 'set', item: null })}
        onConfirm={handlePasswordConfirm}
      />
    </>
  );
}
