'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import type { Lead, LeadStatus } from '@/lib/leads';

const statuses: LeadStatus[] = ['new', 'contacted', 'qualified', 'closed'];
const dateLabel = (value: string) => new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));

export default function AdminDashboard() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<LeadStatus>('new');
  const [draftNote, setDraftNote] = useState('');
  const [saving, setSaving] = useState(false);
  async function load() {
    try {
      const response = await fetch('/api/admin/leads', { cache: 'no-store' });
      if (response.status === 401) { router.replace('/admin'); return; }
      if (!response.ok) throw new Error('Could not load enquiries.');
      const result = await response.json() as { leads: Lead[] };
      setLeads(result.leads);
      setError('');
    } catch (err) { setError(err instanceof Error ? err.message : 'Could not load enquiries.'); }
    finally { setLoading(false); }
  }
  useEffect(() => {
    let active = true;
    fetch('/api/admin/leads', { cache: 'no-store' })
      .then(async (response) => {
        if (response.status === 401) { router.replace('/admin'); return null; }
        if (!response.ok) throw new Error('Could not load enquiries.');
        return (await response.json() as { leads: Lead[] }).leads;
      })
      .then((items) => { if (active && items) setLeads(items); })
      .catch((err) => { if (active) setError(err instanceof Error ? err.message : 'Could not load enquiries.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [router]);

  const selected = leads.find((lead) => lead.id === selectedId) ?? null;
  const visible = useMemo(() => leads.filter((lead) => {
    const matchesFilter = filter === 'all' || (filter === 'unread' ? !lead.read : lead.status === filter);
    const haystack = [lead.name, lead.company, lead.email, lead.sector, lead.message].join(' ').toLowerCase();
    return matchesFilter && haystack.includes(query.trim().toLowerCase());
  }), [leads, filter, query]);
  const count = (status: LeadStatus) => leads.filter((lead) => lead.status === status).length;

  async function save(lead: Lead, changes: Pick<Lead, 'status' | 'note' | 'read'>) {
    setSaving(true); setError('');
    try {
      const response = await fetch('/api/admin/leads', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: lead.id, ...changes }) });
      if (response.status === 401) { router.replace('/admin'); return; }
      if (!response.ok) throw new Error('Could not save changes.');
      const result = await response.json() as { lead: Lead };
      setLeads((current) => current.map((item) => item.id === lead.id ? result.lead : item));
    } catch (err) { setError(err instanceof Error ? err.message : 'Could not save changes.'); }
    finally { setSaving(false); }
  }
  function select(lead: Lead) {
    setSelectedId(lead.id); setDraftStatus(lead.status); setDraftNote(lead.note);
    if (!lead.read) void save(lead, { status: lead.status, note: lead.note, read: true });
  }
  async function logout() { await fetch('/api/admin/logout', { method: 'POST' }); router.replace('/admin'); }

  return <main className="admin-shell admin-dashboard">
    <header className="admin-topbar">
      <div className="admin-brand"><Image src="/assets/eitex-logo-transparent-trimmed.png" alt="EITEX Expo" width={124} height={70} /><span>Enquiry studio</span></div>
      <div className="admin-topbar-actions"><a href="/" target="_blank" rel="noreferrer">View website ↗</a><button onClick={logout}>Sign out</button></div>
    </header>
    <div className="admin-content">
      <div className="admin-heading"><div><p className="admin-kicker">EITEX 2027 / ADMIN</p><h1>Enquiries<span>.</span></h1><p className="admin-muted">A clear view of every conversation that begins on the website.</p></div><a className="admin-export" href="/api/admin/leads/export">Export CSV ↓</a></div>
      <div className="admin-stats">
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}><span>All enquiries</span><strong>{leads.length}</strong></button>
        <button onClick={() => setFilter('unread')} className={filter === 'unread' ? 'active' : ''}><span>Unread</span><strong>{leads.filter((lead) => !lead.read).length}</strong></button>
        <button onClick={() => setFilter('new')} className={filter === 'new' ? 'active' : ''}><span>New</span><strong>{count('new')}</strong></button>
        <button onClick={() => setFilter('contacted')} className={filter === 'contacted' ? 'active' : ''}><span>Contacted</span><strong>{count('contacted')}</strong></button>
        <button onClick={() => setFilter('qualified')} className={filter === 'qualified' ? 'active' : ''}><span>Qualified</span><strong>{count('qualified')}</strong></button>
      </div>
      <div className="admin-workspace">
        <section className="admin-inbox" aria-label="Enquiries">
          <div className="admin-inbox-head"><h2>Inbox <span>{visible.length}</span></h2><button onClick={() => void load()} aria-label="Refresh enquiries">↻</button></div>
          <div className="admin-filters"><input aria-label="Search enquiries" placeholder="Search name, company, sector…" value={query} onChange={(event) => setQuery(event.target.value)} /><select aria-label="Filter by status" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All statuses</option><option value="unread">Unread</option>{statuses.map((status) => <option key={status} value={status}>{status[0].toUpperCase() + status.slice(1)}</option>)}</select></div>
          {loading ? <p className="admin-empty">Loading enquiries…</p> : visible.length === 0 ? <p className="admin-empty">No enquiries match this view.</p> : <div className="admin-lead-list">{visible.map((lead) => <button key={lead.id} className={`admin-lead ${selectedId === lead.id ? 'selected' : ''}`} onClick={() => select(lead)}><span className="admin-lead-top"><strong>{!lead.read && <i aria-label="Unread" />} {lead.name}</strong><time>{dateLabel(lead.createdAt)}</time></span><span className="admin-lead-company">{lead.company} · {lead.sector}</span><span className="admin-lead-bottom"><small>{lead.message}</small><em className={`admin-status ${lead.status}`}>{lead.status}</em></span></button>)}</div>}
        </section>
        <section className="admin-detail" aria-label="Enquiry detail">
          {selected ? <><div className="admin-detail-head"><p className="admin-kicker">ENQUIRY / {selected.id.slice(0, 8).toUpperCase()}</p><time>{dateLabel(selected.createdAt)}</time></div><h2>{selected.name}</h2><p className="admin-detail-sector">{selected.sector}</p><div className="admin-detail-grid"><div><span>Company</span><strong>{selected.company}</strong></div><div><span>Position</span><strong>{selected.position}</strong></div><div><span>Email</span><a href={`mailto:${selected.email}`}>{selected.email} ↗</a></div><div><span>Phone</span><a href={`tel:${selected.phone}`}>{selected.phone} ↗</a></div></div><div className="admin-message"><span>Message</span><p>{selected.message}</p></div><div className="admin-manage"><label>Status<select value={draftStatus} onChange={(event) => setDraftStatus(event.target.value as LeadStatus)}>{statuses.map((status) => <option key={status} value={status}>{status[0].toUpperCase() + status.slice(1)}</option>)}</select></label><label>Private note<textarea value={draftNote} onChange={(event) => setDraftNote(event.target.value)} placeholder="Add context for your team…" maxLength={3000} rows={4} /></label><div className="admin-manage-actions"><button onClick={() => void save(selected, { status: draftStatus, note: draftNote, read: selected.read })} disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button><a href={`mailto:${selected.email}?subject=${encodeURIComponent('Your EITEX 2027 enquiry')}`}>Reply by email ↗</a></div></div></> : <div className="admin-detail-placeholder"><span>✳</span><h2>Select an enquiry</h2><p>Choose a conversation from the inbox to see its details and update its progress.</p></div>}
        </section>
      </div>
      {error && <p className="admin-error admin-page-error" role="alert">{error}</p>}
    </div>
  </main>;
}
