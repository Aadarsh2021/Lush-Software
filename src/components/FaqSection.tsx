'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/lushData';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="luxury-section-seam bg-gradient-to-b from-[#0F0C08]/70 via-[#19130A]/60 to-[#0B0907]/75 py-10 sm:py-14">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal direction="left" className="lg:col-span-4">
          <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#F2D06B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F2D06B]" aria-hidden="true" />
            05 / FAQ
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#F7F2EA] sm:text-3xl">
            Frequently asked questions
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B9B0A4] sm:text-base">
            Clear answers on pricing, delivery timelines, revisions, and getting started.
          </p>
        </Reveal>

        <Reveal direction="right" delayMs={80} className="lg:col-span-8">
          <div className="divide-y divide-[#2C2620] rounded-2xl border border-[#2C2620] bg-[#1E1A16]">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div key={faq.question}>
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleIndex(index)}
                      className="flex min-h-12 w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-sm font-semibold text-[#F7F2EA] transition-colors hover:bg-white/[0.03] sm:px-6 sm:text-base"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#F2D06B]" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#B9B0A4]" aria-hidden="true" />
                      )}
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-[#B9B0A4] sm:px-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
