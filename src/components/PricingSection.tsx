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
    <section id="pricing" className="border-b border-[#E4E7F2] bg-[#F4F5FB] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold text-[#0C0F1A] sm:text-4xl">
            Packages &amp; Pricing
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475069]">
            Clear starting estimates for websites, online stores, custom systems, and mobile apps.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((pkg, idx) => {
            const isFeatured = Boolean(pkg.featured);

            return (
              <Reveal key={pkg.id} delayMs={idx * 75} className="flex">
                <SpotlightCard
                  spotlightColor={
                    isFeatured ? 'rgba(99, 102, 241, 0.22)' : 'rgba(67, 56, 202, 0.09)'
                  }
                  className={`flex w-full flex-col justify-between rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                    isFeatured
                      ? 'border-[#1E243B] bg-[#0C0F1A] text-white shadow-xl shadow-[#0C0F1A]/15'
                      : 'border-[#D5DAE8] bg-white text-[#0C0F1A] shadow-xs hover:border-[#4338CA]'
                  }`}
                >
                  <article className="relative flex h-full flex-col justify-between">
                    <div>
                      <div
                        className={`flex items-center justify-between gap-2 border-b pb-3 ${
                          isFeatured ? 'border-white/12' : 'border-[#E4E7F2]'
                        }`}
                      >
                        <span
                          className={`font-['JetBrains_Mono'] text-xs ${
                            isFeatured ? 'text-[#CBD5E1]' : 'text-[#475069]'
                          }`}
                        >
                          {pkg.delivery}
                        </span>
                        {isFeatured && (
                          <span className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-wider text-[#FB923C]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FB923C]" aria-hidden="true" />
                            Popular
                          </span>
                        )}
                      </div>

                      <h3
                        className={`mt-4 text-lg font-bold ${
                          isFeatured ? 'text-white' : 'text-[#0C0F1A]'
                        }`}
                      >
                        {pkg.name}
                      </h3>

                      <div className="mt-2">
                        <span
                          className={`font-['Schibsted_Grotesk'] tabular-nums text-3xl font-bold ${
                            isFeatured ? 'text-[#FB923C]' : 'text-[#4338CA]'
                          }`}
                        >
                          {pkg.price}
                        </span>
                      </div>

                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          isFeatured ? 'text-[#CBD5E1]' : 'text-[#475069]'
                        }`}
                      >
                        {pkg.description}
                      </p>

                      <ul
                        className={`mt-6 space-y-2.5 border-t pt-5 text-sm ${
                          isFeatured
                            ? 'border-white/12 text-[#E2E8F0]'
                            : 'border-[#E4E7F2] text-[#0C0F1A]'
                        }`}
                      >
                        {pkg.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isFeatured ? 'text-[#38BDF8]' : 'text-[#059669]'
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
                        className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-150 ${
                          isFeatured
                            ? 'bg-[#EA580C] text-white shadow-md shadow-[#EA580C]/25 hover:-translate-y-0.5 hover:bg-[#C2410C]'
                            : 'bg-[#4338CA] text-white shadow-xs hover:-translate-y-0.5 hover:bg-[#3730A3]'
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

        <p className="mt-7 text-sm text-[#475069]">{PRICING_DISCLAIMER}</p>
      </div>
    </section>
  );
}
