'use client';

import { ArrowRight, Check, X } from 'lucide-react';
import { PACKAGES, type PricingPackage, PRICING_DISCLAIMER } from '../data/lushData';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

interface PricingSectionProps {
  onSelectPackage: (pkg: PricingPackage) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  return (
    <section id="pricing" className="luxury-section-seam bg-gradient-to-b from-[#0F0C08]/70 via-[#19130A]/60 to-[#0B0907]/75 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#F2D06B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F2D06B]" aria-hidden="true" />
            03 / Packages
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#F7F2EA] sm:text-3xl">
            Packages &amp; Pricing
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B9B0A4] sm:text-base">
            Clear starting estimates for websites, online stores, custom systems, and mobile apps.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((pkg, idx) => {
            const isFeatured = Boolean(pkg.featured);

            return (
              <Reveal key={pkg.id} delayMs={idx * 75} className="flex">
                <SpotlightCard
                  spotlightColor="rgba(242, 208, 107, 0.1)"
                  className={`flex w-full flex-col justify-between rounded-2xl border bg-gradient-to-br from-[#17130E]/95 via-[#120F0B]/95 to-[#1C160D]/90 p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                    isFeatured
                      ? 'border-2 border-[#F2D06B] shadow-lg shadow-[#F2D06B]/10'
                      : 'border-[#2C2620] hover:border-[#F2D06B]/60'
                  }`}
                >
                  <article data-cursor="SELECT" className="relative flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-[#2C2620] pb-3">
                        <span className="font-['JetBrains_Mono'] text-xs text-[#B9B0A4]">
                          {pkg.delivery}
                        </span>
                        {isFeatured && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2D06B]/40 bg-[#F2D06B]/15 px-2.5 py-0.5 font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-wider text-[#F2D06B]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F2D06B]" aria-hidden="true" />
                            Popular
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-base font-bold text-[#F7F2EA] sm:text-lg">{pkg.name}</h3>

                      <div className="mt-1.5">
                        <span className="shiny-gold-text font-['Schibsted_Grotesk'] tabular-nums text-2xl font-bold sm:text-3xl">
                          {pkg.price}
                        </span>
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-[#B9B0A4] sm:text-sm">
                        {pkg.description}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-[#2C2620] pt-3.5 text-xs text-[#F7F2EA] sm:text-sm">
                        {pkg.features.map((feature) => {
                          const isExcluded = feature.toLowerCase().includes('not included');
                          return (
                            <li key={feature} className="flex items-start gap-2.5">
                              {isExcluded ? (
                                <X
                                  className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F2D06B]"
                                  aria-hidden="true"
                                />
                              )}
                              <span className={isExcluded ? 'text-[#B9B0A4]' : undefined}>
                                {feature}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="mt-5 pt-1">
                      <button
                        type="button"
                        onClick={() => onSelectPackage(pkg)}
                        className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-150 active:scale-[0.98] ${
                          isFeatured
                            ? 'shiny-gold-bg text-[#151311] hover:-translate-y-0.5'
                            : 'border border-[#F2D06B]/45 bg-white/[0.03] text-[#F7F2EA] hover:-translate-y-0.5 hover:border-[#F2D06B] hover:bg-[#F2D06B] hover:text-[#151311]'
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

        <p className="mt-5 text-xs text-[#B9B0A4] sm:text-sm">{PRICING_DISCLAIMER}</p>
      </div>
    </section>
  );
}
