import { useEffect, useRef } from 'react';

interface Node {
  id: string;
  x: number;
  y: number;
  citations: number;
  label: string;
}

interface ClusterMapProps {
  nodes: Node[];
}

export function ClusterMap({ nodes }: ClusterMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateCanvas = () => {
      // Responsive size calculation
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight - 100; // Subtract header and legend height
      const width = Math.min(containerWidth, 500);
      const height = Math.min(containerHeight, 350);

      canvas.width = width;
      canvas.height = height;

      ctx.imageSmoothingEnabled = false;

      // Black-white-gray base, orange accent for high citations
      const colorLow = '#D1D5DB';    // gray-300 - Low citations
      const colorMedium = '#9CA3AF'; // gray-400 - Medium citations
      const colorHigh = '#FF4F00';   // International Orange - High citations
      const colorLine = '#E5E7EB';   // gray-200 - Connection lines

      const drawGraph = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Scale node positions to fit canvas
        const scaleX = width / 400;
        const scaleY = height / 300;

        // Draw connections (lines between nodes)
        ctx.strokeStyle = colorLine;
        ctx.lineWidth = 1;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const node1 = nodes[i];
            const node2 = nodes[j];
            const distance = Math.sqrt(
              Math.pow(node2.x - node1.x, 2) + Math.pow(node2.y - node1.y, 2)
            );

            // Only draw connection if nodes are close
            if (distance < 150) {
              ctx.beginPath();
              ctx.moveTo(node1.x * scaleX, node1.y * scaleY);
              ctx.lineTo(node2.x * scaleX, node2.y * scaleY);
              ctx.stroke();
            }
          }
        }

        // Draw nodes
        nodes.forEach((node) => {
          const radius = Math.max(4, Math.min(20, node.citations / 2));
          
          // Gray base, orange accent for high citations
          const color = node.citations > 50 
            ? colorHigh      // Orange - High citations
            : node.citations > 20 
            ? colorMedium    // Medium gray
            : colorLow;      // Light gray

          const x = node.x * scaleX;
          const y = node.y * scaleY;

          // Draw node circle
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();

          // High citation node glow effect
          if (node.citations > 50) {
            ctx.shadowBlur = 8;
            ctx.shadowColor = '#FF4F00';
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          }

          // Draw label for larger nodes
          if (node.citations > 40) {
            ctx.fillStyle = '#111827'; // gray-900
            ctx.font = '10px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(node.label, x, y + radius + 12);
          }
        });
      };

      drawGraph();
    };

    updateCanvas();

    // Responsive resize observer
    const resizeObserver = new ResizeObserver(updateCanvas);
    resizeObserver.observe(container);

    return () => resizeObserver.disconnect();
  }, [nodes]);

  return (
    <div className="h-full flex flex-col" ref={containerRef}>
      <h3 
        className="text-base font-semibold text-gray-900 mb-4"
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600
        }}
      >
        Knowledge Graph
      </h3>
      <div className="flex-1 flex items-center justify-center overflow-hidden">
        <canvas 
          ref={canvasRef}
          className="max-w-full"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
      <div 
        className="flex flex-wrap gap-4 mt-4"
        style={{ 
          fontFamily: 'Inter, sans-serif'
        }}
      >
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#D1D5DB' }} />
          <span className="text-xs text-gray-600">Low Citations</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#9CA3AF' }} />
          <span className="text-xs text-gray-600">Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FF4F00' }} />
          <span className="text-xs text-gray-600">High Citations</span>
        </div>
      </div>
    </div>
  );
}