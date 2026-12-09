'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  useEffect(() => { fetch('/api/admin/session', { cache: 'no-store' }).then((res) => res.json()).then((data) => { if (data.authenticated) router.replace('/admin/dashboard'); }).catch(() => undefined); }, [router]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true); setError('');
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const response = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || 'Could not sign in.');
      router.replace('/admin/dashboard');
    } catch (err) { setError(err instanceof Error ? err.message : 'Could not sign in.'); setPending(false); }
  }
  return <main className="admin-shell admin-login-page">
    <div className="admin-login-card">
      <Image src="/assets/eitex-logo-transparent-trimmed.png" alt="EITEX Expo" width={200} height={114} className="admin-login-logo" />
      <p className="admin-kicker">EITEX 2027 / PRIVATE ACCESS</p>
      <h1>Welcome back.</h1>
      <p className="admin-muted">Sign in to manage exhibition enquiries.</p>
      <form onSubmit={submit} className="admin-login-form">
        <label>Email address<input name="email" type="email" autoComplete="username" required placeholder="admin@eitex.local" /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required placeholder="Your password" /></label>
        <button type="submit" disabled={pending}>{pending ? 'Signing in…' : 'Sign in'} <span aria-hidden="true">↗</span></button>
        <p className="admin-error" role="alert">{error}</p>
      </form>
      <Link href="/" className="admin-back">← Back to website</Link>
    </div>
  </main>;
}
