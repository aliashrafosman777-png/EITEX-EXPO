import { createHash } from 'node:crypto';
import { getPostgres } from '@/lib/postgres';

const localAttempts = new Map<string, { count: number; expires: number }>();

export async function allowAttempt(scope: string, ip: string, limit: number, windowMs: number) {
  const key = createHash('sha256').update(`${scope}:${ip}`).digest('hex');
  const sql = await getPostgres();
  if (sql) {
    const expiry = new Date(Date.now() + windowMs).toISOString();
    const rows = await sql`
      INSERT INTO eitex_rate_limits (bucket_key, attempts, expires_at)
      VALUES (${key}, 1, ${expiry}::timestamptz)
      ON CONFLICT (bucket_key) DO UPDATE SET
        attempts = CASE WHEN eitex_rate_limits.expires_at <= NOW() THEN 1 ELSE eitex_rate_limits.attempts + 1 END,
        expires_at = CASE WHEN eitex_rate_limits.expires_at <= NOW() THEN EXCLUDED.expires_at ELSE eitex_rate_limits.expires_at END
      RETURNING attempts
    `;
    return Number((rows as unknown as { attempts: number }[])[0]?.attempts) <= limit;
  }

  const now = Date.now();
  const previous = localAttempts.get(key);
  const entry = previous && previous.expires > now
    ? { count: previous.count + 1, expires: previous.expires }
    : { count: 1, expires: now + windowMs };
  localAttempts.set(key, entry);
  return entry.count <= limit;
}
