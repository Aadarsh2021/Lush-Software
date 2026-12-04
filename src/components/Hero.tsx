'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/lushData';
import { HeroCanvas3D } from './HeroCanvas3D';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-enter]', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative overflow-hidden border-b border-[#E2E5E0] bg-[#FBFBF9] py-16 sm:py-24 lg:py-28"
    >
      {/* ThreeUI-inspired matte-ceramic 3D studio scene */}
      <HeroCanvas3D />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p
            data-enter
            className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-wider text-[#0C6B4E]"
          >
            <span className="h-2 w-2 rounded-full bg-[#C84B24]" aria-hidden="true" />
            <span>Greater Kailash-1, New Delhi &mdash; India</span>
          </p>

          <h1
            data-enter
            className="mt-4 text-4xl font-bold leading-[1.06] tracking-tight text-[#111613] sm:text-5xl lg:text-[3.6rem]"
          >
            Websites, e-commerce stores, and custom software built to last.
          </h1>

          <p
            data-enter
            className="mt-6 max-w-xl text-base leading-relaxed text-[#525C56] sm:text-lg"
          >
            {COMPANY.name} builds fast business websites, payment-ready online stores, internal
            management systems, and mobile applications—with clear starting prices and direct
            engineering accountability.
          </p>

          <div data-enter className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#111613] bg-[#111613] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_0_#0C6B4E] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0C6B4E] active:translate-y-0.5 active:shadow-none"
            >
              <span>Start a Project</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={COMPANY.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#D4D8D2] bg-white px-5 py-3 text-sm font-semibold text-[#111613] shadow-[0_4px_0_#E2E5E0] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#111613] active:translate-y-0.5 active:shadow-none"
            >
              <MessageCircle className="h-4 w-4 text-[#0C6B4E]" aria-hidden="true" />
              <span>WhatsApp Direct</span>
            </a>
            <a
              href="#pricing"
              className="inline-flex min-h-12 items-center justify-center px-3 py-3 text-sm font-semibold text-[#111613] underline decoration-[#D4D8D2] underline-offset-4 transition-colors hover:text-[#0C6B4E] hover:decoration-[#0C6B4E]"
            >
              View Packages
            </a>
          </div>

          <div
            data-enter
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#E2E5E0] pt-6 text-sm text-[#525C56]"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#0C6B4E]" aria-hidden="true" />
              <span>R-254, Greater Kailash-1, New Delhi</span>
            </span>
            {COMPANY.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] tabular-nums text-xs font-medium text-[#111613] underline decoration-[#D4D8D2] underline-offset-4 transition-colors hover:text-[#0C6B4E] hover:decoration-[#0C6B4E]"
              >
                <Phone className="h-3.5 w-3.5 text-[#0C6B4E]" aria-hidden="true" />
                <span>{phone.display}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
