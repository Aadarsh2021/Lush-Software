import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { supabaseRest } from '../../../../lib/supabaseServer';

function safeEqual(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) return false;
  return timingSafeEqual(aBuf, bBuf);
}

export async function POST(request: Request) {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: 'Webhook secret not configured.' }, { status: 500 });
  }

  const signature = request.headers.get('x-razorpay-signature') || '';
  const rawBody = await request.text();

  const expectedSig = createHmac('sha256', webhookSecret).update(rawBody).digest('hex');
  if (!signature || !safeEqual(signature, expectedSig)) {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401 });
  }

  let eventPayload: {
    event?: string;
    payload?: {
      payment?: { entity?: { id?: string; order_id?: string } };
      order?: { entity?: { id?: string } };
    };
  };
  try {
    eventPayload = JSON.parse(rawBody) as typeof eventPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 });
  }

  const eventName = eventPayload.event || '';
  const paymentEntity = eventPayload.payload?.payment?.entity;
  const orderId = paymentEntity?.order_id || eventPayload.payload?.order?.entity?.id || '';
  const paymentId = paymentEntity?.id || '';

  if (!orderId) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  if (eventName === 'payment.captured' || eventName === 'order.paid') {
    await supabaseRest(`payments?reference_id=eq.${encodeURIComponent(orderId)}`, {
      method: 'PATCH',
      body: {
        status: 'paid',
        reference_id: paymentId || orderId,
        paid_at: new Date().toISOString(),
      },
    });
  } else if (eventName === 'payment.failed') {
    await supabaseRest(`payments?reference_id=eq.${encodeURIComponent(orderId)}`, {
      method: 'PATCH',
      body: {
        status: 'failed',
      },
    });
  }

  return NextResponse.json({ ok: true });
}
