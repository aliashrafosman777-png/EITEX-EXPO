# EITEX 2027 website

Next.js 16 App Router site for the Egypt International Travel & Tourism Expo. The public site supports English and Arabic. The contact form writes enquiries to persistent Postgres on Vercel, and the admin dashboard at `/admin` manages them.

## Local development

1. Run `npm ci` from this directory.
2. Copy `.env.example` to `.env.local`. Leave `DATABASE_URL` empty to use the local file store. Set the three `EITEX_ADMIN_*` variables to enable the admin dashboard.
3. Run `npm run dev` and open `http://localhost:3000`.

Commands: `npm run typecheck`, `npm run lint`, `npm run build`, and `npm run start`.

Local enquiries are saved to `data/eitex-leads.jsonl`. This file and `.env.local` are ignored by Git. Back up or migrate any real local enquiries before switching to Postgres; the two stores are separate.

## GitHub and Vercel

1. Push **this directory** as the GitHub repository. The Git root is the directory containing this README and `package.json`.
2. Import the repository into Vercel with the **Next.js** framework preset and root directory `./`. Keep the default install and build commands. This is a server-rendered app with API routes, so do not configure it as a static export.
3. Connect a Postgres database, such as the [Neon integration in Vercel Marketplace](https://vercel.com/docs/marketplace-storage). Confirm that `DATABASE_URL` is present in the Vercel project for **Production**. If using preview deployments, give Preview its own database or branch.
4. Set `EITEX_ADMIN_EMAIL`, `EITEX_ADMIN_PASSWORD` (at least 16 characters), and `EITEX_SESSION_SECRET` (at least 32 random characters) in Vercel project environment variables. Use different values for Preview and Production. Do not commit the values.
5. Deploy, then submit a test enquiry on `/contact/`. Sign in at `/admin/`, confirm the enquiry appears, update its status, and export the CSV. Remove the test enquiry from the database if you do not want it retained.

The database tables are created automatically on first form or admin request. If `DATABASE_URL` is missing on Vercel, enquiry and admin requests fail instead of writing to temporary function storage. The public pages can still render while the database is being configured.

The current code does not send email notifications; enquiries are available in the admin dashboard. The local file store is for development or a single persistent Node server only.
