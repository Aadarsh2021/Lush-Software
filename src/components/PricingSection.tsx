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
    <section id="pricing" className="border-b border-[#E2E5E0] bg-[#F2F4F1] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold text-[#111613] sm:text-4xl">
            Packages &amp; Pricing
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#525C56]">
            Clear starting estimates for websites, online stores, custom systems, and mobile apps.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((pkg, idx) => {
            const isFeatured = Boolean(pkg.featured);

            return (
              <Reveal key={pkg.id} delayMs={idx * 70} className="flex">
                <SpotlightCard
                  spotlightColor={
                    isFeatured ? 'rgba(167, 243, 208, 0.14)' : 'rgba(12, 107, 78, 0.09)'
                  }
                  className={`flex w-full flex-col justify-between rounded-xl border p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                    isFeatured
                      ? 'border-[#111613] bg-[#111613] text-white shadow-[0_7px_0_#0C6B4E]'
                      : 'border-[#D4D8D2] bg-white text-[#111613] shadow-[0_5px_0_#E2E5E0] hover:border-[#111613]'
                  }`}
                >
                  <article className="relative flex h-full flex-col justify-between">
                    <div>
                      <div
                        className={`flex items-center justify-between gap-2 border-b pb-3 ${
                          isFeatured ? 'border-white/12' : 'border-[#E5E8E3]'
                        }`}
                      >
                        <span
                          className={`font-['JetBrains_Mono'] text-xs ${
                            isFeatured ? 'text-[#C4CCC7]' : 'text-[#525C56]'
                          }`}
                        >
                          {pkg.delivery}
                        </span>
                        {isFeatured && (
                          <span className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-wider text-[#A7F3D0]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#C84B24]" aria-hidden="true" />
                            Popular
                          </span>
                        )}
                      </div>

                      <h3
                        className={`mt-4 text-lg font-bold ${
                          isFeatured ? 'text-white' : 'text-[#111613]'
                        }`}
                      >
                        {pkg.name}
                      </h3>

                      <div className="mt-2">
                        <span
                          className={`font-['Schibsted_Grotesk'] tabular-nums text-3xl font-bold ${
                            isFeatured ? 'text-[#A7F3D0]' : 'text-[#111613]'
                          }`}
                        >
                          {pkg.price}
                        </span>
                      </div>

                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          isFeatured ? 'text-[#C4CCC7]' : 'text-[#525C56]'
                        }`}
                      >
                        {pkg.description}
                      </p>

                      <ul
                        className={`mt-6 space-y-2.5 border-t pt-5 text-sm ${
                          isFeatured
                            ? 'border-white/12 text-[#EAEFED]'
                            : 'border-[#E5E8E3] text-[#111613]'
                        }`}
                      >
                        {pkg.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isFeatured ? 'text-[#A7F3D0]' : 'text-[#0C6B4E]'
                              }`}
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
                        className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-semibold transition-all duration-150 ${
                          isFeatured
                            ? 'border-[#0C6B4E] bg-[#0C6B4E] text-white shadow-[0_3px_0_#084D38] hover:-translate-y-0.5 hover:bg-[#084D38] active:translate-y-0.5 active:shadow-none'
                            : 'border-[#D4D8D2] bg-[#FBFBF9] text-[#111613] shadow-[0_3px_0_#E2E5E0] hover:-translate-y-0.5 hover:border-[#111613] hover:bg-[#111613] hover:text-white active:translate-y-0.5 active:shadow-none'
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

        <p className="mt-7 text-sm text-[#525C56]">{PRICING_DISCLAIMER}</p>
      </div>
    </section>
  );
}
