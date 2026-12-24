# AIVized AI Assistant

A production-ready, embeddable chatbot for **aivized.com**. It:

- answers visitor questions about AIVized's services, process, pricing approach,
  timelines, ownership, policies, industries, and FAQs from a built-in knowledge
  base compiled from the live site;
- books **free consultation** appointments through a guided conversation, with
  calendar invite download and email fallback;
- ships as **one dependency-free JavaScript file** with Shadow DOM CSS isolation,
  AIVized branding, mobile layout, and keyboard/screen-reader support;
- works with **zero backend**, and can optionally call an LLM endpoint for
  free-text answers and a booking endpoint for real email delivery.

The knowledge base covers all seven services listed on the live site:
**AI Systems, Automations, SEO & GEO, Digital Marketing, Web Development,
Desktop Software Development, and UGC AI Videos**.

---

## 1. See it now (preview)

Open **`aivized-chatbot/index.html`** in any modern browser (double-click it).
It is a branded demo page that loads the widget, auto-opens the chat, and
includes sample-question buttons that drive it through its public API.

No build step or server is required for the preview. The chat opens on the right
on desktop and full-screen on mobile. Try:

1. **"What services do you offer?"** → services overview card with all 7 services.
2. **"How much does an AI chatbot cost?"** → pricing approach (no invented prices).
3. **"Book a free consultation"** → guided booking flow (service → name → email →
   company → date → time + time zone → notes → confirm).
4. On the confirmation card: **Send by email** opens a pre-filled email to
   `info@aivized.com`, and **Add to calendar (.ics)** downloads a tentative
   30-minute invite.

> In the preview, no endpoints are configured, so answers come from the local
> engine and booking requests are saved in the browser with the email/.ics
> fallback. See §4 to turn on real booking delivery and optional LLM answers.

To serve over HTTP instead of `file://`:

```bash
cd aivized-chatbot
npx serve .        # or: python -m http.server 8080
```

---

## 2. Files

```
aivized-chatbot/
├─ index.html                  Branded live preview page (open this)
├─ aivized-chatbot.js          The entire widget: KB + local engine + UI + booking
├─ knowledge-base.json         Clean, human-readable KB export (7 services, 23 FAQs…)
├─ assets/
│  ├─ aivized-logo.png         Full AIVized logo (from the live site)
│  └─ aivized-icon.png         Cropped chat-bubble icon for launcher/header
├─ backend-example/            Optional Next.js App Router endpoints
│  ├─ app/api/chat/route.js    POST /api/chat — grounded LLM answers
│  ├─ app/api/book/route.js    POST /api/book — Resend email + .ics attachment
│  ├─ knowledge-base.json      Copy used by the routes
│  ├─ .env.example
│  └─ README.md
├─ vercel-app/                 Ready-to-deploy Next.js 15 site + APIs for Vercel
│  ├─ app/page.jsx             Landing page, widget config, live embed snippet
│  ├─ app/api/{chat,book}/     Same route handlers as backend-example
│  ├─ public/                  Bundled widget + assets (synced by prebuild)
│  ├─ scripts/prepare-assets.mjs
│  ├─ next.config.mjs          CORS + cache headers for /aivized-chatbot.js
│  ├─ package.json             next, react, react-dom (lockfile included)
│  └─ README.md                Deploy steps + environment variables
├─ tests/
│  ├─ engine.test.js           Engine, KB sync, date/time, ICS tests
│  └─ backend-routes.test.js   Route validation/CORS/email tests (mocked network)
├─ package.json                `npm test` only; no dependencies
└─ README.md
```

---

## 3. Embed on aivized.com

Copy these files to your site so they are publicly reachable:

```
public/aivized-chatbot.js
public/assets/aivized-icon.png       (optional but recommended for branding)
```

Then add this before `</body>` on every page where the assistant should appear.

### Plain HTML / any framework

```html
<script>
  window.AIVizedChatConfig = {
    logoUrl: "/assets/aivized-icon.png",
    bookingEndpoint: "/api/book",   // optional — see §4
    apiEndpoint: "/api/chat"        // optional — see §5
  };
</script>
<script src="/aivized-chatbot.js" defer></script>
```

### Next.js App Router (aivized.com is Next.js)

In `app/layout.tsx`:

```tsx
import Script from "next/script";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script id="aivized-chat-config" strategy="afterInteractive">
          {`window.AIVizedChatConfig = {
            logoUrl: "/assets/aivized-icon.png",
            bookingEndpoint: "/api/book",
            apiEndpoint: "/api/chat"
          };`}
        </Script>
        <Script src="/aivized-chatbot.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
```

