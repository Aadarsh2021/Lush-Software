'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/lushData';
import { HeroMockup3D } from './HeroMockup3D';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-enter]', {
        y: 22,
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
      className="relative overflow-hidden bg-[#17111D] py-16 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle purple ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 32%, rgba(81, 69, 205, 0.28) 0%, transparent 52%), radial-gradient(circle at 15% 85%, rgba(243, 107, 33, 0.1) 0%, transparent 45%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p
              data-enter
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-['JetBrains_Mono'] text-xs font-medium text-[#C4BFFF]"
            >
              <span className="h-2 w-2 rounded-full bg-[#F36B21]" aria-hidden="true" />
              <span>Greater Kailash-1, New Delhi</span>
            </p>

            <h1
              data-enter
              className="mt-6 text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]"
            >
              Software &amp; websites{' '}
              <span className="text-[#8177F2]">built to convert.</span>
            </h1>

            <p
              data-enter
              className="mt-6 max-w-xl text-base leading-relaxed text-[#C8C3D4] sm:text-lg"
            >
              {COMPANY.name} engineers business websites, UPI-ready e-commerce stores, custom web
              platforms, and mobile apps—with clear starting estimates and direct engineering
              accountability.
            </p>

            <div data-enter className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#F36B21] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#F36B21]/25 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#D95914] active:translate-y-0"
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
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/6 px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-[#5145CD] hover:bg-[#5145CD]/20 active:translate-y-0"
              >
                <MessageCircle className="h-4 w-4 text-[#F36B21]" aria-hidden="true" />
                <span>WhatsApp Direct</span>
              </a>
              <a
                href="#pricing"
                className="inline-flex min-h-12 items-center justify-center px-3 py-3 text-sm font-semibold text-[#C8C3D4] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                View Packages
              </a>
            </div>

            <div
              data-enter
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-[#A9A3BA]"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#F36B21]" aria-hidden="true" />
                <span>R-254, Greater Kailash-1, New Delhi</span>
              </span>
              {COMPANY.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] tabular-nums text-xs font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#C4BFFF] hover:decoration-[#C4BFFF]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#8177F2]" aria-hidden="true" />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </div>

          <div data-enter className="lg:col-span-6">
            <HeroMockup3D />
          </div>
        </div>
      </div>
    </section>
  );
}
