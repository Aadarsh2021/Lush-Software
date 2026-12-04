import { ArrowRight } from 'lucide-react';
import { PROBLEMS_SOLVED } from '../data/lushData';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function ProblemsAndWhy() {
  return (
    <section className="luxury-section-seam bg-gradient-to-b from-[#0F0C08]/70 via-[#19130A]/60 to-[#0B0907]/75 py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal direction="left" className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2D06B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F2D06B]" aria-hidden="true" />
              01 / Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#F7F2EA] sm:text-3xl">
              Problems we solve
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#B9B0A4]">
              We build conversion-first websites, online stores, custom platforms, and mobile apps from the ground up.
            </p>

            <div className="mt-4 space-y-2">
              {PROBLEMS_SOLVED.map((item, idx) => (
                <SpotlightCard
                  key={item.problem}
                  spotlightColor="rgba(242, 208, 107, 0.1)"
                  className="rounded-xl border border-[#2C2620] bg-[#1E1A16] px-3.5 py-2.5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F2D06B]/50"
                >
                  <div className="relative grid gap-1 sm:grid-cols-12 sm:items-baseline sm:gap-3">
                    <span className="font-['JetBrains_Mono'] tabular-nums text-xs font-bold text-[#F2D06B] sm:col-span-1">
                      0{idx + 1}
                    </span>
                    <div className="sm:col-span-11">
                      <h3 className="text-sm font-bold leading-snug text-[#F7F2EA]">
                        {item.problem}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#B9B0A4]">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#2C2620] pt-3.5">
              <span className="font-['JetBrains_Mono'] text-xs text-[#B9B0A4]">
                Greater Kailash-1, New Delhi
              </span>
              <a
                href="#contact"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#6B6257] bg-white/[0.03] px-5 py-2 text-xs font-semibold text-[#F7F2EA] transition-all duration-150 hover:border-[#F2D06B] hover:bg-[#F2D06B] hover:text-[#151311] active:scale-[0.98]"
              >
                <span>Discuss your project</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal direction="right" delayMs={80} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#2C2620] bg-[#1A1714]">
              <img
                src="/images/capabilities-studio.jpg"
                alt="Minimal dark obsidian and brushed gold software engineering studio workspace"
                className="h-[240px] w-full object-cover sm:h-[320px] lg:h-[380px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#151311]/55 via-transparent to-[#F2D06B]/10"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
