// app/api/book/route.js — receives consultation requests from the AIVized AI Assistant
// Next.js App Router (Node runtime). Sends a formatted notification email through
// Resend's HTTP API using raw fetch (no SDK) and attaches a tentative .ics invite.
//
// Required env:
//   RESEND_API_KEY=re_...
//   BOOKING_TO_EMAIL=info@aivized.com
//   BOOKING_FROM_EMAIL=AIVized Website <bookings@your-verified-domain.com>
// Optional env:
//   ALLOWED_ORIGINS=https://www.aivized.com,https://aivized.com
//
// If Resend is not configured, the route returns 503 and the widget falls back
// to its local confirmation with a pre-filled email + downloadable .ics invite.

import kb from "../../../knowledge-base.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RATE_LIMIT = { windowMs: 10 * 60_000, max: 8 };
const SLOTS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

// Same-origin browser requests (the landing page on this deployment calling its
// own /api/...) are always allowed. Cross-origin requests need ALLOWED_ORIGINS.
function isSameOrigin(req, origin) {
  if (!origin) return false;
  let originHost;
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }
  const hosts = [req.headers.get("x-forwarded-host"), req.headers.get("host")]
    .filter(Boolean)
    .flatMap((h) => h.split(","))
    .map((h) => h.trim().toLowerCase());
  return hosts.includes(originHost);
}

function getCorsHeaders(req) {
  const origin = req.headers.get("origin");
  if (!origin) return {};
  const allowed = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (isSameOrigin(req, origin) || allowed.includes("*") || allowed.includes(origin)) {
    return {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin"
    };
  }
  return null;
}

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders
    }
  });
}

export async function OPTIONS(req) {
  const cors = getCorsHeaders(req);
  if (!cors) return new Response(null, { status: 403 });
  return new Response(null, { status: 204, headers: cors });
}

