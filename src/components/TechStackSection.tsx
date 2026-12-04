import { ArrowRight, Code2, Database, FileCode2, Server, Smartphone } from 'lucide-react';
import { TECH_STACK } from '../data/lushData';
import { Reveal } from './Reveal';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  app: Smartphone,
  database: Database,
  cms: FileCode2,
};

export function TechStackSection() {
  return (
    <section id="tech-stack" className="border-b border-[#2C2620] bg-[#181512] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#2C2620] pb-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D7B98D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D7B98D]" aria-hidden="true" />
              02 / Tech Stack
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#F7F2EA] sm:text-3xl">
              Production stack across web, mobile &amp; cloud
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-[#6B6257] bg-white/[0.03] px-5 py-2 text-xs font-semibold text-[#F7F2EA] transition-all duration-150 hover:border-[#D7B98D] hover:bg-[#D7B98D] hover:text-[#151311] active:scale-[0.98]"
          >
            <span>Discuss Architecture</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </Reveal>

        {/* Compact Architectural 5-Row Stack Matrix — Fits in One Screen */}
        <Reveal delayMs={60}>
          <div className="mt-6 divide-y divide-[#2C2620] rounded-2xl border border-[#2C2620] bg-[#1A1714]">
            {TECH_STACK.map((group, idx) => {
              const Icon = CATEGORY_ICONS[group.id] ?? Code2;
              return (
                <div
                  key={group.id}
                  className="grid items-center gap-4 px-5 py-4 transition-colors duration-150 hover:bg-white/[0.02] sm:px-6 lg:grid-cols-12 lg:gap-6"
                >
                  <div className="flex items-center gap-3.5 lg:col-span-4">
                    <span className="font-['JetBrains_Mono'] text-xs font-semibold tabular-nums text-[#6B6257]">
                      0{idx + 1}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D7B98D]/30 bg-[#D7B98D]/10 text-[#D7B98D]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#F7F2EA]">{group.category}</h3>
                      <p className="text-xs text-[#B9B0A4] line-clamp-1">{group.tagline}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 lg:col-span-8 lg:justify-end">
                    {group.technologies.map((tech) => (
                      <span
                        key={tech.name}
                        title={tech.role}
                        className="inline-flex items-center rounded-full border border-[#2C2620] bg-[#151311] px-3.5 py-1.5 font-['JetBrains_Mono'] text-xs font-medium text-[#F7F2EA] transition-colors duration-150 hover:border-[#D7B98D]/60 hover:text-[#D7B98D]"
                      >
                        {tech.name}
                      </span>
                    ))}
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