The script injects its own DOM (`#aivized-chat-root`), loads the Fraunces and
Manrope font stylesheet, and auto-initializes when the DOM is ready. Nothing
else is required. The launcher sits at the bottom-right; a teaser bubble appears
after 4.5 seconds until dismissed or the chat is opened.

`index.html` in this folder is a standalone demo page, **not** the live AIVized
homepage. Do not replace the live homepage with it.

---

## 4. Booking: how it works

The booking flow is always handled client-side in `aivized-chatbot.js`; the
optional LLM endpoint is never allowed to create or confirm bookings.

1. Visitor triggers booking via any "Book…" chip/button, the header **Book a
   call** button, `AIVizedChat.startBooking()`, or by asking to book a call.
2. Steps: **service → name → email → company (optional/Skip) → preferred
   weekday date → time with time zone → notes (optional/Skip) → review → confirm**.
   A **Cancel booking** chip is shown at every step, and typing `cancel`,
   `stop`, `cancel booking`, etc. works too. If a visitor types a greeting or a
   question while the widget is waiting for a service, name, email, date, or
   time, the unfinished request is dropped (nothing saved) and the message is
   answered normally instead of repeating a validation error.
3. Validation: name ≥ 2 letters; email pattern; weekday date from tomorrow up to
   90 days ahead; time **on the hour between 09:00 and 18:00** in the visitor's
   chosen time zone (Gulf Standard Time by default); common time-zone
   abbreviations (GST, IST, PKT, GMT, CET, ET, CT, PT, UTC), explicit offsets
   such as `UTC+5`, `UTC-5`, `GMT+4`, or `UTC+5:30`, and explicit IANA zones
   such as `Europe/Paris`. The widget enforces the same hourly 09:00–18:00 slot
   rule as `SLOTS` in `backend-example/app/api/book/route.js`, so it never
   accepts a time the included backend would reject.
4. On confirm, the widget builds a payload and POSTs JSON to
   `bookingEndpoint` if configured.

### `bookingEndpoint` contract

Request (`Content-Type: application/json`):

```json
{
  "reference": "AIV-AB12CD",
  "name": "Ayesha Khan",
  "email": "ayesha@example.com",
  "company": "Acme Clinic",
  "service": "AI Systems",
  "serviceId": "ai-systems",
  "date": "2027-01-15",
  "dateDisplay": "Friday, 15 January 2027",
  "time": "14:00",
  "timeLabel": "2:00 PM GST",
  "timeZone": "Asia/Dubai",
  "timeZoneDesc": "Gulf Standard Time, UTC+4",
  "notes": "Interested in a support chatbot.",
  "source": "aivized-website-chatbot",
  "pageUrl": "https://www.aivized.com/",
  "submittedAt": "2026-12-24T10:00:00.000Z",
  "sessionId": "…"
}
```

Expected response: HTTP 2xx with a **JSON object**. A body of
`{ "ok": true, ... }` (or any JSON object without `ok:false` / `success:false`)
is treated as sent. A non-JSON 2xx response (for example a hosting provider's
HTML fallback page) is treated as an error, so the visitor is never told a
request was sent when it wasn't. For errors return a non-2xx status with
`{ "ok": false, "error": "message" }`; the message is shown briefly in the
failure confirmation.

| Endpoint state | What the visitor sees |
| --- | --- |
| `bookingEndpoint` returns 2xx JSON | "Booking request sent" card with reference, summary, **Send by email** (still available), **Add to calendar (.ics)**. `result.status === "sent"`. |
| `bookingEndpoint` missing | "Consultation request ready" card, saved in this browser. **Send by email** opens a pre-filled email to `notificationEmail` (`info@aivized.com`). `result.status === "not_configured"`. |
| `bookingEndpoint` errors, returns non-JSON, or times out (15 s) | "Couldn't send automatically" card with the error, saved locally, **Send by email** and `.ics` fallback. `result.status === "error"`. |

In every case:

- the request is stored in `localStorage` (`aivized_chat_bookings_v1`, last 15)
  and retrievable with `AIVizedChat.getBooking(reference)`;
- **Add to calendar (.ics)** generates a UTC-converted, 30-minute,
  `STATUS:TENTATIVE` invite marked as a *requested* consultation — it is not a
  confirmed booking;
