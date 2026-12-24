# AIVized AI Assistant — Vercel deployment

A self-contained Next.js 15 (App Router) project that hosts everything needed
for the AIVized AI Assistant on Vercel:

- `/` — branded live landing page with the chat widget, sample questions, and a
  generated embed snippet for this deployment;
- `/aivized-chatbot.js` and `/assets/*` — the embeddable widget and brand images
  (served with CORS headers so aivized.com can load them);
- `POST /api/book` — Resend booking email + tentative `.ics` attachment;
- `POST /api/chat` — optional OpenAI-compatible LLM answers grounded in
  `knowledge-base.json`.

The widget still works with no environment variables (local answer engine,
booking saved in the browser with an email link and `.ics` download). Add the
variables below to switch on live delivery.

## Deploy with the Vercel CLI

Run these from **this folder** (`aivized-chatbot/vercel-app`):

```bash
vercel login          # once per machine
vercel                # preview deployment → gives a *.vercel.app URL
vercel --prod         # production deployment
```

Or import this folder as the project root in the Vercel dashboard.

Vercel only uploads this folder. `scripts/prepare-assets.mjs` runs automatically
before `dev` and `build`: when the parent `aivized-chatbot` folder is present it
re-syncs the widget, logo assets, and KB; when it is not (a remote build from
Git), the copies already bundled in `public/` and `knowledge-base.json` are used.
Keep those bundled copies up to date by running `npm run prepare:assets` locally
before committing.

## Environment variables

Set these in **Vercel → Project → Settings → Environment Variables** (or with
`vercel env add`), then redeploy. No secret ever goes into client-side code.

| Variable | Needed for | Value |
| --- | --- | --- |
| `RESEND_API_KEY` | Live booking emails | From [resend.com](https://resend.com) |
| `BOOKING_TO_EMAIL` | Live booking emails | `info@aivized.com` (comma-separated allowed) |
| `BOOKING_FROM_EMAIL` | Live booking emails | Verified sender, e.g. `AIVized Website <bookings@aivized.com>` |
| `ALLOWED_ORIGINS` | Embedding on aivized.com | `https://www.aivized.com,https://aivized.com` |
| `OPENAI_API_KEY` | Optional LLM answers | Server-side key |
| `OPENAI_MODEL` | Optional | Defaults to `gpt-4o-mini` |
| `OPENAI_BASE_URL` | Optional | Defaults to `https://api.openai.com/v1` |

Notes:

- **Same-origin requests** (the landing page on this deployment calling its own
  `/api/...`) are always allowed. `ALLOWED_ORIGINS` is only needed when
  **aivized.com** loads the widget from this deployment and calls its APIs
  cross-origin.
- The landing page only passes `bookingEndpoint: "/api/book"` to the widget when
  all three `RESEND_API_KEY`, `BOOKING_TO_EMAIL`, and `BOOKING_FROM_EMAIL` are
  present, and only passes `apiEndpoint: "/api/chat"` when `OPENAI_API_KEY` is
  present. Until then it runs in demo mode (local answers, browser-saved booking
  request with email/.ics fallback).
- Resend requires the sending domain to be verified (SPF/DKIM/DMARC).
- Rate limits in the API routes are per-instance in memory (best effort). For
  real traffic, use a shared store and add bot protection.

## Local check

```bash
npm install
npm run build
npm start              # http://localhost:3000
```

`npm run prepare:assets` runs automatically before `dev`/`build`.
