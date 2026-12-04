'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../data/lushData';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pastHero, setPastHero] = useState(false);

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
      const heroEl = document.getElementById('top');
      const threshold = heroEl ? heroEl.offsetHeight - 72 : 520;
      setPastHero(window.scrollY > threshold);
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
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200 ${
        pastHero
          ? 'border-[#E8E7EF] bg-[#FAFAFC]/95 text-[#171923]'
          : 'border-[#6B6257]/30 bg-[#151311]/90 text-[#F7F2EA]'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 transition-opacity hover:opacity-85"
          aria-label={`${COMPANY.name} — Home`}
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="36" height="36" rx="8" fill="#D7B98D" />
            <path d="M11 9.5V26.5H25V22.5H15.5V9.5H11Z" fill="#FFFFFF" />
            <rect x="20.5" y="9.5" width="4.5" height="4.5" rx="1" fill="#6B4F34" />
          </svg>
          <span
            className={`font-['Schibsted_Grotesk'] text-base font-bold tracking-tight ${
              pastHero ? 'text-[#171923]' : 'text-white'
            }`}
          >
            Lush Software Development
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#5145CD] after:transition-transform after:duration-200 hover:after:scale-x-100 ${
                pastHero
                  ? 'text-[#626274] hover:text-[#171923]'
                  : 'text-[#B9B0A4] hover:text-[#F7F2EA]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#contact"
            className={`inline-flex min-h-10 items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition-all duration-150 ${
              pastHero
                ? 'bg-[#171923] text-white hover:bg-[#5145CD]'
                : 'border border-[#6B6257] bg-white/[0.03] text-[#F7F2EA] hover:border-[#D7B98D] hover:bg-[#D7B98D] hover:text-[#1B1713]'
            }`}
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
          className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border transition-colors md:hidden ${
            pastHero
              ? 'border-[#E8E7EF] bg-white text-[#171923] hover:bg-[#FAFAFC]'
              : 'border-white/15 bg-white/5 text-white hover:bg-white/10'
          }`}
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className={`border-t px-4 py-4 md:hidden ${
            pastHero
              ? 'border-[#E8E7EF] bg-white text-[#171923]'
              : 'border-white/10 bg-[#1D1526] text-white'
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`flex min-h-11 items-center rounded-lg px-3 text-base font-medium ${
                  pastHero ? 'hover:bg-[#FAFAFC]' : 'hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div
            className={`mt-4 flex flex-col gap-2.5 border-t pt-4 ${
              pastHero ? 'border-[#E8E7EF]' : 'border-white/10'
            }`}
          >
            <a
              href={COMPANY.phones[0].href}
              className={`flex min-h-11 items-center justify-center rounded-lg border px-4 font-['JetBrains_Mono'] text-sm font-medium ${
                pastHero
                  ? 'border-[#E8E7EF] bg-[#FAFAFC] text-[#171923]'
                  : 'border-white/15 bg-white/5 text-white'
              }`}
            >
              {COMPANY.phones[0].display}
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="flex min-h-11 items-center justify-center rounded-lg bg-[#F36B21] px-4 text-sm font-semibold text-white"
            >
              Start a Project
            </a>
          </div>
        </div>
      )}

      <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#5145CD] to-[#F36B21] transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
