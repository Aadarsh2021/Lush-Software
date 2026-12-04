'use client';

import { type FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUDGET_OPTIONS, COMPANY, SERVICE_OPTIONS } from '../data/lushData';
import { buildWhatsAppEnquiryUrl } from '../utils/whatsapp';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  selectedService: string;
  selectedBudget: string;
  onServiceChange: (service: string) => void;
  onBudgetChange: (budget: string) => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  description: string;
}

type FormErrors = Partial<Record<keyof FormState | 'service' | 'budget', string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({
  selectedService,
  selectedBudget,
  onServiceChange,
  onBudgetChange,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isPreparing, setIsPreparing] = useState(false);
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);
  const [popupNotice, setPopupNotice] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (10–15 digits).';
    }
    if (!selectedService.trim()) {
      nextErrors.service = 'Please select a required service.';
    }
    if (!selectedBudget.trim()) {
      nextErrors.budget = 'Please select an estimated budget.';
    }
    if (values.description.trim().length < 10) {
      nextErrors.description =
        'Please share a short project description (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleCopyPhone = async (display: string) => {
    try {
      await navigator.clipboard.writeText(display);
      setCopiedPhone(display);
      window.setTimeout(() => setCopiedPhone(null), 2000);
    } catch {
      // Clipboard unavailable in non-secure contexts; tel: link still works.
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPopupNotice(null);

    const validationErrors = validate(form);
    const errorKeys = Object.keys(validationErrors) as (keyof FormState | 'service' | 'budget')[];
    if (errorKeys.length > 0) {
      setErrors(validationErrors);
      document.getElementById(errorKeys[0])?.focus();
      return;
    }

    setIsPreparing(true);
    const url = buildWhatsAppEnquiryUrl({
      ...form,
      service: selectedService,
      budget: selectedBudget,
    });
    setWhatsappHref(url);

    const openedWindow = window.open(url, '_blank', 'noopener,noreferrer');
    if (!openedWindow) {
      setPopupNotice(
        'Your browser blocked the automatic WhatsApp tab. Use the direct WhatsApp link above to open your pre-filled enquiry.'
      );
    } else {
      setPopupNotice('WhatsApp opened in a new tab with your pre-filled project enquiry.');
    }
    setIsPreparing(false);
  };

  return (
    <section id="contact" className="border-b border-[#E8E7EF] bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal direction="left" className="lg:col-span-5">
          <h2 className="text-3xl font-bold text-[#171923] sm:text-4xl">Start a project</h2>
          <p className="mt-3 text-base leading-relaxed text-[#626274]">
            Submit your project requirements to open a pre-filled WhatsApp enquiry, or contact our
            New Delhi office directly.
          </p>

          <div className="mt-8 space-y-6 rounded-2xl border border-[#E8E7EF] bg-[#FAFAFC] p-6">
            <div>
              <h3 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#5145CD]">
                Phone
              </h3>
              <div className="mt-3 space-y-2">
                {COMPANY.phones.map((phone) => {
                  const isCopied = copiedPhone === phone.display;
                  return (
                    <div
                      key={phone.href}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#E8E7EF] bg-white px-3.5 py-2"
                    >
                      <a
                        href={phone.href}
                        className="inline-flex min-h-9 items-center gap-2.5 font-['JetBrains_Mono'] tabular-nums text-sm font-medium text-[#171923] hover:text-[#5145CD]"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-[#5145CD]" aria-hidden="true" />
                        <span>{phone.display}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyPhone(phone.display)}
                        aria-label={`Copy ${phone.display}`}
                        className="inline-flex min-h-8 items-center gap-1 rounded px-2 text-xs font-semibold text-[#626274] transition-colors hover:bg-[#5145CD]/10 hover:text-[#5145CD]"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#5145CD]" aria-hidden="true" />
                            <span className="text-[#5145CD]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#E8E7EF] pt-5">
              <h3 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#5145CD]">
                Office
              </h3>
              <p className="mt-2.5 flex items-start gap-2.5 text-sm leading-relaxed text-[#171923]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B21]" aria-hidden="true" />
                <span>
                  {COMPANY.addressLine1}
                  <br />
                  {COMPANY.addressLine2}
                </span>
              </p>
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#5145CD] underline decoration-[#E8E7EF] underline-offset-4 hover:text-[#3E33B0]"
              >
                <span>Google Maps directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#E8E7EF] pt-5 sm:flex-row">
              <a
                href={COMPANY.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#5145CD] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#3E33B0]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={COMPANY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lush Software Development on Instagram"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-[#E8E7EF] bg-white px-4 py-2.5 text-sm font-semibold text-[#171923] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F36B21] hover:text-[#F36B21]"
              >
                <svg
                  className="h-4 w-4 shrink-0 text-[#F36B21]"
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
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delayMs={90} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#E8E7EF] bg-white p-6 shadow-2xs sm:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E8E7EF] pb-5">
              <div>
                <h3 className="text-xl font-bold text-[#171923]">Project Enquiry</h3>
                <p className="mt-1 text-sm text-[#626274]">
                  Validates your details and opens WhatsApp with your structured brief.
                </p>
              </div>
              <span className="rounded-md bg-[#5145CD]/10 px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#5145CD]">
                {selectedService}
              </span>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-sm font-semibold text-[#171923]">
                  Full Name <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  placeholder="Enter your full name"
                  className="mt-1.5 block min-h-11 w-full rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#171923] placeholder:text-[#626274]/70 focus:border-[#5145CD] focus:bg-white focus:outline-none"
                />
                {errors.fullName && (
                  <p id="fullName-error" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#171923]">
                  Email <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  placeholder="you@company.com"
                  className="mt-1.5 block min-h-11 w-full rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#171923] placeholder:text-[#626274]/70 focus:border-[#5145CD] focus:bg-white focus:outline-none"
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-[#171923]">
                  Phone Number <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  placeholder="+91 98765 43210"
                  className="mt-1.5 block min-h-11 w-full rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#171923] placeholder:text-[#626274]/70 focus:border-[#5145CD] focus:bg-white focus:outline-none"
                />
                {errors.phone && (
                  <p id="phone-error" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-[#171923]">
                  Required Service <span className="text-[#DC2626]">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  value={selectedService}
                  onChange={(e) => {
                    onServiceChange(e.target.value);
                    if (errors.service) {
                      setErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.service;
                        return copy;
                      });
                    }
                  }}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'service-error' : undefined}
                  className="mt-1.5 block min-h-11 w-full rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#171923] focus:border-[#5145CD] focus:bg-white focus:outline-none"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p id="service-error" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                    {errors.service}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="budget" className="block text-sm font-semibold text-[#171923]">
                  Estimated Budget <span className="text-[#DC2626]">*</span>
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={selectedBudget}
                  onChange={(e) => {
                    onBudgetChange(e.target.value);
                    if (errors.budget) {
                      setErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.budget;
                        return copy;
                      });
                    }
                  }}
                  aria-invalid={Boolean(errors.budget)}
                  aria-describedby={errors.budget ? 'budget-error' : undefined}
                  className="mt-1.5 block min-h-11 w-full rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#171923] focus:border-[#5145CD] focus:bg-white focus:outline-none"
                >
                  {BUDGET_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.budget && (
                  <p id="budget-error" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                    {errors.budget}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold text-[#171923]"
                >
                  Project Description <span className="text-[#DC2626]">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={form.description}
                  onChange={(e) => handleFieldChange('description', e.target.value)}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'description-error' : undefined}
                  placeholder="Briefly describe what you need built, key features, or your target timeline..."
                  className="mt-1.5 block w-full rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#171923] placeholder:text-[#626274]/70 focus:border-[#5145CD] focus:bg-white focus:outline-none"
                />
                {errors.description && (
                  <p id="description-error" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                    {errors.description}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={isPreparing}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#F36B21] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#F36B21]/20 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#D95914] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPreparing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Preparing WhatsApp Message…</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Enquiry via WhatsApp</span>
                  </>
                )}
              </button>

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#5145CD] underline underline-offset-4 hover:text-[#3E33B0]"
                >
                  <span>Open WhatsApp Enquiry Link</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            {popupNotice && (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 rounded-lg border border-[#E8E7EF] bg-[#FAFAFC] px-4 py-3 text-xs font-medium text-[#171923]"
              >
                {popupNotice}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
