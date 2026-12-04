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
    <section id="faq" className="border-b border-[#E4E7F2] bg-[#F4F5FB] py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal direction="left" className="lg:col-span-4">
          <h2 className="text-3xl font-bold text-[#0C0F1A] sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475069]">
            Clear answers on pricing, delivery timelines, revisions, and getting started.
          </p>
        </Reveal>

        <Reveal direction="right" delayMs={80} className="lg:col-span-8">
          <div className="divide-y divide-[#E4E7F2] rounded-2xl border border-[#D5DAE8] bg-white shadow-xs">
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
                      className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#0C0F1A] transition-colors hover:bg-[#F4F5FB]/70 sm:px-6"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#4338CA]" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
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
                      <p className="px-5 pb-5 text-sm leading-relaxed text-[#475069] sm:px-6">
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
