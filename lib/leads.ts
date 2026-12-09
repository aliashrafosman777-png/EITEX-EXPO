import { randomUUID } from 'node:crypto';
import { appendFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { targetSectors } from '@/lib/eitex';
import { getPostgres } from '@/lib/postgres';

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'closed';
export type Lead = {
  id: string;
  createdAt: string;
  name: string;
  company: string;
  position: string;
  phone: string;
  email: string;
  sector: string;
  message: string;
  status: LeadStatus;
  note: string;
  read: boolean;
};

type LeadEvent = { type: 'created'; lead: Lead } | { type: 'updated'; id: string; changes: Pick<Lead, 'status' | 'note' | 'read'> };
const storePath = process.env.EITEX_DATA_FILE || path.join(process.cwd(), 'data', 'eitex-leads.jsonl');
let writeQueue = Promise.resolve();

function appendEvent(event: LeadEvent) {
  const write = writeQueue.catch(() => undefined).then(async () => {
    await mkdir(path.dirname(storePath), { recursive: true });
    await appendFile(storePath, `${JSON.stringify(event)}\n`, 'utf8');
  });
  writeQueue = write;
  return write;
}

export async function listLeads(): Promise<Lead[]> {
  const sql = await getPostgres();
  if (sql) {
    const rows = await sql`
      SELECT id, created_at AS "createdAt", name, company, position, phone, email,
        sector, message, status, private_note AS note, is_read AS read
      FROM eitex_leads
      ORDER BY created_at DESC
    `;
    return rows as unknown as Lead[];
  }
  await writeQueue;
  let content: string;
  try { content = await readFile(/* turbopackIgnore: true */ storePath, 'utf8'); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
  const leads = new Map<string, Lead>();
  for (const line of content.split('\n')) {
    if (!line.trim()) continue;
    const event = JSON.parse(line) as LeadEvent;
    if (event.type === 'created') leads.set(event.lead.id, event.lead);
    if (event.type === 'updated') {
      const lead = leads.get(event.id);
      if (lead) leads.set(event.id, { ...lead, ...event.changes });
    }
  }
  return [...leads.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

const clean = (value: unknown, max: number) => typeof value === 'string' ? value.trim().slice(0, max) : '';
export function validateLead(value: unknown): { data?: Omit<Lead, 'id' | 'createdAt' | 'status' | 'note' | 'read'>; error?: string } {
  if (!value || typeof value !== 'object') return { error: 'Please complete the form.' };
  const input = value as Record<string, unknown>;
  const data = {
    name: clean(input.name, 100), company: clean(input.company, 120),
    position: clean(input.position, 100), phone: clean(input.phone, 30).replace(/[٠-٩۰-۹]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹'.indexOf(digit) % 10)),
    email: clean(input.email, 254).toLowerCase(), sector: clean(input.sector, 100),
    message: clean(input.message, 3000),
  };
  if (data.name.length < 2 || data.company.length < 2 || data.position.length < 2) return { error: 'Please enter your name, company, and position.' };
  if (!/^[+\d][\d\s()+-]{6,29}$/.test(data.phone)) return { error: 'Please enter a valid phone number.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { error: 'Please enter a valid work email.' };
  if (!targetSectors.includes(data.sector)) return { error: 'Please select a sector.' };
  if (data.message.length < 10) return { error: 'Please add a message of at least 10 characters.' };
  return { data };
}

export async function createLead(data: NonNullable<ReturnType<typeof validateLead>['data']>) {
  const lead: Lead = { id: randomUUID(), createdAt: new Date().toISOString(), ...data, status: 'new', note: '', read: false };
  const sql = await getPostgres();
  if (sql) {
    await sql`
      INSERT INTO eitex_leads (id, created_at, name, company, position, phone, email, sector, message, status, private_note, is_read)
      VALUES (${lead.id}, ${lead.createdAt}, ${lead.name}, ${lead.company}, ${lead.position}, ${lead.phone}, ${lead.email}, ${lead.sector}, ${lead.message}, ${lead.status}, ${lead.note}, ${lead.read})
    `;
  } else {
    await appendEvent({ type: 'created', lead });
  }
  return lead;
}

export async function updateLead(id: string, changes: Pick<Lead, 'status' | 'note' | 'read'>) {
  const sql = await getPostgres();
  if (sql) {
    const rows = await sql`
      UPDATE eitex_leads SET status = ${changes.status}, private_note = ${changes.note}, is_read = ${changes.read}
      WHERE id = ${id}
      RETURNING id, created_at AS "createdAt", name, company, position, phone, email,
        sector, message, status, private_note AS note, is_read AS read
    `;
    return (rows as unknown as Lead[])[0] ?? null;
  }
  const leads = await listLeads();
  const lead = leads.find((item) => item.id === id);
  if (!lead) return null;
  await appendEvent({ type: 'updated', id, changes });
  return { ...lead, ...changes };
}
