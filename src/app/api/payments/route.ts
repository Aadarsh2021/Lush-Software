import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { getAdminSession } from '../../../lib/adminAuth';
import { supabaseRest, type PaymentRow } from '../../../lib/supabaseServer';

const VALID_STATUSES = new Set(['paid', 'pending', 'failed']);

function safeCompare(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) return false;
  return timingSafeEqual(aBuf, bBuf);
}

/**
 * Payment integration endpoint for Razorpay / UPI webhooks or server callbacks
 * to record paid or pending payment statuses into Supabase.
 */
export async function POST(request: Request) {
  const webhookSecret = process.env.PAYMENT_WEBHOOK_SECRET || '';
  const headerSecret = request.headers.get('x-webhook-secret') || '';
  const session = await getAdminSession();

  const authorized =
    Boolean(session) ||
    (Boolean(webhookSecret) && Boolean(headerSecret) && safeCompare(headerSecret, webhookSecret));
  if (!authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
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
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const status = VALID_STATUSES.has(body.status || '') ? body.status! : 'pending';
  const rawAmount = Number(body.amountInr ?? 0);
  const amountInr = Number.isFinite(rawAmount) && rawAmount >= 0 ? Math.round(rawAmount) : 0;

  const res = await supabaseRest<PaymentRow[]>('payments', {
    method: 'POST',
    prefer: 'return=representation',
    body: {
      client_name: (body.clientName?.trim() || 'Client').slice(0, 120),
      client_email: (body.clientEmail?.trim() || '').slice(0, 160),
      client_phone: (body.clientPhone?.trim() || '').slice(0, 30),
      project_title: (body.projectTitle?.trim() || 'Website / App Package').slice(0, 200),
      amount_inr: amountInr,
      status,
      provider: (body.provider?.trim() || 'Razorpay / UPI').slice(0, 80),
      reference_id: body.referenceId?.trim().slice(0, 120) || null,
      paid_at: status === 'paid' ? new Date().toISOString() : null,
    },
  });

  if (res.error) {
    return NextResponse.json({ error: res.error }, { status: 500 });
  }

  return NextResponse.json({ ok: true, payment: res.data?.[0] ?? null }, { status: 201 });
}
