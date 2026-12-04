'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/lushData';
import { Capabilities3D } from './Capabilities3D';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string, budgetOption: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section id="services" className="border-b border-[#DCDCD7] bg-[#F7F7F5] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#DCDCD7] pb-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-[#141413] sm:text-4xl">Services</h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#575752]">
              Focused engineering across business websites, online storefronts, custom web
              applications, and mobile apps.
            </p>
          </div>
          <a
            href="#pricing"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#141413] underline decoration-[#C4C4BE] underline-offset-4 hover:text-[#0E6B4E] hover:decoration-[#0E6B4E]"
          >
            <span>See starting packages</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div
            role="tablist"
            aria-label="Services offered"
            className="flex flex-col gap-3 lg:col-span-5"
          >
            {SERVICES.map((service, idx) => {
              const isSelected = service.id === activeService.id;

              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${service.id}`}
                  id={`tab-${service.id}`}
                  onClick={() => setActiveId(service.id)}
                  style={{
                    boxShadow: isSelected ? '0 4px 0 #0E6B4E' : '0 4px 0 #DCDCD7',
                  }}
                  className={`flex min-h-16 w-full items-center justify-between gap-4 rounded-lg border px-5 py-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#141413] bg-[#141413] text-white'
                      : 'border-[#C4C4BE] bg-white text-[#141413] hover:-translate-y-0.5 hover:border-[#141413]'
                  }`}
                >
                  <div className="flex items-baseline gap-3.5">
                    <span
                      className={`font-['JetBrains_Mono'] tabular-nums text-xs ${
                        isSelected ? 'text-[#A7F3D0]' : 'text-[#575752]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <span className="block font-['Schibsted_Grotesk'] text-base font-bold">
                        {service.title}
                      </span>
                      <span
                        className={`mt-0.5 block font-['JetBrains_Mono'] text-xs ${
                          isSelected ? 'text-[#D4D4CE]' : 'text-[#575752]'
                        }`}
                      >
                        {service.recommendedPackage}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${isSelected ? 'text-white' : 'text-[#575752]'}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div
            key={activeService.id}
            role="tabpanel"
            id={`panel-${activeService.id}`}
            aria-labelledby={`tab-${activeService.id}`}
            className="animate-panel-reveal rounded-xl border border-[#C4C4BE] bg-white p-6 shadow-[0_4px_0_#DCDCD7] sm:p-8 lg:col-span-7"
          >
            <h3 className="text-2xl font-bold text-[#141413]">{activeService.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-[#575752]">
              {activeService.summary}
            </p>

            <div className="mt-6 border-t border-[#DCDCD7] pt-6">
              <h4 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#575752]">
                Deliverables
              </h4>
              <ul className="mt-4 space-y-3">
                {activeService.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#141413]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0E6B4E]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCDCD7] pt-6">
              <div>
                <span className="block text-xs text-[#575752]">Starting track</span>
                <span className="font-['JetBrains_Mono'] text-sm font-semibold text-[#141413]">
                  {activeService.recommendedPackage}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectService(activeService.title, activeService.budgetOption)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#141413] bg-[#141413] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_3px_0_#0E6B4E] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0E6B4E] active:translate-y-0.5 active:shadow-none"
              >
                <span>Enquire about {activeService.shortLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <Reveal delayMs={120}>
          <Capabilities3D
            activeServiceId={activeService.id}
            onSelectService={(serviceId) => setActiveId(serviceId)}
          />
        </Reveal>
      </div>
    </section>
  );
}
