import { NextResponse } from 'next/server';
import { getAdminSession } from '../../../lib/adminAuth';
import { supabaseRest, type PaymentRow } from '../../../lib/supabaseServer';

/**
 * Payment integration endpoint for Razorpay / UPI webhooks or server callbacks
 * to record paid or pending payment statuses into Supabase.
 */
export async function POST(request: Request) {
  const webhookSecret = process.env.PAYMENT_WEBHOOK_SECRET;
  const headerSecret = request.headers.get('x-webhook-secret');
  const session = await getAdminSession();

  const authorized =
    Boolean(session) || (Boolean(webhookSecret) && headerSecret === webhookSecret);
  if (!authorized) {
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

  const status = body.status ?? 'pending';
  const res = await supabaseRest<PaymentRow[]>('payments', {
    method: 'POST',
    prefer: 'return=representation',
    body: {
      client_name: body.clientName?.trim() || 'Client',
      client_email: body.clientEmail?.trim() || '',
      client_phone: body.clientPhone?.trim() || '',
      project_title: body.projectTitle?.trim() || 'Website / App Package',
      amount_inr: Math.max(0, Math.round(Number(body.amountInr ?? 0))),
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
