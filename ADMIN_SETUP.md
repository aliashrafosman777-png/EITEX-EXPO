# Admin access and enquiries

The admin dashboard is at `/admin/`. Set `EITEX_ADMIN_EMAIL`, `EITEX_ADMIN_PASSWORD` (at least 16 characters), and `EITEX_SESSION_SECRET` (at least 32 random characters). Example placeholders and `.local` email addresses do not enable admin access.

On Vercel, connect a persistent Postgres database and set `DATABASE_URL`. The contact form, admin inbox, status updates, CSV export, and rate limits use this database. Tables are created on first use. The local development fallback writes to `data/eitex-leads.jsonl`, which is ignored by Git and cannot be used as durable Vercel storage.

To test locally, run `npm run build` and `npm run start`, then submit a test enquiry through `/contact/`, sign in at `/admin/`, and check the inbox and CSV export. For deployment steps, see [README.md](README.md).
