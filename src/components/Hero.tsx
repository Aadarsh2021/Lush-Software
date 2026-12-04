'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/lushData';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const HeroDeviceShowcase = dynamic(
  () => import('./HeroDeviceShowcase').then((mod) => mod.HeroDeviceShowcase),
  { ssr: false }
);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-clip-line]', {
        yPercent: 108,
        opacity: 0,
        duration: 1.05,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-enter]', {
        y: 18,
        opacity: 0,
        duration: 0.85,
        delay: 0.34,
        stagger: 0.11,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      if (stageRef.current) {
        gsap.to(stageRef.current, {
          y: 44,
          opacity: 0.86,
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
      className="luxury-hero relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden bg-[#151311] py-10 text-[#F7F2EA] sm:py-16 lg:py-20"
    >
      <div aria-hidden="true" className="luxury-hero__grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="luxury-hero__glow pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 76% 40%, rgba(199, 155, 104, 0.18) 0%, transparent 37%), radial-gradient(circle at 12% 86%, rgba(109, 80, 51, 0.18) 0%, transparent 38%)',
        }}
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(480px,1.08fr)] lg:items-center lg:gap-4">
          <div className="relative z-10 lg:max-w-[680px] lg:pr-5">
            <p
              data-enter
              className="inline-flex items-center gap-3 font-['JetBrains_Mono'] text-[10px] font-medium uppercase tracking-[0.22em] text-[#D7B98D]"
            >
              <span className="h-px w-9 bg-[#C7A06B]" aria-hidden="true" />
              <span>Independent digital studio · New Delhi</span>
            </p>

            <h1 className="mt-8 max-w-[760px] font-['Cormorant_Garamond'] text-[3.8rem] font-medium leading-[0.9] tracking-[-0.045em] text-[#F7F2EA] sm:text-[5.4rem] lg:text-[7.3rem]">
              <span className="block overflow-hidden pb-2">
                <span data-clip-line className="block italic">
                  Digital presence,
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span data-clip-line className="block">
                  considered deeply.
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span data-clip-line className="block text-[#D7B98D]">
                  built to perform.
                </span>
              </span>
            </h1>

            <p
              data-enter
              className="mt-8 max-w-[550px] text-[15px] leading-[1.75] text-[#B9B0A4] sm:text-lg"
            >
              {COMPANY.name} creates high-performance websites, commerce experiences and bespoke software for businesses that care how every detail feels.
            </p>

            <div data-enter className="mt-10 flex flex-wrap items-center gap-3">
              <MagneticButton>
                <a
                  href="#contact"
                  data-cursor="ENQUIRE"
                  className="group inline-flex min-h-12 items-center justify-center gap-4 bg-[#D7B98D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1B1713] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E6CBA5] active:scale-[0.98]"
                >
                  <span>Start a conversation</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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
                  className="inline-flex min-h-12 items-center justify-center gap-3 border border-[#6B6257] bg-white/[0.03] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2EA] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D7B98D] hover:bg-white/[0.07] active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D7B98D]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </MagneticButton>

              <a
                href="#pricing"
                className="inline-flex min-h-12 items-center justify-center px-3 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#B9B0A4] underline decoration-[#6B6257] underline-offset-8 transition-colors hover:text-[#F7F2EA] hover:decoration-[#D7B98D]"
              >
                View Packages
              </a>
            </div>

            <div
              data-enter
              className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#6B6257]/35 pt-5 text-xs text-[#958B7F]"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#D7B98D]" aria-hidden="true" />
                <span>R-254, Greater Kailash-1, New Delhi</span>
              </span>
              {COMPANY.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] tabular-nums text-[11px] font-medium text-[#F7F2EA] underline decoration-[#6B6257] underline-offset-4 transition-colors hover:text-[#D7B98D] hover:decoration-[#D7B98D]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D7B98D]" aria-hidden="true" />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Full-Bleed Right 3D Laptop & Smartphone Product Showcase */}
          <div data-enter className="relative lg:-mr-16">
            <div ref={stageRef} className="luxury-hero__device relative h-[390px] w-full sm:h-[500px] lg:h-[660px]">
              <HeroDeviceShowcase />
              <div aria-hidden="true" className="luxury-hero__device-line absolute bottom-[10%] left-[8%] right-[3%]" />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="relative z-10 mx-auto mt-8 flex w-full max-w-[1440px] items-center justify-between px-5 text-[10px] text-[#958B7F] sm:px-8 lg:px-16">
        <a
          href="#services"
          className="inline-flex items-center gap-3 font-['JetBrains_Mono'] uppercase tracking-[0.18em] transition-colors hover:text-[#F7F2EA]"
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#D7B98D]" aria-hidden="true" />
          <span>Scroll to explore</span>
        </a>
        <span className="hidden font-['JetBrains_Mono'] sm:inline">
          Web · Commerce · Software · Apps
        </span>
      </div>
    </section>
  );
}
