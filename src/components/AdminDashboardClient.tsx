'use client';

import { type FormEvent, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Inbox,
  LogOut,
  MessageCircle,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type { EnquiryRow, PaymentRow } from '../lib/supabaseServer';

interface AdminDashboardClientProps {
  adminEmail: string;
}

interface DashboardStats {
  totalEnquiries: number;
  newEnquiries: number;
  paidCount: number;
  pendingCount: number;
  paidTotal: number;
  pendingTotal: number;
}

interface DashboardResponse {
  enquiries?: EnquiryRow[];
  enquiriesTotal?: number;
  payments?: PaymentRow[];
  paymentsTotal?: number;
  pageSize?: number;
  tableMissing?: boolean;
  stats?: DashboardStats;
  error?: string;
}

const PAGE_SIZE = 10;

export function AdminDashboardClient({ adminEmail }: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'enquiries' | 'payments'>('enquiries');
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [enquiriesTotal, setEnquiriesTotal] = useState(0);
  const [payments, setPayments] = useState<PaymentRow[]>([]);
  const [paymentsTotal, setPaymentsTotal] = useState(0);
  const [stats, setStats] = useState<DashboardStats>({
    totalEnquiries: 0,
    newEnquiries: 0,
    paidCount: 0,
    pendingCount: 0,
    paidTotal: 0,
    pendingTotal: 0,
  });

  const [enqPage, setEnqPage] = useState(1);
  const [payPage, setPayPage] = useState(1);
  const [enquiryFilter, setEnquiryFilter] = useState<'all' | 'new' | 'contacted' | 'closed'>('all');
  const [paymentFilter, setPaymentFilter] = useState<'all' | 'paid' | 'pending' | 'failed'>('all');

  const [loading, setLoading] = useState(true);
  const [tableMissing, setTableMissing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Add payment record form
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [amountInr, setAmountInr] = useState('');
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'paid'>('pending');
  const [referenceId, setReferenceId] = useState('');
  const [savingPayment, setSavingPayment] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'enquiry' | 'payment';
    id: string;
    label: string;
  } | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchDashboardData = useCallback(async () => {
    const params = new URLSearchParams({
      enqPage: String(enqPage),
      payPage: String(payPage),
      pageSize: String(PAGE_SIZE),
      enqStatus: enquiryFilter,
      payStatus: paymentFilter,
    });
    const res = await fetch(`/api/admin/dashboard?${params.toString()}`, { cache: 'no-store' });
    if (res.status === 401) {
      router.push('/admin/login');
      return null;
    }
    return (await res.json()) as DashboardResponse;
  }, [enqPage, payPage, enquiryFilter, paymentFilter, router]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchDashboardData();
      if (!data) return;
      setEnquiries(data.enquiries ?? []);
      setEnquiriesTotal(data.enquiriesTotal ?? 0);
      setPayments(data.payments ?? []);
      setPaymentsTotal(data.paymentsTotal ?? 0);
      if (data.stats) setStats(data.stats);
      setTableMissing(Boolean(data.tableMissing));
      if (data.error && !data.tableMissing) setError(data.error);
    } catch {
      setError('Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [fetchDashboardData]);

  useEffect(() => {
    let active = true;

    const syncSnapshot = () => {
      void fetchDashboardData()
        .then((data) => {
          if (!active || !data) return;
          setEnquiries(data.enquiries ?? []);
          setEnquiriesTotal(data.enquiriesTotal ?? 0);
          setPayments(data.payments ?? []);
          setPaymentsTotal(data.paymentsTotal ?? 0);
          if (data.stats) setStats(data.stats);
          setTableMissing(Boolean(data.tableMissing));
          if (data.error && !data.tableMissing) {
            setError(data.error);
          } else {
            setError(null);
          }
        })
        .catch(() => {
          if (active) setError('Failed to load dashboard data.');
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    };

    syncSnapshot();

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabasePubKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    let channel: ReturnType<ReturnType<typeof createClient>['channel']> | null = null;
    let supabase: ReturnType<typeof createClient> | null = null;

    if (supabaseUrl && supabasePubKey) {
      void fetch('/api/admin/realtime-token', { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((tokenData: { accessToken?: string } | null) => {
          if (!active || !tokenData?.accessToken) return;
          supabase = createClient(supabaseUrl, supabasePubKey, {
            auth: { persistSession: false, autoRefreshToken: false },
          });
          void supabase.realtime.setAuth(tokenData.accessToken);

          channel = supabase
            .channel('admin-live-changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'enquiries' }, () => {
              if (active) syncSnapshot();
            })
            .on('postgres_changes', { event: '*', schema: 'public', table: 'payments' }, () => {
              if (active) syncSnapshot();
            })
            .subscribe();
        })
        .catch(() => undefined);
    }

    window.addEventListener('focus', syncSnapshot);
    return () => {
      active = false;
      window.removeEventListener('focus', syncSnapshot);
      if (supabase && channel) {
        void supabase.removeChannel(channel);
      }
    };
  }, [fetchDashboardData]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const updateEnquiryStatus = async (id: string, status: EnquiryRow['status']) => {
    setError(null);
    setEnquiries((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
    const res = await fetch('/api/admin/dashboard', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'enquiry', id, status }),
    });
    if (!res.ok) {
      setError('Failed to update enquiry status.');
    }
    await loadData();
  };

  const updatePaymentStatus = async (id: string, status: PaymentRow['status']) => {
    setError(null);
    setPayments((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, status, paid_at: status === 'paid' ? new Date().toISOString() : null }
          : row
      )
    );
    const res = await fetch('/api/admin/dashboard', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'payment', id, status }),
    });
    if (!res.ok) {
      setError('Failed to update payment status.');
    }
    await loadData();
  };

  const confirmDeleteRecord = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/dashboard', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: deleteTarget.type, id: deleteTarget.id }),
      });
      if (!res.ok) {
        setError('Failed to delete record.');
        return;
      }
      if (deleteTarget.type === 'enquiry' && enquiries.length === 1 && enqPage > 1) {
        setEnqPage((p) => p - 1);
      } else if (deleteTarget.type === 'payment' && payments.length === 1 && payPage > 1) {
        setPayPage((p) => p - 1);
      } else {
        await loadData();
      }
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  useEffect(() => {
    if (!deleteTarget) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !deleting) setDeleteTarget(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deleteTarget, deleting]);

  const handleAddPayment = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSavingPayment(true);
    try {
      const res = await fetch('/api/admin/dashboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName,
          clientEmail,
          clientPhone,
          projectTitle,
          amountInr: Number(amountInr),
          status: paymentStatus,
          referenceId,
        }),
      });
      if (res.ok) {
        setClientName('');
        setClientEmail('');
        setClientPhone('');
        setProjectTitle('');
        setAmountInr('');
        setReferenceId('');
        setShowAddPayment(false);
        setPayPage(1);
        await loadData();
      }
    } finally {
      setSavingPayment(false);
    }
  };

  const enqTotalPages = Math.max(1, Math.ceil(enquiriesTotal / PAGE_SIZE));
  const payTotalPages = Math.max(1, Math.ceil(paymentsTotal / PAGE_SIZE));

  return (
    <div className="min-h-screen bg-[#050505]/25 text-[#F7F2EA]">
      <header className="border-b border-[#2C2620] bg-[#151311]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-xs text-[#B9B0A4] hover:text-[#F2D06B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Site</span>
            </Link>
            <div className="h-4 w-px bg-[#2C2620]" aria-hidden="true" />
            <div>
              <h1 className="text-lg font-bold text-[#F7F2EA]">Lush Admin Dashboard</h1>
              <p className="font-['JetBrains_Mono'] text-[11px] text-[#B9B0A4]">{adminEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadData()}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#2C2620] bg-[#1A1714] px-4 py-2 text-xs font-semibold text-[#F7F2EA] hover:border-[#F2D06B]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#6B6257] bg-white/[0.03] px-4 py-2 text-xs font-semibold text-[#F7F2EA] hover:border-[#F2D06B] hover:bg-[#F2D06B] hover:text-[#151311]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {tableMissing && (
          <div className="mb-6 rounded-2xl border border-[#F2D06B]/45 bg-gradient-to-br from-[#17130E]/95 via-[#120F0B]/95 to-[#1C160D]/90 p-5 text-sm">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#F2D06B]" />
              <div>
                <h2 className="font-bold text-[#F7F2EA]">Supabase Tables Not Created Yet</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#B9B0A4]">
                  Run the SQL in <code className="text-[#F2D06B]">supabase/schema.sql</code> inside
                  your Supabase SQL Editor to create the{' '}
                  <code className="text-[#F2D06B]">enquiries</code> and{' '}
                  <code className="text-[#F2D06B]">payments</code> tables, then click Refresh.
                </p>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-2xl border border-red-400/35 bg-gradient-to-br from-[#17130E]/95 via-[#120F0B]/95 to-[#1C160D]/90 p-4 text-xs text-red-300">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#2C2620] bg-[#1A1714] p-5">
            <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-wider text-[#B9B0A4]">
              Total Enquiries
            </span>
            <p className="mt-2 font-['Schibsted_Grotesk'] text-3xl font-bold tabular-nums text-[#F7F2EA]">
              {stats.totalEnquiries}
            </p>
            <p className="mt-1 text-xs text-[#F2D06B]">{stats.newEnquiries} new awaiting reply</p>
          </div>

          <div className="rounded-2xl border border-[#2C2620] bg-[#1A1714] p-5">
            <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-wider text-[#B9B0A4]">
              Paid Amount
            </span>
            <p className="mt-2 font-['Schibsted_Grotesk'] text-3xl font-bold tabular-nums text-[#F2D06B]">
              ₹{stats.paidTotal.toLocaleString('en-IN')}
            </p>
            <p className="mt-1 text-xs text-[#B9B0A4]">{stats.paidCount} payments completed</p>
          </div>

          <div className="rounded-2xl border border-[#2C2620] bg-[#1A1714] p-5">
            <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-wider text-[#B9B0A4]">
              Pending Amount
            </span>
            <p className="mt-2 font-['Schibsted_Grotesk'] text-3xl font-bold tabular-nums text-[#F7F2EA]">
              ₹{stats.pendingTotal.toLocaleString('en-IN')}
            </p>
            <p className="mt-1 text-xs text-[#B9B0A4]">{stats.pendingCount} payments pending</p>
          </div>

          <div className="rounded-2xl border border-[#2C2620] bg-[#1A1714] p-5">
            <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-wider text-[#B9B0A4]">
              Payment Status Split
            </span>
            <p className="mt-2 font-['Schibsted_Grotesk'] text-3xl font-bold tabular-nums text-[#F7F2EA]">
              {stats.paidCount} / {stats.pendingCount}
            </p>
            <p className="mt-1 text-xs text-[#B9B0A4]">Paid vs Pending invoices</p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#2C2620] pb-4">
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() => setActiveTab('enquiries')}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                activeTab === 'enquiries'
                  ? 'bg-[#F2D06B] text-[#151311]'
                  : 'border border-[#2C2620] bg-[#1A1714] text-[#B9B0A4] hover:text-[#F7F2EA]'
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              <span>Contact Enquiries ({stats.totalEnquiries})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('payments')}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                activeTab === 'payments'
                  ? 'bg-[#F2D06B] text-[#151311]'
                  : 'border border-[#2C2620] bg-[#1A1714] text-[#B9B0A4] hover:text-[#F7F2EA]'
              }`}
            >
              <CreditCard className="h-3.5 w-3.5" />
              <span>Payments ({stats.paidCount + stats.pendingCount})</span>
            </button>
          </div>

          {activeTab === 'payments' && (
            <button
              type="button"
              onClick={() => setShowAddPayment((prev) => !prev)}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#F2D06B] bg-[#F2D06B]/10 px-4 py-2 text-xs font-semibold text-[#F2D06B] hover:bg-[#F2D06B] hover:text-[#151311]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Payment Record</span>
            </button>
          )}
        </div>

        {/* Enquiries Tab */}
        {activeTab === 'enquiries' && (
          <div className="mt-6">
            <div className="mb-4 flex flex-wrap gap-2">
              {(['all', 'new', 'contacted', 'closed'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setEnquiryFilter(status);
                    setEnqPage(1);
                  }}
                  className={`rounded-full px-3.5 py-1.5 font-['JetBrains_Mono'] text-xs uppercase ${
                    enquiryFilter === status
                      ? 'bg-[#F2D06B] font-semibold text-[#151311]'
                      : 'border border-[#2C2620] bg-[#1A1714] text-[#B9B0A4]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            {enquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#2C2620] bg-[#1A1714] p-10 text-center text-sm text-[#B9B0A4]">
                No contact enquiries found for this filter.
              </div>
            ) : (
              <div className="space-y-3.5">
                {enquiries.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-[#2C2620] bg-[#1A1714] p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-base font-bold text-[#F7F2EA]">{item.full_name}</h3>
                          <span className="rounded-full border border-[#F2D06B]/35 bg-[#F2D06B]/10 px-2.5 py-0.5 font-['JetBrains_Mono'] text-[11px] text-[#F2D06B]">
                            {item.service}
                          </span>
                          <span className="font-['JetBrains_Mono'] text-xs text-[#B9B0A4]">
                            {item.budget}
                          </span>
                        </div>
                        <p className="mt-1 font-['JetBrains_Mono'] text-xs text-[#B9B0A4]">
                          {item.email} &middot; {item.phone} &middot;{' '}
                          {new Date(item.created_at).toLocaleString('en-IN')}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`https://wa.me/${item.phone.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#2C2620] bg-[#151311] px-3.5 py-1.5 text-xs font-semibold text-[#F7F2EA] hover:border-[#F2D06B] hover:text-[#F2D06B]"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#F2D06B]" />
                          <span>WhatsApp</span>
                        </a>
                        <select
                          aria-label={`Status for ${item.full_name}`}
                          value={item.status}
                          onChange={(e) =>
                            void updateEnquiryStatus(
                              item.id,
                              e.target.value as EnquiryRow['status']
                            )
                          }
                          className="min-h-9 rounded-full border border-[#2C2620] bg-[#151311] px-3 py-1.5 font-['JetBrains_Mono'] text-xs text-[#F7F2EA] focus:border-[#F2D06B] focus:outline-none"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="closed">Closed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteTarget({
                              type: 'enquiry',
                              id: item.id,
                              label: item.full_name,
                            })
                          }
                          aria-label={`Delete enquiry from ${item.full_name}`}
                          className="inline-flex min-h-9 items-center justify-center rounded-full border border-[#2C2620] bg-[#151311] px-3 py-1.5 text-xs text-[#B9B0A4] transition-colors hover:border-red-400/50 hover:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 border-t border-[#2C2620] pt-3 text-sm leading-relaxed text-[#D2C9BD]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Enquiries Pagination */}
            {enquiriesTotal > 0 && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#2C2620] pt-4 text-xs text-[#B9B0A4]">
                <span className="font-['JetBrains_Mono']">
                  Showing {(enqPage - 1) * PAGE_SIZE + 1}–
                  {Math.min(enqPage * PAGE_SIZE, enquiriesTotal)} of {enquiriesTotal}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={enqPage <= 1}
                    onClick={() => setEnqPage((p) => Math.max(1, p - 1))}
                    className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[#2C2620] bg-[#1A1714] px-3.5 py-1.5 font-semibold text-[#F7F2EA] disabled:cursor-not-allowed disabled:opacity-40 hover:border-[#F2D06B]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>
                  <span className="font-['JetBrains_Mono'] px-2">
                    {enqPage} / {enqTotalPages}
                  </span>
                  <button
                    type="button"
                    disabled={enqPage >= enqTotalPages}
                    onClick={() => setEnqPage((p) => Math.min(enqTotalPages, p + 1))}
                    className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[#2C2620] bg-[#1A1714] px-3.5 py-1.5 font-semibold text-[#F7F2EA] disabled:cursor-not-allowed disabled:opacity-40 hover:border-[#F2D06B]"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === 'payments' && (
          <div className="mt-6">
            {showAddPayment && (
              <form
                onSubmit={handleAddPayment}
                className="mb-6 grid gap-4 rounded-2xl border border-[#F2D06B]/40 bg-[#1A1714] p-5 sm:grid-cols-3"
              >
                <input
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Client Name *"
                  className="min-h-10 rounded-xl border border-[#2C2620] bg-[#050505]/25 px-3 text-sm text-[#F7F2EA]"
                />
                <input
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="Client Email"
                  className="min-h-10 rounded-xl border border-[#2C2620] bg-[#050505]/25 px-3 text-sm text-[#F7F2EA]"
                />
                <input
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="Client Phone"
                  className="min-h-10 rounded-xl border border-[#2C2620] bg-[#050505]/25 px-3 text-sm text-[#F7F2EA]"
                />
                <input
                  required
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="Project / Package Title *"
                  className="min-h-10 rounded-xl border border-[#2C2620] bg-[#050505]/25 px-3 text-sm text-[#F7F2EA]"
                />
                <input
                  required
                  type="number"
                  min={0}
                  value={amountInr}
                  onChange={(e) => setAmountInr(e.target.value)}
                  placeholder="Amount (INR) *"
                  className="min-h-10 rounded-xl border border-[#2C2620] bg-[#050505]/25 px-3 text-sm text-[#F7F2EA]"
                />
                <select
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value as 'pending' | 'paid')}
                  className="min-h-10 rounded-xl border border-[#2C2620] bg-[#050505]/25 px-3 text-sm text-[#F7F2EA]"
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                </select>
                <input
                  value={referenceId}
                  onChange={(e) => setReferenceId(e.target.value)}
                  placeholder="Razorpay / UPI Reference ID"
                  className="min-h-10 rounded-xl border border-[#2C2620] bg-[#050505]/25 px-3 text-sm text-[#F7F2EA] sm:col-span-2"
                />
                <button
                  type="submit"
                  disabled={savingPayment}
                  className="min-h-10 rounded-full bg-[#F2D06B] px-5 text-sm font-semibold text-[#151311] hover:bg-[#FFE48F]"
                >
                  {savingPayment ? 'Saving…' : 'Save Payment'}
                </button>
              </form>
            )}

            <div className="mb-4 flex flex-wrap gap-2">
              {(['all', 'paid', 'pending', 'failed'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setPaymentFilter(status);
                    setPayPage(1);
                  }}
                  className={`rounded-full px-3.5 py-1.5 font-['JetBrains_Mono'] text-xs uppercase ${
                    paymentFilter === status
                      ? 'bg-[#F2D06B] font-semibold text-[#151311]'
                      : 'border border-[#2C2620] bg-[#1A1714] text-[#B9B0A4]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            {payments.length === 0 ? (
              <div className="rounded-2xl border border-[#2C2620] bg-[#1A1714] p-10 text-center text-sm text-[#B9B0A4]">
                No payment records found for this filter.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-[#2C2620] bg-[#1A1714]">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#2C2620] font-['JetBrains_Mono'] text-[11px] uppercase tracking-wider text-[#B9B0A4]">
                    <tr>
                      <th className="px-5 py-3.5">Client</th>
                      <th className="px-5 py-3.5">Project</th>
                      <th className="px-5 py-3.5">Amount</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5">Reference</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2C2620]">
                    {payments.map((pay) => (
                      <tr key={pay.id} className="hover:bg-white/[0.02]">
                        <td className="px-5 py-4">
                          <div className="font-semibold text-[#F7F2EA]">{pay.client_name}</div>
                          <div className="font-['JetBrains_Mono'] text-xs text-[#B9B0A4]">
                            {pay.client_phone || pay.client_email}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-[#D2C9BD]">{pay.project_title}</td>
                        <td className="px-5 py-4 font-['Schibsted_Grotesk'] font-bold tabular-nums text-[#F2D06B]">
                          ₹{pay.amount_inr.toLocaleString('en-IN')}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-['JetBrains_Mono'] text-xs font-semibold uppercase ${
                              pay.status === 'paid'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : pay.status === 'pending'
                                  ? 'bg-[#F2D06B]/15 text-[#F2D06B]'
                                  : 'bg-red-500/15 text-red-300'
                            }`}
                          >
                            {pay.status === 'paid' ? (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            ) : (
                              <Clock className="h-3.5 w-3.5" />
                            )}
                            <span>{pay.status}</span>
                          </span>
                        </td>
                        <td className="px-5 py-4 font-['JetBrains_Mono'] text-xs text-[#B9B0A4]">
                          {pay.reference_id || pay.provider}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                void updatePaymentStatus(
                                  pay.id,
                                  pay.status === 'paid' ? 'pending' : 'paid'
                                )
                              }
                              className="rounded-full border border-[#2C2620] bg-[#151311] px-3.5 py-1.5 text-xs font-semibold text-[#F7F2EA] hover:border-[#F2D06B] hover:text-[#F2D06B]"
                            >
                              {pay.status === 'paid' ? 'Mark Pending' : 'Mark Paid'}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setDeleteTarget({
                                  type: 'payment',
                                  id: pay.id,
                                  label: pay.client_name,
                                })
                              }
                              aria-label={`Delete payment for ${pay.client_name}`}
                              className="inline-flex min-h-8 items-center justify-center rounded-full border border-[#2C2620] bg-[#151311] px-2.5 py-1.5 text-xs text-[#B9B0A4] transition-colors hover:border-red-400/50 hover:text-red-300"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Payments Pagination */}
            {paymentsTotal > 0 && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#2C2620] pt-4 text-xs text-[#B9B0A4]">
                <span className="font-['JetBrains_Mono']">
                  Showing {(payPage - 1) * PAGE_SIZE + 1}–
                  {Math.min(payPage * PAGE_SIZE, paymentsTotal)} of {paymentsTotal}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={payPage <= 1}
                    onClick={() => setPayPage((p) => Math.max(1, p - 1))}
                    className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[#2C2620] bg-[#1A1714] px-3.5 py-1.5 font-semibold text-[#F7F2EA] disabled:cursor-not-allowed disabled:opacity-40 hover:border-[#F2D06B]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>
                  <span className="font-['JetBrains_Mono'] px-2">
                    {payPage} / {payTotalPages}
                  </span>
                  <button
                    type="button"
                    disabled={payPage >= payTotalPages}
                    onClick={() => setPayPage((p) => Math.min(payTotalPages, p + 1))}
                    className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[#2C2620] bg-[#1A1714] px-3.5 py-1.5 font-semibold text-[#F7F2EA] disabled:cursor-not-allowed disabled:opacity-40 hover:border-[#F2D06B]"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-xs"
          onClick={() => {
            if (!deleting) setDeleteTarget(null);
          }}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#3A3128] bg-[#1A1714] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="delete-modal-title" className="text-lg font-bold text-[#F7F2EA]">
              Confirm Delete
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#B9B0A4]">
              Are you sure you want to delete this {deleteTarget.type} for{' '}
              <span className="font-semibold text-[#F7F2EA]">{deleteTarget.label}</span>? This
              action cannot be undone.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#2C2620] bg-[#151311] px-5 py-2 text-xs font-semibold text-[#F7F2EA] hover:border-[#F2D06B] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={() => void confirmDeleteRecord()}
                className="inline-flex min-h-10 items-center justify-center rounded-full bg-red-500/90 px-5 py-2 text-xs font-semibold text-white hover:bg-red-500 disabled:opacity-50"
              >
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
