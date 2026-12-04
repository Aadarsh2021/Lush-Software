'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../data/lushData';

const NAV_LINKS = [
  { label: 'Tech Stack', href: '#tech-stack' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
      }
    };

    onScroll();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="lush-navbar-waves sticky top-0 z-40 border-b border-[#F2D06B]/25 text-[#F7F2EA] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center transition-opacity hover:opacity-90"
          aria-label={`${COMPANY.name} — Home`}
        >
          <img
            src="/images/lush-gold-logo.png"
            alt={COMPANY.name}
            className="h-11 w-auto max-w-[260px] object-contain mix-blend-screen sm:h-12 sm:max-w-[340px] md:h-14 lg:h-16 lg:max-w-none"
          />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#B9B0A4] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#F2D06B] after:transition-transform after:duration-200 hover:text-[#F7F2EA] hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#contact"
            className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#6B6257] bg-white/[0.03] px-5 py-2 text-sm font-semibold text-[#F7F2EA] transition-all duration-150 hover:border-[#F2D06B] hover:bg-[#F2D06B] hover:text-[#151311] active:scale-[0.98]"
          >
            Start a Project
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#2C2620] bg-white/[0.04] text-[#F7F2EA] transition-colors hover:border-[#F2D06B] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#2C2620] bg-[#151311] px-4 py-4 text-[#F7F2EA] md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-[#B9B0A4] hover:bg-white/[0.05] hover:text-[#F7F2EA]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#2C2620] pt-4">
            <a
              href={COMPANY.phones[0].href}
              className="flex min-h-11 items-center justify-center rounded-full border border-[#2C2620] bg-white/[0.03] px-4 font-['JetBrains_Mono'] text-sm font-medium text-[#F7F2EA]"
            >
              {COMPANY.phones[0].display}
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="flex min-h-11 items-center justify-center rounded-full bg-[#F2D06B] px-4 text-sm font-semibold text-[#151311]"
            >
              Start a Project
            </a>
          </div>
        </div>
      )}

      <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#80602F] to-[#F2D06B] transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
