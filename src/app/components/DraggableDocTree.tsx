import { useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { FileText, FolderOpen, Folder, ChevronDown, ChevronRight, GripVertical } from 'lucide-react';

interface DocTreeItem {
  id: string;
  title: string;
  type: 'folder' | 'doc';
  expanded?: boolean;
  children?: DocTreeItem[];
}

interface DraggableDocItemProps {
  item: DocTreeItem;
  level: number;
  activeDoc: string;
  onMove: (dragId: string, dropId: string, position: 'before' | 'after' | 'inside') => void;
  onToggle: (id: string) => void;
  onSelect: (id: string) => void;
}

interface DragItem {
  id: string;
  type: 'DOC_ITEM';
}

function DraggableDocItem({ item, level, activeDoc, onMove, onToggle, onSelect }: DraggableDocItemProps) {
  const [dropPosition, setDropPosition] = useState<'before' | 'after' | 'inside' | null>(null);

  const [{ isDragging }, drag, preview] = useDrag<DragItem, unknown, { isDragging: boolean }>({
    type: 'DOC_ITEM',
    item: { id: item.id, type: 'DOC_ITEM' },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [{ isOver }, drop] = useDrop<DragItem, unknown, { isOver: boolean }>({
    accept: 'DOC_ITEM',
    hover: (draggedItem, monitor) => {
      if (draggedItem.id === item.id) return;

      const hoverBoundingRect = (monitor.getClientOffset() as any);
      if (!hoverBoundingRect) return;

      const dropRef = document.getElementById(`doc-item-${item.id}`);
      if (!dropRef) return;

      const rect = dropRef.getBoundingClientRect();
      const hoverClientY = hoverBoundingRect.y - rect.top;
      const hoverMiddleY = (rect.bottom - rect.top) / 2;

      if (item.type === 'folder') {
        if (hoverClientY < hoverMiddleY / 2) {
          setDropPosition('before');
        } else if (hoverClientY > rect.height - hoverMiddleY / 2) {
          setDropPosition('after');
        } else {
          setDropPosition('inside');
        }
      } else {
        if (hoverClientY < hoverMiddleY) {
          setDropPosition('before');
        } else {
          setDropPosition('after');
        }
      }
    },
    drop: (draggedItem) => {
      if (draggedItem.id !== item.id && dropPosition) {
        onMove(draggedItem.id, item.id, dropPosition);
      }
      setDropPosition(null);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const getDropIndicatorStyle = () => {
    if (!isOver || !dropPosition) return {};

    const baseStyle = {
      position: 'absolute' as const,
      left: 0,
      right: 0,
      height: '2px',
      background: '#7C85ED',
      zIndex: 10,
    };

    if (dropPosition === 'before') {
      return { ...baseStyle, top: '-1px' };
    } else if (dropPosition === 'after') {
      return { ...baseStyle, bottom: '-1px' };
    } else if (dropPosition === 'inside') {
      return {
        position: 'absolute' as const,
        inset: 0,
        background: 'rgba(124, 133, 237, 0.1)',
        border: '2px dashed #7C85ED',
        borderRadius: '8px',
        zIndex: 10,
      };
    }
    return {};
  };

  const combinedRef = (node: HTMLDivElement | null) => {
    drag(node);
    drop(node);
  };

  return (
    <div
      id={`doc-item-${item.id}`}
      ref={preview}
      className="relative"
      style={{
        opacity: isDragging ? 0.5 : 1,
        marginLeft: level > 0 ? '20px' : '0',
      }}
    >
      {isOver && <div style={getDropIndicatorStyle()} />}

      {item.type === 'folder' ? (
        <div>
          <div
            ref={combinedRef}
            className="group w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-opacity-80 transition-colors cursor-move"
            style={{
              background: item.expanded ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
              fontSize: 'var(--font-functional-size)',
            }}
          >
            <GripVertical 
              className="w-3 h-3 opacity-0 group-hover:opacity-50 transition-opacity flex-shrink-0" 
              style={{ color: 'var(--color-text-muted)' }}
            />
            <button
              onClick={() => onToggle(item.id)}
              className="flex items-center gap-2 flex-1 min-w-0"
              style={{
                color: 'var(--color-text-primary)',
                fontFamily: 'var(--font-sans)',
                fontWeight: '400'
              }}
            >
              {item.expanded ? (
                <ChevronDown className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--color-text-secondary)' }} />
              ) : (
                <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--color-text-secondary)' }} />
              )}
              {item.expanded ? (
                <FolderOpen className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--color-primary)' }} />
              ) : (
                <Folder className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--color-text-secondary)' }} />
              )}
              <span className="truncate" style={{ 
                color: 'inherit',
                fontSize: 'var(--font-functional-size)',
                fontWeight: '400'
              }}>
                {item.title}
              </span>
            </button>
          </div>

          {item.expanded && item.children && (
            <div className="relative ml-6 mt-1 space-y-1">
              <div
                className="absolute left-0 top-0 bottom-0"
                style={{
                  width: '1px',
                  background: 'rgba(124, 133, 237, 0.2)',
                  marginLeft: '10px',
                }}
              />
              {item.children.map((child) => (
                <div key={child.id} className="relative">
                  <div
                    className="absolute left-0"
                    style={{
                      width: '10px',
                      height: '1px',
                      background: 'rgba(124, 133, 237, 0.2)',
                      top: '50%',
                      marginLeft: '10px',
                    }}
                  />
                  <DraggableDocItem
                    item={child}
                    level={level + 1}
                    activeDoc={activeDoc}
                    onMove={onMove}
                    onToggle={onToggle}
                    onSelect={onSelect}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div
          ref={combinedRef}
          onClick={() => onSelect(item.id)}
          className="group w-full flex items-center gap-2 px-2 py-1.5 rounded transition-colors cursor-move"
          style={{
            background: activeDoc === item.id ? 'var(--color-primary)' : 'transparent',
            color: activeDoc === item.id ? 'var(--color-bg-base)' : 'var(--color-text-primary)',
            fontSize: 'var(--font-functional-size)',
          }}
        >
          <GripVertical 
            className="w-3 h-3 opacity-0 group-hover:opacity-50 transition-opacity flex-shrink-0" 
            style={{ color: activeDoc === item.id ? 'var(--color-bg-base)' : 'var(--color-text-muted)' }}
          />
          <FileText className="w-4 h-4 flex-shrink-0" />
          <span className="truncate flex-1 text-left">{item.title}</span>
        </div>
      )}
    </div>
  );
}

interface DraggableDocTreeProps {
  items: DocTreeItem[];
  activeDoc: string;
  onSelect: (id: string) => void;
}

export function DraggableDocTree({ items: initialItems, activeDoc, onSelect }: DraggableDocTreeProps) {
  const [items, setItems] = useState<DocTreeItem[]>(initialItems);

  const handleMove = (dragId: string, dropId: string, position: 'before' | 'after' | 'inside') => {
    // Find and remove the dragged item
    let draggedItem: DocTreeItem | null = null;
    
    const removeItem = (items: DocTreeItem[]): DocTreeItem[] => {
      return items.reduce((acc: DocTreeItem[], item) => {
        if (item.id === dragId) {
          draggedItem = item;
          return acc;
        }
        if (item.children) {
          const newChildren = removeItem(item.children);
          return [...acc, { ...item, children: newChildren }];
        }
        return [...acc, item];
      }, []);
    };

    // Insert the dragged item at the new position
    const insertItem = (items: DocTreeItem[]): DocTreeItem[] => {
      return items.reduce((acc: DocTreeItem[], item, index) => {
        if (item.id === dropId) {
          if (position === 'before') {
            return [...acc, draggedItem!, item];
          } else if (position === 'after') {
            return [...acc, item, draggedItem!];
          } else if (position === 'inside' && item.type === 'folder') {
            return [...acc, {
              ...item,
              expanded: true,
              children: [...(item.children || []), draggedItem!]
            }];
          }
        }
        
        if (item.children) {
          const newChildren = insertItem(item.children);
          return [...acc, { ...item, children: newChildren }];
        }
        return [...acc, item];
      }, []);
    };

    const itemsWithoutDragged = removeItem(items);
    if (draggedItem) {
      const newItems = insertItem(itemsWithoutDragged);
      setItems(newItems);
    }
  };

  const handleToggle = (id: string) => {
    const toggleRecursive = (items: DocTreeItem[]): DocTreeItem[] => {
      return items.map(item => {
        if (item.id === id) {
          return { ...item, expanded: !item.expanded };
        }
        if (item.children) {
          return { ...item, children: toggleRecursive(item.children) };
        }
        return item;
      });
    };

    setItems(toggleRecursive(items));
  };

  return (
    <div className="space-y-1">
      {items.map((item) => (
        <DraggableDocItem
          key={item.id}
          item={item}
          level={0}
          activeDoc={activeDoc}
          onMove={handleMove}
          onToggle={handleToggle}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}