import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';

export async function GET(request: Request) {
  return NextResponse.json({ authenticated: isAdmin(request) }, { headers: { 'Cache-Control': 'no-store' } });
}
