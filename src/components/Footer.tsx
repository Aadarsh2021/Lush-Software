import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/lushData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[#141413] py-14 text-[#E5E5E0]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <svg
                width="28"
                height="28"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="36" height="36" rx="6" fill="#FFFFFF" />
                <path d="M11 9.5V26.5H25V22.5H15.5V9.5H11Z" fill="#141413" />
                <rect x="20.5" y="9.5" width="4.5" height="4.5" fill="#0E6B4E" />
              </svg>
              <span className="font-['Schibsted_Grotesk'] text-base font-bold text-white">
                {COMPANY.name}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A3A3A3]">
              {COMPANY.category} — websites, e-commerce stores, custom web applications, and mobile
              apps built in New Delhi.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#A3A3A3]">
              Navigation
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <a href="#services" className="text-[#D4D4D4] transition-colors hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-[#D4D4D4] transition-colors hover:text-white">
                  Packages &amp; Pricing
                </a>
              </li>
              <li>
                <a href="#process" className="text-[#D4D4D4] transition-colors hover:text-white">
                  Development Process
                </a>
              </li>
              <li>
                <a href="#faq" className="text-[#D4D4D4] transition-colors hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#D4D4D4] transition-colors hover:text-white">
                  Contact &amp; Enquiry
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#A3A3A3]">
              Contact &amp; Office
            </h2>
            <ul className="mt-3.5 space-y-3 text-sm text-[#D4D4D4]">
              {COMPANY.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2 font-['JetBrains_Mono'] tabular-nums text-xs transition-colors hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1 transition-colors hover:text-white"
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
                  className="inline-flex items-center gap-1.5 font-semibold text-white underline decoration-[#4ADE80] underline-offset-4 hover:text-[#4ADE80]"
                >
                  <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={COMPANY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Lush Software Development on Instagram"
                  className="inline-flex items-center gap-1.5 font-semibold text-white underline decoration-[#525252] underline-offset-4 hover:decoration-white"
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

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#262626] pt-6 text-xs text-[#737373]">
          <p>&copy; {CURRENT_YEAR} {COMPANY.name}. All rights reserved.</p>
          <p>Greater Kailash-1, New Delhi, India</p>
        </div>
      </div>
    </footer>
  );
}
