import { useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Edit3, 
  Trash2, 
  Copy, 
  Star, 
  Download, 
  FolderInput,
  Info,
  Lock,
  Unlock,
  FilePlus,
  FolderPlus
} from 'lucide-react';

export interface ContextMenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  danger?: boolean;
  divider?: boolean;
  locked?: boolean;
}

interface DocumentContextMenuProps {
  x: number;
  y: number;
  items: ContextMenuItem[];
  onSelect: (id: string) => void;
  onClose: () => void;
}

export function DocumentContextMenu({ x, y, items, onSelect, onClose }: DocumentContextMenuProps) {
  useEffect(() => {
    const handleClick = () => onClose();
    const handleScroll = () => onClose();
    
    document.addEventListener('click', handleClick);
    document.addEventListener('scroll', handleScroll, true);
    
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('scroll', handleScroll, true);
    };
  }, [onClose]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const adjustedX = Math.min(x, window.innerWidth - 250);
  const adjustedY = Math.min(y, window.innerHeight - (items.length * 40 + 16));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.1 }}
      style={{
        position: 'fixed',
        left: `${adjustedX}px`,
        top: `${adjustedY}px`,
        width: '240px',
        background: '#FFFFFF',
        border: '1px solid #E5E7EB',
        borderRadius: '10px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
        padding: '8px',
        zIndex: 10000,
        userSelect: 'none'
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {items.map((item, index) => (
        <div key={item.id}>
          {item.divider && index > 0 && (
            <div style={{
              height: '1px',
              background: '#E5E7EB',
              margin: '6px 0'
            }} />
          )}
          <button
            onClick={() => {
              onSelect(item.id);
              onClose();
            }}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 12px',
              background: 'transparent',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: '500',
              color: item.danger ? '#DC2626' : item.locked ? '#7C85ED' : '#374151',
              transition: 'background 0.15s',
              textAlign: 'left'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = item.danger 
                ? 'rgba(220, 38, 38, 0.05)' 
                : item.locked
                  ? 'rgba(124, 133, 237, 0.08)'
                  : '#F3F4F6';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <div style={{ 
              width: '18px', 
              height: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              {item.icon}
            </div>
            <span style={{ flex: 1 }}>{item.label}</span>
          </button>
        </div>
      ))}
    </motion.div>
  );
}

export function getDocumentContextMenuItems(
  isFolder: boolean,
  isLocked: boolean,
  isFavorite: boolean
): ContextMenuItem[] {
  const items: ContextMenuItem[] = [];

  if (isFolder) {
    items.push(
      { id: 'new-doc', label: 'New Document', icon: <FilePlus className="w-4 h-4" /> },
      { id: 'new-folder', label: 'New Folder', icon: <FolderPlus className="w-4 h-4" /> },
      { id: 'rename', label: 'Rename', icon: <Edit3 className="w-4 h-4" />, divider: true }
    );
  } else {
    if (isLocked) {
      items.push({ 
        id: 'unlock', 
        label: 'Unlock Document', 
        icon: <Unlock className="w-4 h-4" />,
        locked: true
      });
    } else {
      items.push({ 
        id: 'lock', 
        label: 'Lock Document', 
        icon: <Lock className="w-4 h-4" />,
        locked: true
      });
      items.push(
        { id: 'rename', label: 'Rename', icon: <Edit3 className="w-4 h-4" />, divider: true }
      );
    }
  }

  items.push(
    { id: 'favorite', label: isFavorite ? 'Remove from Favorites' : 'Add to Favorites', icon: <Star className="w-4 h-4" /> },
    { id: 'copy-link', label: 'Copy Link', icon: <Copy className="w-4 h-4" /> },
    { id: 'move', label: 'Move to...', icon: <FolderInput className="w-4 h-4" /> },
    { id: 'download', label: 'Export', icon: <Download className="w-4 h-4" /> },
    { id: 'details', label: 'View Details', icon: <Info className="w-4 h-4" />, divider: true },
    { id: 'delete', label: 'Delete', icon: <Trash2 className="w-4 h-4" />, danger: true }
  );

  return items;
}
