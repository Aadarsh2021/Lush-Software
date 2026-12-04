'use client';

import { type KeyboardEvent, useRef, useState } from 'react';
import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { TECH_STACK } from '../data/lushData';
import { Reveal } from './Reveal';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  app: Smartphone,
  database: Database,
  cms: FileCode2,
};

const TECH_ITEM_ICONS = [Globe, Cpu, Layers, ShieldCheck, Sparkles];

export function TechStackSection() {
  const [activeId, setActiveId] = useState<string>(TECH_STACK[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndex = TECH_STACK.findIndex((g) => g.id === activeId);
  const activeGroup = TECH_STACK[activeIndex >= 0 ? activeIndex : 0];
  const ActiveCategoryIcon = CATEGORY_ICONS[activeGroup.id] ?? Code2;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = (index + 1) % TECH_STACK.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = (index - 1 + TECH_STACK.length) % TECH_STACK.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = TECH_STACK.length - 1;
    }
    if (next !== -1) {
      event.preventDefault();
      setActiveId(TECH_STACK[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section id="tech-stack" className="luxury-section-seam bg-gradient-to-b from-[#070605]/55 via-[#120E08]/45 to-[#060504]/65 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#2C2620] pb-5 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2D06B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F2D06B]" aria-hidden="true" />
              02 / Tech Stack
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#F7F2EA] sm:text-3xl">
              Production stack across web, mobile &amp; cloud
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-[#6B6257] bg-white/[0.03] px-5 py-2 text-xs font-semibold text-[#F7F2EA] transition-all duration-150 hover:border-[#F2D06B] hover:bg-[#F2D06B] hover:text-[#151311] active:scale-[0.98]"
          >
            <span>Discuss Architecture</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-start lg:gap-6">
          {/* Left Category Tabs (01–05) */}
          <div
            role="tablist"
            aria-label="Tech stack categories"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1"
          >
            {TECH_STACK.map((group, idx) => {
              const isSelected = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`stack-tab-${group.id}`}
                  aria-selected={isSelected}
                  aria-controls={`stack-panel-${group.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveId(group.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`relative flex items-center gap-3.5 overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-[#F2D06B]/75 bg-[#1D1915] text-[#F7F2EA] shadow-[0_0_24px_rgba(215,185,141,0.14)]'
                      : 'border-[#2C2620] bg-[#151311] text-[#8E867B] hover:border-[#F2D06B]/40 hover:text-[#F7F2EA]'
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[#F2D06B]"
                    />
                  )}
                  <span
                    className={`font-['JetBrains_Mono'] text-xs font-semibold tabular-nums ${
                      isSelected ? 'text-[#F2D06B]' : 'text-[#6B6257]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-['Schibsted_Grotesk'] text-sm font-bold sm:text-base">
                    {group.category}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Active Stack Panel */}
          <div
            role="tabpanel"
            id={`stack-panel-${activeGroup.id}`}
            aria-labelledby={`stack-tab-${activeGroup.id}`}
            key={activeGroup.id}
            className="animate-panel-reveal rounded-2xl border border-[#3A3128] bg-[#161310] p-5 sm:p-6 lg:col-span-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-['JetBrains_Mono'] text-sm font-semibold tabular-nums text-[#F2D06B]">
                    0{(activeIndex >= 0 ? activeIndex : 0) + 1}
                  </span>
                  <h3 className="text-xl font-bold text-[#F7F2EA]">{activeGroup.category}</h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B9B0A4]">
                  {activeGroup.tagline}
                </p>
              </div>
              <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2C2620] bg-[#1D1915] text-[#F2D06B] sm:flex">
                <ActiveCategoryIcon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {activeGroup.technologies.map((tech, tIdx) => {
                const TechIcon = TECH_ITEM_ICONS[tIdx % TECH_ITEM_ICONS.length] ?? ActiveCategoryIcon;
                return (
                  <div
                    key={tech.name}
                    className="flex items-center gap-3.5 rounded-xl border border-[#2C2620] bg-[#1D1915] px-4 py-3 transition-colors duration-150 hover:border-[#F2D06B]/45"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2C2620] bg-[#151311] text-[#F2D06B]">
                      <TechIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#F7F2EA]">{tech.name}</div>
                      <div className="truncate text-xs text-[#B9B0A4]">{tech.role}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
