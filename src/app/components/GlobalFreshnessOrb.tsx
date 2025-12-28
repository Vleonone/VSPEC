import { useEffect, useRef } from 'react';

interface GlobalFreshnessOrbProps {
  trustScore: number; // 0-100
}

export function GlobalFreshnessOrb({ trustScore }: GlobalFreshnessOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    const updateCanvas = () => {
      // Responsive size calculation
      const containerWidth = container.clientWidth;
      const size = Math.min(containerWidth - 40, 200);
      canvas.width = size;
      canvas.height = size;

      // Black-white-gray base, blue-violet for low score warning
      const color = trustScore >= 70 
        ? '#4B5563'  // gray-600 - High trust (gray = stable)
        : trustScore >= 40 
        ? '#6B7280'  // gray-500 - Medium trust
        : '#7C85ED'; // Blue-Violet - Low trust (warning)

      const drawOrb = (rotation: number) => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = (canvas.width / 2) * 0.8;

        // Draw wireframe sphere
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;

        // Latitude lines
        for (let i = -2; i <= 2; i++) {
          const y = centerY + (i * radius / 2.5);
          const r = Math.sqrt(radius * radius - Math.pow(i * radius / 2.5, 2));
          
          ctx.beginPath();
          ctx.ellipse(centerX, y, r, r / 3, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Longitude lines (with rotation)
        for (let i = 0; i < 8; i++) {
          const angle = (i * Math.PI / 4) + rotation;
          
          ctx.beginPath();
          for (let t = 0; t <= Math.PI * 2; t += 0.1) {
            const x = centerX + radius * Math.sin(t) * Math.cos(angle);
            const y = centerY + radius * Math.cos(t);
            const z = radius * Math.sin(t) * Math.sin(angle);
            
            // Simple perspective
            const scale = 1 / (1 + z / 500);
            const px = centerX + (x - centerX) * scale;
            const py = centerY + (y - centerY) * scale;
            
            if (t === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }

        // Draw outer circle
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Low score warning glow
        if (trustScore < 40) {
          ctx.shadowBlur = 12;
          ctx.shadowColor = '#7C85ED';
          ctx.beginPath();
          ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
      };

      let rotation = 0;
      const animate = () => {
        rotation += 0.005;
        drawOrb(rotation);
        animationId = requestAnimationFrame(animate);
      };

      animate();
    };

    updateCanvas();

    // Responsive resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (animationId) cancelAnimationFrame(animationId);
      updateCanvas();
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [trustScore]);

  // Text color: blue-violet warning for low score
  const textColor = trustScore >= 70 
    ? '#4B5563' 
    : trustScore >= 40 
    ? '#6B7280' 
    : '#7C85ED';

  return (
    <div className="flex flex-col items-center justify-center h-full" ref={containerRef}>
      <canvas 
        ref={canvasRef}
        className="mb-4"
      />
      <div className="text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
        <div className="text-sm text-gray-600 mb-1" style={{ fontWeight: 500 }}>
          Trust Score
        </div>
        <div 
          className="text-3xl font-bold"
          style={{ 
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            color: textColor
          }}
        >
          {trustScore}%
        </div>
        {trustScore < 40 && (
          <div className="text-xs mt-1" style={{ color: '#7C85ED', fontWeight: 500 }}>
            ⚠️ Needs attention
          </div>
        )}
      </div>
    </div>
  );
}