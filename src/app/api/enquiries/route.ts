import { NextResponse } from 'next/server';
import { supabaseRest, type EnquiryRow } from '../../../lib/supabaseServer';

interface EnquiryBody {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  description?: string;
}

export async function POST(request: Request) {
  let body: EnquiryBody;
  try {
    body = (await request.json()) as EnquiryBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const fullName = (body.fullName?.trim() || '').slice(0, 120);
  const email = (body.email?.trim() || '').slice(0, 160);
  const phone = (body.phone?.trim() || '').slice(0, 30);
  const service = (body.service?.trim() || '').slice(0, 100);
  const budget = (body.budget?.trim() || '').slice(0, 100);
  const description = (body.description?.trim() || '').slice(0, 2000);

  if (
    fullName.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone.length < 7 ||
    !service ||
    description.length < 5
  ) {
    return NextResponse.json({ error: 'Invalid or missing enquiry fields.' }, { status: 400 });
  }

  const result = await supabaseRest<EnquiryRow[]>('enquiries', {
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

  if (result.error) {
    return NextResponse.json(
      { error: result.error, tableMissing: Boolean(result.tableMissing) },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, enquiry: result.data?.[0] ?? null }, { status: 201 });
}
