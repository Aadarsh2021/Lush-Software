import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/lushData';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { num: '01', label: 'Home', href: '#top' },
  { num: '02', label: 'Tech Stack', href: '#tech-stack' },
  { num: '03', label: 'Pricing', href: '#pricing' },
  { num: '04', label: 'Process', href: '#process' },
  { num: '05', label: 'FAQ', href: '#faq' },
  { num: '06', label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#161310] pt-12 pb-8 text-[#F7F2EA]">
      {/* Subtle concentric rings on right matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-16 h-[420px] w-[420px] rounded-full border border-white/[0.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-0 h-[280px] w-[280px] rounded-full border border-white/[0.05]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial CTA Band */}
        <div className="grid items-end gap-6 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D7B98D]">
              <span className="h-1.5 w-1.5 bg-[#D7B98D]" aria-hidden="true" />
              <span>LUSH SOFTWARE DEVELOPMENT &middot; DIGITAL STUDIO</span>
            </p>
            <h2 className="mt-4 font-['Schibsted_Grotesk'] text-4xl font-bold leading-[1.05] tracking-tight text-[#F7F2EA] sm:text-5xl">
              Good ideas deserve
              <br />
              a better website.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <a
              href="#contact"
              className="group flex w-full max-w-sm items-center justify-between rounded-full border border-[#2C2620] bg-[#1A1714] px-7 py-4 transition-colors duration-200 hover:border-[#D7B98D]"
            >
              <div>
                <span className="block font-['JetBrains_Mono'] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B9B0A4]">
                  HAVE A PROJECT IN MIND?
                </span>
                <span className="mt-0.5 block text-lg font-bold text-[#F7F2EA] group-hover:text-[#D7B98D]">
                  Let&apos;s talk
                </span>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7F2EA] text-[#151311] transition-colors duration-200 group-hover:bg-[#D7B98D]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        {/* Middle 3-Column Grid */}
        <div className="grid gap-8 border-t border-[#2C2620] py-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <svg
                width="34"
                height="34"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="36" height="36" rx="8" fill="#D7B98D" />
                <path d="M11 9.5V26.5H25V22.5H15.5V9.5H11Z" fill="#151311" />
                <rect x="20.5" y="9.5" width="4.5" height="4.5" rx="1" fill="#6B4F34" />
              </svg>
              <div>
                <span className="block font-['Schibsted_Grotesk'] text-base font-bold tracking-wide text-[#F7F2EA]">
                  LUSH SOFTWARE
                </span>
                <span className="block font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.25em] text-[#B9B0A4]">
                  DEVELOPMENT
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#B9B0A4]">
              Thoughtful websites and digital solutions, built around the way your business works.
            </p>

            <div className="mt-6">
              <p className="inline-flex items-center gap-3 font-['JetBrains_Mono'] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B9B0A4]">
                <span className="h-px w-6 bg-[#6B6257]" aria-hidden="true" />
                <span>BUILT WITH PURPOSE</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={COMPANY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#2C2620] bg-[#1A1714] px-4 py-2 text-xs font-medium text-[#F7F2EA] transition-colors hover:border-[#D7B98D] hover:text-[#D7B98D]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#2C2620] bg-[#1A1714] px-4 py-2 text-xs font-medium text-[#F7F2EA] transition-colors hover:border-[#D7B98D] hover:text-[#D7B98D]"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-[0.18em] text-[#D7B98D]">
              GET IN TOUCH
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#F7F2EA]">
              {COMPANY.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-3 transition-colors hover:text-[#D7B98D]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#D7B98D]" aria-hidden="true" />
                    <span className="font-['JetBrains_Mono'] tabular-nums text-xs">
                      {phone.display}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={COMPANY.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors hover:text-[#D7B98D]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#D7B98D]" aria-hidden="true" />
                  <span className="text-xs">WhatsApp {COMPANY.phones[0].display}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-3 text-xs leading-relaxed text-[#B9B0A4] transition-colors hover:text-[#D7B98D]"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D7B98D]" aria-hidden="true" />
                  <span>{COMPANY.fullAddress}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-[0.18em] text-[#D7B98D]">
              EXPLORE
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex items-baseline gap-3 text-[#B9B0A4] transition-colors hover:text-[#D7B98D]"
                  >
                    <span className="font-['JetBrains_Mono'] text-[11px] text-[#6B6257]">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col gap-3 border-t border-[#2C2620] pt-6 text-xs text-[#B9B0A4] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {CURRENT_YEAR} {COMPANY.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#F7F2EA] transition-colors hover:text-[#D7B98D]"
          >
            <span>Back to top</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
