import { NextResponse } from 'next/server';
import { supabaseRest, type EnquiryRow, type PaymentRow } from '../../../../lib/supabaseServer';

interface OrderRequestBody {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  description?: string;
  projectTitle?: string;
  amountInr?: number;
}

const NO_STORE = { 'Cache-Control': 'no-store' };

export async function POST(request: Request) {
  let body: OrderRequestBody;
  try {
    body = (await request.json()) as OrderRequestBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400, headers: NO_STORE });
  }

  const fullName = (body.fullName?.trim() || '').slice(0, 120);
  const email = (body.email?.trim() || '').slice(0, 160);
  const phone = (body.phone?.trim() || '').slice(0, 30);
  const service = (body.service?.trim() || '').slice(0, 100);
  const budget = (body.budget?.trim() || '').slice(0, 100);
  const description = (body.description?.trim() || '').slice(0, 2000);
  const projectTitle = (body.projectTitle?.trim() || service || 'Package').slice(0, 200);
  const rawAmount = Number(body.amountInr ?? 0);
  const amountInr = Number.isFinite(rawAmount) && rawAmount > 0 ? Math.round(rawAmount) : 0;

  if (
    fullName.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone.length < 7 ||
    !service ||
    description.length < 5
  ) {
    return NextResponse.json(
      { error: 'Please complete all required enquiry fields.' },
      { status: 400, headers: NO_STORE }
    );
  }

  // 1. Always save the enquiry details to Supabase enquiries table for Admin -> Enquiries.
  const enquiryRes = await supabaseRest<EnquiryRow[]>('enquiries', {
    method: 'POST',
    prefer: 'return=representation',
    body: {
      full_name: fullName,
      email,
      phone,
      service,
      budget,
      description,
      status: 'new',
    },
  });

  if (enquiryRes.error) {
    return NextResponse.json({ error: enquiryRes.error }, { status: 500, headers: NO_STORE });
  }

  // If no payment amount (e.g. Custom Solution enquiry-only), stop here cleanly.
  if (amountInr <= 0) {
    return NextResponse.json(
      { ok: true, enquirySaved: true, paymentRequired: false },
      { status: 201, headers: NO_STORE }
    );
  }

  // 2. Check Razorpay credentials
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    // Still record a pending payment row so Admin sees the pending package booking.
    await supabaseRest<PaymentRow[]>('payments', {
      method: 'POST',
      body: {
        client_name: fullName,
        client_email: email,
        client_phone: phone,
        project_title: projectTitle,
        amount_inr: amountInr,
        status: 'pending',
        provider: 'Razorpay (Awaiting Keys)',
        reference_id: null,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        enquirySaved: true,
        paymentRequired: true,
        razorpayConfigured: false,
        message:
          'Your enquiry has been saved! Razorpay keys are not configured yet on the server — our team will share a payment link shortly.',
      },
      { status: 201, headers: NO_STORE }
    );
  }

  // 3. Create Razorpay Order via REST API
  const receipt = `lush_${Date.now()}`.slice(0, 40);
  const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

  const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${authHeader}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: amountInr * 100,
      currency: 'INR',
      receipt,
      notes: {
        client_name: fullName,
        client_email: email,
        project_title: projectTitle,
      },
    }),
    cache: 'no-store',
  });

  if (!rzpRes.ok) {
    const errText = await rzpRes.text();
    return NextResponse.json(
      { error: `Unable to initialize Razorpay order (${rzpRes.status}): ${errText}` },
      { status: 502, headers: NO_STORE }
    );
  }

  const order = (await rzpRes.json()) as {
    id: string;
    amount: number;
    currency: string;
  };

  // 4. Create pending payment record in Supabase payments table
  const payRes = await supabaseRest<PaymentRow[]>('payments', {
    method: 'POST',
    prefer: 'return=representation',
    body: {
      client_name: fullName,
      client_email: email,
      client_phone: phone,
      project_title: projectTitle,
      amount_inr: amountInr,
      status: 'pending',
      provider: 'Razorpay',
      reference_id: order.id,
    },
  });

  return NextResponse.json(
    {
      ok: true,
      enquirySaved: true,
      paymentRequired: true,
      razorpayConfigured: true,
      keyId,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      paymentRowId: payRes.data?.[0]?.id ?? null,
    },
    { status: 201, headers: NO_STORE }
  );
}
