import { ArrowRight, Check } from 'lucide-react';
import { PROBLEMS_SOLVED, REASONS_TO_WORK } from '../data/lushData';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function ProblemsAndWhy() {
  return (
    <section className="border-b border-[#2C2620] bg-[#151311] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <Reveal direction="left" className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#D7B98D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D7B98D]" aria-hidden="true" />
              01 / Capabilities
            </p>
            <h2 className="mt-2.5 text-2xl font-bold text-[#F7F2EA] sm:text-3xl">
              Problems we solve
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B9B0A4] sm:text-base">
              Businesses rarely fail from lack of effort—they lose momentum to slow websites,
              broken mobile checkouts, and disconnected manual tools.
            </p>

            <div className="mt-7 space-y-3.5">
              {PROBLEMS_SOLVED.map((item, idx) => (
                <SpotlightCard
                  key={item.problem}
                  spotlightColor="rgba(215, 185, 141, 0.1)"
                  className="rounded-xl border border-[#2C2620] bg-[#1E1A16] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#D7B98D]/50"
                >
                  <div className="relative grid gap-2 sm:grid-cols-12 sm:gap-4">
                    <span className="font-['JetBrains_Mono'] tabular-nums text-xs font-bold text-[#D7B98D] sm:col-span-1">
                      0{idx + 1}
                    </span>
                    <div className="sm:col-span-11">
                      <h3 className="text-sm font-bold text-[#F7F2EA]">{item.problem}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#B9B0A4]">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right" delayMs={80} className="flex lg:col-span-6">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-[#2C2620] bg-[#1E1A16] p-7 sm:p-8">
              <div>
                <h2 className="text-2xl font-bold text-[#F7F2EA] sm:text-3xl">How we work</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#B9B0A4] sm:text-base">
                  Straightforward engineering, transparent starting estimates, and direct
                  communication with the people building your product.
                </p>

                <div className="mt-8 divide-y divide-[#2C2620]">
                  {REASONS_TO_WORK.map((reason) => (
                    <div key={reason.title} className="flex gap-3.5 py-4 first:pt-0 last:pb-0">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D7B98D]/35 bg-[#D7B98D]/10 text-[#D7B98D]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-[#F7F2EA]">{reason.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#B9B0A4]">
                          {reason.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#2C2620] pt-5">
                <span className="font-['JetBrains_Mono'] text-xs text-[#B9B0A4]">
                  Greater Kailash-1, New Delhi
                </span>
                <a
                  href="#contact"
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#6B6257] bg-white/[0.03] px-5 py-2 text-xs font-semibold text-[#F7F2EA] transition-all duration-150 hover:border-[#D7B98D] hover:bg-[#D7B98D] hover:text-[#151311] active:scale-[0.98]"
                >
                  <span>Discuss your project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
