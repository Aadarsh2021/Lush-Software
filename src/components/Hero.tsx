'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/lushData';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-clip-line]', {
        yPercent: 108,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-enter]', {
        y: 16,
        opacity: 0,
        duration: 0.75,
        delay: 0.28,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      if (mediaRef.current) {
        gsap.to(mediaRef.current, {
          y: 36,
          scale: 0.97,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden border-b border-[#2C2620] bg-[#151311] py-8 text-[#F7F2EA] sm:py-10 lg:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 40%, rgba(215, 185, 141, 0.14) 0%, transparent 50%), radial-gradient(circle at 18% 82%, rgba(128, 96, 47, 0.12) 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Compact Left Content — Fits comfortably in one screen */}
          <div className="lg:col-span-6">
            <p
              data-enter
              className="inline-flex items-center gap-2.5 font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.2em] text-[#D7B98D]"
            >
              <span className="h-px w-8 bg-[#D7B98D]" aria-hidden="true" />
              <span>Digital Studio &middot; New Delhi</span>
            </p>

            <h1 className="mt-4 font-['Cormorant_Garamond'] text-[clamp(2.65rem,4.7vw,4.7rem)] font-medium leading-[0.94] tracking-[-0.03em] text-[#F7F2EA]">
              <span className="block overflow-hidden pb-1">
                <span data-clip-line className="block italic">
                  Digital presence,
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-clip-line className="block">
                  considered deeply.
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-clip-line className="block text-[#D7B98D]">
                  built to perform.
                </span>
              </span>
            </h1>

            <p
              data-enter
              className="mt-4 max-w-md text-sm leading-relaxed text-[#B9B0A4] sm:text-base"
            >
              {COMPANY.name} builds fast business websites, UPI-ready e-commerce stores, custom
              platforms, and mobile apps with transparent pricing.
            </p>

            <div data-enter className="mt-6 flex flex-wrap items-center gap-3">
              <MagneticButton>
                <a
                  href="#contact"
                  data-cursor="ENQUIRE"
                  className="group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-[#D7B98D] px-6 py-2.5 text-sm font-semibold text-[#151311] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E6CBA5] active:scale-[0.98]"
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
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#6B6257] bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-[#F7F2EA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D7B98D] hover:bg-[#D7B98D] hover:text-[#151311] active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D7B98D] group-hover:text-[#151311]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </MagneticButton>
            </div>

            <div
              data-enter
              className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#2C2620] pt-4 text-xs text-[#B9B0A4]"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D7B98D]" aria-hidden="true" />
                <span>Greater Kailash-1, New Delhi</span>
              </span>
              {COMPANY.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] tabular-nums text-xs font-medium text-[#F7F2EA] transition-colors hover:text-[#D7B98D]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D7B98D]" aria-hidden="true" />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Side Luxury Studio Image (replaces 3D canvas) */}
          <div data-enter className="lg:col-span-6">
            <div
              ref={mediaRef}
              className="relative overflow-hidden rounded-2xl border border-[#2C2620] bg-[#1A1714] shadow-2xl shadow-black/50"
            >
              <img
                src="/images/hero-showcase.jpg"
                alt="Matte-black laptop and smartphone displaying a luxury dark and gold digital commerce interface"
                className="h-[260px] w-full object-cover sm:h-[340px] lg:h-[430px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#151311]/55 via-transparent to-[#D7B98D]/10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="relative z-10 mx-auto mt-4 flex w-full max-w-6xl items-center justify-between px-4 text-[11px] text-[#B9B0A4] sm:px-6 lg:px-8">
        <a
          href="#tech-stack"
          className="inline-flex items-center gap-2.5 font-['JetBrains_Mono'] uppercase tracking-[0.16em] transition-colors hover:text-[#D7B98D]"
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#D7B98D]" aria-hidden="true" />
          <span>Explore Stack &amp; Pricing</span>
        </a>
        <span className="hidden font-['JetBrains_Mono'] sm:inline">
          Web &middot; E-commerce &middot; Custom Software &middot; Apps
        </span>
      </div>
    </section>
  );
}
