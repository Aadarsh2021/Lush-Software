'use client';

import { useRef, useState } from 'react';
import { Check, CreditCard, Globe, Layers, ShieldCheck, Smartphone } from 'lucide-react';

export function HeroMockup3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 5, rotateY: -10 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: 5 - y * 8,
      rotateY: -10 + x * 10,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 5, rotateY: -10 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
      className="relative mx-auto w-full max-w-xl py-4"
      style={{ perspective: '1300px' }}
    >
      {/* Subtle purple ambient lighting behind mockup */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 55% 45%, rgba(81, 69, 205, 0.48) 0%, rgba(243, 107, 33, 0.14) 55%, transparent 75%)',
        }}
      />

      <div
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative"
      >
        {/* Main Floating 3D Browser / Dashboard Window */}
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#1F1828] shadow-[0_32px_64px_-20px_rgba(0,0,0,0.65)]">
          {/* Browser Chrome */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#271F33] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F36B21]/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#8D84F0]/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            </div>
            <div className="rounded-md border border-white/10 bg-[#17111D] px-3 py-1 font-['JetBrains_Mono'] text-[11px] text-[#C8C3D4]">
              lush-studio.app/workspace
            </div>
            <span className="rounded bg-[#5145CD]/25 px-2 py-0.5 font-['JetBrains_Mono'] text-[10px] font-semibold text-[#C4BFFF]">
              LIVE
            </span>
          </div>

          {/* Realistic Workspace Dashboard UI */}
          <div className="grid grid-cols-12 gap-4 p-5">
            {/* Sidebar */}
            <div className="col-span-4 hidden space-y-2 rounded-xl border border-white/8 bg-[#17111D]/80 p-3 sm:block">
              <div className="flex items-center gap-2 border-b border-white/8 pb-2.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#5145CD]" />
                <span className="text-xs font-semibold text-white">Architecture</span>
              </div>
              <div className="flex items-center gap-2 rounded-md bg-[#5145CD] px-2.5 py-2 text-xs font-semibold text-white">
                <Globe className="h-3.5 w-3.5" />
                <span>Storefront UI</span>
              </div>
              <div className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-[#A9A3BA]">
                <CreditCard className="h-3.5 w-3.5 text-[#F36B21]" />
                <span>UPI Checkout</span>
              </div>
              <div className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-[#A9A3BA]">
                <Layers className="h-3.5 w-3.5" />
                <span>Admin &amp; APIs</span>
              </div>
              <div className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-[#A9A3BA]">
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile Build</span>
              </div>
            </div>

            {/* Main Content */}
            <div className="col-span-12 space-y-3.5 sm:col-span-8">
              <div className="rounded-xl border border-white/10 bg-[#17111D]/90 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-[#9E97B3]">
                    Production Readiness
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#5145CD]/25 px-2 py-0.5 text-[10px] font-semibold text-[#C4BFFF]">
                    <ShieldCheck className="h-3 w-3 text-[#F36B21]" />
                    Responsive
                  </span>
                </div>
                <div className="mt-2.5 text-sm font-bold text-white">
                  Full-Stack Web &amp; Commerce Platform
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-lg border border-white/8 bg-white/5 p-2.5">
                    <div className="text-[10px] text-[#A9A3BA]">Web</div>
                    <div className="mt-0.5 font-['JetBrains_Mono'] text-xs font-bold text-white">
                      48h
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/8 bg-white/5 p-2.5">
                    <div className="text-[10px] text-[#A9A3BA]">Store</div>
                    <div className="mt-0.5 font-['JetBrains_Mono'] text-xs font-bold text-[#F36B21]">
                      4–6d
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/8 bg-white/5 p-2.5">
                    <div className="text-[10px] text-[#A9A3BA]">Apps</div>
                    <div className="mt-0.5 font-['JetBrains_Mono'] text-xs font-bold text-[#C4BFFF]">
                      2–4w
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <Check className="h-3.5 w-3.5 text-[#F36B21]" />
                    <span>SEO &amp; Speed</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-4/5 rounded-full bg-[#5145CD]" />
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <Check className="h-3.5 w-3.5 text-[#8D84F0]" />
                    <span>API &amp; Checkout</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-11/12 rounded-full bg-[#F36B21]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Mobile Device Card in Front Z-Space */}
        <div
          style={{ transform: 'translateZ(34px)' }}
          className="mt-4 rounded-xl border border-white/15 bg-[#241C30] p-3.5 shadow-2xl sm:absolute sm:-bottom-5 sm:-right-4 sm:mt-0 sm:w-52"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-['JetBrains_Mono'] text-[10px] font-semibold text-[#C4BFFF]">
              MOBILE READY
            </span>
            <span className="h-2 w-2 rounded-full bg-[#F36B21]" />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-xs text-white">
            <span className="font-semibold">WhatsApp &amp; UPI</span>
            <span className="font-['JetBrains_Mono'] text-[11px] text-[#A9A3BA]">iOS / Android</span>
          </div>
        </div>
      </div>
    </div>
  );
}
