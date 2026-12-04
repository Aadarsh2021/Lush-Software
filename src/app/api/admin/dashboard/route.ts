import { NextResponse } from 'next/server';
import { getAdminSession } from '../../../../lib/adminAuth';
import { supabaseRest, type EnquiryRow, type PaymentRow } from '../../../../lib/supabaseServer';

const DEFAULT_PAGE_SIZE = 10;
const ENQUIRY_STATUSES = new Set(['new', 'contacted', 'closed']);
const PAYMENT_STATUSES = new Set(['paid', 'pending', 'failed']);
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NO_STORE = { 'Cache-Control': 'no-store' };

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE });
  }

  const { searchParams } = new URL(request.url);
  const rawPageSize = Number(searchParams.get('pageSize') || DEFAULT_PAGE_SIZE);
  const pageSize = Number.isFinite(rawPageSize)
    ? Math.min(50, Math.max(1, Math.floor(rawPageSize)))
    : DEFAULT_PAGE_SIZE;
  const rawEnqPage = Number(searchParams.get('enqPage') || 1);
  const rawPayPage = Number(searchParams.get('payPage') || 1);
  const enqPage = Number.isFinite(rawEnqPage) ? Math.max(1, Math.floor(rawEnqPage)) : 1;
  const payPage = Number.isFinite(rawPayPage) ? Math.max(1, Math.floor(rawPayPage)) : 1;

  const enqStatusParam = searchParams.get('enqStatus') || 'all';
  const payStatusParam = searchParams.get('payStatus') || 'all';
  const enqStatus = ENQUIRY_STATUSES.has(enqStatusParam) ? enqStatusParam : 'all';
  const payStatus = PAYMENT_STATUSES.has(payStatusParam) ? payStatusParam : 'all';

  const enqOffset = (enqPage - 1) * pageSize;
  const payOffset = (payPage - 1) * pageSize;

  const enqFilterQuery = enqStatus !== 'all' ? `&status=eq.${enqStatus}` : '';
  const payFilterQuery = payStatus !== 'all' ? `&status=eq.${payStatus}` : '';

  const [enquiriesRes, paymentsRes, totalEnqRes, newEnqRes, payStatsRes] = await Promise.all([
    supabaseRest<EnquiryRow[]>(
      `enquiries?select=*${enqFilterQuery}&order=created_at.desc&limit=${pageSize}&offset=${enqOffset}`,
      { prefer: 'count=exact' }
    ),
    supabaseRest<PaymentRow[]>(
      `payments?select=*${payFilterQuery}&order=created_at.desc&limit=${pageSize}&offset=${payOffset}`,
      { prefer: 'count=exact' }
    ),
    supabaseRest<EnquiryRow[]>('enquiries?select=id&limit=1', { prefer: 'count=exact' }),
    supabaseRest<EnquiryRow[]>('enquiries?select=id&status=eq.new&limit=1', {
      prefer: 'count=exact',
    }),
    supabaseRest<Pick<PaymentRow, 'status' | 'amount_inr'>[]>('payments?select=status,amount_inr'),
  ]);

  const tableMissing = Boolean(enquiriesRes.tableMissing || paymentsRes.tableMissing);
  if ((enquiriesRes.error || paymentsRes.error) && !tableMissing) {
    return NextResponse.json(
      { error: enquiriesRes.error || paymentsRes.error },
      { status: 500, headers: NO_STORE }
    );
  }

  const allPaymentStats = payStatsRes.data ?? [];
  const paidRows = allPaymentStats.filter((p) => p.status === 'paid');
  const pendingRows = allPaymentStats.filter((p) => p.status === 'pending');

  return NextResponse.json(
    {
      enquiries: enquiriesRes.data ?? [],
      enquiriesTotal: enquiriesRes.count ?? (enquiriesRes.data?.length ?? 0),
      payments: paymentsRes.data ?? [],
      paymentsTotal: paymentsRes.count ?? (paymentsRes.data?.length ?? 0),
      pageSize,
      tableMissing,
      stats: {
        totalEnquiries: totalEnqRes.count ?? 0,
        newEnquiries: newEnqRes.count ?? 0,
        paidCount: paidRows.length,
        pendingCount: pendingRows.length,
        paidTotal: paidRows.reduce((sum, p) => sum + p.amount_inr, 0),
        pendingTotal: pendingRows.reduce((sum, p) => sum + p.amount_inr, 0),
      },
    },
    { headers: NO_STORE }
  );
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE });
  }

  let body: {
    clientName?: string;
    clientEmail?: string;
    clientPhone?: string;
    projectTitle?: string;
    amountInr?: number;
    status?: string;
    provider?: string;
    referenceId?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400, headers: NO_STORE });
  }

  const clientName = (body.clientName?.trim() || '').slice(0, 120);
  const clientEmail = (body.clientEmail?.trim() || '').slice(0, 160);
  const clientPhone = (body.clientPhone?.trim() || '').slice(0, 30);
  const projectTitle = (body.projectTitle?.trim() || '').slice(0, 200);
  const amountInr = Number(body.amountInr ?? 0);
  const status = PAYMENT_STATUSES.has(body.status || '') ? body.status! : 'pending';

  if (!clientName || !projectTitle || !Number.isFinite(amountInr) || amountInr < 0) {
    return NextResponse.json(
      { error: 'Client name, project title, and valid amount are required.' },
      { status: 400, headers: NO_STORE }
    );
  }

  const res = await supabaseRest<PaymentRow[]>('payments', {
    method: 'POST',
    prefer: 'return=representation',
    body: {
      client_name: clientName,
      client_email: clientEmail,
      client_phone: clientPhone,
      project_title: projectTitle,
      amount_inr: Math.round(amountInr),
      status,
      provider: (body.provider?.trim() || 'Razorpay / UPI').slice(0, 80),
      reference_id: body.referenceId?.trim().slice(0, 120) || null,
      paid_at: status === 'paid' ? new Date().toISOString() : null,
    },
  });

  if (res.error) {
    return NextResponse.json({ error: res.error }, { status: 500, headers: NO_STORE });
  }

  return NextResponse.json(
    { ok: true, payment: res.data?.[0] ?? null },
    { status: 201, headers: NO_STORE }
  );
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE });
  }

  let body: {
    type?: 'enquiry' | 'payment';
    id?: string;
    status?: string;
    referenceId?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400, headers: NO_STORE });
  }

  if (
    !body.id ||
    !UUID_PATTERN.test(body.id) ||
    !body.status ||
    (body.type !== 'enquiry' && body.type !== 'payment')
  ) {
    return NextResponse.json(
      { error: 'Invalid update parameters.' },
      { status: 400, headers: NO_STORE }
    );
  }

  const validStatus =
    body.type === 'enquiry'
      ? ENQUIRY_STATUSES.has(body.status)
      : PAYMENT_STATUSES.has(body.status);
  if (!validStatus) {
    return NextResponse.json({ error: 'Invalid status value.' }, { status: 400, headers: NO_STORE });
  }

  const table = body.type === 'enquiry' ? 'enquiries' : 'payments';
  const payload: Record<string, unknown> = { status: body.status };
  if (body.type === 'payment') {
    payload.paid_at = body.status === 'paid' ? new Date().toISOString() : null;
    if (body.referenceId !== undefined) {
      payload.reference_id = body.referenceId.trim().slice(0, 120) || null;
    }
  }

  const res = await supabaseRest<unknown[]>(`${table}?id=eq.${body.id}`, {
    method: 'PATCH',
    prefer: 'return=representation',
    body: payload,
  });

  if (res.error) {
    return NextResponse.json({ error: res.error }, { status: 500, headers: NO_STORE });
  }

  return NextResponse.json({ ok: true, row: res.data?.[0] ?? null }, { headers: NO_STORE });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE });
  }

  let body: { type?: 'enquiry' | 'payment'; id?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400, headers: NO_STORE });
  }

  if (
    !body.id ||
    !UUID_PATTERN.test(body.id) ||
    (body.type !== 'enquiry' && body.type !== 'payment')
  ) {
    return NextResponse.json(
      { error: 'Invalid delete parameters.' },
      { status: 400, headers: NO_STORE }
    );
  }

  const table = body.type === 'enquiry' ? 'enquiries' : 'payments';
  const res = await supabaseRest<unknown[]>(`${table}?id=eq.${body.id}`, {
    method: 'DELETE',
  });

  if (res.error) {
    return NextResponse.json({ error: res.error }, { status: 500, headers: NO_STORE });
  }

  return NextResponse.json({ ok: true }, { headers: NO_STORE });
}
