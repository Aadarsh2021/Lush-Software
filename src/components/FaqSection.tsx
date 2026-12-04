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
    <section id="faq" className="border-b border-[#E8E7EF] bg-[#FAFAFC] py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal direction="left" className="lg:col-span-4">
          <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#5145CD]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F36B21]" aria-hidden="true" />
            05 / FAQ
          </p>
          <h2 className="mt-2.5 text-3xl font-bold text-[#171923] sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#626274]">
            Clear answers on pricing, delivery timelines, revisions, and getting started.
          </p>
        </Reveal>

        <Reveal direction="right" delayMs={80} className="lg:col-span-8">
          <div className="divide-y divide-[#E8E7EF] rounded-2xl border border-[#E8E7EF] bg-white shadow-2xs">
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
                      className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#171923] transition-colors hover:bg-[#FAFAFC] sm:px-6"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#5145CD]" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#626274]" aria-hidden="true" />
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
                      <p className="px-5 pb-5 text-sm leading-relaxed text-[#626274] sm:px-6">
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
