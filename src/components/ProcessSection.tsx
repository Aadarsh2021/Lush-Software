'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/lushData';
import { Reveal } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    if (!section || !rail) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from(rail, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="border-b border-[#E8E7EF] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#5145CD]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F36B21]" aria-hidden="true" />
            04 / Process
          </p>
          <h2 className="mt-2.5 text-3xl font-bold text-[#171923] sm:text-4xl">
            Development Process
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#626274]">
            Four structured stages from initial scope to production launch.
          </p>
        </Reveal>

        <div className="relative mt-10">
          <div
            ref={railRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-9 hidden h-[2px] bg-gradient-to-r from-[#5145CD] to-[#F36B21] opacity-40 lg:block"
          />

          <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="rounded-2xl border border-[#E8E7EF] bg-[#FAFAFC] p-6 shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-[#5145CD]/60"
              >
                <Reveal delayMs={idx * 75}>
                  <span className="font-['JetBrains_Mono'] tabular-nums inline-flex rounded-md bg-[#5145CD]/10 px-2.5 py-1 text-xs font-bold text-[#5145CD]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#171923]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#626274]">{item.detail}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
