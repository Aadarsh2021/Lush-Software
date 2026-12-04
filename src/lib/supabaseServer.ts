export interface EnquiryRow {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  status: 'new' | 'contacted' | 'closed';
  created_at: string;
}

export interface PaymentRow {
  id: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  project_title: string;
  amount_inr: number;
  status: 'paid' | 'pending' | 'failed';
  provider: string;
  reference_id: string | null;
  paid_at: string | null;
  created_at: string;
}

interface SupabaseResult<T> {
  data: T | null;
  count?: number;
  error: string | null;
  tableMissing?: boolean;
}

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '');
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secretKey) {
    return null;
  }
  return { url, secretKey };
}

function parseContentRangeTotal(header: string | null): number | undefined {
  if (!header) return undefined;
  const slashIdx = header.indexOf('/');
  if (slashIdx === -1) return undefined;
  const totalPart = header.slice(slashIdx + 1);
  if (totalPart === '*') return undefined;
  const n = Number(totalPart);
  return Number.isFinite(n) ? n : undefined;
}

export async function supabaseRest<T>(
  path: string,
  options: {
    method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
    body?: unknown;
    prefer?: string;
  } = {}
): Promise<SupabaseResult<T>> {
  const config = getSupabaseConfig();
  if (!config) {
    return { data: null, error: 'Supabase environment variables are not configured.' };
  }

  const headers: Record<string, string> = {
    apikey: config.secretKey,
    'Content-Type': 'application/json',
  };
  // Legacy JWT service_role keys require Authorization: Bearer, while sb_secret_ keys use apikey only.
  if (config.secretKey.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${config.secretKey}`;
  }
  if (options.prefer) {
    headers.Prefer = options.prefer;
  }

  try {
    const res = await fetch(`${config.url}/rest/v1/${path}`, {
      method: options.method ?? 'GET',
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      cache: 'no-store',
    });

    const text = await res.text();
    const parsed = text ? (JSON.parse(text) as unknown) : null;
    const count = parseContentRangeTotal(res.headers.get('content-range'));

    if (!res.ok) {
      const errObj = parsed as { message?: string; code?: string } | null;
      const msg = errObj?.message || `Supabase error (${res.status})`;
      const tableMissing =
        errObj?.code === 'PGRST205' ||
        errObj?.code === '42P01' ||
        msg.toLowerCase().includes('could not find the table') ||
        msg.toLowerCase().includes('does not exist');
      return { data: null, error: msg, tableMissing };
    }

    return { data: parsed as T, count, error: null };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : 'Failed to connect to Supabase.',
    };
  }
}
