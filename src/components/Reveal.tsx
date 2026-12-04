'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  direction?: 'up' | 'left' | 'right';
  className?: string;
}

export function Reveal({
  children,
  delayMs = 0,
  direction = 'up',
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const fromVars =
      direction === 'left'
        ? { x: -24, opacity: 0 }
        : direction === 'right'
          ? { x: 24, opacity: 0 }
          : { y: 24, opacity: 0 };

    const ctx = gsap.context(() => {
      gsap.from(el, {
        ...fromVars,
        duration: 0.65,
        delay: delayMs / 1000,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [delayMs, direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
