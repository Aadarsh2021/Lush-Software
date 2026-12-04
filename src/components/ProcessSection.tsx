'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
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
    const badges = Array.from(section.querySelectorAll<HTMLElement>('[data-process-badge]'));

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rail,
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: 'left center',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'center 45%',
            scrub: 0.6,
            onUpdate: (trigger) => {
              const activeIndex = Math.min(
                badges.length - 1,
                Math.floor(trigger.progress * badges.length)
              );

              badges.forEach((badge, index) => {
                badge.dataset.active = String(index <= activeIndex);
              });
            },
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="luxury-section-seam bg-[#0F0E0C] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#D7B98D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D7B98D]" aria-hidden="true" />
            04 / Process
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#F7F2EA] sm:text-3xl">
            Development Process
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B9B0A4] sm:text-base">
            Four structured engineering stages with clear deliverables from kickoff to launch.
          </p>
        </Reveal>

        <div className="relative mt-7">
          <div
            ref={railRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-9 hidden h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#80602F] via-[#D7B98D] to-[#F7F2EA] opacity-60 lg:block"
          />

          <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="flex flex-col justify-between rounded-2xl border border-[#2C2620] bg-[#1E1A16] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D7B98D]/60"
              >
                <Reveal delayMs={idx * 75}>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      data-process-badge
                      data-active={idx === 0 ? 'true' : 'false'}
                      className="inline-flex rounded-full border border-[#2C2620] bg-[#151311] px-3 py-1 font-['JetBrains_Mono'] text-xs font-bold tabular-nums text-[#D7B98D] transition-[background-color,color,border-color,transform] duration-300 data-[active=true]:scale-105 data-[active=true]:border-[#D7B98D] data-[active=true]:bg-[#D7B98D] data-[active=true]:text-[#151311]"
                    >
                      {item.step}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-wider text-[#B9B0A4]">
                      {item.timeframe}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-base font-bold text-[#F7F2EA] sm:text-lg">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B9B0A4] sm:text-sm">{item.detail}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#2C2620] pt-3 text-xs text-[#F7F2EA]">
                    {item.deliverables.map((deliv) => (
                      <li key={deliv} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D7B98D]" aria-hidden="true" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
