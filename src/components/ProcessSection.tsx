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
      className="border-b border-[#E2E5E0] bg-[#FBFBF9] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold text-[#111613] sm:text-4xl">
            Development Process
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#525C56]">
            Four structured stages from initial scope to production launch.
          </p>
        </Reveal>

        <div className="relative mt-10">
          <div
            ref={railRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-9 hidden h-[2px] bg-[#0C6B4E]/35 lg:block"
          />

          <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="rounded-xl border border-[#D4D8D2] bg-white p-6 shadow-[0_4px_0_#E2E5E0] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#111613]"
              >
                <Reveal delayMs={idx * 75}>
                  <span className="font-['JetBrains_Mono'] tabular-nums inline-flex rounded border border-[#0C6B4E]/25 bg-[#E6F2ED] px-2.5 py-0.5 text-xs font-semibold text-[#0C6B4E]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#111613]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525C56]">{item.detail}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
