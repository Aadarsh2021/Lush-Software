import { ArrowRight, Check } from 'lucide-react';
import { PROBLEMS_SOLVED, REASONS_TO_WORK } from '../data/lushData';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function ProblemsAndWhy() {
  return (
    <section className="border-b border-[#E4E7F2] bg-[#F4F5FB] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <Reveal direction="left" className="lg:col-span-6">
            <h2 className="text-2xl font-bold text-[#0C0F1A] sm:text-3xl">
              Problems we solve
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475069] sm:text-base">
              Businesses rarely fail from lack of effort—they lose momentum to slow websites,
              broken mobile checkouts, and disconnected manual tools.
            </p>

            <div className="mt-7 space-y-3.5">
              {PROBLEMS_SOLVED.map((item, idx) => (
                <SpotlightCard
                  key={item.problem}
                  className="rounded-xl border border-[#D5DAE8] bg-white p-5 shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-[#4338CA]"
                >
                  <div className="relative grid gap-2 sm:grid-cols-12 sm:gap-4">
                    <span className="font-['JetBrains_Mono'] tabular-nums text-xs font-bold text-[#4338CA] sm:col-span-1">
                      0{idx + 1}
                    </span>
                    <div className="sm:col-span-11">
                      <h3 className="text-sm font-bold text-[#0C0F1A]">{item.problem}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475069]">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right" delayMs={80} className="flex lg:col-span-6">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-[#1E243B] bg-[#0C0F1A] p-7 text-white shadow-xl shadow-[#0C0F1A]/15 sm:p-8">
              <div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">How we work</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  Straightforward engineering, transparent starting estimates, and direct
                  communication with the people building your product.
                </p>

                <div className="mt-8 divide-y divide-white/10">
                  {REASONS_TO_WORK.map((reason) => (
                    <div key={reason.title} className="flex gap-3.5 py-4 first:pt-0 last:pb-0">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4338CA] text-white">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-white">{reason.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
                          {reason.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <span className="font-['JetBrains_Mono'] text-xs text-[#94A3B8]">
                  Greater Kailash-1, New Delhi
                </span>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#FB923C] hover:text-white"
                >
                  <span>Discuss your project</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
