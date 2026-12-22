import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-/<>';

interface DecryptTextProps {
  text: string;
  className?: string;
  immediate?: boolean;
  delayMs?: number;
  as?: 'h1' | 'h2' | 'h3' | 'span';
}

export function DecryptText({
  text,
  className = '',
  immediate = false,
  delayMs = 0,
  as = 'h2',
}: DecryptTextProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [displayText, setDisplayText] = useState(text);
  const [hasStarted, setHasStarted] = useState(immediate || prefersReduced);
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReduced || immediate) {
      setHasStarted(true);
      return;
    }

    const el = elementRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, prefersReduced]);

  useEffect(() => {
    if (!hasStarted || prefersReduced) {
      setDisplayText(text);
      return;
    }

    let frameId = 0;
    let timeoutId = 0;
    let iteration = 0;
    const totalLength = text.length;
    const stepPerFrame = Math.max(0.42, totalLength / 32);

    const startScramble = () => {
      const animate = () => {
        iteration += stepPerFrame;
        const resolved = Math.floor(iteration);

        const next = text
          .split('')
          .map((char, idx) => {
            if (char === ' ' || char === '\n') return char;
            if (idx < resolved) return text[idx];
            return CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
          })
          .join('');

        setDisplayText(next);

        if (resolved < totalLength) {
          frameId = window.requestAnimationFrame(animate);
        } else {
          setDisplayText(text);
        }
      };

      frameId = window.requestAnimationFrame(animate);
    };

    if (delayMs > 0) {
      timeoutId = window.setTimeout(startScramble, delayMs);
    } else {
      startScramble();
    }

    return () => {
      window.clearTimeout(timeoutId);
      window.cancelAnimationFrame(frameId);
    };
  }, [hasStarted, text, delayMs, prefersReduced]);

  const setRef = (node: HTMLElement | null) => {
    elementRef.current = node;
  };

  const Tag = as;

  return (
    <Tag ref={setRef} aria-label={text} className={className}>
      <span aria-hidden="true">{displayText}</span>
    </Tag>
  );
}
