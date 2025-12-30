import { useRef, useEffect } from 'react';

interface HeatmapData {
  date: string;
  count: number;
}

interface IngestionHeatmapProps {
  data: HeatmapData[];
}

export function IngestionHeatmap({ data }: IngestionHeatmapProps) {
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
      const cellSize = Math.max(6, Math.min(12, containerWidth / 60));
      const gap = 2;
      const cols = 52; // weeks
      const rows = 7; // days

      canvas.width = cols * (cellSize + gap);
      canvas.height = rows * (cellSize + gap);

      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Black-white-gray + blue-violet accent color system
      const colorScale = [
        '#F3F4F6', // gray-100 - No activity
        '#E5E7EB', // gray-200 - Very low activity
        '#D1D5DB', // gray-300 - Low activity
        '#9CA3AF', // gray-400 - Medium-low activity
        '#B8BCEF', // Blue-violet 20% - Medium activity
        '#9BA1EE', // Blue-violet 50% - Medium-high activity
        '#6C63FF'  // Blue-Violet 100% - High activity
      ];

      // Generate pixel grid
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const index = row * cols + col;
          const dataPoint = data[index];
          const count = dataPoint?.count || 0;

          // Grayscale base, blue-violet accent for high activity
          let color = colorScale[0];
          if (count > 80) color = colorScale[6];      // Blue-violet - Highest
          else if (count > 60) color = colorScale[5]; // Blue-violet light
          else if (count > 40) color = colorScale[4]; // Blue-violet lighter
          else if (count > 20) color = colorScale[3]; // Gray
          else if (count > 10) color = colorScale[2];
          else if (count > 0) color = colorScale[1];

          const x = col * (cellSize + gap);
          const y = row * (cellSize + gap);

          ctx.fillStyle = color;
          ctx.fillRect(x, y, cellSize, cellSize);

          // High activity area glow effect
          if (count > 60) {
            ctx.shadowBlur = 4;
            ctx.shadowColor = '#6C63FF';
            ctx.fillRect(x, y, cellSize, cellSize);
            ctx.shadowBlur = 0;
          }
        }
      }
    };

    updateCanvas();

    // Responsive resize observer
    const resizeObserver = new ResizeObserver(updateCanvas);
    resizeObserver.observe(container);

    return () => resizeObserver.disconnect();
  }, [data]);

  return (
    <div className="h-full flex flex-col" ref={containerRef}>
      <h3 
        className="text-base font-semibold text-gray-900 mb-4"
        style={{ 
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600
        }}
      >
        Ingestion Traffic
      </h3>
      <div className="flex-1 flex items-center justify-center overflow-hidden">
        <canvas 
          ref={canvasRef}
          className="max-w-full"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
      <div 
        className="flex justify-between mt-4 text-xs text-gray-500"
        style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
      >
        <span>52 weeks ago</span>
        <span>Today</span>
      </div>
    </div>
  );
}