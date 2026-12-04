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

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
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
    <header className="sticky top-0 z-40 border-b border-[#E2E5E0] bg-[#FBFBF9]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 text-[#141413] transition-opacity hover:opacity-80"
          aria-label={`${COMPANY.name} — Home`}
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="36" height="36" rx="6" fill="#141413" />
            <path d="M11 9.5V26.5H25V22.5H15.5V9.5H11Z" fill="#F7F7F5" />
            <rect x="20.5" y="9.5" width="4.5" height="4.5" fill="#0E6B4E" />
          </svg>
          <span className="font-['Schibsted_Grotesk'] text-base font-bold tracking-tight text-[#141413]">
            Lush Software Development
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#525C56] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#0C6B4E] after:transition-transform after:duration-200 hover:text-[#111613] hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#contact"
            className="inline-flex min-h-10 items-center justify-center rounded-md border border-[#141413] bg-[#141413] px-4 py-2 text-sm font-semibold text-white shadow-[0_3px_0_#0E6B4E] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0E6B4E] active:translate-y-0.5 active:shadow-none"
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
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[#C4C4BE] bg-white text-[#141413] transition-colors hover:bg-[#EEEEEC] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#DCDCD7] bg-white px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="flex min-h-11 items-center rounded-md px-3 text-base font-medium text-[#141413] hover:bg-[#EEEEEC]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#DCDCD7] pt-4">
            <a
              href={COMPANY.phones[0].href}
              className="flex min-h-11 items-center justify-center rounded-md border border-[#C4C4BE] bg-[#F7F7F5] px-4 font-['JetBrains_Mono'] text-sm font-medium text-[#141413]"
            >
              {COMPANY.phones[0].display}
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="flex min-h-11 items-center justify-center rounded-md bg-[#141413] px-4 text-sm font-semibold text-white"
            >
              Start a Project
            </a>
          </div>
        </div>
      )}

      <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
        <div
          className="h-full origin-left bg-[#0E6B4E] transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
