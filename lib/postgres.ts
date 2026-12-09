import { neon } from '@neondatabase/serverless';

let client: ReturnType<typeof neon> | undefined;
let schemaReady: Promise<void> | undefined;

export async function getPostgres() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    if (process.env.VERCEL) throw new Error('DATABASE_URL is required on Vercel. Connect a Postgres database before accepting enquiries.');
    return null;
  }

  const sql = client ??= neon(url);
  schemaReady ??= (async () => {
    await sql`
      CREATE TABLE IF NOT EXISTS eitex_leads (
        id text PRIMARY KEY,
        created_at text NOT NULL,
        name text NOT NULL,
        company text NOT NULL,
        position text NOT NULL,
        phone text NOT NULL,
        email text NOT NULL,
        sector text NOT NULL,
        message text NOT NULL,
        status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'closed')),
        private_note text NOT NULL DEFAULT '',
        is_read boolean NOT NULL DEFAULT false
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS eitex_rate_limits (
        bucket_key text PRIMARY KEY,
        attempts integer NOT NULL,
        expires_at timestamptz NOT NULL
      )
    `;
  })().catch((error) => {
    schemaReady = undefined;
    throw error;
  });
  await schemaReady;
  return sql;
}
