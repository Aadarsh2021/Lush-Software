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
    <section id="pricing" className="border-b border-[#E8E7EF] bg-[#FAFAFC] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#5145CD]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F36B21]" aria-hidden="true" />
            03 / Packages
          </p>
          <h2 className="mt-2.5 text-3xl font-bold text-[#171923] sm:text-4xl">
            Packages &amp; Pricing
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#626274]">
            Clear starting estimates for websites, online stores, custom systems, and mobile apps.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((pkg, idx) => {
            const isFeatured = Boolean(pkg.featured);

            return (
              <Reveal key={pkg.id} delayMs={idx * 75} className="flex">
                <SpotlightCard
                  spotlightColor="rgba(81, 69, 205, 0.08)"
                  className={`flex w-full flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                    isFeatured
                      ? 'border-2 border-[#5145CD] shadow-lg shadow-[#5145CD]/10'
                      : 'border-[#E8E7EF] shadow-2xs hover:border-[#5145CD]/60'
                  }`}
                >
                  <article data-cursor="SELECT" className="relative flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-[#E8E7EF] pb-3">
                        <span className="font-['JetBrains_Mono'] text-xs text-[#626274]">
                          {pkg.delivery}
                        </span>
                        {isFeatured && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5145CD]/10 px-2.5 py-0.5 font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-wider text-[#5145CD]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F36B21]" aria-hidden="true" />
                            Popular
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 text-lg font-bold text-[#171923]">{pkg.name}</h3>

                      <div className="mt-2">
                        <span className="font-['Schibsted_Grotesk'] tabular-nums text-3xl font-bold text-[#5145CD]">
                          {pkg.price}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#626274]">
                        {pkg.description}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-[#E8E7EF] pt-5 text-sm text-[#171923]">
                        {pkg.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#5145CD]"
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
                        className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-150 ${
                          isFeatured
                            ? 'bg-[#F36B21] text-white shadow-md shadow-[#F36B21]/20 hover:-translate-y-0.5 hover:bg-[#D95914]'
                            : 'bg-[#5145CD] text-white shadow-xs hover:-translate-y-0.5 hover:bg-[#3E33B0]'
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

        <p className="mt-7 text-sm text-[#626274]">{PRICING_DISCLAIMER}</p>
      </div>
    </section>
  );
}
