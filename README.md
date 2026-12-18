# FixYourPrinting: Printer Support Website

A brand-neutral printer technical support website built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons. It has one small backend endpoint for support request submissions.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Without `DATABASE_URL`, submissions are saved to `./data/support-requests.db` (SQLite via Node's built-in `node:sqlite`, Node 22.5+).

## Environment variables

See `.env.example`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes in production | PostgreSQL connection string (Neon, Supabase, Vercel Postgres, etc.) |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public URL used for canonical links, sitemap and Open Graph |
| `ALLOW_LOCAL_SQLITE` | No | `true` lets `next start` use the SQLite fallback locally. Never on serverless hosts. |
| `NEXT_PUBLIC_SUPPORT_PHONE` | For phone support | Verified toll-free support number, e.g. `1-800-555-0123` or `+18005550123`. Shown as written in the header, footer, contact page, and used for tap-to-call. Empty = no phone number or call option anywhere. |

`NEXT_PUBLIC_` values are inlined at build time, so redeploy after changing them.

## Live chat (Text.com)

The site loads the official Text (text.com) LiveChat widget on every page from `src/components/TextLiveChat.tsx`, rendered once in the root layout with `next/script` (`afterInteractive`). The organization ID is a public identifier and is part of the snippet, so no environment variables or API credentials are needed. AI and human-agent behaviour, appearance and trusted domains are configured in the Text dashboard.

The `support_requests` table is created automatically on first submission. `db/schema.sql` contains the same schema if you prefer to create it yourself.

## Backend

`POST /api/support-requests` (JSON)

Fields: `full_name`, `email`, `phone`, `printer_type`, `printer_model` (optional), `issue_type`, `issue_description`.
Stored with `id` (UUID), `created_at` and `status` (`"New"`).

- `201` `{ ok: true, id, status, message }`
- `400` `{ ok: false, message, errors? }` (validation errors per field)
- `413`, `415`, `429`, `503` (storage not configured), `500`

Protection: server-side validation and sanitisation (shared rules in `src/lib/validation.ts`), parameterised queries, honeypot field, minimum fill time, per-IP rate limit (5 per 10 min, best-effort per server instance), body size limit. Submitted data is never logged.

## Replacing placeholder contact details

Edit `src/lib/site.ts`:

- Phone: set `NEXT_PUBLIC_SUPPORT_PHONE` (see above). `phoneDisplay`, `phoneDial` and `phoneIsPlaceholder` are derived from it.
- `email`: support email
- `contactIsPlaceholder`: set to `false` to remove the email "placeholder" labels

## Structure

```
src/app/                 page, layout, privacy, terms, sitemap, robots, OG image, API route
src/components/sections/ Navbar, Hero, Services, Issues, PrinterTypes, HowItWorks, About, WhyChoose, Faq, Contact, Footer
src/components/support/  Support popup provider + form modal
src/components/TextLiveChat.tsx  Text.com LiveChat widget loader
src/components/illustrations/  Original unbranded SVG artwork
src/lib/                 site config, content, validation, database
```
