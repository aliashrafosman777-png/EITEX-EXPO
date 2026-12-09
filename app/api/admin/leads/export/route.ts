import { isAdmin } from '@/lib/admin-auth';
import { listLeads } from '@/lib/leads';

export const runtime = 'nodejs';
const csvCell = (value: unknown) => {
  let text = String(value ?? '');
  if (/^[\s]*[=+@-]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`;
};

export async function GET(request: Request) {
  if (!isAdmin(request)) return new Response('Unauthorized', { status: 401 });
  const leads = await listLeads();
  const columns = ['createdAt', 'name', 'company', 'position', 'phone', 'email', 'sector', 'message', 'status', 'note', 'read'] as const;
  const csv = [columns.join(','), ...leads.map((lead) => columns.map((key) => csvCell(lead[key])).join(','))].join('\r\n');
  return new Response(`\ufeff${csv}`, { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="eitex-enquiries.csv"', 'Cache-Control': 'no-store' } });
}