- the wording only promises that the team will confirm by email, usually within
  one business day (AIVized's stated reply time);
- if `bookingUrl` is set (for example a Calendly/Cal.com link), an **Open booking
  calendar** button also appears on the confirmation card.

**A completed request is a request, not a confirmed appointment.** AIVized
confirms by email. To actually deliver requests, deploy
`backend-example/app/api/book/route.js` (Resend) or implement the same contract
in your own form backend / CRM.

### Wiring the included backend

See [`backend-example/README.md`](backend-example/README.md). In short:

1. Copy `backend-example/app/api/book/route.js` into your Next.js `app/api/book/`.
2. Copy `backend-example/knowledge-base.json` to your project root.
3. Set `RESEND_API_KEY`, `BOOKING_TO_EMAIL=info@aivized.com`,
   `BOOKING_FROM_EMAIL=AIVized Website <bookings@your-verified-domain.com>`,
   and `ALLOWED_ORIGINS=https://www.aivized.com,https://aivized.com`.
4. Set `bookingEndpoint: "/api/book"` in `window.AIVizedChatConfig`.

---

## 5. Answers: local engine + optional LLM

### Built-in local mode (default, zero cost)

`aivized-chatbot.js` contains a retrieval/intent engine and the full knowledge
base. It handles:

- greetings, thanks, goodbyes;
- service overview card and per-service cards (description, features, outcome,
  link to the live service page, booking button, related pages for Automations);
- pricing approach, chatbot pricing, timelines;
- FAQs: which service to start with, SMB vs large, ownership, ongoing support,
  existing website/tools, SEO vs GEO, UAE service area, outside-UAE enquiries,
  founder/about, process, why AIVized, contact details, WhatsApp/Instagram bots,
  refund policy, privacy, case studies, measuring success, mobile apps, free
  consultation, retainers/one-off projects;
- industry questions (7 industries) and city mentions (8 UAE cities);
- booking intent with service detection;
- an honest fallback that directs unresolved questions to `info@aivized.com`
  rather than guessing.

Matching is regex + weighted keyword scoring in `createEngine(KB)` — pure
JavaScript, no DOM, fully testable in Node. Responses render through safe DOM
builders (no `innerHTML` for bot text), supporting only `**bold**`, line breaks,
and `[label](https://…)` links.

### Optional `apiEndpoint` (LLM answers)

When `apiEndpoint` is set, the widget POSTs free-text questions to it. Service
cards, service overview responses, and the entire booking flow stay local.

Request body:

```json
{
  "message": "Do you work with clinics in Sharjah?",
  "sessionId": "…",
  "history": [{ "role": "user", "content": "…" }, { "role": "assistant", "content": "…" }],
  "pageUrl": "https://www.aivized.com/"
}
```

Expected response: `{ "ok": true, "answer": "…", "quickReplies": ["…"] }`
(`reply`/`text` also accepted; `suggestions` accepted for quick replies). If the
request fails, returns non-2xx, times out (20 s), or returns malformed data, the
widget silently falls back to the local answer for that question. Quick replies
from the API are sanitized and always include a **Book a free consultation** chip.

The included `backend-example/app/api/chat/route.js` builds a system prompt from
`knowledge-base.json`, calls any OpenAI-compatible `/chat/completions` endpoint,
adds rules against inventing prices/results, and returns the shape above. See
[`backend-example/README.md`](backend-example/README.md).

---

## 6. Configuration reference

Set `window.AIVizedChatConfig` **before** loading the script, or call
`AIVizedChat.configure({...})` at any time.

| Key | Default | Purpose |
| --- | --- | --- |
| `brandName` | `"AIVized"` | Brand name in the teaser title. |
| `assistantName` | `"AIVized AI Assistant"` | Header title and dialog label. |
| `contactUrl` | `"https://www.aivized.com/contact"` | Footer "Contact the team" link. |
| `notificationEmail` | `"info@aivized.com"` | Recipient for the fallback **Send by email** link. |
| `logoUrl` | `""` | Icon shown in launcher/header/bot avatar. Empty = chat glyph + "A". Use `/assets/aivized-icon.png`. |
| `primaryColor` | `"#BC542F"` | AIVized terracotta used for buttons, accents, user bubbles. |
| `accentColor` | `"#2F6B4F"` | Deep green for success/confirmation accents. |
| `bookingEndpoint` | `""` | URL that receives booking POSTs (§4). |
| `bookingUrl` | `""` | Optional external scheduler link shown on the confirmation card. |
| `apiEndpoint` | `""` | Optional LLM chat endpoint (§5). |
| `autoOpen` | `false` | Open the chat automatically after `openDelayMs`. Demo page sets `true`. |
| `openDelayMs` | `550` | Delay before auto-open. |
| `teaser` | `true` | Show the invitation bubble if the chat is not opened. |
| `teaserDelayMs` | `4500` | Delay before the teaser appears. |
| `teaserText` | `"Need help choosing a service? Book a free consultation."` | Teaser body copy. |
| `showFooter` | `true` | Show/hide the small footer line. |
| `bookLabel` | `"Book a call"` | Header booking button label. |
| `persistSession` | `true` | Store the anonymous session ID in `localStorage`. `false` = per-page-load ID. |
| `zIndex` | `2147483000` | Host layer z-index. |
| `welcome` | AIVized welcome message | First bot message (supports `**bold**`). |
| `onOpen` | `null` | Callback when the chat opens. |
| `onBooking` | `null` | `function(payload, result)` after submission. `result.status` is `"sent"`, `"not_configured"`, or `"error"`. |

Local storage keys (non-sensitive): `aivized_chat_session`,
`aivized_chat_teaser_seen`, `aivized_chat_bookings_v1`.

---

## 7. Public API

```js
window.AIVizedChat.open();                  // open the chat
window.AIVizedChat.close();                 // close it
window.AIVizedChat.toggle();
window.AIVizedChat.isOpen();                // boolean
await window.AIVizedChat.ask("How much does it cost?");      // opens chat, sends question
await window.AIVizedChat.startBooking("ai-systems");         // or service name, or null
await window.AIVizedChat.reset();           // clear conversation and restart welcome
window.AIVizedChat.configure({ teaser: false });
window.AIVizedChat.getState();              // { isOpen, busy, flowActive, flowStep, quickReplies, sessionId, lastBooking, services, ... }
window.AIVizedChat.getBooking("AIV-AB12CD"); // stored booking payload
window.AIVizedChat.getLastBooking();        // { payload, result } or null
```

Events are attached per mount, `Escape` closes the chat and returns focus to the
launcher, the dialog uses `role="dialog"` / `aria-live` message log, and
`prefers-reduced-motion` is respected. On screens ≤ 860 px the panel becomes a
full-screen sheet.

---

## 8. Updating the knowledge base

The knowledge base lives in **two places by design**:

1. `KB` near the top of `aivized-chatbot.js` — used by the local engine and
   service cards at runtime.
2. `knowledge-base.json` — human-readable export and the source for the backend
   example's system prompt.

To edit facts:

1. Change `KB` in `aivized-chatbot.js` (services array, `faqs`, `pricing`, etc.).
   Each FAQ can have a `re` array of regular expressions for intent matching.
2. Regenerate `knowledge-base.json` from `KB` (Node one-liner or script), and
   copy it to `backend-example/knowledge-base.json` for the backend example.
3. Run `npm test` — the suite checks that all seven services exist, the JSON
   matches the embedded KB, pricing answers contain no invented amounts, the
   backend copy matches, and more.

**About the 7th service:** AIVized's live site currently lists **UGC AI Videos**
alongside the six services originally requested. It is included as service 07.
To remove it, delete its object from `KB.services` (and update the "seven"
wording in FAQs/messages), regenerate both JSON files, and update the demo
page copy that mentions seven services. The engine, booking dropdown, and
services card all derive from `KB.services` and need no code changes.

**Facts policy:** all content was compiled from public pages on
`https://www.aivized.com` (home, services, about, contact, industries, case
studies, policies). Nothing was invented: no prices, metrics, client names, or
guarantees. AIVized does not publish fixed prices; answers say pricing depends on
scope and a written quote follows discovery. The `faqs` list includes two
alias/hidden entries (`timeline-and-pricing`, `chatbot-cost`) used as answer
templates; they are included in `knowledge-base.json` with `alias: true` and
empty triggers.

Re-verify facts against the live site before launch and whenever the offering
changes.

---

## 9. Tests

Requires Node 18+ (built and tested on Node 24; the routes need global `fetch` /
`Response`).

```bash
cd aivized-chatbot
npm test
# or: node --test tests/engine.test.js tests/backend-routes.test.js
```

Coverage highlights:

- all 7 services, service-card routing, services overview, pricing without
  fabricated amounts, timelines, policies, founder/contact, industries, cities,
  booking intent + service detection, honest fallback, mobile-app non-promise;
- date parser (ISO, day-first, named months, weekdays, trailing `?`, invalid
  dates), time parser (12/24-hour, time zones, explicit UTC/GMT offsets, IANA
  names), and the booking slot policy (hourly 09:00–18:00; weekdays from
  tomorrow within 90 days);
- `.ics` generation with UTC conversion for Dubai, New York, London summer time,
  and fixed UTC offsets;
- demo page references and asset existence;
- backend chat route: CORS, missing key, upstream request shape, system-prompt
  rules, history filtering, provider failure;
- backend booking route: CORS, validation, Resend payload, HTML escaping,
  service resolution from KB, ICS attachment, weekend rejection, failure path.

Browser preview was also exercised end-to-end: services card, booking flow with
slot rejection (10:30, 7:00 PM) and UTC-offset input, question/greeting typed
mid-booking (flow exits and answers normally), "no thanks" at optional steps
(skips, doesn't cancel), **Cancel booking** chip, confirmation, email/.ics
buttons, mocked `/api/book` JSON success and non-JSON 2xx fallback, console
clean.

---

## 10. Deploy on Vercel

`vercel-app/` is a self-contained Next.js 15 project that deploys the landing
page, widget files, and both API routes together. Deploy it from that folder:

```bash
cd aivized-chatbot/vercel-app
vercel login
vercel              # preview URL
vercel --prod       # production URL
```

No Vercel configuration is needed beyond environment variables. In **Vercel →
Project → Settings → Environment Variables**, set:

- `RESEND_API_KEY`, `BOOKING_TO_EMAIL`, `BOOKING_FROM_EMAIL` — enables live
  booking emails through `/api/book` (the page then passes `bookingEndpoint`);
- `ALLOWED_ORIGINS=https://www.aivized.com,https://aivized.com` — required if
  aivized.com embeds the widget from this deployment and calls `/api/*`
  cross-origin (same-origin calls on the `.vercel.app` page work without it);
- `OPENAI_API_KEY` (plus optional `OPENAI_MODEL`, `OPENAI_BASE_URL`) — enables
  LLM answers through `/api/chat`.

Without those variables the deployed site still runs in demo mode: local
answers, and booking requests saved in the browser with the `mailto:` link and
tentative `.ics` download. On the deployment page, the **embed code** box is
generated with that deployment's real origins. Details and caveats are in
`vercel-app/README.md`.

---

## 11. Go-live checklist

- [ ] Deploy `aivized-chatbot.js`, `assets/aivized-icon.png` (and optionally the
      full logo/favicon assets) to the live site.
- [ ] Add the embed snippet to the site layout (§3).
- [ ] Deploy `/api/book` (and `/api/chat` if desired) with environment variables
      set (§4, §5, `backend-example/README.md`).
- [ ] Verify the sending domain in Resend (SPF/DKIM/DMARC) and send a test
      booking to `info@aivized.com`; confirm reply-to, content, and `.ics`.
- [ ] Add the production origins to `ALLOWED_ORIGINS`; never use `"*"` in
      production.
- [ ] Replace the in-memory rate limiters with a shared store and add bot
      protection if booking spam appears.
- [ ] Re-check knowledge-base facts, pricing wording, services (6 vs 7), and
      policies against the live site; regenerate JSON copies.
- [ ] Decide whether `apiEndpoint` is needed; test both LLM mode and local
      fallback (e.g. by temporarily removing the key).
- [ ] Check the mobile full-screen panel, keyboard navigation, `prefers-reduced-motion`,
      and a real booking end-to-end on the production domain.
- [ ] Keep API keys only in server environment variables — never in
      `window.AIVizedChatConfig` or the widget script.

---

## 12. Status & limitations

- **Not yet on aivized.com:** `index.html` and `vercel-app/` are complete, tested
  deliverables, but the live aivized.com homepage has not been changed — that
  requires access to AIVized's codebase/hosting. A Vercel deployment hosts the
  assistant on its own `.vercel.app` URL and can be embedded on aivized.com with
  the generated snippet.
- **Booking delivery** requires deploying the backend example (or your own
  endpoint). Without it, requests are saved locally with an email link and
  downloadable `.ics`; no email is sent automatically by the widget itself.
- **LLM answers** require an API key on the backend; the local engine is the
  default and fallback.
- **Appointment times** are requests; confirmation is manual/by email from the
  AIVized team. The `.ics` is explicitly tentative. There is no live calendar
  availability check in this version.
- **Slot rule is an example assumption:** the widget and backend example both
  enforce weekday, hourly slots between 09:00 and 18:00 in the visitor's stated
  time zone (the widget accepts dates from tomorrow up to 90 days ahead). Confirm
  AIVized's real call availability, and if you change the window, update both
  `validateBookingTime` / `SLOT_*` in `aivized-chatbot.js` and `SLOTS` in
  `backend-example/app/api/book/route.js`.
- **Rate limiting** in the backend example is per-instance in-memory (best
  effort). For serious traffic, add a shared limiter and Turnstile/hCaptcha.
- **No native mobile app development** is promised; the KB explicitly says it is
  not listed as a service.
- **Legal/account specifics:** ownership, refund, privacy, and service claims
  are summarised from the public policies as of the build date; confirm with
  AIVized before relying on them in production.
