import { NextResponse } from 'next/server';
import { getAdminSession } from '../../../../lib/adminAuth';
import { supabaseRest, type EnquiryRow, type PaymentRow } from '../../../../lib/supabaseServer';

const DEFAULT_PAGE_SIZE = 10;

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const pageSize = Math.min(50, Math.max(1, Number(searchParams.get('pageSize') || DEFAULT_PAGE_SIZE)));
  const enqPage = Math.max(1, Number(searchParams.get('enqPage') || 1));
  const payPage = Math.max(1, Number(searchParams.get('payPage') || 1));
  const enqStatus = searchParams.get('enqStatus') || 'all';
  const payStatus = searchParams.get('payStatus') || 'all';

  const enqOffset = (enqPage - 1) * pageSize;
  const payOffset = (payPage - 1) * pageSize;

  const enqFilterQuery =
    enqStatus !== 'all' ? `&status=eq.${encodeURIComponent(enqStatus)}` : '';
  const payFilterQuery =
    payStatus !== 'all' ? `&status=eq.${encodeURIComponent(payStatus)}` : '';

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
      { status: 500 }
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
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: {
    clientName?: string;
    clientEmail?: string;
    clientPhone?: string;
    projectTitle?: string;
    amountInr?: number;
    status?: 'paid' | 'pending' | 'failed';
    provider?: string;
    referenceId?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const clientName = body.clientName?.trim() || '';
  const clientEmail = body.clientEmail?.trim() || '';
  const clientPhone = body.clientPhone?.trim() || '';
  const projectTitle = body.projectTitle?.trim() || '';
  const amountInr = Number(body.amountInr ?? 0);
  const status = body.status ?? 'pending';

  if (!clientName || !projectTitle || Number.isNaN(amountInr) || amountInr < 0) {
    return NextResponse.json(
      { error: 'Client name, project title, and valid amount are required.' },
      { status: 400 }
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
      provider: body.provider?.trim() || 'Razorpay / UPI',
      reference_id: body.referenceId?.trim() || null,
      paid_at: status === 'paid' ? new Date().toISOString() : null,
    },
  });

  if (res.error) {
    return NextResponse.json({ error: res.error }, { status: 500 });
  }

  return NextResponse.json({ ok: true, payment: res.data?.[0] ?? null }, { status: 201 });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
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
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  if (!body.id || !body.status || (body.type !== 'enquiry' && body.type !== 'payment')) {
    return NextResponse.json({ error: 'Invalid update parameters.' }, { status: 400 });
  }

  const table = body.type === 'enquiry' ? 'enquiries' : 'payments';
  const payload: Record<string, unknown> = { status: body.status };
  if (body.type === 'payment') {
    payload.paid_at = body.status === 'paid' ? new Date().toISOString() : null;
    if (body.referenceId !== undefined) {
      payload.reference_id = body.referenceId.trim() || null;
    }
  }

  const res = await supabaseRest<unknown[]>(`${table}?id=eq.${encodeURIComponent(body.id)}`, {
    method: 'PATCH',
    prefer: 'return=representation',
    body: payload,
  });

  if (res.error) {
    return NextResponse.json({ error: res.error }, { status: 500 });
  }

  return NextResponse.json({ ok: true, row: res.data?.[0] ?? null });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: { type?: 'enquiry' | 'payment'; id?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  if (!body.id || (body.type !== 'enquiry' && body.type !== 'payment')) {
    return NextResponse.json({ error: 'Invalid delete parameters.' }, { status: 400 });
  }

  const table = body.type === 'enquiry' ? 'enquiries' : 'payments';
  const res = await supabaseRest<unknown[]>(`${table}?id=eq.${encodeURIComponent(body.id)}`, {
    method: 'DELETE',
  });

  if (res.error) {
    return NextResponse.json({ error: res.error }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
