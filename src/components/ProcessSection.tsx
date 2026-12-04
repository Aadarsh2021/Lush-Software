'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownLeft, ArrowRight, Check } from 'lucide-react';
import { PROCESS_STEPS } from '../data/lushData';
import { Reveal } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const badges = Array.from(section.querySelectorAll<HTMLElement>('[data-process-badge]'));
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 78%',
        end: 'bottom 55%',
        scrub: true,
        onUpdate: (trigger) => {
          const activeIndex = Math.min(
            badges.length - 1,
            Math.floor(trigger.progress * badges.length)
          );
          badges.forEach((badge, index) => {
            badge.dataset.active = String(index <= activeIndex);
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="luxury-section-seam bg-gradient-to-b from-[#070605]/55 via-[#120E08]/45 to-[#060504]/65 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2D06B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F2D06B]" aria-hidden="true" />
            04 / Process
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#F7F2EA] sm:text-3xl">
            Development Process
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B9B0A4] sm:text-base">
            Four structured stages to take your website or app from concept to live launch.
          </p>
        </Reveal>

        <div className="relative mt-7">
          {/* Center diagonal connector (02 -> 03) on desktop 2x2 grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F2D06B]/50 bg-[#161310] text-[#F2D06B] shadow-[0_0_12px_rgba(215,185,141,0.25)] md:flex"
          >
            <ArrowDownLeft className="h-3 w-3" />
          </div>

          <ol className="relative grid gap-5 md:grid-cols-2">
            {PROCESS_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="relative rounded-2xl border border-[#3A3128] bg-[#1A1714] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F2D06B]/65 sm:p-6"
              >
                {/* Horizontal flow arrows: 01 -> 02 and 03 -> 04 */}
                {(idx === 0 || idx === 2) && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 text-[#F2D06B]/80 md:block"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                )}

                <Reveal delayMs={idx * 65}>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      data-process-badge
                      data-active={idx === 0 ? 'true' : 'false'}
                      className="inline-flex rounded-full border border-[#3A3128] bg-[#151311] px-3 py-1 font-['JetBrains_Mono'] text-xs font-bold tabular-nums text-[#F2D06B] transition-[background-color,color,border-color,transform] duration-300 data-[active=true]:border-[#F2D06B] data-[active=true]:bg-[#F2D06B] data-[active=true]:text-[#151311]"
                    >
                      {item.step}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#B9B0A4]">
                      {item.timeframe}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#F7F2EA] sm:text-xl">
                    {item.title}
                  </h3>

                  <div className="mt-3 grid gap-4 sm:grid-cols-12 sm:items-start">
                    <p className="text-xs leading-relaxed text-[#B9B0A4] sm:col-span-6 sm:text-sm">
                      {item.detail}
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#F7F2EA] sm:col-span-6">
                      {item.deliverables.map((deliv) => (
                        <li key={deliv} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2D06B]"
                            aria-hidden="true"
                          />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
