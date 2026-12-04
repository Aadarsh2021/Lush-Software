'use client';

import { type KeyboardEvent, useRef, useState } from 'react';
import { ArrowRight, Check, Code2, CreditCard, Globe, Layers, Smartphone } from 'lucide-react';
import { SERVICES } from '../data/lushData';
import { Capabilities3D } from './Capabilities3D';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string, budgetOption: string) => void;
}

function ServiceInteractivePreview({ serviceId }: { serviceId: string }) {
  if (serviceId === 'ecommerce-development') {
    return (
      <div className="rounded-xl border border-[#E8E7EF] bg-white p-4 shadow-xs transition-transform duration-300 hover:[transform:perspective(900px)_rotateX(2deg)_rotateY(-3deg)]">
        <div className="flex items-center justify-between border-b border-[#E8E7EF] pb-2.5 text-xs">
          <span className="font-['JetBrains_Mono'] font-semibold text-[#5145CD]">
            STOREFRONT ARCHITECTURE
          </span>
          <span className="rounded-full bg-[#F36B21]/10 px-2.5 py-0.5 font-semibold text-[#F36B21]">
            UPI · Cards · Shipping
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2.5 text-xs">
          <div className="rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] p-3">
            <Globe className="h-4 w-4 text-[#5145CD]" aria-hidden="true" />
            <div className="mt-2 font-bold text-[#171923]">15 Pages</div>
            <div className="text-[11px] text-[#626274]">Catalogue setup</div>
          </div>
          <div className="rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] p-3">
            <CreditCard className="h-4 w-4 text-[#F36B21]" aria-hidden="true" />
            <div className="mt-2 font-bold text-[#171923]">Checkout</div>
            <div className="text-[11px] text-[#626274]">Fast mobile cart</div>
          </div>
          <div className="rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] p-3">
            <Layers className="h-4 w-4 text-[#5145CD]" aria-hidden="true" />
            <div className="mt-2 font-bold text-[#171923]">4–6 Days</div>
            <div className="text-[11px] text-[#626274]">3 revisions</div>
          </div>
        </div>
      </div>
    );
  }

  if (serviceId === 'custom-software') {
    return (
      <div className="rounded-xl border border-[#E8E7EF] bg-white p-4 shadow-xs transition-transform duration-300 hover:[transform:perspective(900px)_rotateX(2deg)_rotateY(-3deg)]">
        <div className="flex items-center justify-between border-b border-[#E8E7EF] pb-2.5 text-xs">
          <span className="font-['JetBrains_Mono'] font-semibold text-[#5145CD]">
            SYSTEMS &amp; WORKFLOWS
          </span>
          <span className="rounded-full bg-[#5145CD]/10 px-2.5 py-0.5 font-semibold text-[#5145CD]">
            Milestone Reviews
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2.5 text-xs">
          <div className="rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] p-3">
            <Code2 className="h-4 w-4 text-[#5145CD]" aria-hidden="true" />
            <div className="mt-2 font-bold text-[#171923]">Custom App</div>
            <div className="text-[11px] text-[#626274]">Tailored scope</div>
          </div>
          <div className="rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] p-3">
            <Layers className="h-4 w-4 text-[#F36B21]" aria-hidden="true" />
            <div className="mt-2 font-bold text-[#171923]">Dashboards</div>
            <div className="text-[11px] text-[#626274]">APIs &amp; booking</div>
          </div>
          <div className="rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] p-3">
            <Globe className="h-4 w-4 text-[#5145CD]" aria-hidden="true" />
            <div className="mt-2 font-bold text-[#171923]">7–14 Days</div>
            <div className="text-[11px] text-[#626274]">Security tuned</div>
          </div>
        </div>
      </div>
    );
  }

  if (serviceId === 'mobile-app-development') {
    return (
      <div className="rounded-xl border border-[#E8E7EF] bg-white p-4 shadow-xs transition-transform duration-300 hover:[transform:perspective(900px)_rotateX(2deg)_rotateY(-3deg)]">
        <div className="flex items-center justify-between border-b border-[#E8E7EF] pb-2.5 text-xs">
          <span className="font-['JetBrains_Mono'] font-semibold text-[#5145CD]">
            MOBILE &amp; BACKEND STACK
          </span>
          <span className="rounded-full bg-[#F36B21]/10 px-2.5 py-0.5 font-semibold text-[#F36B21]">
            Android · iOS
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2.5 text-xs">
          <div className="rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] p-3">
            <Smartphone className="h-4 w-4 text-[#5145CD]" aria-hidden="true" />
            <div className="mt-2 font-bold text-[#171923]">Cross-Platform</div>
            <div className="text-[11px] text-[#626274]">UI/UX &amp; build</div>
          </div>
          <div className="rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] p-3">
            <Code2 className="h-4 w-4 text-[#F36B21]" aria-hidden="true" />
            <div className="mt-2 font-bold text-[#171923]">Admin + API</div>
            <div className="text-[11px] text-[#626274]">Connected core</div>
          </div>
          <div className="rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] p-3">
            <Layers className="h-4 w-4 text-[#5145CD]" aria-hidden="true" />
            <div className="mt-2 font-bold text-[#171923]">2–4 Weeks</div>
            <div className="text-[11px] text-[#626274]">Milestone QA</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#E8E7EF] bg-white p-4 shadow-xs transition-transform duration-300 hover:[transform:perspective(900px)_rotateX(2deg)_rotateY(-3deg)]">
      <div className="flex items-center justify-between border-b border-[#E8E7EF] pb-2.5 text-xs">
        <span className="font-['JetBrains_Mono'] font-semibold text-[#5145CD]">
          WEBSITE BLUEPRINT
        </span>
        <span className="rounded-full bg-[#5145CD]/10 px-2.5 py-0.5 font-semibold text-[#5145CD]">
          48h Delivery
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2.5 text-xs">
        <div className="rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] p-3">
          <Globe className="h-4 w-4 text-[#5145CD]" aria-hidden="true" />
          <div className="mt-2 font-bold text-[#171923]">Up to 5 Pages</div>
          <div className="text-[11px] text-[#626274]">Mobile-first</div>
        </div>
        <div className="rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] p-3">
          <Code2 className="h-4 w-4 text-[#F36B21]" aria-hidden="true" />
          <div className="mt-2 font-bold text-[#171923]">On-Page SEO</div>
          <div className="text-[11px] text-[#626274]">Speed tuned</div>
        </div>
        <div className="rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] p-3">
          <Layers className="h-4 w-4 text-[#5145CD]" aria-hidden="true" />
          <div className="mt-2 font-bold text-[#171923]">WhatsApp</div>
          <div className="text-[11px] text-[#626274]">Form &amp; direct</div>
        </div>
      </div>
    </div>
  );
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
    <section id="services" className="border-b border-[#E8E7EF] bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#E8E7EF] pb-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#5145CD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F36B21]" aria-hidden="true" />
              02 / Services
            </p>
            <h2 className="mt-2.5 text-3xl font-bold text-[#171923] sm:text-4xl">Services</h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#626274]">
              Focused engineering across business websites, online storefronts, custom web
              applications, and mobile apps.
            </p>
          </div>
          <a
            href="#pricing"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#5145CD] underline decoration-[#E8E7EF] underline-offset-4 hover:text-[#3E33B0] hover:decoration-[#5145CD]"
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
                  data-cursor="EXPLORE"
                  onClick={() => setActiveId(service.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`flex min-h-16 w-full items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#5145CD] bg-[#5145CD] text-white shadow-md shadow-[#5145CD]/20'
                      : 'border-[#E8E7EF] bg-[#FAFAFC] text-[#171923] hover:-translate-y-0.5 hover:border-[#5145CD]/50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-baseline gap-3.5">
                    <span
                      className={`font-['JetBrains_Mono'] tabular-nums text-xs ${
                        isSelected ? 'text-[#D6D2FA]' : 'text-[#626274]'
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
                          isSelected ? 'text-[#ECEBFF]' : 'text-[#626274]'
                        }`}
                      >
                        {service.recommendedPackage}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${isSelected ? 'text-white' : 'text-[#626274]'}`}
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
            className="animate-panel-reveal rounded-2xl border border-[#E8E7EF] bg-[#FAFAFC] p-6 shadow-2xs sm:p-8 lg:col-span-7"
          >
            <h3 className="text-2xl font-bold text-[#171923]">{activeService.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-[#626274]">
              {activeService.summary}
            </p>

            <div className="mt-5">
              <ServiceInteractivePreview serviceId={activeService.id} />
            </div>

            <div className="mt-5 rounded-xl border border-[#E8E7EF] bg-white p-5">
              <h4 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#5145CD]">
                Deliverables
              </h4>
              <ul className="mt-4 space-y-2.5">
                {activeService.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#171923]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5145CD]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-xs text-[#626274]">Starting track</span>
                <span className="font-['JetBrains_Mono'] text-sm font-semibold text-[#171923]">
                  {activeService.recommendedPackage}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectService(activeService.title, activeService.budgetOption)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#F36B21] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#F36B21]/20 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#D95914] active:translate-y-0"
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
