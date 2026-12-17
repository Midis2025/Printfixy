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
| `NEXT_PUBLIC_SUPPORT_PHONE` | For phone support | Verified toll-free support number, e.g. `1-800-555-0123` or `+18005550123`. Shown as written in the header, footer, contact page and chatbot, and used for tap-to-call. Empty = demo placeholder on the site and no call option in Fixy. |
| `NEXT_PUBLIC_LIVECHAT_ORGANIZATION_ID` | For live agents | LiveChat organization ID (UUID). Public identifier. |
| `NEXT_PUBLIC_LIVECHAT_CLIENT_ID` | For live agents | Client ID of a LiveChat "Web app (frontend)" application. Public identifier. |
| `NEXT_PUBLIC_LIVECHAT_GROUP_ID` | No | Numeric LiveChat group to route chats to (default `0`). |
| `NEXT_PUBLIC_LIVECHAT_REGION` | No | `dal` (default) or `fra`, matching the LiveChat license data center. |

`NEXT_PUBLIC_` values are inlined at build time, so redeploy after changing them.

## Live agent handoff (LiveChat by Text)

Fixy can hand a conversation to a human agent using the official `@livechat/customer-sdk`. Agents answer in the LiveChat dashboard and their replies appear inside the existing Fixy panel. The default LiveChat widget is never loaded.

- Without the two required variables, Fixy stays an automated-only assistant.
- The SDK is loaded and connected only when a visitor asks for a person (or to restore a live chat after a refresh).
- Fixy collects printer brand, model, operating system and issue, then starts the chat with a context message and customer session fields. Automated answers pause until the chat ends.
- When agents are offline, Fixy offers the existing support request form.
- No LiveChat secret, token or webhook is used. Do not add a Personal Access Token to this project.

LiveChat setup: create a "Web app (frontend, e.g. JavaScript)" app in the [Developer Console](https://platform.text.com/console/), give it the `customers:own` scope, add the site URL (and `http://localhost:3000` for development) to the Redirect URI whitelist, and install the app on your own license. Code: `src/lib/livechat.ts`, `src/lib/live-agent.ts`, `src/components/Chatbot.tsx`.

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
src/components/Chatbot.tsx  Local keyword-based assistant (knowledge base in src/lib/chatbot.ts)
src/components/illustrations/  Original unbranded SVG artwork
src/lib/                 site config, content, validation, database
```
