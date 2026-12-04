'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/lushData';
import { MagneticButton } from './MagneticButton';

const HeroDeviceShowcase = dynamic(
  () => import('./HeroDeviceShowcase').then((mod) => mod.HeroDeviceShowcase),
  { ssr: false }
);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-clip-line]', {
        yPercent: 110,
        opacity: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-enter]', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        delay: 0.25,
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
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden bg-[#17111D] py-14 text-white sm:py-20 lg:py-22"
    >
      {/* Volumetric purple & warm orange ambient atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 74% 38%, rgba(81, 69, 205, 0.34) 0%, transparent 52%), radial-gradient(circle at 18% 82%, rgba(243, 107, 33, 0.12) 0%, transparent 45%)',
        }}
      />

      <div className="relative mx-auto my-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="relative z-10 lg:col-span-6 lg:pr-4">
            <p
              data-enter
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-['JetBrains_Mono'] text-xs font-medium text-[#C4BFFF]"
            >
              <span className="h-2 w-2 rounded-full bg-[#F36B21]" aria-hidden="true" />
              <span>Greater Kailash-1, New Delhi</span>
            </p>

            <h1 className="mt-6 text-[2.65rem] font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
              <span className="block overflow-hidden">
                <span data-clip-line className="block">
                  Websites &amp; apps
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-clip-line className="block text-[#8D84F0]">
                  engineered
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-clip-line className="block">
                  to convert.
                </span>
              </span>
            </h1>

            <p
              data-enter
              className="mt-6 max-w-xl text-base leading-relaxed text-[#C8C3D4] sm:text-lg"
            >
              {COMPANY.name} builds fast business websites, UPI-ready e-commerce stores, custom web
              platforms, and mobile apps—with clear starting estimates and direct engineering
              accountability.
            </p>

            <div data-enter className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href="#contact"
                  data-cursor="ENQUIRE"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#F36B21] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#F36B21]/25 transition-colors duration-150 hover:bg-[#D95914]"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.2}>
                <a
                  href={COMPANY.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CHAT"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/6 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#5145CD] hover:bg-[#5145CD]/25"
                >
                  <MessageCircle className="h-4 w-4 text-[#F36B21]" aria-hidden="true" />
                  <span>WhatsApp Direct</span>
                </a>
              </MagneticButton>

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
                  <Phone className="h-3.5 w-3.5 text-[#8D84F0]" aria-hidden="true" />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Full-Bleed Right 3D Laptop & Smartphone Product Showcase */}
          <div data-enter className="lg:col-span-6">
            <div className="relative h-[360px] w-full sm:h-[440px] lg:h-[600px] lg:w-[50vw]">
              <HeroDeviceShowcase />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="relative mx-auto mt-8 flex w-full max-w-6xl items-center justify-between px-4 text-xs text-[#A9A3BA] sm:px-6 lg:px-8">
        <a
          href="#services"
          className="inline-flex items-center gap-2 font-['JetBrains_Mono'] uppercase tracking-wider transition-colors hover:text-white"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#F36B21]" aria-hidden="true" />
          <span>Explore Services &amp; Pricing</span>
        </a>
        <span className="hidden font-['JetBrains_Mono'] sm:inline">
          Web &middot; E-commerce &middot; Custom Software &middot; Apps
        </span>
      </div>
    </section>
  );
}
