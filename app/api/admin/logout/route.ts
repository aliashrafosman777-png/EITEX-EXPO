import { NextResponse } from 'next/server';
import { cookieName, sameOrigin } from '@/lib/admin-auth';

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ message: 'Invalid request origin.' }, { status: 403 });
  const response = NextResponse.json({ success: true });
  response.cookies.set(cookieName, '', { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 0 });
  return response;
}
