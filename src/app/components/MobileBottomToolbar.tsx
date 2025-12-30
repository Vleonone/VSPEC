import { useState, useEffect } from 'react';
import { 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Code,
  Eye,
  Edit3,
  MoreHorizontal,
  Heading1,
  Heading2,
  Link as LinkIcon
} from 'lucide-react';

interface MobileBottomToolbarProps {
  editorMode: 'edit' | 'preview';
  onModeChange: (mode: 'edit' | 'preview') => void;
  onFormatClick: (format: string) => void;
}

export function MobileBottomToolbar({ 
  editorMode, 
  onModeChange,
  onFormatClick 
}: MobileBottomToolbarProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide when scrolling down, show when scrolling up or stopped
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);

      // Show after 2 seconds of stopped scrolling
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [lastScrollY]);

  const toolbarButtons = [
    { icon: Bold, action: 'bold', label: 'Bold' },
    { icon: Italic, action: 'italic', label: 'Italic' },
    { icon: List, action: 'ul', label: 'Bullet List' },
    { icon: Code, action: 'code', label: 'Code' }
  ];

  const moreButtons = [
    { icon: Heading1, action: 'h1', label: 'Heading 1' },
    { icon: Heading2, action: 'h2', label: 'Heading 2' },
    { icon: ListOrdered, action: 'ol', label: 'Numbered List' },
    { icon: LinkIcon, action: 'link', label: 'Link' }
  ];

  return (
    <>
      {/* More menu overlay */}
      {showMoreMenu && (
        <div
          className="xl:hidden fixed inset-0 z-40 bg-black/20"
          onClick={() => setShowMoreMenu(false)}
        />
      )}

      {/* More menu popup */}
      {showMoreMenu && (
        <div
          className="xl:hidden fixed bottom-20 right-4 z-50 p-3 rounded-2xl"
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-3d-elevated)',
            minWidth: '200px'
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            {moreButtons.map((btn) => (
              <button
                key={btn.action}
                onClick={() => {
                  onFormatClick(btn.action);
                  setShowMoreMenu(false);
                }}
                className="flex flex-col items-center gap-1 p-3 rounded-lg transition-all hover:bg-[#7C85ED]/10"
                style={{
                  background: 'var(--color-bg-subtle)'
                }}
              >
                <btn.icon className="w-5 h-5" style={{ color: 'var(--color-text-primary)' }} />
                <span style={{
                  fontSize: '10px',
                  color: 'var(--color-text-secondary)',
                  fontWeight: '500'
                }}>
                  {btn.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bottom toolbar */}
      <div
        className="xl:hidden fixed bottom-0 left-0 right-0 z-30 transition-transform duration-300"
        style={{
          transform: isVisible ? 'translateY(0)' : 'translateY(100%)',
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderTop: '1px solid var(--color-border)',
          boxShadow: '0 -2px 12px rgba(0, 0, 0, 0.08)'
        }}
      >
        <div className="flex items-center justify-between px-4 py-3">
          {/* Mode switcher */}
          <div className="flex gap-1 p-1 rounded-lg" style={{ background: 'var(--color-bg-subtle)' }}>
            <button
              onClick={() => onModeChange('edit')}
              className="px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5"
              style={{
                background: editorMode === 'edit' ? 'var(--color-surface)' : 'transparent',
                color: editorMode === 'edit' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                fontSize: '13px',
                fontWeight: editorMode === 'edit' ? '600' : '400',
                boxShadow: editorMode === 'edit' ? 'var(--shadow-sm)' : 'none'
              }}
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit</span>
            </button>
            <button
              onClick={() => onModeChange('preview')}
              className="px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5"
              style={{
                background: editorMode === 'preview' ? 'var(--color-surface)' : 'transparent',
                color: editorMode === 'preview' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                fontSize: '13px',
                fontWeight: editorMode === 'preview' ? '600' : '400',
                boxShadow: editorMode === 'preview' ? 'var(--shadow-sm)' : 'none'
              }}
            >
              <Eye className="w-4 h-4" />
              <span>Preview</span>
            </button>
          </div>

          {/* Formatting tools - Only show in edit mode */}
          {editorMode === 'edit' && (
            <div className="flex items-center gap-2">
              {toolbarButtons.map((btn) => (
                <button
                  key={btn.action}
                  onClick={() => onFormatClick(btn.action)}
                  className="p-2 rounded-lg transition-all hover:bg-[#7C85ED]/10 active:scale-95"
                  style={{ background: 'var(--color-bg-subtle)' }}
                  aria-label={btn.label}
                >
                  <btn.icon className="w-5 h-5" style={{ color: 'var(--color-text-primary)' }} />
                </button>
              ))}

              {/* More button */}
              <button
                onClick={() => setShowMoreMenu(!showMoreMenu)}
                className="p-2 rounded-lg transition-all hover:bg-[#7C85ED]/10 active:scale-95"
                style={{ 
                  background: showMoreMenu ? 'var(--color-primary)' : 'var(--color-bg-subtle)',
                  color: showMoreMenu ? '#FFFFFF' : 'var(--color-text-primary)'
                }}
                aria-label="More options"
              >
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Safe area spacer for iOS */}
        <div className="h-safe-area-inset-bottom" style={{ height: 'env(safe-area-inset-bottom, 0px)' }} />
      </div>
    </>
  );
}
