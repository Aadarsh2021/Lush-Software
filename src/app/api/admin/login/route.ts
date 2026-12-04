import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  verifyAdminCredentials,
} from '../../../../lib/adminAuth';

async function verifyWithSupabaseAuth(email: string, password: string): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '');
  const pubKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !pubKey) return false;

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

    if (!res.ok) return false;
    const data = (await res.json()) as {
      user?: { email?: string; user_metadata?: { role?: string } };
    };
    const isAdminRole = data.user?.user_metadata?.role === 'admin';
    const expectedEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const matchesAdminEmail =
      Boolean(expectedEmail) && data.user?.email?.toLowerCase() === expectedEmail;

    return Boolean(isAdminRole || matchesAdminEmail);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  let body: { email?: string; password?: string };
  try {
    body = (await request.json()) as { email?: string; password?: string };
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const email = body.email?.trim() || '';
  const password = body.password || '';

  const valid =
    (await verifyWithSupabaseAuth(email, password)) || verifyAdminCredentials(email, password);

  if (!valid) {
    return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
  }

  const token = createAdminSessionToken(email);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}
