'use client';

import { useState } from 'react';
import { ArrowRight, Code2, Database, FileCode2, Server, Smartphone } from 'lucide-react';
import { TECH_STACK } from '../data/lushData';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  app: Smartphone,
  database: Database,
  cms: FileCode2,
};

export function TechStackSection() {
  const [activeId, setActiveId] = useState<string>('all');

  const visibleGroups =
    activeId === 'all' ? TECH_STACK : TECH_STACK.filter((group) => group.id === activeId);

  return (
    <section id="tech-stack" className="border-b border-[#2C2620] bg-[#181512] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[#2C2620] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#D7B98D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D7B98D]" aria-hidden="true" />
              02 / Tech Stack
            </p>
            <h2 className="mt-2.5 text-3xl font-bold text-[#F7F2EA] sm:text-4xl">
              Production stack across web, mobile &amp; cloud
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B9B0A4]">
              Modern, battle-tested technologies chosen for speed, security, and long-term
              maintainability across Frontend, Backend, App, Database, and CMS.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-[#6B6257] bg-white/[0.03] px-5 py-2 text-sm font-semibold text-[#F7F2EA] transition-all duration-150 hover:border-[#D7B98D] hover:bg-[#D7B98D] hover:text-[#151311] active:scale-[0.98]"
          >
            <span>Discuss Architecture</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        {/* Category Filter Pills (Header-style) */}
        <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Tech stack categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeId === 'all'}
            onClick={() => setActiveId('all')}
            className={`inline-flex min-h-10 items-center justify-center rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-150 ${
              activeId === 'all'
                ? 'border border-[#D7B98D] bg-[#D7B98D] text-[#151311]'
                : 'border border-[#2C2620] bg-[#1F1B17] text-[#B9B0A4] hover:border-[#D7B98D]/60 hover:text-[#F7F2EA]'
            }`}
          >
            All Stack
          </button>
          {TECH_STACK.map((group) => {
            const selected = activeId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(group.id)}
                className={`inline-flex min-h-10 items-center justify-center rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-150 ${
                  selected
                    ? 'border border-[#D7B98D] bg-[#D7B98D] text-[#151311]'
                    : 'border border-[#2C2620] bg-[#1F1B17] text-[#B9B0A4] hover:border-[#D7B98D]/60 hover:text-[#F7F2EA]'
                }`}
              >
                {group.category}
              </button>
            );
          })}
        </div>

        {/* Tech Stack Cards */}
        <div
          className={`mt-8 grid gap-5 ${
            visibleGroups.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Code2;
            return (
              <Reveal key={group.id} delayMs={idx * 60} className="flex">
                <SpotlightCard
                  spotlightColor="rgba(215, 185, 141, 0.1)"
                  className="flex w-full flex-col justify-between rounded-2xl border border-[#2C2620] bg-[#1E1A16] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D7B98D]/50"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#2C2620] pb-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7B98D]/30 bg-[#D7B98D]/10 text-[#D7B98D]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-lg font-bold text-[#F7F2EA]">{group.category}</h3>
                          <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-wider text-[#D7B98D]">
                            0{TECH_STACK.findIndex((g) => g.id === group.id) + 1}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#B9B0A4]">{group.tagline}</p>

                    <ul className="mt-5 space-y-2.5">
                      {group.technologies.map((tech) => (
                        <li
                          key={tech.name}
                          className="flex items-center justify-between rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2.5 text-sm"
                        >
                          <span className="font-semibold text-[#F7F2EA]">{tech.name}</span>
                          <span className="font-['JetBrains_Mono'] text-[11px] text-[#B9B0A4]">
                            {tech.role}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
