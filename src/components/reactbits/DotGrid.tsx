import { useEffect, useRef } from 'react';

interface DotGridProps {
  className?: string;
  baseColor?: string;
  activeColor?: string;
  dotSize?: number;
  gap?: number;
  proximity?: number;
}

export function DotGrid({
  className = '',
  baseColor = 'rgba(18, 21, 28, 0.13)',
  activeColor = 'rgba(22, 66, 155, 0.65)',
  dotSize = 1.6,
  gap = 28,
  proximity = 130,
}: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handlePointerLeave = () => {
      pointerRef.current = { x: -9999, y: -9999 };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    parent.addEventListener('pointerleave', handlePointerLeave);

    let rafId: number;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const { x: px, y: py } = pointerRef.current;

      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const startX = (width % gap) / 2;
      const startY = (height % gap) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const dx = startX + c * gap;
          const dy = startY + r * gap;
          const dist = Math.hypot(dx - px, dy - py);

          if (dist < proximity) {
            const factor = 1 - dist / proximity;
            ctx.fillStyle = activeColor;
            ctx.beginPath();
            ctx.arc(dx, dy, dotSize + factor * 1.6, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = baseColor;
            ctx.beginPath();
            ctx.arc(dx, dy, dotSize, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      ro.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      parent.removeEventListener('pointerleave', handlePointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, [activeColor, baseColor, dotSize, gap, proximity]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
