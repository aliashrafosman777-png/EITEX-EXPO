import { NextResponse } from 'next/server';
import { checkCredentials, cookieName, createSession, isConfigured, sameOrigin, sessionMaxAge } from '@/lib/admin-auth';
import { allowAttempt } from '@/lib/rate-limit';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ message: 'Invalid request origin.' }, { status: 403 });
  if (!isConfigured()) return NextResponse.json({ message: 'Admin access is not configured.' }, { status: 503 });
  const key = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  try {
    if (!await allowAttempt('admin-login', key, 8, 15 * 60_000)) {
      return NextResponse.json({ message: 'Too many attempts. Please try again later.' }, { status: 429 });
    }
  } catch (error) {
    console.error('Admin rate limit storage error:', error);
    return NextResponse.json({ message: 'Admin access is temporarily unavailable.' }, { status: 503 });
  }
  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > 4_000) return NextResponse.json({ message: 'Invalid request.' }, { status: 413 });
    body = JSON.parse(text);
  } catch { return NextResponse.json({ message: 'Invalid request.' }, { status: 400 }); }
  if (!body || typeof body !== 'object') return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  const credentials = body as Record<string, unknown>;
  if (typeof credentials.email !== 'string' || typeof credentials.password !== 'string') return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  if (!checkCredentials(credentials.email, credentials.password)) {
    return NextResponse.json({ message: 'Incorrect email or password.' }, { status: 401 });
  }
  const response = NextResponse.json({ success: true });
  response.cookies.set(cookieName, createSession(), { httpOnly: true, secure: new URL(request.url).protocol === 'https:', sameSite: 'lax', path: '/', maxAge: sessionMaxAge });
  response.headers.set('Cache-Control', 'no-store');
  return response;
}
