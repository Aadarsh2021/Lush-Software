'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const [label, setLabel] = useState<string>('');

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const xTo = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const yTo = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });
    const dotXTo = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const dotYTo = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    const onMove = (e: PointerEvent) => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        ring.style.visibility = 'visible';
        dot.style.visibility = 'visible';
      }
      xTo(e.clientX);
      yTo(e.clientY);
      dotXTo(e.clientX);
      dotYTo(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      const nextLabel = target?.getAttribute('data-cursor') ?? '';
      setLabel(nextLabel);
    };

    const onLeave = () => {
      visibleRef.current = false;
      ring.style.visibility = 'hidden';
      dot.style.visibility = 'hidden';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const hasLabel = label.length > 0;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ visibility: 'hidden' }}
        className={`pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,background-color,border-color] duration-200 ${
          hasLabel
            ? 'flex h-16 w-16 items-center justify-center border-[#80602F] bg-[#80602F]/90 text-[10px] font-bold tracking-wider text-white shadow-lg'
            : 'h-8 w-8 border-[#80602F]/55 bg-transparent'
        }`}
      >
        {hasLabel ? label : null}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{ visibility: 'hidden' }}
        className={`pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#80602F] transition-opacity duration-150 ${
          hasLabel ? 'h-0 w-0 opacity-0' : 'h-1.5 w-1.5 opacity-100'
        }`}
      />
    </>
  );
}
