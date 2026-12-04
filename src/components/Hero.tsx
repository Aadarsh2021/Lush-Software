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
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-clip-line]', {
        yPercent: 108,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-enter]', {
        y: 14,
        opacity: 0,
        duration: 0.7,
        delay: 0.2,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      if (mediaRef.current) {
        gsap.to(mediaRef.current, {
          y: 28,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.6 },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex h-[calc(100svh-4.75rem)] min-h-[34rem] flex-col justify-between overflow-hidden border-b border-[#2C2620] bg-[#151311] py-5 text-[#F7F2EA] sm:py-6 md:h-[calc(100svh-4rem)] md:min-h-[38rem] md:py-7"
    >
      <div ref={mediaRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="luxury-hero__image absolute inset-0 w-full opacity-90" />
        <div className="luxury-hero__image-wash absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(21,19,17,.18)_0%,rgba(21,19,17,.52)_100%)]" />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_42%,rgba(215,185,141,.1),transparent_42%)]" />

      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-[49rem] lg:w-[53%]">
          <p
            data-enter
            className="inline-flex items-center gap-2.5 font-['JetBrains_Mono'] text-[10px] font-medium uppercase tracking-[0.18em] text-[#D7B98D] sm:text-[11px] sm:tracking-[0.2em]"
          >
            <span className="h-px w-7 bg-[#D7B98D] sm:w-8" aria-hidden="true" />
            <span>Independent Digital Studio &middot; New Delhi</span>
          </p>

          <h1 className="mt-4 max-w-[49rem] font-['Cormorant_Garamond'] text-[clamp(3rem,6.5vw,5.8rem)] font-medium leading-[0.91] tracking-[-0.035em] text-[#F7F2EA] sm:mt-5">
            <span className="block overflow-hidden pb-1"><span data-clip-line className="block">High-Converting</span></span>
            <span className="block overflow-hidden pb-1"><span data-clip-line className="block italic">Websites Built for</span></span>
            <span className="block overflow-hidden pb-1"><span data-clip-line className="block text-[#D7B98D]">Real Growth.</span></span>
          </h1>

          <p data-enter className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#D2C9BD] sm:mt-4 sm:text-base">
            {COMPANY.name} builds fast business websites, UPI-ready e-commerce stores, custom platforms, and mobile apps with transparent pricing.
          </p>

          <div data-enter className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3">
            <MagneticButton>
              <a href="#contact" data-cursor="ENQUIRE" className="group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-[#D7B98D] px-5 py-2.5 text-sm font-semibold text-[#151311] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E6CBA5] active:scale-[0.98] sm:px-6">
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.2}>
              <a href={COMPANY.whatsappBaseUrl} target="_blank" rel="noopener noreferrer" data-cursor="CHAT" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#8E806D] bg-[#151311]/45 px-5 py-2.5 text-sm font-semibold text-[#F7F2EA] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D7B98D] hover:bg-[#D7B98D] hover:text-[#151311] active:scale-[0.98]">
                <MessageCircle className="h-4 w-4 text-[#D7B98D]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </MagneticButton>
          </div>

          <div data-enter className="mt-4 hidden flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-3 text-xs text-[#D2C9BD] sm:flex md:mt-5 md:pt-4">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D7B98D]" aria-hidden="true" />
              <span>Greater Kailash-1, New Delhi</span>
            </span>
            {COMPANY.phones.slice(0, 1).map((phone) => (
              <a key={phone.href} href={phone.href} className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-xs font-medium text-[#F7F2EA] transition-colors hover:text-[#D7B98D]">
                <Phone className="h-3.5 w-3.5 text-[#D7B98D]" aria-hidden="true" />
                <span>{phone.display}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 text-[10px] text-[#D2C9BD] sm:px-6 sm:text-[11px] lg:px-8">
        <a href="#tech-stack" className="inline-flex items-center gap-2 font-['JetBrains_Mono'] uppercase tracking-[0.14em] transition-colors hover:text-[#D7B98D] sm:gap-2.5 sm:tracking-[0.16em]">
          <ArrowDown className="h-3.5 w-3.5 text-[#D7B98D]" aria-hidden="true" />
          <span>Explore Stack &amp; Pricing</span>
        </a>
        <span className="hidden font-['JetBrains_Mono'] sm:inline">Web &middot; E-commerce &middot; Software &middot; Apps</span>
      </div>
    </section>
  );
}
