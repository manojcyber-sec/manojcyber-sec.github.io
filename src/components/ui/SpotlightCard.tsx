import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  accentColor?: 'green' | 'alert';
}

export function SpotlightCard({
  children,
  className = '',
  as = 'div',
  href,
  target,
  rel,
  accentColor = 'green',
}: SpotlightCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [spot, setSpot] = useState({ x: 50, y: 50, visible: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  const handleMouseLeave = () => {
    setSpot((s) => ({ ...s, visible: false }));
  };

  const rgba =
    accentColor === 'alert' ? 'rgba(255, 77, 94, 0.16)' : 'rgba(57, 255, 136, 0.13)';
  const borderRgba =
    accentColor === 'alert' ? 'rgba(255, 77, 94, 0.42)' : 'rgba(57, 255, 136, 0.45)';

  const commonProps = {
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    className: `group relative overflow-hidden rounded-2xl border border-[#39ff88]/14 bg-[#0c1410] transition-colors duration-200 hover:border-[#39ff88]/32 ${className}`,
  };

  const overlay = !prefersReduced && (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spot.visible ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, ${rgba}, transparent 68%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spot.visible ? 1 : 0,
          padding: '1px',
          background: `radial-gradient(220px circle at ${spot.x}px ${spot.y}px, ${borderRgba}, transparent 70%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
    </>
  );

  if (as === 'a') {
    return (
      <a
        ref={(el) => {
          ref.current = el;
        }}
        href={href}
        target={target}
        rel={rel}
        {...commonProps}
      >
        {overlay}
        <div className="relative z-10 h-full">{children}</div>
      </a>
    );
  }

  if (as === 'article') {
    return (
      <article
        ref={(el) => {
          ref.current = el;
        }}
        {...commonProps}
      >
        {overlay}
        <div className="relative z-10 h-full">{children}</div>
      </article>
    );
  }

  return (
    <div
      ref={(el) => {
        ref.current = el;
      }}
      {...commonProps}
    >
      {overlay}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
