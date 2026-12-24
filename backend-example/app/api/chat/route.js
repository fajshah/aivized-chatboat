// app/api/chat/route.js — optional LLM answers for the AIVized AI Assistant
// Next.js App Router (Node runtime). Uses raw fetch; no SDK dependency.
//
// Required env:
//   OPENAI_API_KEY=sk-...                (or any OpenAI-compatible provider key)
// Optional env:
//   OPENAI_MODEL=gpt-4o-mini
//   OPENAI_BASE_URL=https://api.openai.com/v1
//   ALLOWED_ORIGINS=https://www.aivized.com,https://aivized.com
//
// If the key is missing or the provider fails, the response is a non-2xx JSON
// error and the widget automatically falls back to its built-in knowledge base.

import kb from "../../../knowledge-base.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_MESSAGE_CHARS = 1200;
const MAX_HISTORY_ITEMS = 10;
const RATE_LIMIT = { windowMs: 60_000, max: 14 };

const DEFAULT_QUICK_REPLIES = [
  "What services do you offer?",
  "How much does it cost?",
  "How long does a project take?"
];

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
  const store = (globalThis.__aivizedChatRateLimit ||= new Map());
  const now = Date.now();
  const entry = store.get(ip);
  if (!entry || now - entry.start > RATE_LIMIT.windowMs) {
    store.set(ip, { start: now, count: 1 });
    if (store.size > 5000) {
      for (const [key, value] of store) {
        if (now - value.start > RATE_LIMIT.windowMs) store.delete(key);
      }
    }
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT.max;
}

function buildSystemPrompt() {
  const lines = [];
  lines.push(
    "You are the AIVized AI Assistant on aivized.com. You help visitors understand AIVized's services and guide interested visitors to book a free consultation in the chat."
  );
  lines.push("");
  lines.push("## Brand");
  lines.push(`Name: ${kb.brand.name}`);
  lines.push(`Tagline: ${kb.brand.tagline}`);
  lines.push(`About: ${kb.brand.about}`);
  lines.push(`Who they serve: ${kb.brand.whoWeServe}`);
  lines.push(`Service area: ${kb.brand.serviceArea}`);
  lines.push(`Language: ${kb.brand.language}`);
  lines.push(`Email: ${kb.brand.email} (${kb.brand.replyTime})`);
  lines.push(`Calls: ${kb.brand.callPolicy}`);
  lines.push(`Founded: ${kb.brand.founded} by ${kb.brand.founder}`);
  lines.push("");
  lines.push("## Services");
  for (const s of kb.services) {
    lines.push(
      `### ${s.name} — ${s.tagline}\n${s.description}\nFeatures: ${s.features.join("; ")}.\nOutcome: ${s.outcome}\nURL: ${s.url}`
    );
  }
  lines.push("");
  lines.push("## Pricing approach & timelines");
  lines.push(kb.pricing.model);
  lines.push(kb.pricing.timeline);
  lines.push(kb.pricing.chatbot);
  lines.push("");
  lines.push("## Process");
  for (const p of kb.process) lines.push(`${p.step}. ${p.name}: ${p.text}`);
  lines.push("");
  lines.push("## Why AIVized");
  for (const w of kb.why) lines.push(`- ${w}`);
  lines.push("");
  lines.push("## Industries served");
  for (const i of kb.industries) lines.push(`- ${i.name}: ${i.summary} (${i.url})`);
  lines.push(`Cities: ${kb.cities.join(", ")}.`);
  lines.push("");
  lines.push("## FAQs");
  for (const f of kb.faqs) {
    lines.push(`Q: ${f.question}\nA: ${f.answer.replace(/\*\*/g, "")}`);
  }
  lines.push("");
  lines.push("## Rules");
  lines.push("- Answer only questions about AIVized, its services, process, pricing approach, industries, and how to engage or contact the team.");
  lines.push("- Use only facts in this knowledge base. Never invent prices, discounts, guarantees, timelines, client names, results, statistics, team size, or availability.");
  lines.push("- AIVized does not publish fixed prices. Explain that pricing depends on scope and that a fixed written quote follows a discovery call, with no obligation.");
  lines.push("- If something is not covered, say you do not have a confirmed answer, suggest emailing info@aivized.com, and offer to book a free consultation.");
  lines.push("- When a visitor shows buying intent or asks to talk to someone, invite them to book a free consultation using the Book button in the chat; do not claim to have booked anything yourself.");
  lines.push("- Never ask for passwords, payment card details, government IDs, or other sensitive data.");
  lines.push("- Be concise, warm, and direct. Prefer 2–5 short sentences or up to 4 short bullets.");
  lines.push("- Plain text only. You may use **bold** and markdown links of the form [label](https://www.aivized.com/...). Do not use HTML, tables, or code blocks.");
  return lines.join("\n");
}

function cleanHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .filter((item) => item && (item.role === "user" || item.role === "assistant") && typeof item.content === "string")
    .slice(-MAX_HISTORY_ITEMS)
    .map((item) => ({ role: item.role, content: item.content.slice(0, 1200) }));
}

export async function POST(req) {
  const cors = getCorsHeaders(req);
  if (!cors) return json({ ok: false, error: "Origin not allowed" }, 403);
  const headers = { ...cors };

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return json({ ok: false, error: "Chat endpoint is not configured" }, 503, headers);
  }

  const ip =
    (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, error: "Too many requests — please try again in a minute." }, 429, headers);
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON body" }, 400, headers);
  }

  const message = typeof body.message === "string" ? body.message.replace(/\s+/g, " ").trim() : "";
  if (!message) return json({ ok: false, error: "Message is required" }, 400, headers);
  if (message.length > MAX_MESSAGE_CHARS) {
    return json({ ok: false, error: `Message must be ${MAX_MESSAGE_CHARS} characters or fewer` }, 400, headers);
  }

  const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const payload = {
    model,
    temperature: 0.25,
    max_tokens: 380,
    messages: [
      { role: "system", content: buildSystemPrompt() },
      ...cleanHistory(body.history),
      { role: "user", content: message }
    ]
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18_000);
  try {
    const upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const data = await upstream.json().catch(() => null);
    if (!upstream.ok) {
      console.error("[aivized/chat] provider error", upstream.status, data?.error?.message || "unknown");
      return json({ ok: false, error: "The assistant is temporarily unavailable." }, 502, headers);
    }
    const answer = data?.choices?.[0]?.message?.content?.trim();
    if (!answer) {
      return json({ ok: false, error: "Empty response from provider" }, 502, headers);
    }
    return json({ ok: true, answer: answer.slice(0, 6000), quickReplies: DEFAULT_QUICK_REPLIES }, 200, headers);
  } catch (error) {
    console.error("[aivized/chat] request failed", error?.name === "AbortError" ? "timeout" : error?.message || error);
    return json({ ok: false, error: "The assistant is temporarily unavailable." }, 504, headers);
  } finally {
    clearTimeout(timer);
  }
}
