'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/lushData';
import { HeroCanvas3D } from './HeroCanvas3D';

const MARQUEE_ITEMS = [
  'Website Development',
  'E-commerce Storefronts',
  'UPI & Payment Gateways',
  'Custom Web Applications',
  'Admin Dashboards',
  'Booking Systems',
  'Android & iOS Apps',
  'On-Page SEO & Speed',
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-enter]', {
        y: 24,
        opacity: 0,
        duration: 0.7,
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
      className="relative overflow-hidden border-b border-[#E4E7F2] bg-white pt-12 sm:pt-16 lg:pt-20"
    >
      {/* Subtle daylight radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 82% 16%, rgba(67, 56, 202, 0.08) 0%, transparent 48%), radial-gradient(circle at 10% 80%, rgba(249, 115, 22, 0.06) 0%, transparent 42%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p
              data-enter
              className="inline-flex items-center gap-2 rounded-full border border-[#D5DAE8] bg-[#F4F5FB] px-3.5 py-1 font-['JetBrains_Mono'] text-xs font-medium text-[#4338CA]"
            >
              <span className="h-2 w-2 rounded-full bg-[#F97316]" aria-hidden="true" />
              <span>Greater Kailash-1, New Delhi</span>
            </p>

            <h1
              data-enter
              className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-[#0C0F1A] sm:text-5xl lg:text-[3.5rem]"
            >
              Websites, online stores &amp; custom software{' '}
              <span className="text-[#4338CA]">built to ship.</span>
            </h1>

            <p
              data-enter
              className="mt-5 max-w-xl text-base leading-relaxed text-[#475069] sm:text-lg"
            >
              {COMPANY.name} engineers fast business websites, UPI-ready e-commerce storefronts,
              operational dashboards, and mobile apps—backed by transparent starting prices and
              direct engineering access.
            </p>

            <div data-enter className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#EA580C]/25 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#C2410C] active:translate-y-0"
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
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#D5DAE8] bg-white px-5 py-3 text-sm font-semibold text-[#0C0F1A] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#4338CA] hover:text-[#4338CA] active:translate-y-0"
              >
                <MessageCircle className="h-4 w-4 text-[#4338CA]" aria-hidden="true" />
                <span>WhatsApp Direct</span>
              </a>
              <a
                href="#pricing"
                className="inline-flex min-h-12 items-center justify-center px-3 py-3 text-sm font-semibold text-[#0C0F1A] underline decoration-[#D5DAE8] underline-offset-4 transition-colors hover:text-[#4338CA] hover:decoration-[#4338CA]"
              >
                View Packages
              </a>
            </div>

            <div
              data-enter
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#E4E7F2] pt-6 text-sm text-[#475069]"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
                <span>R-254, Greater Kailash-1, New Delhi</span>
              </span>
              {COMPANY.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] tabular-nums text-xs font-medium text-[#0C0F1A] underline decoration-[#D5DAE8] underline-offset-4 transition-colors hover:text-[#4338CA] hover:decoration-[#4338CA]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#4338CA]" aria-hidden="true" />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Framed 3D Interactive WebGL Stage */}
          <div data-enter className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#1E243B] bg-[#0C0F1A] shadow-2xl shadow-[#0C0F1A]/20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 50% 45%, rgba(79, 70, 229, 0.25) 0%, transparent 65%)',
                }}
              />
              <div className="relative h-[320px] w-full sm:h-[380px] lg:h-[420px]">
                <HeroCanvas3D />
              </div>
              <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#111629]/90 px-5 py-3 text-xs text-[#CBD5E1]">
                <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-wider text-[#A5B4FC]">
                  Interactive 3D Studio Stage
                </span>
                <span>Web &middot; E-commerce &middot; Custom Software &middot; Mobile</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Capability Marquee Strip */}
      <div className="overflow-hidden border-t border-[#E4E7F2] bg-[#F4F5FB] py-3">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#475069]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#4338CA]" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
