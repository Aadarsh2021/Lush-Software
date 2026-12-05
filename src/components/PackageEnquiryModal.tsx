'use client';

import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, CreditCard, Loader2, ShieldCheck, X } from 'lucide-react';
import {
  getBudgetOptionsForService,
  getDefaultBudgetForService,
  PACKAGES,
  type PricingPackage,
  SERVICE_OPTIONS,
} from '../data/lushData';

interface PackageEnquiryModalProps {
  pkg: PricingPackage;
  onClose: () => void;
  onEnquirySubmitted?: () => void;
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

export function PackageEnquiryModal({
  pkg,
  onClose,
  onEnquirySubmitted,
}: PackageEnquiryModalProps) {
  const [step, setStep] = useState<'details' | 'payment' | 'paid'>('details');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(pkg.serviceOption);
  const [budget, setBudget] = useState<string>(pkg.budgetOption);
  const [customAmount, setCustomAmount] = useState('');
  const [description, setDescription] = useState('');

  const [submittingAction, setSubmittingAction] = useState<'pay' | 'enquire' | null>(null);
  const submitting = submittingAction !== null;
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [paidPaymentId, setPaidPaymentId] = useState<string | null>(null);
  const [orderInfo, setOrderInfo] = useState<{
    razorpayConfigured: boolean;
    keyId?: string;
    orderId?: string;
    amount?: number;
    currency?: string;
    paymentRowId?: string | null;
    message?: string;
  } | null>(null);

  const availableBudgets = useMemo(
    () => getBudgetOptionsForService(service),
    [service]
  );

  const selectedPkg = useMemo(
    () => PACKAGES.find((item) => item.budgetOption === budget) ?? null,
    [budget]
  );

  const effectiveAmountInr =
    selectedPkg?.amountInr ?? (Number(customAmount) > 0 ? Math.round(Number(customAmount)) : 0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitting, onClose]);

