"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const mod = require("../aivized-chatbot.js");
const pkg = mod.KB;
const engine = mod.createEngine(pkg);
const utils = mod.utils;

test("knowledge base covers all seven AIVized services", () => {
  assert.equal(pkg.services.length, 7);
  assert.deepEqual(
    pkg.services.map((s) => s.name),
    [
      "AI Systems",
      "Automations",
      "SEO & GEO",
      "Digital Marketing",
      "Web Development",
      "Desktop Software Development",
      "UGC AI Videos"
    ]
  );
  for (const s of pkg.services) {
    assert.match(s.url, /^https:\/\/www\.aivized\.com\/services\//);
    assert.ok(s.keywords.length > 5);
    assert.ok(s.features.length >= 3);
  }
});

test("knowledge-base.json stays in sync with the embedded KB", () => {
  const json = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../knowledge-base.json"), "utf8"));
  assert.equal(json.services.length, pkg.services.length);
  assert.deepEqual(json.services.map((s) => s.id), pkg.services.map((s) => s.id));
  assert.equal(json.brand.email, "info@aivized.com");
  assert.equal(json.brand.founder, "Zuhaib Ahmed");
  assert.equal(json.industries.length, 7);
  assert.ok(json.faqs.length >= 20);
  const backendCopy = JSON.parse(
    fs.readFileSync(path.resolve(__dirname, "../backend-example/knowledge-base.json"), "utf8")
  );
  assert.deepEqual(backendCopy, json, "backend-example/knowledge-base.json should match the root copy");
});

test("Vercel app bundles the same widget, KB, assets, and API routes", () => {
  const root = path.resolve(__dirname, "..");
  const pairs = [
    ["aivized-chatbot.js", "vercel-app/public/aivized-chatbot.js"],
    ["assets/aivized-icon.png", "vercel-app/public/assets/aivized-icon.png"],
    ["assets/aivized-logo.png", "vercel-app/public/assets/aivized-logo.png"],
    ["knowledge-base.json", "vercel-app/knowledge-base.json"],
    ["backend-example/app/api/chat/route.js", "vercel-app/app/api/chat/route.js"],
    ["backend-example/app/api/book/route.js", "vercel-app/app/api/book/route.js"]
  ];
  for (const [source, bundled] of pairs) {
    assert.ok(fs.existsSync(path.join(root, bundled)), `${bundled} should exist`);
    assert.deepEqual(
      fs.readFileSync(path.join(root, source)),
      fs.readFileSync(path.join(root, bundled)),
      `${bundled} should match ${source} (run npm run prepare:assets in vercel-app and re-copy routes)`
    );
  }
});

test("services overview intent returns the services card kind", () => {
  for (const q of ["What services do you offer?", "List your services", "What does AIVized do?", "tell me ur proffession"]) {
    const r = engine.answer(q);
    assert.equal(r.kind, "services", q);
  }
});

test("each service name resolves to its service card", () => {
  for (const s of pkg.services) {
    const r = engine.answer("Tell me about " + s.name);
    assert.equal(r.kind, "service", s.name);
    assert.equal(r.serviceId, s.id);
  }
});

test("pricing answers never quote invented prices", () => {
  const r = engine.answer("How much does it cost?");
  assert.equal(r.kind, "text");
  assert.match(r.text, /does not publish fixed prices/i);
  assert.doesNotMatch(r.text, /\b(AED|USD|\$|€|£)\s?\d/);
  const bot = engine.answer("How much does an AI chatbot cost in Dubai?");
  assert.match(bot.text, /Chatbot pricing depends on scope/i);
  assert.doesNotMatch(bot.text, /\b(AED|USD|\$|€|£)\s?\d/);
});

test("timeline, process, ownership and policy FAQs answer factually", () => {
  assert.match(engine.answer("How long does a project take?").text, /four to twelve weeks/i);
  assert.match(engine.answer("What is your process?").text, /Discovery Call/);
  assert.match(engine.answer("Do I own the code and data?").text, /You own the accounts, data, and intellectual property/i);
  assert.match(engine.answer("What is your refund policy?").text, /14-day money-back guarantee/i);
  assert.match(engine.answer("Who founded AIVized?").text, /Zuhaib Ahmed/);
  assert.match(engine.answer("How do I contact you?").text, /info@aivized\.com/);
});

test("industry and city questions get relevant answers", () => {
  const r = engine.answer("Do you work with restaurants in Dubai?");
  assert.match(r.text, /Restaurants & Hospitality/);
  const g = engine.answer("What can you do for my gym?");
  assert.match(g.text, /Fitness & Gyms/);
  const c = engine.answer("Do you have clients in Abu Dhabi?");
  assert.match(c.text, /Abu Dhabi|UAE/);
});

test("booking intent starts the booking flow and service is detected", () => {
  const r = engine.answer("I want to book a free consultation");
  assert.equal(r.kind, "startBooking");
  const r2 = engine.answer("I want to book a call about AI Systems");
  assert.equal(r2.kind, "startBooking");
  assert.equal(r2.serviceId, "ai-systems");
});

test("questions that are not covered fall back honestly instead of guessing", () => {
  const r = engine.answer("What is your favourite pizza topping?");
  assert.equal(r.kind, "text");
  assert.match(r.text, /don't have a confirmed answer|do not have/i);
  assert.match(r.text, /info@aivized\.com/);
});

test("mobile app question does not promise a service AIVized does not list", () => {
  const r = engine.answer("Do you develop mobile apps?");
  assert.match(r.text, /not listed as a service/i);
});

test("date parser handles ISO, day-first, named months, weekdays and rejects invalid dates", () => {
  const iso = utils.parseDateInput("2027-01-15");
  assert.equal(iso.toISOString().slice(0, 10), "2027-01-15");
  assert.equal(utils.parseDateInput("15/01/2027").toISOString().slice(0, 10), "2027-01-15");
  assert.equal(utils.parseDateInput("15 Jan 2027").toISOString().slice(0, 10), "2027-01-15");
  assert.equal(utils.parseDateInput("Jan 15 2027").toISOString().slice(0, 10), "2027-01-15");
  assert.equal(utils.parseDateInput("31 Feb 2027"), null);
  assert.equal(utils.parseDateInput("not a date"), null);
  const friday = utils.parseDateInput("friday");
  assert.equal(friday.getDay(), 5);
  assert.ok(utils.parseDateInput("tomorrow") instanceof Date);
});

test("time parser understands 12/24-hour formats and major time zones", () => {
  assert.equal(utils.parseTimeInput("2:00 PM GST").time24, "14:00");
  assert.equal(utils.parseTimeInput("10:00 AM (GST)").timeZone, "Asia/Dubai");
  assert.equal(utils.parseTimeInput("10:00 AM EST").time24, "10:00");
  assert.equal(utils.parseTimeInput("10:00 AM EST").timeZone, "America/New_York");
  assert.equal(utils.parseTimeInput("18:45").time24, "18:45");
  assert.equal(utils.parseTimeInput("12:00 AM GST").time24, "00:00");
  assert.equal(utils.parseTimeInput("12:00 PM GST").time24, "12:00");
  assert.equal(utils.parseTimeInput("11:00 AM Europe/Paris").timeZone, "Europe/Paris");
  assert.equal(utils.parseTimeInput("25:99"), null);
  assert.equal(utils.parseTimeInput("abc"), null);
});

test("ICS invite converts local time to UTC correctly", () => {
  const base = {
    reference: "AIV-TEST01",
    service: "AI Systems",
    date: "2027-01-15",
    time: "14:00",
    timeLabel: "2:00 PM GST",
    timeZone: "Asia/Dubai",
    timeZoneDesc: "Gulf Standard Time, UTC+4"
  };
  const dubai = utils.buildIcs(base);
  assert.match(dubai, /DTSTART:20270115T100000Z/);
  assert.match(dubai, /DTEND:20270115T103000Z/);
  assert.match(dubai, /STATUS:TENTATIVE/);
  assert.match(dubai, /BEGIN:VEVENT/);

  const ny = utils.buildIcs({ ...base, time: "09:00", timeZone: "America/New_York", timeLabel: "9:00 AM ET" });
  assert.match(ny, /DTSTART:20270115T140000Z/);

  const londonSummer = utils.buildIcs({
    ...base,
    date: "2027-07-15",
    time: "10:00",
    timeZone: "Europe/London",
    timeLabel: "10:00 AM UK",
    timeZoneDesc: "UK Time (GMT/BST)"
  });
  assert.match(londonSummer, /DTSTART:20270715T090000Z/);
});

test("booking slot policy: hourly 09:00-18:00, weekdays from tomorrow within 90 days", () => {
  assert.equal(utils.validateBookingTime("09:00"), "");
  assert.equal(utils.validateBookingTime("18:00"), "");
  assert.equal(utils.validateBookingTime("14:00"), "");
  assert.match(utils.validateBookingTime("08:00"), /9:00 AM and 6:00 PM/);
  assert.match(utils.validateBookingTime("19:00"), /9:00 AM and 6:00 PM/);
  assert.match(utils.validateBookingTime("00:00"), /9:00 AM and 6:00 PM/);
  assert.match(utils.validateBookingTime("10:30"), /on the hour/i);

  const now = new Date(2026, 11, 24, 15, 30); // Thursday
  const day = (y, m, d) => new Date(y, m, d, 12, 0, 0, 0);
  assert.match(utils.validateBookingDate(day(2026, 11, 23), now), /tomorrow onward/);
  assert.match(utils.validateBookingDate(day(2026, 11, 24), now), /tomorrow onward/);
  assert.equal(utils.validateBookingDate(day(2026, 11, 25), now), ""); // Friday
  assert.match(utils.validateBookingDate(day(2026, 11, 26), now), /Monday to Friday/); // Saturday
  assert.equal(utils.validateBookingDate(day(2027, 2, 24), now), ""); // +90 days, Wednesday
  assert.match(utils.validateBookingDate(day(2027, 2, 25), now), /90 days/);
});

test("explicit UTC/GMT offsets map to the right zone and calendar time", () => {
  const plus5 = utils.parseTimeInput("10:00 AM UTC+5");
  assert.equal(plus5.timeZone, "Asia/Karachi");
  assert.equal(plus5.timeLabel, "10:00 AM PKT");
  const minus5 = utils.parseTimeInput("10:00 AM UTC-5");
  assert.equal(minus5.timeZone, "Etc/GMT+5");
  assert.equal(minus5.timeLabel, "10:00 AM UTC-5");
  assert.equal(utils.parseTimeInput("2:00 PM GMT+4").timeZone, "Asia/Dubai");
  assert.equal(utils.parseTimeInput("10:00 AM UTC+5:30").timeZone, "Asia/Kolkata");
  assert.equal(utils.parseTimeInput("10:00 AM UTC+15"), null);
  const ics = utils.buildIcs({
    reference: "AIV-TEST02",
    service: "AI Systems",
    date: "2027-01-15",
    time: "10:00",
    timeLabel: "10:00 AM UTC-5",
    timeZone: "Etc/GMT+5",
    timeZoneDesc: "UTC-05:00"
  });
  assert.match(ics, /DTSTART:20270115T150000Z/);
  assert.equal(utils.parseDateInput("tomorrow?").getDay(), utils.parseDateInput("tomorrow").getDay());
  assert.equal(utils.parseDateInput("2027-01-15?").toISOString().slice(0, 10), "2027-01-15");
});

test("demo page references the widget and its assets", () => {
  const html = fs.readFileSync(path.resolve(__dirname, "../index.html"), "utf8");
  assert.match(html, /src="aivized-chatbot\.js"/);
  assert.match(html, /assets\/aivized-icon\.png/);
  assert.match(html, /assets\/aivized-logo\.png/);
  assert.match(html, /AIVizedChatConfig/);
  assert.ok(fs.existsSync(path.resolve(__dirname, "../assets/aivized-icon.png")));
  assert.ok(fs.existsSync(path.resolve(__dirname, "../assets/aivized-logo.png")));
});
