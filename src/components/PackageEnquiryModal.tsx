'use client';

import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, CreditCard, Loader2, ShieldCheck, X } from 'lucide-react';
import { type PricingPackage, SERVICE_OPTIONS } from '../data/lushData';

interface PackageEnquiryModalProps {
  pkg: PricingPackage;
  onClose: () => void;
}

interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, cb: () => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(Boolean(window.Razorpay)), { once: true });
      existing.addEventListener('error', () => resolve(false), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function PackageEnquiryModal({ pkg, onClose }: PackageEnquiryModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(pkg.serviceOption);
  const [budget] = useState<string>(pkg.budgetOption);
  const [customAmount, setCustomAmount] = useState('');
  const [description, setDescription] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{
    kind: 'success' | 'error';
    title: string;
    detail: string;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitting, onClose]);

  const effectiveAmountInr =
    pkg.amountInr ?? (Number(customAmount) > 0 ? Math.round(Number(customAmount)) : 0);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(null);

    if (
      fullName.trim().length < 2 ||
      !EMAIL_PATTERN.test(email.trim()) ||
      phone.replace(/\D/g, '').length < 10 ||
      description.trim().length < 5
    ) {
      setNotice({
        kind: 'error',
        title: 'Check your details',
        detail: 'Please enter your full name, valid email, 10+ digit phone, and project description.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const orderRes = await fetch('/api/razorpay/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          budget,
          description: description.trim(),
          projectTitle: pkg.name,
          amountInr: effectiveAmountInr,
        }),
      });

      const orderData = (await orderRes.json()) as {
        ok?: boolean;
        paymentRequired?: boolean;
        razorpayConfigured?: boolean;
        keyId?: string;
        orderId?: string;
        amount?: number;
        currency?: string;
        paymentRowId?: string | null;
        message?: string;
        error?: string;
      };

      if (!orderRes.ok || !orderData.ok) {
        setNotice({
          kind: 'error',
          title: 'Unable to proceed',
          detail: orderData.error || 'Could not save enquiry. Please try again.',
        });
        setSubmitting(false);
        return;
      }

      if (!orderData.paymentRequired) {
        setNotice({
          kind: 'success',
          title: 'Enquiry Sent',
          detail:
            'Your project details have been saved. Our team will reach out shortly with a custom quote.',
        });
        setSubmitting(false);
        return;
      }

      if (!orderData.razorpayConfigured || !orderData.keyId || !orderData.orderId) {
        setNotice({
          kind: 'success',
          title: 'Enquiry Saved (Payment Pending Keys)',
          detail:
            orderData.message ||
            'Your enquiry was saved. Add Razorpay API keys to enable instant checkout.',
        });
        setSubmitting(false);
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        setNotice({
          kind: 'error',
          title: 'Razorpay failed to load',
          detail: 'Your enquiry was saved, but Razorpay Checkout could not load. Please retry.',
        });
        setSubmitting(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'Lush Software Development',
        description: `${pkg.name} — Project Booking`,
        order_id: orderData.orderId,
        prefill: {
          name: fullName.trim(),
          email: email.trim(),
          contact: phone.trim(),
        },
        theme: {
          color: '#D7B98D',
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
          },
        },
        handler: async (response: RazorpaySuccessResponse) => {
          try {
            const verifyRes = await fetch('/api/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...response,
                paymentRowId: orderData.paymentRowId,
              }),
            });
            const verifyData = (await verifyRes.json()) as {
              ok?: boolean;
              paymentId?: string;
              error?: string;
            };
            if (!verifyRes.ok || !verifyData.ok) {
              setNotice({
                kind: 'error',
                title: 'Verification pending',
                detail: verifyData.error || 'Payment verification failed.',
              });
              return;
            }
            setNotice({
              kind: 'success',
              title: 'Payment Complete & Enquiry Received',
              detail: `Payment ID ${verifyData.paymentId} verified. Both your enquiry and payment status are now recorded.`,
            });
          } finally {
            setSubmitting(false);
          }
        },
      });

      rzp.on('payment.failed', () => {
        setNotice({
          kind: 'error',
          title: 'Payment Failed',
          detail: 'Your enquiry was saved as pending. You can retry payment anytime.',
        });
        setSubmitting(false);
      });

      rzp.open();
    } catch {
      setNotice({
        kind: 'error',
        title: 'Network Error',
        detail: 'Unable to reach the server. Please try again.',
      });
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pkg-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 px-4 py-6 backdrop-blur-xs"
      onClick={() => {
        if (!submitting) onClose();
      }}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl border border-[#3A3128] bg-[#1A1714] p-6 text-[#F7F2EA] shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#2C2620] pb-4">
          <div>
            <p className="font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D7B98D]">
              {pkg.delivery}
            </p>
            <h2 id="pkg-modal-title" className="mt-1 text-xl font-bold text-[#F7F2EA] sm:text-2xl">
              {pkg.name}{' '}
              <span className="ml-1 font-['Schibsted_Grotesk'] text-[#D7B98D]">{pkg.price}</span>
            </h2>
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2C2620] bg-[#151311] text-[#B9B0A4] hover:border-[#D7B98D] hover:text-[#F7F2EA]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {notice?.kind === 'success' ? (
          <div className="mt-6 rounded-2xl border border-[#D7B98D]/40 bg-[#151311] p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#D7B98D]" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-bold text-[#F7F2EA]">{notice.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B9B0A4]">{notice.detail}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#D7B98D] px-7 py-2.5 text-sm font-semibold text-[#151311] hover:bg-[#E6CBA5]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="pkg-name" className="block text-xs font-semibold text-[#F7F2EA]">
                  Full Name <span className="text-[#D7B98D]">*</span>
                </label>
                <input
                  id="pkg-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1 block min-h-10 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/50 focus:border-[#D7B98D] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="pkg-email" className="block text-xs font-semibold text-[#F7F2EA]">
                  Email <span className="text-[#D7B98D]">*</span>
                </label>
                <input
                  id="pkg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1 block min-h-10 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/50 focus:border-[#D7B98D] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="pkg-phone" className="block text-xs font-semibold text-[#F7F2EA]">
                  Phone Number <span className="text-[#D7B98D]">*</span>
                </label>
                <input
                  id="pkg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="mt-1 block min-h-10 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/50 focus:border-[#D7B98D] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="pkg-service" className="block text-xs font-semibold text-[#F7F2EA]">
                  Required Service
                </label>
                <select
                  id="pkg-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1 block min-h-10 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] focus:border-[#D7B98D] focus:outline-none"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {pkg.amountInr ? (
                <div>
                  <label htmlFor="pkg-budget" className="block text-xs font-semibold text-[#F7F2EA]">
                    Package Estimate
                  </label>
                  <input
                    id="pkg-budget"
                    type="text"
                    readOnly
                    value={budget}
                    className="mt-1 block min-h-10 w-full rounded-xl border border-[#2C2620] bg-[#151311]/70 px-3.5 py-2 text-sm text-[#D7B98D]"
                  />
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="pkg-custom-amount"
                    className="block text-xs font-semibold text-[#F7F2EA]"
                  >
                    Booking Amount (INR, optional)
                  </label>
                  <input
                    id="pkg-custom-amount"
                    type="number"
                    min={0}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Leave blank for quote only"
                    className="mt-1 block min-h-10 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/50 focus:border-[#D7B98D] focus:outline-none"
                  />
                </div>
              )}

              <div className="sm:col-span-2">
                <label htmlFor="pkg-desc" className="block text-xs font-semibold text-[#F7F2EA]">
                  Project Description <span className="text-[#D7B98D]">*</span>
                </label>
                <textarea
                  id="pkg-desc"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share your goals, key pages/features, or timeline..."
                  className="mt-1 block w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/50 focus:border-[#D7B98D] focus:outline-none"
                />
              </div>
            </div>

            {notice?.kind === 'error' && (
              <div className="rounded-xl border border-red-400/35 bg-[#151311] px-3.5 py-2.5 text-xs text-red-300">
                <span className="font-semibold">{notice.title}:</span> {notice.detail}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2C2620] pt-4">
              <span className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-[11px] text-[#B9B0A4]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D7B98D]" aria-hidden="true" />
                <span>Secured by Razorpay</span>
              </span>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#D7B98D] px-6 py-2.5 text-sm font-semibold text-[#151311] transition-all duration-150 hover:bg-[#E6CBA5] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Processing…</span>
                  </>
                ) : effectiveAmountInr > 0 ? (
                  <>
                    <CreditCard className="h-4 w-4" aria-hidden="true" />
                    <span>Proceed to Pay ₹{effectiveAmountInr.toLocaleString('en-IN')}</span>
                  </>
                ) : (
                  <span>Submit Enquiry</span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
