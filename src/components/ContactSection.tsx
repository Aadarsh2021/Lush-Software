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
import { COMPANY, getBudgetOptionsForService, SERVICE_OPTIONS } from '../data/lushData';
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
  const [submitNotice, setSubmitNotice] = useState<{
    kind: 'success' | 'error';
    text: string;
    linkHref?: string;
  } | null>(null);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const availableBudgets = getBudgetOptionsForService(selectedService);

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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitNotice(null);

    const validationErrors = validate(form);
    const errorKeys = Object.keys(validationErrors) as (keyof FormState | 'service' | 'budget')[];
    if (errorKeys.length > 0) {
      setErrors(validationErrors);
      document.getElementById(errorKeys[0])?.focus();
      return;
    }

    setIsPreparing(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          service: selectedService,
          budget: selectedBudget,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setSubmitNotice({
          kind: 'error',
          text: data.error || 'Unable to send enquiry right now. Please try again.',
        });
        return;
      }

      setForm({ fullName: '', email: '', phone: '', description: '' });
      setSubmitNotice({
        kind: 'success',
        text: 'Enquiry sent! We have received your message and our team will reach out shortly.',
      });
    } catch {
      setSubmitNotice({
        kind: 'error',
        text: 'Network error while sending enquiry. Please try again.',
      });
    } finally {
      setIsPreparing(false);
    }
  };

  const handleWhatsAppEnquiry = () => {
    setSubmitNotice(null);
    const validationErrors = validate(form);
    const errorKeys = Object.keys(validationErrors) as (keyof FormState | 'service' | 'budget')[];
    if (errorKeys.length > 0) {
      setErrors(validationErrors);
      document.getElementById(errorKeys[0])?.focus();
      return;
    }

    const payload = {
      ...form,
      service: selectedService,
      budget: selectedBudget,
    };
    const url = buildWhatsAppEnquiryUrl(payload);

    void fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => undefined);

    const openedWindow = window.open(url, '_blank');
    if (openedWindow) {
      openedWindow.opener = null;
      setSubmitNotice({
        kind: 'success',
        text: 'WhatsApp opened with your enquiry and saved to our dashboard.',
      });
    } else {
      setSubmitNotice({
        kind: 'error',
        text: 'Your browser blocked the new tab. Click below to open WhatsApp directly:',
        linkHref: url,
      });
    }
  };

  return (
    <section id="contact" className="luxury-section-seam bg-gradient-to-b from-[#070605]/55 via-[#120E08]/45 to-[#060504]/65 py-10 sm:py-14">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal direction="left" className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#F2D06B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F2D06B]" aria-hidden="true" />
            06 / Contact
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#F7F2EA] sm:text-3xl">Start a project</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B9B0A4] sm:text-base">
            Submit your project requirements to open a pre-filled WhatsApp enquiry, or contact our
            New Delhi office directly.
          </p>

          <div className="mt-5 space-y-4 rounded-2xl border border-[#2C2620] bg-gradient-to-br from-[#17130E]/95 via-[#120F0B]/95 to-[#1C160D]/90 p-5">
            <div>
              <h3 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#F2D06B]">
                Phone
              </h3>
              <div className="mt-3 space-y-2">
                {COMPANY.phones.map((phone) => {
                  const isCopied = copiedPhone === phone.display;
                  return (
                    <div
                      key={phone.href}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2"
                    >
                      <a
                        href={phone.href}
                        className="inline-flex min-h-9 items-center gap-2.5 font-['JetBrains_Mono'] tabular-nums text-sm font-medium text-[#F7F2EA] hover:text-[#F2D06B]"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-[#F2D06B]" aria-hidden="true" />
                        <span>{phone.display}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyPhone(phone.display)}
                        aria-label={`Copy ${phone.display}`}
                        className="inline-flex min-h-8 items-center gap-1 rounded-full px-2.5 text-xs font-semibold text-[#B9B0A4] transition-colors hover:bg-[#F2D06B]/15 hover:text-[#F2D06B]"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#F2D06B]" aria-hidden="true" />
                            <span className="text-[#F2D06B]">Copied</span>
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

            <div className="border-t border-[#2C2620] pt-5">
              <h3 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#F2D06B]">
                Office
              </h3>
              <p className="mt-2.5 flex items-start gap-2.5 text-sm leading-relaxed text-[#F7F2EA]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2D06B]" aria-hidden="true" />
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
                className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#F2D06B] underline decoration-[#6B6257] underline-offset-4 hover:text-[#FFE48F]"
              >
                <span>Google Maps directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#2C2620] pt-5 sm:flex-row">
              <a
                href={COMPANY.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#F2D06B] px-5 py-2.5 text-sm font-semibold text-[#151311] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FFE48F] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={COMPANY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lush Software Development on Instagram"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-[#6B6257] bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-[#F7F2EA] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F2D06B] hover:bg-[#F2D06B] hover:text-[#151311] active:scale-[0.98]"
              >
                <svg
                  className="h-4 w-4 shrink-0 text-[#F2D06B]"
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
            className="rounded-2xl border border-[#2C2620] bg-gradient-to-br from-[#17130E]/95 via-[#120F0B]/95 to-[#1C160D]/90 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#2C2620] pb-4">
              <div>
                <h3 className="text-lg font-bold text-[#F7F2EA] sm:text-xl">Project Enquiry</h3>
                <p className="mt-1 text-xs text-[#B9B0A4] sm:text-sm">
                  Fill out your project details and send your enquiry directly to our team.
                </p>
              </div>
              <span className="rounded-full border border-[#F2D06B]/35 bg-[#F2D06B]/10 px-3 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#F2D06B]">
                {selectedService}
              </span>
            </div>

            <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-sm font-semibold text-[#F7F2EA]">
                  Full Name <span className="text-[#F2D06B]">*</span>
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
                  className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2.5 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/55 focus:border-[#F2D06B] focus:outline-none"
                />
                {errors.fullName && (
                  <p id="fullName-error" className="mt-1.5 text-xs font-medium text-[#F2D06B]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#F7F2EA]">
                  Email <span className="text-[#F2D06B]">*</span>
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
                  className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2.5 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/55 focus:border-[#F2D06B] focus:outline-none"
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-xs font-medium text-[#F2D06B]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-[#F7F2EA]">
                  Phone Number <span className="text-[#F2D06B]">*</span>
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
                  className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2.5 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/55 focus:border-[#F2D06B] focus:outline-none"
                />
                {errors.phone && (
                  <p id="phone-error" className="mt-1.5 text-xs font-medium text-[#F2D06B]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-[#F7F2EA]">
                  Required Service <span className="text-[#F2D06B]">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  value={selectedService}
                  onChange={(e) => {
                    onServiceChange(e.target.value);
                    if (errors.service || errors.budget) {
                      setErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.service;
                        delete copy.budget;
                        return copy;
                      });
                    }
                  }}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'service-error' : undefined}
                  className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2.5 text-sm text-[#F7F2EA] focus:border-[#F2D06B] focus:outline-none"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p id="service-error" className="mt-1.5 text-xs font-medium text-[#F2D06B]">
                    {errors.service}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="budget" className="block text-sm font-semibold text-[#F7F2EA]">
                  Estimated Budget <span className="text-[#F2D06B]">*</span>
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
                  className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2.5 text-sm text-[#F7F2EA] focus:border-[#F2D06B] focus:outline-none"
                >
                  {availableBudgets.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.budget && (
                  <p id="budget-error" className="mt-1.5 text-xs font-medium text-[#F2D06B]">
                    {errors.budget}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold text-[#F7F2EA]"
                >
                  Project Description <span className="text-[#F2D06B]">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  value={form.description}
                  onChange={(e) => handleFieldChange('description', e.target.value)}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'description-error' : undefined}
                  placeholder="Briefly describe what you need built, key features, or your target timeline..."
                  className="mt-1.5 block w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2.5 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/55 focus:border-[#F2D06B] focus:outline-none"
                />
                {errors.description && (
                  <p id="description-error" className="mt-1.5 text-xs font-medium text-[#F2D06B]">
                    {errors.description}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={isPreparing}
                className="shiny-gold-bg inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-[#151311] transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPreparing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Enquiry</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleWhatsAppEnquiry}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#6B6257] bg-white/[0.03] px-6 py-3 text-sm font-semibold text-[#F7F2EA] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F2D06B] hover:bg-[#F2D06B] hover:text-[#151311] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4 text-[#F2D06B]" aria-hidden="true" />
                <span>Enquiry on WhatsApp</span>
              </button>
            </div>

            {submitNotice && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-4 rounded-xl border px-4 py-3 text-xs font-medium ${
                  submitNotice.kind === 'success'
                    ? 'border-[#F2D06B]/45 bg-[#F2D06B]/10 text-[#F2D06B]'
                    : 'border-red-400/35 bg-[#151311] text-red-300'
                }`}
              >
                <p>{submitNotice.text}</p>
                {submitNotice.linkHref && (
                  <a
                    href={submitNotice.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#F2D06B] underline underline-offset-4 hover:text-[#FFE48F]"
                  >
                    <span>Open WhatsApp Enquiry</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
