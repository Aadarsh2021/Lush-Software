'use client';

import { ArrowRight, Check } from 'lucide-react';
import { PACKAGES, PRICING_DISCLAIMER } from '../data/lushData';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

interface PricingSectionProps {
  onSelectPackage: (serviceOption: string, budgetOption: string) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  return (
    <section id="pricing" className="border-b border-[#2C2620] bg-[#151311] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#D7B98D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D7B98D]" aria-hidden="true" />
            03 / Packages
          </p>
          <h2 className="mt-2.5 text-3xl font-bold text-[#F7F2EA] sm:text-4xl">
            Packages &amp; Pricing
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B9B0A4]">
            Clear starting estimates for websites, online stores, custom systems, and mobile apps.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((pkg, idx) => {
            const isFeatured = Boolean(pkg.featured);

            return (
              <Reveal key={pkg.id} delayMs={idx * 75} className="flex">
                <SpotlightCard
                  spotlightColor="rgba(215, 185, 141, 0.1)"
                  className={`flex w-full flex-col justify-between rounded-2xl border bg-[#1E1A16] p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                    isFeatured
                      ? 'border-2 border-[#D7B98D] shadow-lg shadow-[#D7B98D]/10'
                      : 'border-[#2C2620] hover:border-[#D7B98D]/60'
                  }`}
                >
                  <article data-cursor="SELECT" className="relative flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-[#2C2620] pb-3">
                        <span className="font-['JetBrains_Mono'] text-xs text-[#B9B0A4]">
                          {pkg.delivery}
                        </span>
                        {isFeatured && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D7B98D]/40 bg-[#D7B98D]/15 px-2.5 py-0.5 font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-wider text-[#D7B98D]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#D7B98D]" aria-hidden="true" />
                            Popular
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 text-lg font-bold text-[#F7F2EA]">{pkg.name}</h3>

                      <div className="mt-2">
                        <span className="font-['Schibsted_Grotesk'] tabular-nums text-3xl font-bold text-[#D7B98D]">
                          {pkg.price}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#B9B0A4]">
                        {pkg.description}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-[#2C2620] pt-5 text-sm text-[#F7F2EA]">
                        {pkg.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#D7B98D]"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectPackage(pkg.serviceOption, pkg.budgetOption)}
                        className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-150 active:scale-[0.98] ${
                          isFeatured
                            ? 'bg-[#D7B98D] text-[#151311] hover:-translate-y-0.5 hover:bg-[#E6CBA5]'
                            : 'border border-[#6B6257] bg-white/[0.03] text-[#F7F2EA] hover:-translate-y-0.5 hover:border-[#D7B98D] hover:bg-[#D7B98D] hover:text-[#151311]'
                        }`}
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-7 text-sm text-[#B9B0A4]">{PRICING_DISCLAIMER}</p>
      </div>
    </section>
  );
}
