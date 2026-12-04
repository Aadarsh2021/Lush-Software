import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { supabaseRest } from '../../../../lib/supabaseServer';

interface VerifyBody {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
  paymentRowId?: string | null;
}

function safeEqual(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) return false;
  return timingSafeEqual(aBuf, bBuf);
}

export async function POST(request: Request) {
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    return NextResponse.json({ error: 'Razorpay secret not configured.' }, { status: 500 });
  }

  let body: VerifyBody;
  try {
    body = (await request.json()) as VerifyBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const orderId = body.razorpay_order_id?.trim() || '';
  const paymentId = body.razorpay_payment_id?.trim() || '';
  const signature = body.razorpay_signature?.trim() || '';

  if (!orderId || !paymentId || !signature) {
    return NextResponse.json({ error: 'Missing payment verification fields.' }, { status: 400 });
  }

  const expectedSig = createHmac('sha256', keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  if (!safeEqual(signature, expectedSig)) {
    return NextResponse.json({ error: 'Invalid payment signature.' }, { status: 400 });
  }

  const filter = body.paymentRowId
    ? `id=eq.${encodeURIComponent(body.paymentRowId)}`
    : `reference_id=eq.${encodeURIComponent(orderId)}`;

  const updateRes = await supabaseRest<unknown[]>(`payments?${filter}`, {
    method: 'PATCH',
    prefer: 'return=representation',
    body: {
      status: 'paid',
      reference_id: paymentId,
      paid_at: new Date().toISOString(),
    },
  });

  if (updateRes.error) {
    return NextResponse.json({ error: updateRes.error }, { status: 500 });
  }

  return NextResponse.json(
    { ok: true, status: 'paid', paymentId },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