  const launchRazorpayCheckout = async (info: NonNullable<typeof orderInfo>) => {
    if (!info.razorpayConfigured || !info.keyId || !info.orderId) return;

    setSubmittingAction('pay');
    setErrorMsg(null);
    const loaded = await loadRazorpayScript();
    if (!loaded || !window.Razorpay) {
      setErrorMsg('Razorpay Checkout could not load. Please check your connection and retry.');
      setSubmittingAction(null);
      return;
    }

    const rzp = new window.Razorpay({
      key: info.keyId,
      amount: info.amount,
      currency: info.currency || 'INR',
      name: 'Lush Software Development',
      description: `${selectedPkg?.name || service} — Project Booking`,
      order_id: info.orderId,
      prefill: {
        name: fullName.trim(),
        email: email.trim(),
        contact: phone.trim(),
      },
      theme: {
        color: '#F2D06B',
      },
      modal: {
        ondismiss: () => {
          setSubmittingAction(null);
        },
      },
      handler: async (response: RazorpaySuccessResponse) => {
        try {
          const verifyRes = await fetch('/api/razorpay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...response,
              paymentRowId: info.paymentRowId,
            }),
          });
          const verifyData = (await verifyRes.json()) as {
            ok?: boolean;
            paymentId?: string;
            error?: string;
          };
          if (!verifyRes.ok || !verifyData.ok) {
            setErrorMsg(verifyData.error || 'Payment verification failed.');
            return;
          }
          setPaidPaymentId(verifyData.paymentId || response.razorpay_payment_id);
          setStep('paid');
        } finally {
          setSubmittingAction(null);
        }
      },
    });

    rzp.on('payment.failed', () => {
      setErrorMsg('Payment failed or was cancelled. You can retry below.');
      setSubmittingAction(null);
    });

    rzp.open();
  };

  const validateDetails = () => {
    if (
      fullName.trim().length < 2 ||
      !EMAIL_PATTERN.test(email.trim()) ||
      phone.replace(/\D/g, '').length < 10 ||
      description.trim().length < 5
    ) {
      setErrorMsg(
        'Please enter your full name, valid email, 10+ digit phone number, and project description.'
      );
      return false;
    }
    return true;
  };

  const handleEnquireOnly = async () => {
    setErrorMsg(null);
    if (!validateDetails()) return;

    setSubmittingAction('enquire');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          budget,
          description: description.trim(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not submit enquiry. Please try again.');
        setSubmittingAction(null);
        return;
      }
      setSubmittingAction(null);
      onEnquirySubmitted?.();
      onClose();
    } catch {
      setErrorMsg('Unable to reach the server. Please try again.');
      setSubmittingAction(null);
    }
  };

  const handleSubmitDetails = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    if (!validateDetails()) return;

    setSubmittingAction('pay');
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
          projectTitle: selectedPkg?.name || service,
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
        setErrorMsg(orderData.error || 'Could not save enquiry. Please try again.');
        setSubmittingAction(null);
        return;
      }

      const nextInfo = {
        razorpayConfigured: Boolean(orderData.razorpayConfigured),
        keyId: orderData.keyId,
        orderId: orderData.orderId,
        amount: orderData.amount,
        currency: orderData.currency,
        paymentRowId: orderData.paymentRowId,
        message: orderData.message,
      };
      setOrderInfo(nextInfo);
      setStep('payment');
      setSubmittingAction(null);

      if (nextInfo.razorpayConfigured && nextInfo.keyId && nextInfo.orderId) {
        await launchRazorpayCheckout(nextInfo);
      }
    } catch {
      setErrorMsg('Unable to reach the server. Please try again.');
      setSubmittingAction(null);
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
        className="relative w-full max-w-2xl rounded-2xl border border-[#3A3128] bg-[#1A1714] p-6 text-[#F7F2EA] shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#2C2620] pb-4">
          <div>
            <p className="font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2D06B]">
              {step === 'details'
                ? 'Step 1 of 2 · Project Details'
                : step === 'payment'
                  ? 'Step 2 of 2 · Payment'
                  : 'Booking Confirmed'}
            </p>
            <h2 id="pkg-modal-title" className="mt-1 text-xl font-bold text-[#F7F2EA] sm:text-2xl">
              {selectedPkg?.name || pkg.name}{' '}
              <span className="ml-1 font-['Schibsted_Grotesk'] text-[#F2D06B]">
                {selectedPkg?.price || pkg.price}
              </span>
            </h2>
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2C2620] bg-[#151311] text-[#B9B0A4] hover:border-[#F2D06B] hover:text-[#F7F2EA]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {step === 'details' && (
          <form onSubmit={handleSubmitDetails} className="mt-5 space-y-4">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="pkg-name" className="block text-xs font-semibold text-[#F7F2EA]">
                  Full Name <span className="text-[#F2D06B]">*</span>
                </label>
                <input
                  id="pkg-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1 block min-h-10 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/50 focus:border-[#F2D06B] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="pkg-email" className="block text-xs font-semibold text-[#F7F2EA]">
                  Email <span className="text-[#F2D06B]">*</span>
                </label>
                <input
                  id="pkg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1 block min-h-10 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/50 focus:border-[#F2D06B] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="pkg-phone" className="block text-xs font-semibold text-[#F7F2EA]">
                  Phone Number <span className="text-[#F2D06B]">*</span>
                </label>
                <input
                  id="pkg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="mt-1 block min-h-10 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/50 focus:border-[#F2D06B] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="pkg-service" className="block text-xs font-semibold text-[#F7F2EA]">
                  Required Service
                </label>
                <select
                  id="pkg-service"
                  value={service}
                  onChange={(e) => {
                    const nextService = e.target.value;
                    setService(nextService);
                    setBudget(getDefaultBudgetForService(nextService));
                  }}
                  className="mt-1 block min-h-10 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] focus:border-[#F2D06B] focus:outline-none"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="pkg-budget" className="block text-xs font-semibold text-[#F7F2EA]">
                  Package Estimate
                </label>
                <select
                  id="pkg-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="mt-1 block min-h-10 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] focus:border-[#F2D06B] focus:outline-none"
                >
                  {availableBudgets.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {!selectedPkg?.amountInr && (
                <div className="sm:col-span-2">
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
                    placeholder="Enter advance/booking amount in INR (or leave blank for quote)"
                    className="mt-1 block min-h-10 w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/50 focus:border-[#F2D06B] focus:outline-none"
                  />
                </div>
              )}

              <div className="sm:col-span-2">
                <label htmlFor="pkg-desc" className="block text-xs font-semibold text-[#F7F2EA]">
                  Project Description <span className="text-[#F2D06B]">*</span>
                </label>
                <textarea
                  id="pkg-desc"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share your goals, key pages/features, or timeline..."
                  className="mt-1 block w-full rounded-xl border border-[#2C2620] bg-[#151311] px-3.5 py-2 text-sm text-[#F7F2EA] placeholder:text-[#B9B0A4]/50 focus:border-[#F2D06B] focus:outline-none"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-400/35 bg-[#151311] px-3.5 py-2.5 text-xs text-red-300">
                {errorMsg}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2C2620] pt-4">
              <span className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-[11px] text-[#B9B0A4]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F2D06B]" aria-hidden="true" />
                <span>Enquire or Proceed to Razorpay</span>
              </span>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void handleEnquireOnly()}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#F2D06B]/60 bg-[#151311]/90 px-5 py-2.5 text-sm font-semibold text-[#F2D06B] transition-all duration-150 hover:border-[#FFE48F] hover:bg-[#F2D06B]/15 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submittingAction === 'enquire' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Submitting…</span>
                    </>
                  ) : (
                    <span>Enquire</span>
                  )}
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="shiny-gold-bg inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-[#151311] transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submittingAction === 'pay' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Saving Enquiry…</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {effectiveAmountInr > 0
                          ? `Continue to Pay ₹${effectiveAmountInr.toLocaleString('en-IN')}`
                          : 'Save & Continue'}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}

        {step === 'payment' && (
          <div className="mt-5 space-y-5">
            <div className="rounded-2xl border border-[#F2D06B]/35 bg-[#151311] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F2D06B]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Enquiry saved for {fullName}</span>
              </div>
              <div className="mt-3 flex items-baseline justify-between border-t border-[#2C2620] pt-3">
                <span className="text-sm text-[#B9B0A4]">{selectedPkg?.name || service}</span>
                <span className="font-['Schibsted_Grotesk'] text-2xl font-bold text-[#F2D06B]">
                  {effectiveAmountInr > 0
                    ? `₹${effectiveAmountInr.toLocaleString('en-IN')}`
                    : 'Custom Quote'}
                </span>
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-400/35 bg-[#151311] px-3.5 py-2.5 text-xs text-red-300">
                {errorMsg}
              </div>
            )}

            {orderInfo?.razorpayConfigured ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#2C2620] bg-[#151311] px-4 py-2 text-xs font-semibold text-[#B9B0A4] hover:border-[#F2D06B] hover:text-[#F7F2EA]"
                >
                  Edit Details
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void launchRazorpayCheckout(orderInfo)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#F2D06B] px-6 py-2.5 text-sm font-semibold text-[#151311] hover:bg-[#FFE48F] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Opening Razorpay…</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-4 w-4" aria-hidden="true" />
                      <span>Pay ₹{effectiveAmountInr.toLocaleString('en-IN')} with Razorpay</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-[#2C2620] bg-[#151311] p-4 text-xs leading-relaxed text-[#B9B0A4]">
                <p className="font-semibold text-[#F7F2EA]">Razorpay Keys Not Configured Yet</p>
                <p className="mt-1">
                  {orderInfo?.message ||
                    'Add NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local and Vercel to open Razorpay Checkout here.'}
                </p>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#F2D06B] px-5 py-2 text-xs font-semibold text-[#151311]"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 'paid' && (
          <div className="mt-6 rounded-2xl border border-[#F2D06B]/40 bg-[#151311] p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-bold text-[#F7F2EA]">
              Payment Complete &amp; Enquiry Received
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B9B0A4]">
              Payment ID{' '}
              <span className="font-['JetBrains_Mono'] text-[#F2D06B]">{paidPaymentId}</span>{' '}
              verified. Your enquiry and payment status are now saved.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#F2D06B] px-7 py-2.5 text-sm font-semibold text-[#151311] hover:bg-[#FFE48F]"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
