import { NextResponse } from 'next/server';
import { isAdmin, sameOrigin } from '@/lib/admin-auth';
import { listLeads, updateLead, type LeadStatus } from '@/lib/leads';

export const runtime = 'nodejs';
const statuses: LeadStatus[] = ['new', 'contacted', 'qualified', 'closed'];

export async function GET(request: Request) {
  if (!isAdmin(request)) return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
  try { return NextResponse.json({ leads: await listLeads() }, { headers: { 'Cache-Control': 'no-store' } }); }
  catch { return NextResponse.json({ message: 'Could not load enquiries.' }, { status: 500 }); }
}

export async function PATCH(request: Request) {
  if (!isAdmin(request)) return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
  if (!sameOrigin(request)) return NextResponse.json({ message: 'Invalid request origin.' }, { status: 403 });
  try {
    const body = await request.json() as { id?: unknown; status?: unknown; note?: unknown; read?: unknown };
    if (typeof body.id !== 'string' || !/^[0-9a-f-]{36}$/.test(body.id) || !statuses.includes(body.status as LeadStatus) || typeof body.note !== 'string' || body.note.length > 3000 || typeof body.read !== 'boolean') {
      return NextResponse.json({ message: 'Invalid update.' }, { status: 400 });
    }
    const lead = await updateLead(body.id, { status: body.status as LeadStatus, note: body.note.trim(), read: body.read });
    if (!lead) return NextResponse.json({ message: 'Enquiry not found.' }, { status: 404 });
    return NextResponse.json({ lead }, { headers: { 'Cache-Control': 'no-store' } });
  } catch { return NextResponse.json({ message: 'Could not save changes.' }, { status: 500 }); }
}
