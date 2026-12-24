import Script from "next/script";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

const CONTROLS_JS = `(function () {
  function withChat(fn) {
    var tries = 0;
    (function waitForChat() {
      if (window.AIVizedChat && window.AIVizedChat.open) {
        fn(window.AIVizedChat);
        return;
      }
      if (tries++ < 80) setTimeout(waitForChat, 50);
    })();
  }

  document.addEventListener("click", function (event) {
    var askBtn = event.target.closest("[data-ask]");
    if (askBtn) {
      var question = askBtn.getAttribute("data-ask");
      withChat(function (chat) {
        chat.ask(question);
      });
      return;
    }
    var openBtn = event.target.closest("[data-focus-chat]");
    if (openBtn) {
      withChat(function (chat) {
        if (chat.isOpen()) chat.close();
        chat.open();
      });
      return;
    }
    var copyBtn = event.target.closest("[data-copy-embed]");
    if (copyBtn) {
      var code = document.getElementById("embed-code");
      if (!code || !navigator.clipboard) return;
      navigator.clipboard.writeText(code.innerText || code.textContent || "").then(function () {
        var original = copyBtn.getAttribute("data-label") || copyBtn.textContent;
        copyBtn.setAttribute("data-label", original);
        copyBtn.textContent = "Copied ✓";
        setTimeout(function () {
          copyBtn.textContent = original;
        }, 1800);
      }).catch(function () {});
    }
  });
})();`;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildConfigScript({ bookingEnabled, chatEnabled }) {
  const lines = [
    "window.AIVizedChatConfig = {",
    '  logoUrl: "/assets/aivized-icon.png",',
    "  autoOpen: true,",
    "  openDelayMs: 500,",
    "  teaser: false,"
  ];
  if (bookingEnabled) lines.push('  bookingEndpoint: "/api/book",');
  if (chatEnabled) lines.push('  apiEndpoint: "/api/chat",');
  lines.push(
    "  onBooking: function (payload, result) {",
    '    var box = document.getElementById("demo-event");',
    "    if (!box) return;",
    '    var mode = result.status === "sent"',
    '      ? "Delivered to the booking endpoint."',
    '      : result.status === "error"',
    '      ? "The booking endpoint returned an error (" + (result.error || "unknown") + ") — the request is saved locally with email and .ics options."',
    '      : "No booking endpoint is configured on this deployment yet, so the request was saved locally (demo mode).";',
    '    box.textContent = "Booking request " + payload.reference + " for " + payload.name + " (" + payload.service + ") — " + mode;',
    "    box.hidden = false;",
    "  }",
    "};"
  );
  return lines.join("\n");
}

function buildEmbedHtml(origin) {
  const o = escapeHtml(origin);
  return `<span class="c">&lt;!-- AIVized AI Assistant --&gt;</span>
&lt;script&gt;
  window.<span class="t">AIVizedChatConfig</span> = {
    logoUrl: <span class="s">"${o}/assets/aivized-icon.png"</span>,
    bookingEndpoint: <span class="s">"${o}/api/book"</span>,
    apiEndpoint: <span class="s">"${o}/api/chat"</span>,   <span class="c">// optional LLM answers</span>
    autoOpen: <span class="s">false</span>
  };
&lt;/script&gt;
&lt;script src=<span class="s">"${o}/aivized-chatbot.js"</span> defer&gt;&lt;/script&gt;`;
}

