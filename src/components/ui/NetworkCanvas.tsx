import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulseOffset: number;
}

interface NetworkCanvasProps {
  className?: string;
}

export function NetworkCanvas({ className = '' }: NetworkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: NodePoint[] = [];

    const pointer = { x: -9999, y: -9999, active: false };

    const buildNodes = () => {
      const area = width * height;
      const isCompact = width < 768;
      const targetCount = isCompact
        ? Math.min(28, Math.max(16, Math.floor(area / 18000)))
        : Math.min(58, Math.max(28, Math.floor(area / 20000)));

      nodes = Array.from({ length: targetCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        radius: 1.5 + (i % 3) * 0.65,
        pulseOffset: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      buildNodes();
      drawFrame(0);
    };

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);

      const linkDist = width < 768 ? 110 : 145;
      const pointerDist = 175;

      // Update positions only when animation is enabled
      if (!prefersReduced) {
        for (const node of nodes) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;

          node.x = Math.max(0, Math.min(width, node.x));
          node.y = Math.max(0, Math.min(height, node.y));

          if (pointer.active) {
            const dx = node.x - pointer.x;
            const dy = node.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < pointerDist) {
              const force = (1 - dist / pointerDist) * 0.045;
              node.x += (dx / dist) * force * 8;
              node.y += (dy / dist) * force * 8;
            }
          }
        }
      }

      // Draw links between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(57, 255, 136, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Draw cursor link when pointer is near
        if (pointer.active && !prefersReduced) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < pointerDist) {
            const alpha = (1 - pdist / pointerDist) * 0.42;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(57, 255, 136, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      const t = timeMs * 0.002;
      for (const node of nodes) {
        const pulse = prefersReduced ? 0.5 : 0.45 + Math.sin(t + node.pulseOffset) * 0.3;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(57, 255, 136, ${pulse.toFixed(3)})`;
        ctx.fill();
      }
    };

    const tick = (timeMs: number) => {
      if (!isVisible || !isTabActive || prefersReduced) {
        rafId = 0;
        return;
      }
      drawFrame(timeMs);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!prefersReduced && isVisible && isTabActive && rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );

    const handleVisibility = () => {
      isTabActive = !document.hidden;
      if (isTabActive) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const resizeObserver = new ResizeObserver(resize);

    resize();
    observer.observe(container);
    resizeObserver.observe(container);
    window.addEventListener('visibilitychange', handleVisibility);
    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    if (!prefersReduced) {
      startLoop();
    }

    return () => {
      stopLoop();
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('visibilitychange', handleVisibility);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [prefersReduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-auto absolute inset-0 overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
