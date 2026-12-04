import { NextResponse } from 'next/server';
import { getAdminSession } from '../../../../lib/adminAuth';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '');
  const pubKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!url || !pubKey || !email || !password) {
    return NextResponse.json({ error: 'Supabase Auth not configured.' }, { status: 500 });
  }

  try {
    const res = await fetch(`${url}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: {
        apikey: pubKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
      cache: 'no-store',
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Unable to mint realtime token.' }, { status: 500 });
    }

    const data = (await res.json()) as { access_token?: string };
    if (!data.access_token) {
      return NextResponse.json({ error: 'Missing access token.' }, { status: 500 });
    }

    return NextResponse.json(
      { accessToken: data.access_token },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch {
    return NextResponse.json({ error: 'Realtime token error.' }, { status: 500 });
  }
}
