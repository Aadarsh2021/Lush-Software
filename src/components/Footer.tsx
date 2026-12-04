import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/lushData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[#FAFAFC] py-14 text-[#171923]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <svg
                width="30"
                height="30"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="36" height="36" rx="8" fill="#5145CD" />
                <path d="M11 9.5V26.5H25V22.5H15.5V9.5H11Z" fill="#FFFFFF" />
                <rect x="20.5" y="9.5" width="4.5" height="4.5" rx="1" fill="#F36B21" />
              </svg>
              <span className="font-['Schibsted_Grotesk'] text-base font-bold text-[#171923]">
                {COMPANY.name}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#626274]">
              {COMPANY.category} — websites, e-commerce stores, custom web applications, and mobile
              apps built in New Delhi.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#5145CD]">
              Navigation
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <a href="#services" className="text-[#626274] transition-colors hover:text-[#171923]">
                  Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-[#626274] transition-colors hover:text-[#171923]">
                  Packages &amp; Pricing
                </a>
              </li>
              <li>
                <a href="#process" className="text-[#626274] transition-colors hover:text-[#171923]">
                  Development Process
                </a>
              </li>
              <li>
                <a href="#faq" className="text-[#626274] transition-colors hover:text-[#171923]">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#626274] transition-colors hover:text-[#171923]">
                  Contact &amp; Enquiry
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#5145CD]">
              Contact &amp; Office
            </h2>
            <ul className="mt-3.5 space-y-3 text-sm text-[#626274]">
              {COMPANY.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2 font-['JetBrains_Mono'] tabular-nums text-xs font-medium text-[#171923] transition-colors hover:text-[#5145CD]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#5145CD]" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B21]" aria-hidden="true" />
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1 text-[#171923] transition-colors hover:text-[#5145CD]"
                >
                  <span>{COMPANY.fullAddress}</span>
                  <ExternalLink className="mt-1 h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-5 pt-1">
                <a
                  href={COMPANY.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#5145CD] hover:underline"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={COMPANY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Lush Software Development on Instagram"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#F36B21] hover:underline"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E7EF] pt-6 text-xs text-[#626274]">
          <p>&copy; {CURRENT_YEAR} {COMPANY.name}. All rights reserved.</p>
          <p>Greater Kailash-1, New Delhi, India</p>
        </div>
      </div>
    </footer>
  );
}
