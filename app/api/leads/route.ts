import { NextResponse } from 'next/server';
import { createLead, validateLead } from '@/lib/leads';
import { sameOrigin } from '@/lib/admin-auth';
import { allowAttempt } from '@/lib/rate-limit';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ message: 'Invalid request origin.' }, { status: 403 });
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  try {
    if (!await allowAttempt('lead', ip, 5, 10 * 60_000)) {
      return NextResponse.json({ message: 'Please wait a few minutes before sending another enquiry.' }, { status: 429 });
    }
    const body = await request.text();
    if (body.length > 12_000) return NextResponse.json({ message: 'The message is too long.' }, { status: 413 });
    const payload: unknown = JSON.parse(body);
    if (payload && typeof payload === 'object' && 'website' in payload && payload.website) {
      return NextResponse.json({ success: true });
    }
    const result = validateLead(payload);
    if (!result.data) return NextResponse.json({ message: result.error }, { status: 400 });
    const lead = await createLead(result.data);
    return NextResponse.json({ success: true, id: lead.id }, { status: 201 });
  } catch (error) {
    if (error instanceof SyntaxError) return NextResponse.json({ message: 'Invalid form data.' }, { status: 400 });
    console.error('Lead storage error:', error);
    return NextResponse.json({ message: 'Your enquiry could not be saved. Please try again.' }, { status: 500 });
  }
}