function rateLimited(ip) {
  const store = (globalThis.__aivizedBookRateLimit ||= new Map());
  const now = Date.now();
  const entry = store.get(ip);
  if (!entry || now - entry.start > RATE_LIMIT.windowMs) {
    store.set(ip, { start: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT.max;
}

function str(value, max) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function pad2(n) {
  return (n < 10 ? "0" : "") + n;
}

function validTimeZone(tz) {
  if (!tz || typeof tz !== "string") return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

function todayInDubai() {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Dubai",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date());
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    return `${map.year}-${map.month}-${map.day}`;
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function validateBooking(body) {
  const errors = [];

  const name = str(body.name, 80);
  if (name.replace(/[^A-Za-z\u00C0-\u024F' .-]/g, "").length < 2) errors.push("Please provide your name.");

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email) || email.length > 120) errors.push("Please provide a valid email address.");

  const company = str(body.company, 100);
  const notes = typeof body.notes === "string" ? body.notes.replace(/\r\n/g, "\n").trim().slice(0, 500) : "";

  // Resolve the service from the knowledge base (never trust free-text blindly for email subjects).
  const knownServices = kb.services;
  const requestedId = str(body.serviceId, 40);
  let serviceName = "";
  const byId = knownServices.find((s) => s.id === requestedId);
  if (byId) serviceName = byId.name;
  else {
    const requestedName = str(body.service, 60).toLowerCase();
    const byName = knownServices.find((s) => s.name.toLowerCase() === requestedName);
    if (byName) serviceName = byName.name;
    else if (/^not sure yet/i.test(requestedName)) serviceName = "Not sure yet — help me choose";
    else errors.push("Please choose a valid service.");
  }

  const date = typeof body.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.date) ? body.date : "";
  if (!date) {
    errors.push("Please provide a date in YYYY-MM-DD format.");
  } else {
    const [y, m, d] = date.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) errors.push("That date is not valid.");
    else if (date < todayInDubai()) errors.push("Please choose today or a future date.");
    else if ([0, 6].includes(dt.getUTCDay())) errors.push("Calls are scheduled Monday to Friday.");
  }

  const time = typeof body.time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(body.time) ? body.time : "";
  if (!time) errors.push("Please provide a time in HH:MM (24-hour) format.");
  else if (!SLOTS.includes(time)) errors.push("Please choose a time between 09:00 and 18:00.");

  const timeZone = typeof body.timeZone === "string" && validTimeZone(body.timeZone) ? body.timeZone : "";
  if (!timeZone) errors.push("Please provide a valid IANA time zone (for example Asia/Dubai).");

  const timeLabel = str(body.timeLabel, 40);
  const timeZoneDesc = str(body.timeZoneDesc, 80);
  const reference =
    typeof body.reference === "string" && /^AIV-[A-Z0-9-]{4,16}$/i.test(body.reference)
      ? body.reference.toUpperCase()
      : "AIV-" + Math.random().toString(36).slice(2, 8).toUpperCase();

  return {
    errors,
    value: { reference, name, email, company, notes, serviceName, serviceId: byId ? byId.id : "", date, time, timeZone, timeLabel, timeZoneDesc }
  };
}

function getUtcFromZoned(dateISO, hour, minute, iana) {
  const [y, m, d] = dateISO.split("-").map(Number);
  const guess = new Date(Date.UTC(y, m - 1, d, hour, minute, 0));
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: iana,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
  const map = Object.fromEntries(fmt.formatToParts(guess).map((p) => [p.type, p.value]));
  const asUTC = Date.UTC(+map.year, +map.month - 1, +map.day, +map.hour % 24, +map.minute, 0);
  return new Date(guess.getTime() - (asUTC - guess.getTime()));
}

function icsEscape(value) {
  return String(value ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function icsFold(line) {
  const out = [];
  let rest = line;
  while (rest.length > 74) {
    out.push(rest.slice(0, 74));
    rest = " " + rest.slice(74);
  }
  out.push(rest);
  return out.join("\r\n");
}

function icsStamp(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function buildIcs(b) {
  const [hh, mm] = b.time.split(":").map(Number);
  const start = getUtcFromZoned(b.date, hh, mm, b.timeZone);
  const end = new Date(start.getTime() + 30 * 60_000);
  const label = `${b.timeLabel || b.time}${b.timeZoneDesc ? " (" + b.timeZoneDesc + ")" : ""}`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AIVized//AI Assistant//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${b.reference}@aivized.com`,
    `DTSTAMP:${icsStamp(new Date())}`,
    `DTSTART:${icsStamp(start)}`,
    `DTEND:${icsStamp(end)}`,
    `SUMMARY:${icsEscape("AIVized Consultation (Requested) — " + b.serviceName)}`,
    `DESCRIPTION:${icsEscape(
      `Reference: ${b.reference}\nRequested service: ${b.serviceName}\nVisitor: ${b.name} <${b.email}>\nPreferred time: ${label}\nStatus: Booking request — AIVized will confirm by email.`
    )}`,
    `LOCATION:${icsEscape("Online call — AIVized will share meeting details")}`,
    "STATUS:TENTATIVE",
    "BEGIN:VALARM",
    "TRIGGER:-PT30M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsEscape("AIVized consultation request — " + b.reference)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR"
  ];
  return lines.map(icsFold).join("\r\n");
}

function formatDateLong(dateISO) {
  const [y, m, d] = dateISO.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  });
}

function buildEmail(b) {
  const label = `${b.timeLabel || b.time}${b.timeZoneDesc ? " — " + b.timeZoneDesc : ""}`;
  const dateLong = formatDateLong(b.date);
  const rows = [
    ["Reference", b.reference],
    ["Service", b.serviceName],
    ["Name", b.name],
    ["Email", b.email],
    ["Company", b.company || "—"],
    ["Preferred date", `${dateLong} (${b.date})`],
    ["Preferred time", label],
    ["Time zone", `${b.timeZone}`],
    ["Notes", b.notes || "—"]
  ];

  const text = [
    "New consultation request from the AIVized website assistant.",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Reply directly to this email to confirm the appointment with the visitor.",
    "A tentative calendar invite is attached."
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en"><body style="margin:0;padding:24px;background:#FAF8F3;font-family:Arial,Helvetica,sans-serif;color:#181D25;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background:#fff;border:1px solid #E8E1D7;border-radius:16px;overflow:hidden;">
    <tr><td style="padding:22px 26px;background:#181D25;color:#fff;">
      <div style="font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#F0B49C;font-weight:700;">AIVized · Website Assistant</div>
      <div style="margin-top:6px;font-size:22px;font-weight:700;">New consultation request</div>
    </td></tr>
    <tr><td style="padding:22px 26px;">
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#3B4450;">A visitor requested a <strong>free consultation</strong> through the AI assistant. Reply to this email to confirm the appointment.</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 0;border-bottom:1px solid #EEE8DF;color:#5C6673;width:34%;vertical-align:top;">${escapeHtml(k)}</td><td style="padding:8px 0;border-bottom:1px solid #EEE8DF;font-weight:700;color:#181D25;white-space:pre-wrap;">${escapeHtml(v)}</td></tr>`
          )
          .join("")}
      </table>
      <p style="margin:16px 0 0;font-size:12px;line-height:1.6;color:#5C6673;">Status: <strong>Requested</strong> — not yet confirmed. The visitor was told the team will confirm by email. A tentative <code>.ics</code> invite is attached.</p>
    </td></tr>
  </table>
</body></html>`;

  return { text, html, label, dateLong };
}

export async function POST(req) {
  const cors = getCorsHeaders(req);
  if (!cors) return json({ ok: false, error: "Origin not allowed" }, 403);
  const headers = { ...cors };

  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.BOOKING_TO_EMAIL || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const from = (process.env.BOOKING_FROM_EMAIL || "").trim();
  if (!apiKey || !to.length || !from) {
    return json({ ok: false, error: "Booking email is not configured" }, 503, headers);
  }

  const ip =
    (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, error: "Too many booking requests — please try again later or email info@aivized.com." }, 429, headers);
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON body" }, 400, headers);
  }

  const { errors, value } = validateBooking(body || {});
  if (errors.length) {
    return json({ ok: false, error: errors[0], errors }, 422, headers);
  }

  const { text, html } = buildEmail(value);
  const ics = buildIcs(value);
  const subject = `New consultation request ${value.reference} — ${value.serviceName}`.replace(/[\r\n]+/g, " ");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    const upstream = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: value.email,
        subject,
        text,
        html,
        attachments: [
          {
            filename: `AIVized-Consultation-${value.reference}.ics`,
            content: Buffer.from(ics, "utf8").toString("base64")
          }
        ]
      }),
      signal: controller.signal
    });
    const data = await upstream.json().catch(() => null);
    if (!upstream.ok) {
      console.error("[aivized/book] Resend error", upstream.status, data?.message || data?.error?.message || "unknown");
      return json({ ok: false, error: "We couldn't send your request by email." }, 502, headers);
    }
    return json(
      {
        ok: true,
        reference: value.reference,
        message: "Your consultation request has been sent. The team will confirm by email."
      },
      200,
      headers
    );
  } catch (error) {
    console.error("[aivized/book] request failed", error?.name === "AbortError" ? "timeout" : error?.message || error);
    return json({ ok: false, error: "We couldn't send your request right now." }, 504, headers);
  } finally {
    clearTimeout(timer);
  }
}
