import { NextRequest, NextResponse } from 'next/server';
import { apiFetch } from '@/lib/api/client';

const cookieName = 'nm_session';
const profile = (token: string) => apiFetch<{ user: { name: string; phone: string; email?: string } }>('/account/me', { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
const respond = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function GET(request: NextRequest) {
  const token = request.cookies.get(cookieName)?.value;
  if (!token) return respond({ user: null }, 401);
  if (request.nextUrl.searchParams.get('view') === 'reports') {
    const result = await apiFetch('/account/reports?page_size=50', { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
    return respond(result.data || { error: result.error }, result.status);
  }
  const result = await profile(token);
  return respond(result.data || { error: result.error }, result.status);
}

export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== request.nextUrl.origin) return respond({ error: { message: 'Invalid origin' } }, 403);
  let body;
  try { body = await request.json(); } catch { return respond({ error: { message: 'Invalid request' } }, 400); }
  if (body?.action === 'logout') {
    const token = request.cookies.get(cookieName)?.value;
    if (token) {
      const result = await apiFetch('/account/logout', { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
      if (result.error && result.status !== 401) return respond({ error: result.error }, result.status);
    }
    const response = respond({ success: true });
    response.cookies.delete(cookieName);
    return response;
  }
  if (body?.action !== 'verify') return respond({ error: { message: 'Invalid action' } }, 400);
  const result = await apiFetch<{ token: string; expires_at: string }>('/auth/otp/verify', {
    method: 'POST', body: JSON.stringify({ phone: body.phone, code: body.code, challenge_id: body.challenge_id }),
  }, 30000);
  if (!result.data?.token || result.error) return respond({ error: result.error || { message: 'Verification failed' } }, result.error ? result.status : 502);
  const account = await profile(result.data.token);
  if (!account.data?.user) return respond({ error: account.error || { message: 'Could not load account' } }, 502);
  const response = respond(account.data);
  response.cookies.set(cookieName, result.data.token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', expires: new Date(result.data.expires_at) });
  return response;
}
