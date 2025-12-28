import { useState, useRef, useEffect, ReactNode } from 'react';

interface ResizablePanelLayoutProps {
  leftPanel: ReactNode;
  centerPanel: ReactNode;
  rightPanel: ReactNode | null;
  leftMinWidth?: number;
  leftDefaultWidth?: number;
  rightMinWidth?: number;
  rightDefaultWidth?: number;
}

/**
 * Simple Resizable Panel Layout
 * Desktop only - mobile uses fixed layout
 */
export function ResizablePanelLayout({
  leftPanel,
  centerPanel,
  rightPanel,
  leftMinWidth = 200,
  leftDefaultWidth = 256,
  rightMinWidth = 320,
  rightDefaultWidth = 480
}: ResizablePanelLayoutProps) {
  const [leftWidth, setLeftWidth] = useState(leftDefaultWidth);
  const [rightWidth, setRightWidth] = useState(rightDefaultWidth);
  const [isResizingLeft, setIsResizingLeft] = useState(false);
  const [isResizingRight, setIsResizingRight] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle left panel resize
  useEffect(() => {
    if (!isResizingLeft) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const containerLeft = containerRef.current.getBoundingClientRect().left;
      const newWidth = Math.max(leftMinWidth, Math.min(480, e.clientX - containerLeft));
      setLeftWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsResizingLeft(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isResizingLeft, leftMinWidth]);

  // Handle right panel resize
  useEffect(() => {
    if (!isResizingRight) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const containerRight = containerRef.current.getBoundingClientRect().right;
      const newWidth = Math.max(rightMinWidth, Math.min(720, containerRight - e.clientX));
      setRightWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsResizingRight(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isResizingRight, rightMinWidth]);

  return (
    <div ref={containerRef} className="flex-1 flex overflow-hidden relative">
      {/* Left Panel */}
      <div style={{ width: leftWidth, flexShrink: 0 }}>
        {leftPanel}
      </div>

      {/* Left Resize Handle */}
      <div
        onMouseDown={() => setIsResizingLeft(true)}
        className="group relative cursor-col-resize hover:bg-[var(--color-primary)] transition-colors"
        style={{
          width: '4px',
          flexShrink: 0,
          background: 'var(--color-border)',
        }}
      >
        <div 
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-[var(--color-border)] group-hover:bg-[var(--color-primary)] transition-colors"
        />
      </div>

      {/* Center Panel */}
      <div className="flex-1 overflow-hidden">
        {centerPanel}
      </div>

      {/* Right Panel */}
      {rightPanel && (
        <>
          {/* Right Resize Handle */}
          <div
            onMouseDown={() => setIsResizingRight(true)}
            className="group relative cursor-col-resize hover:bg-[var(--color-primary)] transition-colors"
            style={{
              width: '4px',
              flexShrink: 0,
              background: 'var(--color-border)',
            }}
          >
            <div 
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-[var(--color-border)] group-hover:bg-[var(--color-primary)] transition-colors"
            />
          </div>

          <div style={{ width: rightWidth, flexShrink: 0 }}>
            {rightPanel}
          </div>
        </>
      )}
    </div>
  );
}
