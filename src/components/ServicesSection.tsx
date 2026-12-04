'use client';

import { type KeyboardEvent, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/lushData';
import { Capabilities3D } from './Capabilities3D';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string, budgetOption: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % SERVICES.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + SERVICES.length) % SERVICES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = SERVICES.length - 1;
    }
    if (nextIndex !== -1) {
      event.preventDefault();
      setActiveId(SERVICES[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="services" className="border-b border-[#E4E7F2] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#E4E7F2] pb-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-[#0C0F1A] sm:text-4xl">Services</h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#475069]">
              Focused engineering across business websites, online storefronts, custom web
              applications, and mobile apps.
            </p>
          </div>
          <a
            href="#pricing"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#4338CA] underline decoration-[#C7CBE0] underline-offset-4 hover:text-[#3730A3] hover:decoration-[#4338CA]"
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
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  tabIndex={isSelected ? 0 : -1}
                  aria-selected={isSelected}
                  aria-controls={`panel-${service.id}`}
                  id={`tab-${service.id}`}
                  onClick={() => setActiveId(service.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`flex min-h-16 w-full items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#4338CA] bg-[#4338CA] text-white shadow-md shadow-[#4338CA]/20'
                      : 'border-[#D5DAE8] bg-white text-[#0C0F1A] hover:-translate-y-0.5 hover:border-[#4338CA]/60 hover:bg-[#F4F5FB]'
                  }`}
                >
                  <div className="flex items-baseline gap-3.5">
                    <span
                      className={`font-['JetBrains_Mono'] tabular-nums text-xs ${
                        isSelected ? 'text-[#C7D2FE]' : 'text-[#64748B]'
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
                          isSelected ? 'text-[#E0E7FF]' : 'text-[#475069]'
                        }`}
                      >
                        {service.recommendedPackage}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${isSelected ? 'text-white' : 'text-[#64748B]'}`}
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
            className="animate-panel-reveal rounded-2xl border border-[#D5DAE8] bg-[#F4F5FB] p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <h3 className="text-2xl font-bold text-[#0C0F1A]">{activeService.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-[#475069]">
              {activeService.summary}
            </p>

            <div className="mt-6 rounded-xl border border-[#E4E7F2] bg-white p-5">
              <h4 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#4338CA]">
                Deliverables
              </h4>
              <ul className="mt-4 space-y-3">
                {activeService.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#0C0F1A]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-xs text-[#475069]">Starting track</span>
                <span className="font-['JetBrains_Mono'] text-sm font-semibold text-[#0C0F1A]">
                  {activeService.recommendedPackage}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectService(activeService.title, activeService.budgetOption)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#EA580C]/20 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#C2410C] active:translate-y-0"
              >
                <span>Enquire about {activeService.shortLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <Reveal delayMs={100}>
          <Capabilities3D
            activeServiceId={activeService.id}
            onSelectService={(serviceId) => setActiveId(serviceId)}
          />
        </Reveal>
      </div>
    </section>
  );
}