export default async function Page() {
  const h = await headers();
  const host = (h.get("x-forwarded-host") || h.get("host") || "localhost:3000").split(",")[0].trim();
  const isLocal = host.startsWith("localhost") || host.startsWith("127.") || host.startsWith("0.0.0.0");
  const proto = (h.get("x-forwarded-proto") || (isLocal ? "http" : "https")).split(",")[0].trim();
  const origin = `${proto}://${host}`;

  const bookingEnabled = Boolean(
    process.env.RESEND_API_KEY && process.env.BOOKING_TO_EMAIL && process.env.BOOKING_FROM_EMAIL
  );
  const chatEnabled = Boolean(process.env.OPENAI_API_KEY);

  const configScript = buildConfigScript({ bookingEnabled, chatEnabled });
  const embedHtml = buildEmbedHtml(origin);

  return (
    <>
      <header className="topbar">
        <a className="topbar-logo" href="https://www.aivized.com" target="_blank" rel="noopener noreferrer" aria-label="AIVized website">
          <img src="/assets/aivized-logo.png" alt="AIVized" />
        </a>
        <nav className="topbar-links" aria-label="Page links">
          <a className="topbar-link hide-sm hide-md" href="#how-it-works">What it does</a>
          <a className="topbar-link hide-sm hide-md" href="#embed">Embed on your site</a>
          <a className="topbar-link primary" href="https://www.aivized.com/contact" target="_blank" rel="noopener noreferrer">aivized.com ↗</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="pulse" aria-hidden="true"></span> Live · AI Assistant for aivized.com</p>
            <h1>Ask anything.<br />Book a call <em>in chat.</em></h1>
            <p className="lede">
              This is the AIVized AI Assistant running on a real knowledge base of AIVized&apos;s services, process, pricing approach, and FAQs. It answers visitor questions instantly and books free consultations — try it with the buttons below or type your own question.
            </p>
            <div className="try-list" aria-label="Sample questions">
              <span className="try-label">Try a question</span>
              <button className="try-btn" type="button" data-ask="What services do you offer?">What services do you offer?</button>
              <button className="try-btn" type="button" data-ask="How much does an AI chatbot cost?">How much does a chatbot cost?</button>
              <button className="try-btn" type="button" data-ask="Tell me about SEO and GEO">SEO &amp; GEO</button>
              <button className="try-btn" type="button" data-ask="Do you work with restaurants in Dubai?">Work with restaurants?</button>
              <button className="try-btn" type="button" data-ask="What is your process?">What&apos;s your process?</button>
              <button className="try-btn book" type="button" data-ask="I want to book a free consultation">Book a free consultation</button>
            </div>
            <div className="hero-actions">
              <button className="cta" type="button" data-focus-chat>Open the chat <span aria-hidden="true">→</span></button>
              <a className="cta-ghost" href="#embed">See embed code</a>
            </div>
          </div>
        </section>

        <section className="section" id="how-it-works">
          <div className="section-head">
            <p className="section-kicker">What you&apos;re looking at</p>
            <h2 className="section-title">A conversion tool, not just a chat bubble.</h2>
            <p className="section-sub">Everything below runs from one self-contained script — the assistant is open on the right side of this page right now.</p>
          </div>
          <div className="cards">
            <article className="feature">
              <span className="feature-num">01</span>
              <h3>Answers from AIVized&apos;s real content</h3>
              <p>Built-in retrieval and intent matching cover services, features, outcomes, the four-step process, pricing approach, timelines, ownership, policies, industries, and FAQs — with honest fallbacks when something isn&apos;t confirmed.</p>
            </article>
            <article className="feature">
              <span className="feature-num">02</span>
              <h3>Books consultations end to end</h3>
              <p>A guided conversation captures the service, name, email, company, preferred weekday date, an on-the-hour time slot between 9:00 AM and 6:00 PM with time zone, and optional notes. Visitors can cancel at any step, download a calendar invite, and confirm in one step.</p>
            </article>
            <article className="feature">
              <span className="feature-num">03</span>
              <h3>Ready for the live site</h3>
              <p>One JavaScript file, Shadow DOM CSS isolation, AIVized brand styling, mobile full-screen layout, keyboard and screen-reader support, and live endpoints for LLM answers and booking delivery.</p>
            </article>
          </div>
        </section>

        <section className="section" id="embed">
          <div className="embed">
            <div className="embed-grid">
              <div>
                <p className="section-kicker">Go live</p>
                <h2>Embed it on aivized.com in two lines.</h2>
                <p>This deployment already hosts <strong>aivized-chatbot.js</strong>, the logo files, and the <strong>/api/book</strong> and <strong>/api/chat</strong> endpoints. Paste the snippet below before <code>&lt;/body&gt;</code> on any page you want the assistant on.</p>
                <ol>
                  <li>Set <code>ALLOWED_ORIGINS=https://www.aivized.com,https://aivized.com</code> in Vercel so the API accepts requests from aivized.com.</li>
                  <li>The snippet below is generated for this deployment — copy it from the code box.</li>
                  <li>Prefer not to touch aivized.com yet? Open <a href="/aivized-chatbot.js">/aivized-chatbot.js</a> or test <a href="/api/chat">/api/chat</a> instead.</li>
                </ol>
                <button className="cta" type="button" data-copy-embed>Copy embed code</button>
              </div>
              <pre><code id="embed-code" dangerouslySetInnerHTML={{ __html: embedHtml }} /></pre>
            </div>
          </div>

          {bookingEnabled ? (
            <p className="demo-note">
              <strong>Live booking delivery:</strong> requests completed in the chat are emailed through <code>/api/book</code> (and the visitor can still download a tentative <code>.ics</code> invite). {chatEnabled ? "Open-ended questions are answered through the AI endpoint with the built-in knowledge base as fallback." : "LLM answers are not enabled yet (no OPENAI_API_KEY), so answers come from the built-in AIVized knowledge base."}
            </p>
          ) : (
            <p className="demo-note">
              <strong>Demo mode right now:</strong> this deployment has no booking email backend configured yet. Answers come from the built-in AIVized knowledge base, and a completed booking request is saved in the browser, offered as a ready-to-send email to info@aivized.com, and downloadable as a tentative <code>.ics</code> invite. Add <code>RESEND_API_KEY</code>, <code>BOOKING_TO_EMAIL</code>, <code>BOOKING_FROM_EMAIL</code> (and optionally <code>OPENAI_API_KEY</code>) in Vercel, then redeploy to switch on live delivery.
            </p>
          )}
          <div className="demo-event" id="demo-event" role="status" hidden></div>
        </section>
      </main>

      <footer>
        <span>AIVized AI Assistant v1.0.0 · hosted on Vercel</span>
        <span><a href="https://www.aivized.com" target="_blank" rel="noopener noreferrer">aivized.com</a> · <a href="https://www.aivized.com/contact" target="_blank" rel="noopener noreferrer">Contact</a></span>
      </footer>

      <script dangerouslySetInnerHTML={{ __html: configScript }} />
      <Script src="/aivized-chatbot.js" strategy="afterInteractive" />
      <script dangerouslySetInnerHTML={{ __html: CONTROLS_JS }} />
    </>
  );
}
