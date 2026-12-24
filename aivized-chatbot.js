/*!
 * AIVized AI Assistant — embeddable chat + appointment booking widget
 * Built for https://www.aivized.com
 * Version 1.0.0 · No dependencies · Shadow DOM isolated · White-label config
 *
 * Quick start (any website):
 *   <script>
 *     window.AIVizedChatConfig = { bookingEndpoint: "/api/book" };
 *   </script>
 *   <script src="/aivized-chatbot.js" defer></script>
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.AIVizedChatbot = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var VERSION = "1.0.0";

  /* =====================================================================
   * 1. KNOWLEDGE BASE
   * Facts below are sourced from aivized.com (services, about, FAQs,
   * case studies, contact and policies). Update this block whenever
   * AIVized's offering changes, then regenerate knowledge-base.json.
   * ===================================================================== */
  var KB = {
    brand: {
      name: "AIVized",
      tagline: "AI Systems, Automation & Digital Growth for UAE Businesses",
      description:
        "AIVized designs, builds, and manages the AI, automation, and digital systems UAE businesses run on.",
      about:
        "AIVized helps UAE businesses design, build, and run the systems they depend on — from custom AI and automation to search visibility, marketing, websites, and desktop software. It combines strategy, delivery, and ongoing support in one accountable team.",
      whoWeServe:
        "Small and medium-sized businesses in the UAE that want to grow without proportionally growing headcount, as well as larger organisations that need custom systems, software, or a more joined-up digital strategy. Typical clients include hospitality groups, professional services firms, e-commerce brands, clinics, gyms, and other service businesses.",
      founder: "Zuhaib Ahmed",
      founded: 2025,
      email: "info@aivized.com",
      website: "https://www.aivized.com",
      contactUrl: "https://www.aivized.com/contact",
      caseStudiesUrl: "https://www.aivized.com/case-studies",
      refundUrl: "https://www.aivized.com/refund-policy",
      privacyUrl: "https://www.aivized.com/privacy-policy",
      serviceArea:
        "Businesses across the UAE — Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain, and Al Ain — with remote delivery. Calls are scheduled to suit your time zone.",
      language: "English",
      replyTime: "Email replies usually arrive within one business day.",
      callPolicy: "Calls are by appointment, scheduled to suit your time zone."
    },

    services: [
      {
        id: "ai-systems",
        num: "01",
        name: "AI Systems",
        tagline: "Custom AI that works like part of your team",
        description:
          "AIVized designs, builds, and manages bespoke AI systems: customer-facing assistants, internal knowledge bases, lead qualification engines, and decision-support tools trained on your business and connected to the software you already use.",
        features: [
          "Custom AI assistants and chatbots",
          "Internal knowledge bases and search",
          "CRM, API, and workflow integrations",
          "Monitoring, evaluation, and continuous improvement"
        ],
        outcome:
          "Fewer manual enquiries, faster answers, and a system that learns as your business grows.",
        url: "https://www.aivized.com/services/ai-systems",
        keywords: [
          "ai", "ai system", "ai systems", "ai agent", "ai agents", "chatbot", "chatbots", "chat bot", "chat bots",
          "ai chatbot", "ai chatbots", "ai assistant", "ai assistants", "assistant", "assistants", "virtual assistant",
          "voice agent", "voice agents", "rag", "knowledge base", "knowledge bases", "lead qualification",
          "customer support", "customer service", "decision support", "llm", "gpt", "claude", "openai",
          "whatsapp bot", "instagram bot", "website chatbot", "support bot", "sales bot", "receptionist bot",
          "faq bot", "custom ai", "machine learning", "ai triage", "enquiry triage", "lead qualification engine"
        ]
      },
      {
        id: "automations",
        num: "02",
        name: "Automations",
        tagline: "Remove repetitive work from your week",
        description:
          "AIVized maps the manual processes holding a team back, then automates them end to end. From lead follow-up and customer onboarding to invoicing, reminders, reporting, and internal handoffs, the repetitive work runs itself.",
        features: [
          "Workflow audits and process mapping",
          "Lead capture and follow-up sequences",
          "CRM, email, calendar, and finance automation",
          "Approvals, notifications, and reporting flows"
        ],
        outcome:
          "Hours returned to the team every week, with fewer dropped handoffs and missed follow-ups.",
        url: "https://www.aivized.com/services/automations",
        related: [
          { label: "Business Automation", url: "https://www.aivized.com/services/business-automation" },
          { label: "Social Media Automation", url: "https://www.aivized.com/services/social-media-automation" }
        ],
        keywords: [
          "automation", "automations", "automate", "ai automation", "workflow", "workflows", "workflow automation",
          "n8n", "zapier", "make.com", "business automation", "process automation", "social media automation",
          "manual", "manual work", "manual tasks", "repetitive", "repetitive tasks", "follow up", "follow ups",
          "followup", "followups", "crm", "onboarding", "invoicing", "invoice", "invoices", "reminders", "reminder",
          "internal handoffs", "data entry", "lead capture", "lead routing", "email automation", "email sequences",
          "appointment reminder", "appointment reminders", "integrations", "integration", "connect my tools",
          "save time", "admin work", "operations", "back office", "dm automation", "dm management"
        ]
      },
      {
        id: "seo-geo",
        num: "03",
        name: "SEO & GEO",
        tagline: "Be found on Google and cited by AI search",
        description:
          "AIVized combines technical SEO, content strategy, and Generative Engine Optimisation (GEO) so your business ranks in traditional search results and gets referenced by AI tools such as ChatGPT, Perplexity, and Google AI Overviews.",
        features: [
          "Technical SEO audits and fixes",
          "Keyword research and content strategy",
          "GEO for AI search visibility",
          "Schema markup, sitemaps, and internal linking"
        ],
        outcome:
          "More qualified organic traffic from both search engines and AI-powered answer engines.",
        url: "https://www.aivized.com/services/seo-geo",
        keywords: [
          "seo", "geo", "generative engine optimisation", "generative engine optimization",
          "generative engine", "ai search", "ai visibility", "search visibility", "search engine",
          "google ranking", "google rankings", "rank", "ranking", "rankings", "rank on google",
          "keywords", "keyword research", "technical seo", "local seo", "schema", "schema markup",
          "sitemap", "sitemaps", "backlinks", "internal linking", "organic traffic", "google business",
          "google business profile", "ai overviews", "perplexity", "chatgpt visibility", "cited by ai",
          "llm visibility", "answer engine", "search results"
        ]
      },
      {
        id: "digital-marketing",
        num: "04",
        name: "Digital Marketing",
        tagline: "Campaigns that turn attention into revenue",
        description:
          "AIVized plans and runs paid and organic campaigns across Google, Meta, LinkedIn, and email. Every campaign is tied to a clear commercial goal, with tracking and reporting that show what is working.",
        features: [
          "Google, Meta, and LinkedIn advertising",
          "Email and lifecycle marketing",
          "Landing pages and conversion tracking",
          "Monthly reporting and optimisation"
        ],
        outcome:
          "A predictable pipeline of enquiries, with budget focused on the channels that convert.",
        url: "https://www.aivized.com/services/digital-marketing",
        keywords: [
          "digital marketing", "marketing", "ai marketing", "ads", "advertising", "google ads", "meta ads",
          "facebook ads", "instagram ads", "linkedin ads", "tiktok ads", "ppc", "paid ads", "paid social",
          "paid media", "campaign", "campaigns", "email marketing", "email campaigns", "lifecycle marketing",
          "lead generation", "generate leads", "more leads", "leads", "roas", "conversion tracking",
          "performance marketing", "social media marketing", "media buying", "ad spend", "funnel", "funnels"
        ]
      },
      {
        id: "web-development",
        num: "05",
        name: "Web Development",
        tagline: "Fast, conversion-focused websites and apps",
        description:
          "AIVized builds modern, responsive websites and web applications that load quickly, rank well, and make it easy for customers to buy, book, or get in touch. From marketing sites to e-commerce and custom portals.",
        features: [
          "Marketing websites and landing pages",
          "E-commerce, booking, and payment flows",
          "CMS, headless, and custom web apps",
          "Performance, SEO, and accessibility"
        ],
        outcome:
          "A website that supports growth instead of holding it back, built to be fast and easy to maintain.",
        url: "https://www.aivized.com/services/web-development",
        keywords: [
          "web development", "website", "websites", "web site", "web design", "landing page", "landing pages",
          "web app", "web apps", "web application", "web applications", "web portal", "portal", "custom portal",
          "ecommerce", "e commerce", "online store", "online shop", "shopify", "woocommerce", "wordpress",
          "webflow", "cms", "headless", "responsive website", "website redesign", "redesign", "rebuild",
          "booking system", "booking flow", "payment flow", "payment flows", "checkout", "site speed",
          "website speed", "website performance", "convert", "conversion", "next.js", "nextjs", "react"
        ]
      },
      {
        id: "desktop-software",
        num: "06",
        name: "Desktop Software Development",
        tagline: "Custom tools built around how your team works",
        description:
          "AIVized designs and develops desktop applications for Windows and macOS, including internal business tools, data-heavy workflows, reporting dashboards, and offline-capable software. Built to fit existing processes.",
        features: [
          "Windows and macOS applications",
          "Internal tools and operational software",
          "Data processing, reporting, and exports",
          "Updates, licensing, and ongoing support"
        ],
        outcome:
          "Software that fits the operation exactly, reduces manual data work, and scales with the team.",
        url: "https://www.aivized.com/services/desktop-software-development",
        keywords: [
          "desktop software", "desktop application", "desktop applications", "desktop app", "desktop apps",
          "desktop", "windows", "windows app", "windows application", "windows software", "macos", "mac app",
          "mac application", "mac software", "custom software", "software development", "software",
          "internal tools", "internal tool", "internal software", "business software", "custom tool",
          "custom tools", "dashboard", "dashboards", "reporting dashboard", "reporting tool", "offline",
          "offline software", "offline capable", "data processing", "data heavy", "exports", "electron",
          "licensing", "custom application", "operational software"
        ]
      },
      {
        id: "ugc-ai-videos",
        num: "07",
        name: "UGC AI Videos",
        tagline: "Creator-style clips that feel native and convert",
        description:
          "AIVized produces short-form, creator-style videos for ads, launches, and social feeds. The service handles hooks, scripts, shot lists, and edits, and delivers a steady stream of clips formatted for TikTok, Reels, and Shorts.",
        features: [
          "Hook-first scripts and shot lists",
          "Talking-head, demo, and product-in-hand scenes",
          "Multiple variations per concept for testing",
          "Brand-safe editing with your colours, fonts, and tone"
        ],
        outcome:
          "A reliable flow of on-brand video ads to test and scale, without studio costs or slow creator briefs.",
        url: "https://www.aivized.com/services/ugc-ai-videos",
        keywords: [
          "ugc", "ugc videos", "ugc ai videos", "ai videos", "ai video", "video ads", "video ad",
          "product video", "product videos", "product demo video", "product demos", "reels", "tiktok",
          "tiktok videos", "tiktok content", "shorts", "youtube shorts", "creator videos", "creator style",
          "creator-style", "talking head", "talking-head", "video creative", "video creatives", "ad creative",
          "ad creatives", "video marketing", "short form video", "short-form video", "video content",
          "video production", "ugc ads", "content calendar"
        ]
      }
    ],

    process: [
      {
        step: 1,
        name: "Discovery Call",
        text: "AIVized learns how the business works, where time is being lost, and what growth looks like."
      },
      {
        step: 2,
        name: "Strategy & Proposal",
        text: "The client receives a clear plan: recommended services, scope, timeline, and the outcomes to measure."
      },
      {
        step: 3,
        name: "Build & Launch",
        text: "Work is designed, built, and tested, then launched with the team fully briefed and supported."
      },
      {
        step: 4,
        name: "Measure & Improve",
        text: "Performance is tracked, issues are fixed, and the system is improved as the business changes."
      }
    ],

    why: [
      "Strategy before build: AIVized starts with the commercial problem, not a predetermined tool.",
      "Senior people on the work: clients work directly with the people designing and building their systems.",
      "One connected roadmap: AI, automation, SEO, marketing, web, and software can be connected instead of bought as isolated services.",
      "Clear scope and quote: every project starts with a written scope, timeline, and fixed quote.",
      "Client ownership: websites, code, accounts, and data stay with the client.",
      "Support after launch: optional ongoing monitoring, maintenance, and improvement."
    ],

    pricing: {
      model:
        "AIVized does not publish fixed prices; pricing depends on scope. After discovery, clients receive a fixed written quote with no obligation. Monthly retainers are available for ongoing work and managed support.",
      timeline:
        "Smaller automation and landing-page projects can be live in a few weeks. A full website, AI system, or desktop application typically takes four to twelve weeks depending on scope and integrations. The timeline is agreed in writing before work starts.",
      chatbot:
        "Chatbot pricing depends on scope — including the channels you want covered (website, WhatsApp, or Instagram), the depth of custom training, and ongoing maintenance. AIVized provides a fixed written quote after discovery and offers optional managed support with monthly retainers."
    },

    industries: [
      {
        id: "restaurants",
        name: "Restaurants & Hospitality",
        keywords: ["restaurant", "restaurants", "cafe", "cafes", "coffee shop", "coffee shops", "hospitality", "hotel", "hotels", "resort", "resorts", "catering", "bakery", "food and beverage", "f and b"],
        summary:
          "AI systems, workflow automation, search visibility, marketing, websites, and custom software for restaurants, cafés, and hospitality businesses across the UAE.",
        url: "https://www.aivized.com/industries/restaurants"
      },
      {
        id: "real-estate",
        name: "Real Estate & Property",
        keywords: ["real estate", "property", "properties", "estate agent", "estate agents", "realtor", "realtors", "property developer", "property developers", "landlord", "landlords"],
        summary:
          "AI systems, lead automation, SEO & GEO, marketing, websites, and custom software for estate agents, developers, and property businesses across the UAE.",
        url: "https://www.aivized.com/industries/real-estate"
      },
      {
        id: "ecommerce",
        name: "E-Commerce & Retail",
        keywords: ["ecommerce", "e commerce", "online store", "online shop", "retail", "retailer", "retailers", "shopify store", "online retailer", "online retailers", "fashion retailer"],
        summary:
          "AI systems, support and order automations, SEO & GEO, performance marketing, e-commerce development, and custom software for online retailers across the UAE.",
        url: "https://www.aivized.com/industries/ecommerce"
      },
      {
        id: "healthcare",
        name: "Healthcare & Clinics",
        keywords: ["healthcare", "health care", "clinic", "clinics", "medical", "patient", "patients", "dental", "dentist", "dentists", "doctor", "doctors", "hospital", "wellness clinic"],
        summary:
          "AI systems, patient enquiry automation, SEO & GEO, healthcare marketing, websites, and custom software for clinics and healthcare businesses across the UAE.",
        url: "https://www.aivized.com/industries/healthcare"
      },
      {
        id: "legal",
        name: "Legal & Law Firms",
        keywords: ["legal", "law firm", "law firms", "lawyer", "lawyers", "attorney", "attorneys", "solicitor", "solicitors", "advocate", "advocates"],
        summary:
          "AI intake systems, workflow automations, SEO & GEO, legal marketing, websites, and custom software for law firms and legal practices across the UAE.",
        url: "https://www.aivized.com/industries/legal"
      },
      {
        id: "fitness",
        name: "Fitness & Gyms",
        keywords: ["fitness", "gym", "gyms", "personal trainer", "personal trainers", "yoga studio", "pilates studio", "fitness studio", "fitness studios"],
        summary:
          "AI membership assistants, booking automations, SEO & GEO, fitness marketing, websites, and custom software for gyms, studios, and fitness businesses across the UAE.",
        url: "https://www.aivized.com/industries/fitness"
      },
      {
        id: "travel",
        name: "Travel & Tourism",
        keywords: ["travel", "tourism", "tour operator", "tour operators", "travel agency", "travel agencies", "travel agent", "travel agents", "holiday packages", "vacation"],
        summary:
          "AI travel assistants, booking automations, SEO & GEO, travel marketing, websites, and custom software for travel agencies and tour operators across the UAE.",
        url: "https://www.aivized.com/industries/travel"
      }
    ],

    cities: [
      "Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain", "Al Ain"
    ],

    faqs: [
      {
        id: "services-list",
        skip: true,
        q: "What services does AIVized provide?",
        a: "AIVized provides seven connected services: **AI Systems**, **Automations**, **SEO & GEO**, **Digital Marketing**, **Web Development**, **Desktop Software Development**, and **UGC AI Videos**. You can start with one service or combine several into a single roadmap."
      },
      {
        id: "which-service-start",
        q: "Which service should I start with?",
        a: "It depends on the bottleneck. If leads are the problem, SEO, marketing, and a better website usually come first. If the team is drowning in admin, AI and automation will have the biggest impact. A discovery call identifies the shortest path to a measurable result.",
        re: [
          "\\b(which|what) service (should|do|would) (i|we|you) (start|choose|pick|begin)",
          "\\bwhich service (is|fits|suits|is best)",
          "\\bwhere (do|should|can) (i|we) start\\b",
          "\\bhow (do|should) (i|we) (choose|pick) (a |the )?service",
          "\\b(start|begin) with (which|what) service",
          "\\bnot sure (which|what) service",
          "\\bhelp me (choose|pick) (a |the )?service"
        ]
      },
      {
        id: "small-or-large",
        q: "Do you work with small businesses or only large companies?",
        a: "Both. AIVized works with small and medium-sized businesses as well as larger organisations with more complex requirements. Scope and delivery model are adapted to the size of the team and the problem being solved.",
        re: [
          "\\bdo (you|aivized) (only )?(work|serve|help) (with )?(small|large|big|smes?|smbs?|startups?|enterprises?)\\b",
          "\\b(is|are) (aivized|you) (only )?for (small|large|big|enterprises?)",
          "\\bonly (work with |for )?(large|big|small) (companies|businesses|clients|enterprises?)",
          "\\bdo (you|aivized) work with (smes?|smbs?|startups?|enterprises?)\\b"
        ]
      },
      {
        id: "ownership",
        q: "Do we own the website, code, and data?",
        a: "Yes. You own the accounts, data, and intellectual property created for you. Projects are set up so you are not locked in, and everything is documented for a clean handover if you ever want to take things in-house.",
        re: [
          "\\b(own|owns|ownership|keep) (the |my |our )?(website|code|data|accounts?|ip|intellectual property|everything|source code)",
          "\\b(who|do (i|we)) (own|owns|get) (the )?(website|code|data|accounts?)",
          "\\b(lock|locked|lock in|lock-in) (me|us|my|our)",
          "\\bintellectual property\\b",
          "\\b(source code|my code|our code|website code)\\b.*\\b(own|mine|ours|keep)\\b"
        ]
      },
      {
        id: "ongoing-support",
        q: "Do you provide ongoing support after launch?",
        a: "Yes. AIVized offers managed partnerships that include monitoring, maintenance, updates, and continuous improvement. Support is optional, not a condition of working with you.",
        re: [
          "\\b(ongoing|continued|post launch|after) (support|maintenance|partnership)",
          "\\bsupport after (launch|delivery|go live|going live)",
          "\\bdo (you|aivized) (provide|offer) (ongoing )?(support|maintenance|managed)",
          "\\bwhat happens after (launch|the project|delivery|go live)",
          "\\bmanaged (service|services|support|partnership|partnerships)\\b"
        ]
      },
      {
        id: "existing-website-tools",
        q: "Can you work with our existing website and tools?",
        a: "Usually, yes. AIVized regularly integrates with existing websites, CRMs, booking systems, and internal tools. If something is genuinely holding you back, we will tell you rather than forcing a rebuild you do not need.",
        re: [
          "\\bexisting (website|site|tools?|software|system|systems|crm|booking|platform|stack)",
          "\\bwork with (our|my|the) (existing|current|website|site|tools|systems|crm)",
          "\\b(keep|use) (our|my) (existing|current) (website|site|tools|systems|crm)",
          "\\bintegrate with (our|my) (website|existing|current|tools|crm|systems?)",
          "\\b(our|my) (existing|current) (website|site|tools|system|crm)\\b",
          "\\bcan (you|aivized) work with (our|my) (website|site|tools|systems?|crm)\\b"
        ]
      },
      {
        id: "seo-vs-geo",
        q: "How is SEO and GEO different?",
        a: "SEO focuses on ranking in traditional search results. GEO — Generative Engine Optimisation — focuses on being understood and cited by AI tools such as ChatGPT, Perplexity, and Google AI Overviews. AIVized combines both so your business is visible wherever customers are searching.",
        re: [
          "\\bseo (vs|versus|or) geo\\b",
          "\\bhow (is|are) seo (and|vs|versus|or) geo different\\b",
          "\\bseo (and|or) geo (different|difference)\\b",
          "\\bdifference between seo",
          "\\bwhat is geo\\b",
          "\\bwhats geo\\b",
          "\\bwhat does geo mean\\b",
          "\\bgeo (vs|versus|and) seo\\b",
          "\\bgenerative engine optimi[sz]ation\\b"
        ]
      },
      {
        id: "uae-businesses",
        q: "Do you work with UAE businesses?",
        a: "AIVized serves businesses across the UAE — including Dubai, Abu Dhabi, Sharjah, Ajman, Al Ain, Fujairah, Ras Al Khaimah, and Umm Al Quwain — with remote delivery. Calls are scheduled to suit your time zone, and all work is delivered in English.",
        re: [
          "\\bdo (you|aivized) work with (uae|u a e|emirati|dubai|abu dhabi|sharjah|ajman|fujairah|al ain|ras al khaimah) (businesses|companies|clients)?",
          "\\b(work|working) (with|in) (the )?(uae|dubai|abu dhabi|sharjah)\\b",
          "\\bwhere (are|is) (you|aivized) (based|located|operating)\\b",
          "\\bwhere (do|does) (you|aivized) (operate|work|serve)\\b",
          "\\bwhich (countries|areas|regions|emirates) do (you|aivized) (serve|cover|work|support)",
          "\\bdo (you|aivized) (serve|cover) (the )?(uae|emirates|gcc|middle east)\\b",
          "\\bserve (businesses )?(in|across) (the )?(uae|dubai)\\b",
          "\\bare (you|aivized) based in (the )?(uae|dubai)\\b"
        ]
      },
      {
        id: "outside-uae",
        q: "Do you work with businesses outside the UAE?",
        a: "AIVized's focus is UAE businesses, with remote delivery and calls scheduled to suit your time zone. If you're outside the UAE, email **info@aivized.com** and the team will let you know whether they can help.",
        re: [
          "\\b(outside|beyond) (the )?(uae|emirates|dubai)\\b",
          "\\binternational (clients|businesses|customers)\\b",
          "\\bclients (outside|beyond|in other countries)\\b",
          "\\b(work|working) (in|from|with) (the )?(uk|us|usa|united states|canada|australia|india|pakistan|saudi|qatar|kuwait|oman|bahrain|europe)\\b",
          "\\b(clients|businesses) (in|from) (the )?(uk|us|usa|united states|canada|australia|india|pakistan|saudi|qatar|kuwait|oman|bahrain|europe)\\b",
          "\\b(serve|work with) (international|global|worldwide) (clients|businesses|customers)\\b"
        ]
      },
      {
        id: "about-founder",
        q: "Who is behind AIVized?",
        a: "AIVized was founded in 2025 by **Zuhaib Ahmed**. The team helps UAE businesses design, build, and run the AI, automation, search, marketing, web, and software systems they depend on — combining strategy, delivery, and ongoing support in one accountable team.",
        re: [
          "\\bwho (founded|started|owns|runs|is behind|created) (aivized|you)",
          "\\bwho(s| is) (the )?(founder|owner|ceo) (of aivized)?\\b",
          "\\b(founder|owner|ceo) of (aivized|your company)\\b",
          "\\b(when|what year) (was|were) (aivized|you) (founded|started|established)",
          "\\babout aivized\\b",
          "\\btell me about (aivized|your company|your team|yourself)",
          "\\b(who are|who is) (you|aivized)\\b",
          "\\bwhat is aivized\\b",
          "\\bhow (old|big) is aivized\\b",
          "\\bzuhaib\\b"
        ]
      },
      {
        id: "process",
        q: "What is your process? How do you work?",
        a: "Every engagement follows four steps:\n• **Discovery Call** — we learn how your business works, where time is being lost, and what growth looks like.\n• **Strategy & Proposal** — you get a clear plan: recommended services, scope, timeline, and the outcomes to measure.\n• **Build & Launch** — we design, build, and test the solution, then launch with your team fully briefed and supported.\n• **Measure & Improve** — we track performance, fix issues, and improve the system as your business changes.\nEvery project starts with a written scope, timeline, and fixed quote.",
        re: [
          "\\bhow (do|does) (you|aivized|it) work\\b",
          "\\bwhat is (your|the) process\\b",
          "\\byour process\\b",
          "\\bhow does (your|the) process work\\b",
          "\\bwhat happens (after|next|when i (book|contact|sign up))",
          "\\bwhat are (the )?next steps\\b",
          "\\bhow do (we|i) (get started|start|begin|proceed)\\b",
          "\\bhow (can|do) (we|i) start\\b",
          "\\bworking with (you|aivized) work\\b",
          "\\bwhat is a discovery call\\b",
          "\\bwhat happens (in|on|during) (a |the |your )?(discovery call|first call|consultation)\\b"
        ]
      },
      {
        id: "why-aivized",
        q: "Why choose AIVized?",
        a: "AIVized starts with the commercial problem, not a predetermined tool. You work directly with the senior people designing and building your systems, get one connected roadmap across AI, automation, SEO, marketing, web, and software, and every project begins with a written scope, timeline, and fixed quote. Your accounts, data, and code stay yours, with optional support after launch.",
        re: [
          "\\bwhy (should (i|we) )?(choose|pick|hire|go with) (aivized|you)\\b",
          "\\bwhy aivized\\b",
          "\\bwhat makes (aivized|you) different\\b",
          "\\b(what is|whats) (your|the) (advantage|differentiator|usp)\\b",
          "\\bwhy (are|is) (you|aivized) (different|better)\\b",
          "\\bwhat do you do differently\\b"
        ]
      },
      {
        id: "contact-details",
        q: "How can I contact AIVized?",
        a: "The best way to reach the team is by email at **info@aivized.com** or through the contact page at [aivized.com/contact](https://www.aivized.com/contact). Usual email reply time is within one business day. Calls are by appointment and scheduled to suit your time zone — you can book a free consultation right here in this chat.",
        re: [
          "\\bhow (can|do) i (contact|reach|email|call) (you|aivized|the team)\\b",
          "\\bwhat is (your|the) (email|phone|phone number|contact|contact details?|whatsapp number)\\b",
          "\\b(contact|email|phone|phone number|whatsapp number|office address) (details?|info|number|address)\\b",
          "\\b(whatsapp number|phone number|office address|email address)\\b",
          "\\b(contact|reach) (you|aivized|the team)\\b",
          "\\bwhat are (your|the) (hours|working hours|opening hours|business hours)\\b",
          "\\bwhen (are|is) (you|the team|aivized) (open|available)\\b",
          "\\bhow (quickly|fast|soon) (do|will) (you|aivized|the team) (reply|respond)\\b",
          "\\breply time\\b",
          "\\b(dubai|abu dhabi|sharjah) office\\b"
        ]
      },
      {
        id: "whatsapp-instagram-bots",
        q: "Do you build WhatsApp or Instagram chatbots?",
        a: "Yes — AIVized builds custom AI assistants and chatbots for customer-facing use (such as website, WhatsApp, and Instagram) and connects them to your CRM, APIs, and workflows. AIVized also publishes guides on WhatsApp and Instagram chatbots for UAE businesses. Pricing depends on the channels and scope — book a discovery call for a fixed quote.",
        re: [
          "\\b(whatsapp|instagram|facebook messenger|messenger|tiktok|social media) (bot|bots|chatbot|chatbots|dm|dms|automation|automations|assistant)\\b",
          "\\b(dm|dms) (automation|management|bot|bots)\\b",
          "\\bdo (you|aivized) (build|make|create|offer) (whatsapp|instagram|social media|dm)\\b",
          "\\bautomate (my |our )?(whatsapp|instagram|dms?|social media)\\b",
          "\\bsocial media automation\\b"
        ]
      },
      {
        id: "refund-policy",
        q: "What is your refund policy?",
        a: "AIVized's refund policy explains refund eligibility, a 14-day money-back guarantee for first-time subscribers, subscription cancellation, and how to request a refund. You can read the full policy at [aivized.com/refund-policy](https://www.aivized.com/refund-policy), or email info@aivized.com with any questions.",
        re: [
          "\\brefund(s| policy)?\\b",
          "\\bmoney back\\b",
          "\\b(cancel|cancellation) (policy|subscription|my subscription|plan)\\b",
          "\\b14 day\\b.*\\b(guarantee|refund|money)\\b",
          "\\b14 day money back\\b"
        ]
      },
      {
        id: "data-privacy",
        q: "How is my data handled?",
        a: "AIVized's privacy policy explains what personal data is collected, how it is used, and the rights you have. You can read it at [aivized.com/privacy-policy](https://www.aivized.com/privacy-policy). In this chat, the details you enter for a booking are used only to prepare and send your consultation request.",
        re: [
          "\\bprivacy\\b",
          "\\bdata (protection|security|safety|policy)\\b",
          "\\bgdpr\\b",
          "\\bpdpl\\b",
          "\\b(is|are) (my|our) (data|information) (safe|secure|protected|confidential)\\b",
          "\\bconfidential(ity)?\\b",
          "\\bnda\\b",
          "\\bterms (of service|and conditions)\\b",
          "\\bprivacy policy\\b"
        ]
      },
      {
        id: "case-studies",
        q: "Can I see examples of your work?",
        a: "Yes — you can see illustrative examples of AIVized engagements on the [Case Studies](https://www.aivized.com/case-studies) page. They cover the business type, challenge, approach, deliverables, and services used; client names and specific results are withheld. If you'd like to talk through a situation similar to yours, book a free consultation.",
        re: [
          "\\b(case studies|case study|examples?|portfolio|past (work|projects|clients)|previous (work|projects|clients)|sample work|success stories|testimonials?|references?)\\b",
          "\\b(show|see|view) (me )?(your )?(work|projects|results|examples)\\b",
          "\\bhave (you|aivized) (done|built|worked on|delivered) (this|something|similar|before)\\b",
          "\\b(experience|track record) (in|with|for)\\b"
        ]
      },
      {
        id: "measure-success",
        q: "How do you measure success?",
        a: "The outcomes to measure are agreed before work starts as part of the proposal. After launch, performance is tracked and the system is improved as the business changes — and optional managed support includes monitoring, maintenance, and continuous improvement.",
        re: [
          "\\bhow do (you|aivized) measure (success|results|roi|performance)\\b",
          "\\b(guarantee|guaranteed) (results|roi|success|ranking|rankings)\\b",
          "\\bdo (you|aivized) guarantee\\b",
          "\\bwhat (roi|results) can (i|we) expect\\b",
          "\\bhow (will|do) (you|we) (track|measure) (results|performance|success)\\b",
          "\\bkpis?\\b"
        ]
      },
      {
        id: "mobile-apps",
        q: "Do you develop mobile apps?",
        a: "AIVized's services cover AI Systems, Automations, SEO & GEO, Digital Marketing, Web Development (including custom web apps), Desktop Software Development for Windows and macOS, and UGC AI Videos. Native mobile app development is not listed as a service — email info@aivized.com if you'd like to check whether your requirement can be covered.",
        re: [
          "\\b(ios|android|iphone|mobile) apps?\\b",
          "\\bapp store\\b",
          "\\bplay store\\b",
          "\\bmobile (application|development|app development)\\b",
          "\\bnative app\\b"
        ]
      },
      {
        id: "free-consultation",
        q: "Is the first consultation free?",
        a: "Yes — every engagement starts with a free discovery call. We learn how your business works, where time or leads are being lost, and recommend the shortest path to a measurable result. You'll then receive a clear plan with scope, timeline, and a fixed written quote — no obligation.",
        re: [
          "\\bis (the |a |your )?(first |initial )?(consultation|discovery call|call|intro call) free\\b",
          "\\bfree (consultation|discovery call|intro call)\\b",
          "\\bdo (you|aivized) (offer|provide|give) (a )?free (consultation|call|discovery)",
          "\\bwhat does (the |a )?(consultation|discovery call) (cost|include)\\b"
        ]
      },
      {
        id: "engagement-models",
        q: "Do you offer retainers or one-off projects?",
        a: "Both. Clients can engage AIVized for a single project or as a long-term technology and growth partner. Every engagement starts with discovery and a written scope, timeline, and fixed quote. For ongoing work and managed support, monthly retainers are available.",
        re: [
          "\\b(retainer|retainers|monthly plan|monthly plans|subscription|subscriptions|ongoing partnership)\\b",
          "\\b(one off|one time|single) (project|engagement)\\b",
          "\\bhow (do|does) (your )?(pricing|engagement|billing) (work|model)\\b",
          "\\bpayment (terms|plan|plans|options)\\b",
          "\\bdo (you|aivized) offer (retainers?|payment plans?|monthly (plans?|billing))\\b"
        ]
      },
      {
        id: "timeline-and-pricing",
        skip: true,
        q: "How much does it cost and how long does a project take?",
        a: "Pricing depends on scope. After discovery, AIVized provides a fixed written quote with no obligation, and monthly retainers are available. Smaller automation and landing-page projects can be live in a few weeks; full websites, AI systems, and desktop applications typically take four to twelve weeks depending on scope and integrations."
      },
      {
        id: "chatbot-cost",
        skip: true,
        q: "How much does an AI chatbot cost in Dubai?",
        a: "Chatbot pricing depends on scope — including the channels you want covered (website, WhatsApp, or Instagram), the depth of custom training, and ongoing maintenance. AIVized provides a fixed written quote after discovery and offers optional managed support with monthly retainers."
      }
    ]
  };

  /* =====================================================================
   * 2. LANGUAGE ENGINE (pure, no DOM — testable in Node)
   * ===================================================================== */
  var STOPWORDS = (function () {
    var words = (
      "a an the is are am was were be been being do does did doing have has had having " +
      "i me my mine we us our ours you your yours he she it its they them their " +
      "to for of in on at with and or but if then than so as by from about into over after before " +
      "can could would should will shall may might must " +
      "what which who whom whose when where why how whats " +
      "this that these those there here it's im ive id ill youre " +
      "please tell know want need get got make made more most very much many " +
      "just also any some okay ok yes"
    ).split(" ");
    var set = {};
    for (var i = 0; i < words.length; i++) set[words[i]] = true;
    return set;
  })();

  function normalize(text) {
    return (
      " " +
      String(text == null ? "" : text)
        .toLowerCase()
        .replace(/[\u2018\u2019\u02bc]/g, "")
        .replace(/&/g, " and ")
        .replace(/[^a-z0-9+]+/g, " ")
        .replace(/\s+/g, " ")
        .trim() +
      " "
    );
  }

  function stem(word) {
    var w = String(word || "").toLowerCase();
    if (w.length > 5 && w.slice(-3) === "ies") return w.slice(0, -3) + "y";
    if (w.length > 5 && w.slice(-4) === "sses") return w.slice(0, -2);
    if (w.length > 5 && w.slice(-3) === "ing") return w.slice(0, -3);
    if (w.length > 5 && w.slice(-2) === "ed") return w.slice(0, -2);
    if (w.length > 4 && w.slice(-1) === "s" && w.slice(-2) !== "ss" && w.slice(-2) !== "us") return w.slice(0, -1);
    return w;
  }

  function contentTokens(text) {
    var parts = normalize(text).trim().split(" ").filter(Boolean);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var w = parts[i];
      if (STOPWORDS[w]) continue;
      var s = stem(w);
      if (s && !STOPWORDS[s]) out.push(s);
    }
    return out;
  }

  function pad(str) {
    return " " + String(str || "").replace(/\s+/g, " ").trim() + " ";
  }

  function createEngine(kb) {
    kb = kb || KB;

    var services = kb.services.map(function (s) {
      var singles = [];
      var phrases = [];
      s.keywords.forEach(function (k) {
        var nk = normalize(k).trim();
        if (!nk) return;
        if (nk.indexOf(" ") === -1) singles.push(stem(nk));
        else phrases.push(nk);
      });
      var namePhrase = normalize(s.name).trim();
      if (namePhrase.indexOf(" ") !== -1 && phrases.indexOf(namePhrase) === -1) phrases.push(namePhrase);
      return {
        service: s,
        singles: singles,
        phrases: phrases,
        namePhrase: namePhrase
      };
    });

    var faqs = kb.faqs.map(function (f, idx) {
      var regs = [];
      (f.re || []).forEach(function (src) {
        try {
          regs.push(new RegExp(src, "i"));
        } catch (e) {
          /* ignore malformed pattern */
        }
      });
      return {
        faq: f,
        idx: idx,
        regexes: regs,
        qTokens: contentTokens(f.q)
      };
    });

    var industries = kb.industries.map(function (ind) {
      return {
        industry: ind,
        keys: ind.keywords.map(function (k) {
          return normalize(k).trim();
        })
      };
    });

    function makeChip(label, extra) {
      var c = { label: label };
      if (extra) for (var k in extra) c[k] = extra[k];
      return c;
    }

    function bookChip(label) {
      return makeChip(label || "Book a free consultation", { action: "book" });
    }

    function serviceChip(service, label) {
      return makeChip(label || ("Tell me about " + service.name), { action: "askService", serviceId: service.id });
    }

    var defaultChips = function () {
      return [
        bookChip("Book a free consultation"),
        makeChip("What services do you offer?"),
        makeChip("How much does it cost?")
      ];
    };

    function getService(id) {
      for (var i = 0; i < kb.services.length; i++) if (kb.services[i].id === id) return kb.services[i];
      return null;
    }

    function getFaq(id) {
      for (var i = 0; i < kb.faqs.length; i++) if (kb.faqs[i].id === id) return kb.faqs[i];
      return null;
    }

    function scoreServices(norm, tokenSet) {
      var results = services.map(function (entry) {
        var score = 0;
        var i;
        for (i = 0; i < entry.phrases.length; i++) {
          var ph = entry.phrases[i];
          if (norm.indexOf(" " + ph + " ") !== -1) {
            score += 2 + ph.split(" ").length * 0.75;
          }
        }
        if (entry.namePhrase && norm.indexOf(" " + entry.namePhrase + " ") !== -1) score += 1.5;
        for (i = 0; i < entry.singles.length; i++) {
          if (tokenSet[entry.singles[i]]) score += 1.5;
        }
        return { entry: entry, service: entry.service, score: score };
      });
      results.sort(function (a, b) {
        return b.score - a.score || a.entry.service.num.localeCompare(b.entry.service.num);
      });
      return results;
    }

    function matchService(text) {
      var norm = normalize(text);
      var raw = norm.trim().split(" ").filter(Boolean);
      var tokenSet = {};
      raw.forEach(function (w) {
        tokenSet[w] = true;
        tokenSet[stem(w)] = true;
      });
      var ranked = scoreServices(norm, tokenSet);
      var best = ranked[0];
      if (!best || best.score < 1.5) return null;
      return { service: best.service, score: best.score, ranked: ranked };
    }

    function matchFaq(norm, tokens) {
      var best = null;
      for (var i = 0; i < faqs.length; i++) {
        var entry = faqs[i];
        if (entry.faq.skip) continue;
        var score = 0;
        var hits = 0;
        for (var r = 0; r < entry.regexes.length; r++) {
          var m = norm.match(entry.regexes[r]);
          if (m) {
            hits++;
            var wc = m[0].trim().split(/\s+/).length;
            score += 2.6 + Math.min(2.2, wc * 0.4);
          }
        }
        if (hits > 1) score = Math.min(score, 4.2 + (hits - 1) * 0.5);

        // Token overlap with the FAQ question (fallback for paraphrases)
        var overlap = 0;
        var qTokens = entry.qTokens;
        if (tokens.length >= 3 && qTokens.length >= 2) {
          for (var q = 0; q < qTokens.length; q++) if (tokens.indexOf(qTokens[q]) !== -1) overlap++;
          if (overlap >= 2) {
            var denom = Math.min(tokens.length, qTokens.length);
            score += overlap * 1.1 + (overlap / Math.max(1, denom)) * 1.4;
          }
        }
        if (score > 0 && (!best || score > best.score + 0.001)) {
          best = { entry: entry, score: score };
        }
      }
      if (!best || best.score < 2.9) return null;
      return best;
    }

    function matchIndustry(norm) {
      var best = null;
      for (var i = 0; i < industries.length; i++) {
        var entry = industries[i];
        var score = 0;
        for (var k = 0; k < entry.keys.length; k++) {
          var key = entry.keys[k];
          if (!key) continue;
          if (key.indexOf(" ") !== -1) {
            if (norm.indexOf(" " + key + " ") !== -1) score += 2 + key.split(" ").length * 0.5;
          } else if (norm.indexOf(" " + key + " ") !== -1) {
            score += 1.5;
          }
        }
        if (score > 0 && (!best || score > best.score)) best = { industry: entry.industry, score: score };
      }
      return best ? best.industry : null;
    }

    function findCity(norm) {
      for (var i = 0; i < kb.cities.length; i++) {
        var c = kb.cities[i];
        if (norm.indexOf(" " + normalize(c).trim() + " ") !== -1) return c;
      }
      return null;
    }

    /* ---- intent patterns (run on normalized text) ---- */
    var BOOKING_PATTERNS = [
      /\b(book|schedule|arrange|reserve|organi[sz]e|set up|setup|request|make)\b.*\b(appointment|call|consultation|meeting|demo|discovery|slot|time)\b/,
      /\bappointment(s)?\b/,
      /\b(discovery call|free consultation|free call|intro call|strategy call)\b/,
      /\b(i want|i would like|id like|i wish|i wanna) to (book|schedule|reserve)\b/,
      /\b(book now|book a call|book a consultation|book a meeting|schedule now|schedule a call|schedule appointment)\b/,
      /\b(i want|i would like|id like|i wanna|i need)\b.*\b(talk|speak|meet|connect|consult|hire|work with (you|aivized|your team))\b/,
      /\b(talk|speak) (to|with) (someone|somebody|a human|your team|the team|a person|an expert|sales|you)\b/,
      /\b(get|be) in touch\b/,
      /\b(contact|reach) (the |your )?team\b/,
      /\b(get|getting) started\b/,
      /\bstart (a|the|my) (project|engagement)\b/,
      /\b(book|schedule) (me|us|someone|a time|a slot)\b/,
      /\b(call|phone) (me|us)\b/,
      /\b(can|could|would|will) (you|someone|the team) (call|phone|contact|email|reach out to) (me|us)\b/,
      /\b(can|could|may|should) (i|we) (call|talk|speak|meet|book|schedule)\b/,
      /\b(are|is) (you|aivized) available for (a )?(call|chat|meeting)\b/,
      /\bhow (do|can) (i|we) (book|schedule|reserve|get started|start|begin)\b/,
      /\b(see|get|request|want|can i have) (a )?(demo|walkthrough|live demo)\b/,
      /\b(call|speak with|talk to) (me|us) back\b/
    ];

    var GREETING_RE = /^(hi|hello|hey|hiya|yo|salam|salaam|assalam[ou]?alaikum|good (morning|afternoon|evening|day))( there| aivized| team| bot| assistant)?$/;
    var THANKS_RE = /^(thanks|thank you|thank u|shukriya|great|awesome|perfect|ok|okay|cool|nice|got it|alright|lovely|wonderful)( so much| a lot| very much| indeed)?$/;
    var BYE_RE = /^(bye|goodbye|good bye|see you|see ya|talk later|take care|khuda hafiz|allah hafiz)$/;

    var SERVICES_LIST_RES = [
      /\b(what|which) (all )?(services|solutions) (do|does|are|can) (you|aivized|does aivized|you offer|you provide)/,
      /\bwhat (all )?(services|solutions) (do|does) (you|aivized) (offer|provide|have)/,
      /\bwhat do (you|aivized) (do|offer|provide)\b/,
      /\bwhat does (aivized|your company|the company) (do|offer|provide)\b/,
      /\bwhat can (you|aivized) do\b/,
      /\blist (all )?(your )?(services|solutions)\b/,
      /\btell me (about )?(all )?(your )?(services|solutions|what you (do|offer))\b/,
      /\b(your|the) (services|solutions|offerings) (overview|list)\b/,
      /\bservices overview\b/,
      /\ball (your )?services\b/,
      /\bwhat (do|does) (aivized|your company) offer\b/,
      /\b(ur|your) prof{1,2}e?s{1,2}ion\b/,
      /\b(ur|your) (job|work|occupation)\b/,
      /\bwhat (is|are) (ur|your) (job|work|occupation)\b/
    ];

    var PRICING_RE = /\b(price|prices|pricing|cost|costs|how much|quote|quotation|budget|fees?|charges?|rates?|expensive|afford|affordable|investment)\b/;
    var TIMELINE_RE = /\b(how long|how many (weeks|days|months)|timeline|timeframe|time frame|turnaround|how soon|how quickly|how fast|when (will|can|would) (it|my|our|the|a project)|how much time|duration)\b/;
    var CHATBOT_RE = /\b(chatbot|chatbots|chat bot|chat bots|ai chatbot|ai assistant|bot)\b/;

    var FALLBACK_TEXT =
      "I don't have a confirmed answer for that one yet — I'd rather not guess. I can help with **AIVized's services, pricing approach, timelines, process, or booking a free consultation**. For anything specific, email **info@aivized.com** or book a call and the team will give you a precise answer.";

    function answer(text) {
      var norm = normalize(text);
      var trimmed = norm.trim();
      var rawTokens = trimmed ? trimmed.split(" ") : [];
      var tokenSet = {};
      var stemmedTokens = [];
      rawTokens.forEach(function (w) {
        tokenSet[w] = true;
        tokenSet[stem(w)] = true;
      });
      var tokens = contentTokens(text);
      var i;

      if (!trimmed) {
        return { kind: "text", text: "Ask me anything about AIVized's services — or tap a button below to book a free consultation.", quickReplies: defaultChips() };
      }

      // 1) Booking intent
      var wantsBooking = false;
      for (i = 0; i < BOOKING_PATTERNS.length; i++) {
        if (BOOKING_PATTERNS[i].test(norm)) {
          wantsBooking = true;
          break;
        }
      }
      // FAQ overrides for "free consultation?" style information questions
      var freeConsultFaq = getFaq("free-consultation");
      var isInfoQuestion = /^(is|are|do|does|what|when|how|can you explain|tell me about)\b/.test(trimmed) && /\?\s*$/.test("") === false;
      if (wantsBooking && /^(is|are|do|does|what|when|where|why|who)\b/.test(trimmed) && !/\b(book|schedule)\b/.test(trimmed) && !/\b(i want|i would like|id like|i need|can i|can we|could i|could we)\b/.test(trimmed)) {
        // e.g. "Do you offer a free consultation?" / "What is a discovery call?" -> informational answer
        if (/\b(free consultation|free call|free discovery|free intro)\b/.test(trimmed) && freeConsultFaq) {
          return faqResponse(freeConsultFaq);
        }
        if (/\b(what is|whats|what happens|how does|explain|tell me about)\b.*\b(discovery call|consultation|process|intro call)\b/.test(trimmed)) {
          wantsBooking = false;
        }
      }
      if (wantsBooking) {
        var matched = matchService(text);
        return {
          kind: "startBooking",
          serviceId: matched ? matched.service.id : null
        };
      }

      // 2) Greeting / thanks / bye
      if (GREETING_RE.test(trimmed)) {
        return {
          kind: "text",
          text: "Hello! 👋 Welcome to **AIVized** — we build AI systems, automations, SEO & GEO, digital marketing, websites, and desktop software for UAE businesses. What would you like to explore?",
          quickReplies: [
            bookChip("Book a free consultation"),
            makeChip("What services do you offer?"),
            makeChip("How much does it cost?"),
            makeChip("How long does a project take?")
          ]
        };
      }
      if (THANKS_RE.test(trimmed)) {
        return {
          kind: "text",
          text: "You're welcome! 😊 Is there anything else I can help with — services, pricing, or booking a free consultation?",
          quickReplies: defaultChips()
        };
      }
      if (BYE_RE.test(trimmed)) {
        return {
          kind: "text",
          text: "Thanks for stopping by! If you'd like to talk to the team, you can book a free consultation here anytime or email **info@aivized.com**. 👋",
          quickReplies: [bookChip("Book a free consultation")]
        };
      }

      // 3) Industries (before services list so "what can you do for my gym?" gets a relevant answer)
      var industry = matchIndustry(norm);
      if (industry) {
        return {
          kind: "text",
          text:
            "Yes — AIVized works with **" + industry.name + "** businesses across the UAE. " + industry.summary +
            " You can see more on the [industry page](" + industry.url + "), or book a free consultation to talk through your workflow.",
          quickReplies: [
            bookChip("Book a free consultation"),
            makeChip("What services do you offer?")
          ]
        };
      }

      // 4) Services list
      var asksForList = trimmed === "services" || trimmed === "your services" || trimmed === "what services" || trimmed === "service";
      if (!asksForList) {
        for (i = 0; i < SERVICES_LIST_RES.length; i++) {
          if (SERVICES_LIST_RES[i].test(norm)) {
            asksForList = true;
            break;
          }
        }
      }
      if (asksForList) {
        return {
          kind: "services",
          text: "Here's what **AIVized** offers — tap any service to learn more:",
          quickReplies: [bookChip("Book a free consultation"), makeChip("How much does it cost?")]
        };
      }

      // 4) Pricing
      if (PRICING_RE.test(norm)) {
        var svcForPrice = matchService(text);
        var chatbotQ = CHATBOT_RE.test(norm) || /\bai\b/.test(norm) && /\bchat ?bot/.test(norm);
        if (CHATBOT_RE.test(norm) && /\b(cost|costs|price|pricing|how much|budget|fees?|charges?)\b/.test(norm)) {
          var costFaq = getFaq("chatbot-cost");
          return {
            kind: "text",
            text: costFaq ? costFaq.a : kb.pricing.chatbot,
            quickReplies: [
              bookChip("Book a free consultation"),
              makeChip("Tell me about AI Systems"),
              makeChip("What services do you offer?")
            ]
          };
        }
        var priceText = kb.pricing.model;
        if (svcForPrice) {
          priceText =
            "For **" + svcForPrice.service.name + "**, pricing depends on scope. " + kb.pricing.model;
        }
        return {
          kind: "text",
          text: priceText,
          quickReplies: [
            bookChip("Book a free consultation"),
            makeChip("How long does a project take?"),
            svcForPrice ? makeChip("What services do you offer?") : makeChip("What services do you offer?")
          ]
        };
      }

      // 5) Timeline
      if (TIMELINE_RE.test(norm)) {
        return {
          kind: "text",
          text: kb.pricing.timeline,
          quickReplies: [
            bookChip("Book a free consultation"),
            makeChip("How much does it cost?"),
            makeChip("What services do you offer?")
          ]
        };
      }

      // 6) FAQ matching
      var faqHit = matchFaq(norm, tokens);
      if (faqHit) return faqResponse(faqHit.entry.faq);

      // 8) Service matching
      var serviceRanked = scoreServices(norm, tokenSet);
      var bestSvc = serviceRanked[0];
      if (bestSvc && bestSvc.score >= 1.5) {
        return {
          kind: "service",
          serviceId: bestSvc.service.id,
          quickReplies: [
            bookChip("Book a free consultation"),
            makeChip("What services do you offer?"),
            makeChip("How much does it cost?")
          ]
        };
      }

      // 9) Generic "app" question
      if (/\b(app|apps|application|applications)\b/.test(norm)) {
        return {
          kind: "text",
          text: "AIVized builds custom **web apps** and **desktop applications for Windows and macOS**. Native mobile app development isn't listed as a service. Which one are you thinking of?",
          quickReplies: [
            makeChip("Tell me about Web Development", { action: "askService", serviceId: "web-development" }),
            makeChip("Tell me about Desktop Software Development", { action: "askService", serviceId: "desktop-software" }),
            bookChip("Book a free consultation")
          ]
        };
      }

      // 10) City mention
      var city = findCity(norm);
      if (city) {
        return {
          kind: "text",
          text:
            "Yes — AIVized works with businesses in **" + city + "** and across the UAE, with remote delivery and calls scheduled to suit your time zone. Which service are you interested in?",
          quickReplies: [
            bookChip("Book a free consultation"),
            makeChip("What services do you offer?"),
            makeChip("How much does it cost?")
          ]
        };
      }

      // 11) Fallback
      return {
        kind: "text",
        text: FALLBACK_TEXT,
        quickReplies: [
          bookChip("Book a free consultation"),
          makeChip("What services do you offer?"),
          makeChip("How much does it cost?")
        ]
      };
    }

    function faqResponse(faq) {
      var chips;
      if (faq.id === "free-consultation") {
        chips = [bookChip("Book a free consultation"), makeChip("What services do you offer?")];
      } else if (faq.id === "contact-details") {
        chips = [bookChip("Book a free consultation"), makeChip("What services do you offer?")];
      } else if (faq.id === "which-service-start" || faq.id === "process" || faq.id === "why-aivized" || faq.id === "engagement-models") {
        chips = [bookChip("Book a free consultation"), makeChip("What services do you offer?"), makeChip("How long does a project take?")];
      } else {
        chips = [bookChip("Book a free consultation"), makeChip("What services do you offer?"), makeChip("How much does it cost?")];
      }
      return { kind: "text", text: faq.a, quickReplies: chips };
    }

    return {
      kb: kb,
      normalize: normalize,
      getService: getService,
      getFaq: getFaq,
      matchService: matchService,
      matchIndustry: matchIndustry,
      matchFaq: matchFaq,
      findCity: findCity,
      answer: answer
    };
  }

  /* =====================================================================
   * 3. CONFIG, ICONS & STYLES
   * ===================================================================== */
  var DEFAULT_CONFIG = {
    brandName: "AIVized",
    assistantName: "AIVized AI Assistant",
    contactUrl: "https://www.aivized.com/contact",
    notificationEmail: "info@aivized.com",
    logoUrl: "",
    primaryColor: "#BC542F",
    accentColor: "#2F6B4F",
    // Integrations (all optional)
    bookingEndpoint: "",
    bookingUrl: "",
    apiEndpoint: "",
    // Behaviour
    autoOpen: false,
    openDelayMs: 550,
    teaser: true,
    teaserDelayMs: 4500,
    teaserText: "Need help choosing a service? Book a free consultation.",
    showFooter: true,
    persistSession: true,
    zIndex: 2147483000,
    welcome:
      "Hi 👋 I'm the **AIVized AI Assistant**. I can explain our services, share how pricing and timelines work, and book you a **free consultation** with the team. What can I help you with?",
    onOpen: null,
    onBooking: null
  };

  var ICON = {
    chat:
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    send:
      '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4Z"/></svg>',
    calendar:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  var CSS = [
    ":host{all:initial}",
    ".aw-root{--aw-primary:" + DEFAULT_CONFIG.primaryColor + ";--aw-primary-dark:#9C4122;--aw-primary-soft:#FBF0EA;--aw-ink:#181D25;--aw-muted:#5C6673;--aw-surface:#FAF8F3;--aw-surface-2:#F3EEE6;--aw-border:#E8E1D7;--aw-border-strong:#D9CFC2;--aw-green:#2F6B4F;--aw-white:#fff;--aw-shadow:0 28px 70px -22px rgba(24,29,37,.35),0 8px 24px -12px rgba(24,29,37,.18);",
    "position:fixed;inset:0;z-index:2147483000;pointer-events:none;font-family:'Manrope',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;font-size:14px;line-height:1.5;color:var(--aw-ink);text-align:left;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}",
    ".aw-root *,.aw-root *::before,.aw-root *::after{box-sizing:border-box}",
    ".aw-root button{cursor:pointer;font-family:inherit}",
    ".aw-root input{font-family:inherit}",
    ".aw-root a{color:inherit}",
    ".aw-root [hidden]{display:none!important}",
    ".aw-root p{margin:0 0 6px}.aw-root p:last-child{margin-bottom:0}",
    ".aw-root strong{font-weight:700}",

    /* Launcher */
    ".aw-launcher{position:fixed;right:24px;bottom:24px;width:62px;height:62px;padding:0;border:0;border-radius:50%;background:transparent;pointer-events:auto;transition:transform .22s ease;outline:none;box-shadow:0 16px 36px -10px rgba(24,29,37,.38),0 4px 14px rgba(24,29,37,.16)}",
    ".aw-launcher:hover{transform:translateY(-2px) scale(1.04)}",
    ".aw-launcher:active{transform:scale(.96)}",
    ".aw-launcher:focus-visible .aw-launcher-inner{outline:3px solid rgba(188,84,47,.5);outline-offset:3px}",
    ".aw-launcher-inner{position:relative;width:100%;height:100%;border-radius:50%;display:flex;align-items:center;justify-content:center;overflow:hidden;background:linear-gradient(145deg,#D26A45 0%,#BC542F 55%,#A84726 100%);color:#fff;transition:background .2s ease}",
    ".aw-launcher-inner::after{content:'';position:absolute;inset:0;border-radius:50%;border:1px solid rgba(255,255,255,.35);pointer-events:none}",
    ".aw-has-logo .aw-launcher-inner{background:#fff}",
    ".aw-launcher-logo{width:58px;height:58px;object-fit:contain;display:block;border-radius:50%}",
    ".aw-ico-open,.aw-ico-close{display:flex;align-items:center;justify-content:center}",
    ".aw-ico-close{display:none}",
    ".aw-root[data-open='true'] .aw-ico-open{display:none}",
    ".aw-root[data-open='true'] .aw-ico-close{display:flex}",
    ".aw-root[data-open='true'] .aw-launcher-inner{background:var(--aw-ink)}",
    ".aw-root[data-open='true'] .aw-launcher-inner::after{border-color:rgba(255,255,255,.18)}",
    ".aw-launcher::before{content:'';position:absolute;inset:-5px;border-radius:50%;border:2px solid rgba(188,84,47,.38);animation:aw-ring 2.6s ease-out infinite;pointer-events:none}",
    ".aw-root[data-open='true'] .aw-launcher::before,.aw-seen .aw-launcher::before{animation:none;opacity:0}",
    ".aw-root[data-open='true'] .aw-launcher{box-shadow:0 12px 30px -8px rgba(24,29,37,.4)}",
    ".aw-unread{position:absolute;top:2px;right:2px;width:15px;height:15px;border-radius:50%;background:#2F9E6B;border:2.5px solid #fff;box-shadow:0 2px 6px rgba(24,29,37,.25);z-index:2}",
    ".aw-seen .aw-unread{display:none}",
    "@keyframes aw-ring{0%{transform:scale(.92);opacity:.9}70%{transform:scale(1.28);opacity:0}100%{transform:scale(1.28);opacity:0}}",

    /* Teaser */
    ".aw-teaser{position:fixed;right:100px;bottom:30px;max-width:286px;background:#fff;border:1px solid var(--aw-border);border-radius:18px 18px 4px 18px;box-shadow:0 20px 44px -18px rgba(24,29,37,.4);padding:12px 12px 12px 14px;display:flex;align-items:flex-start;gap:8px;pointer-events:auto;animation:aw-rise .38s cubic-bezier(.16,1,.3,1) both}",
    ".aw-teaser-main{display:flex;align-items:flex-start;gap:10px;border:0;background:transparent;padding:0;text-align:left;color:var(--aw-ink);flex:1}",
    ".aw-teaser-dot{flex-shrink:0;width:30px;height:30px;border-radius:10px;background:var(--aw-primary-soft);color:var(--aw-primary-dark);display:flex;align-items:center;justify-content:center;font-weight:800;font-family:'Fraunces',Georgia,serif;font-size:15px;overflow:hidden}",
    ".aw-teaser-dot img{width:100%;height:100%;object-fit:contain;background:#fff}",
    ".aw-teaser-copy strong{display:block;font-size:12.5px;font-weight:800;margin-bottom:1px}",
    ".aw-teaser-copy span{display:block;font-size:12px;line-height:1.45;color:var(--aw-muted)}",
    ".aw-teaser-x{flex-shrink:0;width:24px;height:24px;padding:0;border:0;border-radius:50%;background:var(--aw-surface);color:var(--aw-muted);display:flex;align-items:center;justify-content:center;font-size:13px;line-height:1}",
    ".aw-teaser-x:hover{background:var(--aw-surface-2);color:var(--aw-ink)}",
    "@keyframes aw-rise{from{opacity:0;transform:translateY(10px) scale(.96)}to{opacity:1;transform:none}}",

    /* Panel */
    ".aw-panel{position:fixed;right:24px;bottom:100px;width:394px;max-width:calc(100vw - 28px);height:min(668px,calc(100vh - 126px));height:min(668px,calc(100dvh - 126px));display:flex;flex-direction:column;overflow:hidden;background:var(--aw-surface);border:1px solid var(--aw-border);border-radius:24px;box-shadow:var(--aw-shadow);pointer-events:auto;transform-origin:calc(100% - 30px) calc(100% + 42px);animation:aw-pop .32s cubic-bezier(.16,1,.3,1) both}",
    "@keyframes aw-pop{from{opacity:0;transform:translateY(16px) scale(.94)}to{opacity:1;transform:none}}",

    /* Header */
    ".aw-header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:13px 14px 13px 16px;background:linear-gradient(135deg,#FFFFFF 0%,#FAF3EA 100%);border-bottom:1px solid var(--aw-border);flex-shrink:0}",
    ".aw-brand{display:flex;align-items:center;gap:10px;min-width:0}",
    ".aw-avatar{width:40px;height:40px;border-radius:13px;background:var(--aw-ink);color:#fff;font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:20px;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;box-shadow:0 8px 18px -8px rgba(24,29,37,.45)}",
    ".aw-avatar img{width:100%;height:100%;object-fit:contain;background:#fff;padding:3px}",
    ".aw-title{margin:0;font-family:'Fraunces',Georgia,'Times New Roman',serif;font-weight:600;font-size:16px;line-height:1.2;letter-spacing:-.01em;color:var(--aw-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".aw-status{margin:3px 0 0;display:flex;align-items:center;gap:5px;font-size:11px;color:var(--aw-muted);white-space:nowrap}",
    ".aw-dot{width:6px;height:6px;border-radius:50%;background:#2F9E6B;box-shadow:0 0 0 3px rgba(47,158,107,.16);flex-shrink:0}",
    ".aw-head-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}",
    ".aw-head-book{border:1px solid rgba(188,84,47,.3);background:var(--aw-primary-soft);color:var(--aw-primary-dark);font-size:11.5px;font-weight:800;padding:7px 11px;border-radius:999px;line-height:1;transition:all .16s ease;white-space:nowrap}",
    ".aw-head-book:hover{background:#F6E3D8;border-color:rgba(188,84,47,.55)}",
    ".aw-close{width:32px;height:32px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--aw-muted);display:flex;align-items:center;justify-content:center;transition:all .16s ease}",
    ".aw-close:hover{background:var(--aw-surface-2);color:var(--aw-ink)}",

    /* Messages */
    ".aw-messages{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:16px 15px 8px;display:flex;flex-direction:column;gap:10px;background:radial-gradient(120% 55% at 100% 0%,rgba(188,84,47,.06) 0%,rgba(188,84,47,0) 60%),var(--aw-surface);scrollbar-width:thin;scrollbar-color:#D9CFC2 transparent}",
    ".aw-messages::-webkit-scrollbar{width:6px}",
    ".aw-messages::-webkit-scrollbar-thumb{background:#D9CFC2;border-radius:99px}",
    ".aw-msg{display:flex;align-items:flex-end;gap:8px;max-width:100%;animation:aw-msg-in .24s ease both}",
    ".aw-msg.aw-user{justify-content:flex-end}",
    "@keyframes aw-msg-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}",
    ".aw-avatar-sm{width:24px;height:24px;border-radius:8px;background:var(--aw-ink);color:#fff;font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-bottom:2px;overflow:hidden}",
    ".aw-avatar-sm img{width:100%;height:100%;object-fit:contain;background:#fff;padding:2px}",
    ".aw-bubble{max-width:84%;padding:10px 13px;border-radius:4px 16px 16px 16px;background:#fff;border:1px solid var(--aw-border);color:var(--aw-ink);font-size:13.5px;line-height:1.55;box-shadow:0 1px 2px rgba(24,29,37,.04);overflow-wrap:anywhere}",
    ".aw-bubble a{color:var(--aw-primary-dark);font-weight:700;text-decoration:underline;text-underline-offset:2px}",
    ".aw-user .aw-bubble{background:linear-gradient(145deg,#C85C36,#B54E2B);border-color:transparent;color:#fff;border-radius:16px 16px 4px 16px;box-shadow:0 8px 18px -10px rgba(188,84,47,.65)}",
    ".aw-card-row{display:block;width:100%}",
    ".aw-card-row .aw-card{width:100%}",

    /* Cards */
    ".aw-card{background:#fff;border:1px solid var(--aw-border);border-radius:18px;padding:15px 15px 14px;box-shadow:0 12px 28px -20px rgba(24,29,37,.4)}",
    ".aw-card-eyebrow{margin:0 0 6px;font-size:10px;font-weight:800;letter-spacing:.15em;text-transform:uppercase;color:var(--aw-primary)}",
    ".aw-card-title{margin:0 0 3px;font-family:'Fraunces',Georgia,serif;font-size:21px;font-weight:600;line-height:1.14;letter-spacing:-.01em;color:var(--aw-ink)}",
    ".aw-card-tag{margin:0 0 9px;font-size:12.5px;font-weight:700;color:var(--aw-primary-dark)}",
    ".aw-card-desc{margin:0 0 10px;font-size:13px;line-height:1.55;color:#3B4450}",
    ".aw-feature-list{list-style:none;margin:0 0 11px;padding:0;display:flex;flex-direction:column;gap:5px}",
    ".aw-feature-list li{position:relative;padding-left:20px;font-size:12.5px;line-height:1.45;color:#2E3742}",
    ".aw-feature-list li::before{content:'';position:absolute;left:0;top:3px;width:13px;height:13px;border-radius:50%;background:var(--aw-primary-soft);border:1px solid rgba(188,84,47,.28)}",
    ".aw-feature-list li::after{content:'';position:absolute;left:4px;top:6.5px;width:4.5px;height:2.5px;border-left:1.6px solid var(--aw-primary);border-bottom:1.6px solid var(--aw-primary);transform:rotate(-45deg)}",
    ".aw-outcome{margin:0 0 12px;padding:9px 11px;border-radius:12px;background:var(--aw-surface);border:1px solid var(--aw-border);font-size:12px;line-height:1.45;color:#3B4450}",
    ".aw-outcome strong{display:block;margin-bottom:2px;font-size:9.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--aw-muted)}",
    ".aw-card-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px}",
    ".aw-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:9px 14px;border-radius:999px;border:1px solid transparent;font-family:inherit;font-size:12.5px;font-weight:800;line-height:1.2;text-decoration:none;transition:all .18s ease;cursor:pointer}",
    ".aw-btn-primary{background:var(--aw-primary);color:#fff;box-shadow:0 8px 18px -8px rgba(188,84,47,.65)}",
    ".aw-btn-primary:hover{background:var(--aw-primary-dark);transform:translateY(-1px)}",
    ".aw-btn-ghost{background:#fff;border-color:var(--aw-border-strong);color:var(--aw-ink)}",
    ".aw-btn-ghost:hover{border-color:var(--aw-primary);color:var(--aw-primary-dark);background:var(--aw-primary-soft)}",
    ".aw-text-link{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:800;color:var(--aw-primary-dark);text-decoration:none}",
    ".aw-text-link:hover{text-decoration:underline}",
    ".aw-link-row{display:flex;flex-wrap:wrap;gap:12px;margin-top:10px}",

    /* Services overview card */
    ".aw-svc-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:8px}",
    ".aw-svc-head-title{margin:0;font-family:'Fraunces',Georgia,serif;font-size:18px;font-weight:600;color:var(--aw-ink);line-height:1.2}",
    ".aw-svc-head-count{font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--aw-primary)}",
    ".aw-svc-row{display:flex;width:100%;align-items:center;gap:8px;margin-top:6px;padding:9px 10px;text-align:left;background:#fff;border:1px solid var(--aw-border);border-radius:13px;color:var(--aw-ink);transition:all .18s ease}",
    ".aw-svc-row:hover{border-color:rgba(188,84,47,.55);background:#FFFBF8;transform:translateX(2px)}",
    ".aw-svc-num{width:20px;flex-shrink:0;font-family:'Fraunces',Georgia,serif;font-size:12.5px;font-weight:600;color:var(--aw-primary)}",
    ".aw-svc-meta{flex:1;min-width:0}",
    ".aw-svc-name{display:block;font-size:13px;font-weight:800;line-height:1.25}",
    ".aw-svc-tag{display:block;margin-top:1px;font-size:11.5px;line-height:1.35;color:var(--aw-muted)}",
    ".aw-svc-arrow{flex-shrink:0;display:flex;color:var(--aw-primary)}",
    ".aw-svc-foot{margin-top:11px}",

    /* Summary + confirmation */
    ".aw-ref{display:inline-flex;align-items:center;gap:6px;margin-bottom:9px;padding:4px 10px;border-radius:999px;background:var(--aw-primary-soft);border:1px dashed rgba(188,84,47,.45);color:var(--aw-primary-dark);font-size:11px;font-weight:800;letter-spacing:.06em}",
    ".aw-summary{margin:8px 0 12px;border-top:1px solid var(--aw-border)}",
    ".aw-summary-row{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;padding:7px 0;border-bottom:1px solid var(--aw-border);font-size:12.5px}",
    ".aw-summary-row dt{margin:0;flex-shrink:0;color:var(--aw-muted)}",
    ".aw-summary-row dd{margin:0;text-align:right;font-weight:700;color:var(--aw-ink);overflow-wrap:anywhere}",
    ".aw-confirm-head{display:flex;align-items:center;gap:9px;margin-bottom:6px}",
    ".aw-confirm-ico{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;background:rgba(47,107,79,.13);color:var(--aw-green);font-weight:800;font-size:14px}",
    ".aw-confirm-ico.aw-warn{background:#FDF1E4;color:#A45A1E}",
    ".aw-confirm-title{margin:0;font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:600;line-height:1.2;color:var(--aw-ink)}",
    ".aw-confirm-note{margin:8px 0 0;font-size:11px;line-height:1.45;color:var(--aw-muted)}",

    /* Typing */
    ".aw-typing{display:inline-flex;align-items:center;gap:4px;padding:12px 14px}",
    ".aw-typing span{width:6px;height:6px;border-radius:50%;background:#B7A99B;animation:aw-bounce 1.1s infinite ease-in-out}",
    ".aw-typing span:nth-child(2){animation-delay:.15s}.aw-typing span:nth-child(3){animation-delay:.3s}",
    "@keyframes aw-bounce{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-4px);opacity:1}}",

    /* Quick replies */
    ".aw-quick{display:flex;flex-wrap:wrap;gap:7px;padding:4px 15px 10px;flex-shrink:0;max-height:172px;overflow-y:auto;scrollbar-width:thin}",
    ".aw-quick:empty{display:none}",
    ".aw-chip{padding:7px 12px;border-radius:999px;border:1px solid var(--aw-border-strong);background:#fff;color:var(--aw-primary-dark);font-family:inherit;font-size:12px;font-weight:800;line-height:1.25;transition:all .16s ease;text-align:left}",
    ".aw-chip:hover{border-color:var(--aw-primary);background:var(--aw-primary-soft);transform:translateY(-1px)}",
    ".aw-quick.aw-disabled{opacity:.55;pointer-events:none}",

    /* Composer */
    ".aw-form{display:flex;align-items:center;gap:8px;padding:10px 12px 9px 15px;background:#fff;border-top:1px solid var(--aw-border);flex-shrink:0}",
    ".aw-input{flex:1;min-width:0;height:42px;padding:0 15px;border:1px solid transparent;border-radius:999px;background:var(--aw-surface);color:var(--aw-ink);font-size:13.5px;outline:none;transition:all .16s ease}",
    ".aw-input::placeholder{color:#8A8F98}",
    ".aw-input:focus{border-color:rgba(188,84,47,.55);background:#fff;box-shadow:0 0 0 3px rgba(188,84,47,.12)}",
    ".aw-send{width:42px;height:42px;padding:0;flex-shrink:0;border:0;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--aw-primary);color:#fff;box-shadow:0 8px 18px -8px rgba(188,84,47,.65);transition:all .18s ease}",
    ".aw-send:hover{background:var(--aw-primary-dark);transform:translateY(-1px)}",
    ".aw-send:disabled{opacity:.4;cursor:default;transform:none;box-shadow:none}",
    ".aw-foot{margin:0;padding:0 15px 9px;background:#fff;font-size:10px;line-height:1.4;color:#8A8F98;text-align:center;flex-shrink:0}",
    ".aw-foot a{color:#6B7280;text-decoration:underline}",
    ".aw-root button:focus-visible,.aw-root a:focus-visible{outline:3px solid rgba(188,84,47,.4);outline-offset:2px}",
    ".aw-input:focus-visible{outline:none}",

    /* Mobile / narrow tablet: full-screen sheet */
    "@media (max-width:860px){",
    ".aw-launcher{right:16px;bottom:16px;width:58px;height:58px}",
    ".aw-launcher-logo{width:54px;height:54px}",
    ".aw-teaser{display:none!important}",
    ".aw-panel{top:0;right:0;bottom:0;left:0;width:100%;max-width:none;height:100%;height:100dvh;border:0;border-radius:0;transform-origin:bottom center;animation:aw-sheet .28s ease both}",
    ".aw-header{padding-top:max(13px,env(safe-area-inset-top))}",
    ".aw-form{padding-bottom:max(9px,env(safe-area-inset-bottom))}",
    ".aw-foot{padding-bottom:max(9px,env(safe-area-inset-bottom))}",
    ".aw-root[data-open='true'] .aw-launcher{display:none}",
    ".aw-input{font-size:16px}",
    ".aw-bubble{max-width:88%}",
    "}",
    "@keyframes aw-sheet{from{opacity:.4;transform:translateY(26px)}to{opacity:1;transform:none}}",
    "@media (prefers-reduced-motion:reduce){.aw-root *,.aw-root *::before,.aw-root *::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}"
  ].join("");

  /* Small DOM / utility helpers */
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  function wait(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }
  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }
  function safeStorageSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (e) {
      /* storage blocked — ignore */
    }
  }
  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  /* =====================================================================
   * 4. WIDGET STATE, MOUNTING, OPEN/CLOSE
   * ===================================================================== */
  var state = {
    mounted: false,
    config: null,
    engine: null,
    sessionId: "",
    isOpen: false,
    openedOnce: false,
    started: false,
    busy: false,
    transcript: [],
    quickReplies: [],
    flow: { active: false, step: null, data: {} },
    bookings: {},
    lastBooking: null,
    welcomePromise: null,
    reduceMotion: false
  };
  var els = {};
  var root = null;

  function mergeConfig(userConfig) {
    var out = {};
    var key;
    for (key in DEFAULT_CONFIG) out[key] = DEFAULT_CONFIG[key];
    userConfig = userConfig || {};
    for (key in userConfig) {
      if (userConfig[key] !== undefined) out[key] = userConfig[key];
    }
    return out;
  }

  function injectFonts() {
    if (document.getElementById("aw-fonts")) return;
    var link = document.createElement("link");
    link.id = "aw-fonts";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(link);
  }

  function panelTemplate() {
    return (
      '<div class="aw-root" data-open="false">' +
      '  <div class="aw-teaser" role="status" hidden>' +
      '    <button type="button" class="aw-teaser-main" data-aw-teaser-open>' +
      '      <span class="aw-teaser-dot" data-aw-teaser-icon aria-hidden="true">A</span>' +
      '      <span class="aw-teaser-copy"><strong data-aw-teaser-title>Chat with us</strong><span data-aw-teaser-text></span></span>' +
      "    </button>" +
      '    <button type="button" class="aw-teaser-x" data-aw-teaser-close aria-label="Dismiss chat invitation">✕</button>' +
      "  </div>" +
      '  <section class="aw-panel" id="aw-panel" role="dialog" aria-label="AI Assistant" aria-modal="false" hidden>' +
      '    <header class="aw-header">' +
      '      <div class="aw-brand">' +
      '        <div class="aw-avatar" data-aw-avatar aria-hidden="true">A</div>' +
      '        <div style="min-width:0">' +
      '          <h2 class="aw-title" data-aw-title>AI Assistant</h2>' +
      '          <p class="aw-status"><span class="aw-dot"></span><span data-aw-status>Online · replies instantly</span></p>' +
      "        </div>" +
      "      </div>" +
      '      <div class="aw-head-actions">' +
      '        <button class="aw-head-book" type="button" data-aw-head-book>Book a call</button>' +
      '        <button class="aw-close" type="button" data-aw-close aria-label="Close chat">' + ICON.close + "</button>" +
      "      </div>" +
      "    </header>" +
      '    <div class="aw-messages" data-aw-messages role="log" aria-live="polite" aria-relevant="additions"></div>' +
      '    <div class="aw-quick" data-aw-quick aria-label="Quick replies"></div>' +
      '    <form class="aw-form" data-aw-form autocomplete="off" novalidate>' +
      '      <input class="aw-input" data-aw-input type="text" placeholder="Ask about services, pricing, or book a call…" maxlength="600" aria-label="Type your message" autocomplete="off" enterkeyhint="send">' +
      '      <button class="aw-send" type="submit" data-aw-send aria-label="Send message">' + ICON.send + "</button>" +
      "    </form>" +
      '    <p class="aw-foot">AI assistant · answers based on our services · <a data-aw-foot-link href="https://www.aivized.com/contact" target="_blank" rel="noopener noreferrer">Contact the team</a></p>' +
      "  </section>" +
      '  <button class="aw-launcher" type="button" data-aw-launcher aria-label="Open AI Assistant" aria-expanded="false" aria-controls="aw-panel">' +
      '    <span class="aw-launcher-inner">' +
      '      <span class="aw-ico-open" data-aw-launcher-open></span>' +
      '      <span class="aw-ico-close">' + ICON.close + "</span>" +
      "    </span>" +
      '    <span class="aw-unread" aria-hidden="true"></span>' +
      "  </button>" +
      "</div>"
    );
  }

  function defaultLauncherIcon() {
    var open = els.launcherOpen;
    if (open) open.innerHTML = ICON.chat;
    if (els.avatar) els.avatar.textContent = "A";
    if (els.teaserIcon) els.teaserIcon.textContent = "A";
    if (els.root) els.root.classList.remove("aw-has-logo");
  }

  function applyBrand() {
    var cfg = state.config;
    els.title.textContent = cfg.assistantName;
    els.panel.setAttribute("aria-label", cfg.assistantName);
    els.launcher.setAttribute("aria-label", "Open " + cfg.assistantName);
    els.teaserTitle.textContent = "Chat with " + cfg.brandName;
    els.teaserText.textContent = cfg.teaserText;
    els.panel.querySelector("[data-aw-head-book]").textContent = cfg.bookLabel || "Book a call";
    if (cfg.footNote) els.foot.textContent = cfg.footNote;
    if (els.footLink) {
      els.footLink.href = cfg.contactUrl || "https://www.aivized.com/contact";
      els.footLink.target = "_blank";
      els.footLink.rel = "noopener noreferrer";
    }
    els.foot.hidden = !cfg.showFooter;
    if (els.root) {
      els.root.style.setProperty("--aw-primary", cfg.primaryColor || DEFAULT_CONFIG.primaryColor);
      els.root.style.setProperty("--aw-green", cfg.accentColor || DEFAULT_CONFIG.accentColor);
    }
    if (els.host && cfg.zIndex) els.host.style.zIndex = String(cfg.zIndex);

    if (cfg.logoUrl) {
      var img = new Image();
      img.className = "aw-launcher-logo";
      img.alt = "";
      img.decoding = "async";
      img.onload = function () {
        els.launcherOpen.innerHTML = "";
        els.launcherOpen.appendChild(img);
        var a = new Image();
        a.alt = "";
        a.src = cfg.logoUrl;
        els.avatar.innerHTML = "";
        els.avatar.appendChild(a);
        var ti = new Image();
        ti.alt = "";
        ti.src = cfg.logoUrl;
        els.teaserIcon.innerHTML = "";
        els.teaserIcon.appendChild(ti);
        if (els.root) els.root.classList.add("aw-has-logo");
      };
      img.onerror = function () {
        defaultLauncherIcon();
      };
      img.src = cfg.logoUrl;
    } else {
      defaultLauncherIcon();
    }
  }

  function init(userConfig) {
    if (typeof window === "undefined" || typeof document === "undefined") return null;
    if (state.mounted) {
      if (userConfig) {
        state.config = mergeConfig(Object.assign({}, state.config, userConfig));
        applyBrand();
      }
      return getApi();
    }
    if (window.__AIVIZED_CHAT_MOUNTED__ && document.getElementById("aivized-chat-root")) {
      return window.AIVizedChat || null;
    }

    injectFonts();
    state.config = mergeConfig(userConfig || window.AIVizedChatConfig || {});
    state.engine = createEngine(KB);
    state.reduceMotion =
      typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (state.config.persistSession === false) {
      state.sessionId =
        (window.crypto && typeof window.crypto.randomUUID === "function" && window.crypto.randomUUID()) ||
        "aw-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
    } else {
      try {
        state.sessionId = safeStorageGet("aivized_chat_session") || "";
      } catch (e) {}
      if (!state.sessionId) {
        state.sessionId =
          (window.crypto && typeof window.crypto.randomUUID === "function" && window.crypto.randomUUID()) ||
          "aw-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
        safeStorageSet("aivized_chat_session", state.sessionId);
      }
    }

    var host = document.createElement("div");
    host.id = "aivized-chat-root";
    host.style.position = "fixed";
    host.style.inset = "0";
    host.style.zIndex = String(state.config.zIndex || DEFAULT_CONFIG.zIndex);
    host.style.pointerEvents = "none";
    (document.body || document.documentElement).appendChild(host);
    els.host = host;
    root = host.attachShadow({ mode: "open" });
    root.innerHTML = "<style>" + CSS + "</style>" + panelTemplate();

    function q(sel) {
      return root.querySelector(sel);
    }
    els.launcher = q("[data-aw-launcher]");
    els.launcherOpen = q("[data-aw-launcher-open]");
    els.teaser = q(".aw-teaser");
    els.teaserMain = q("[data-aw-teaser-open]");
    els.teaserClose = q("[data-aw-teaser-close]");
    els.teaserTitle = q("[data-aw-teaser-title]");
    els.teaserText = q("[data-aw-teaser-text]");
    els.teaserIcon = q("[data-aw-teaser-icon]");
    els.panel = q("[data-aw-panel], #aw-panel");
    els.avatar = q("[data-aw-avatar]");
    els.title = q("[data-aw-title]");
    els.status = q("[data-aw-status]");
    els.headBook = q("[data-aw-head-book]");
    els.close = q("[data-aw-close]");
    els.messages = q("[data-aw-messages]");
    els.quick = q("[data-aw-quick]");
    els.form = q("[data-aw-form]");
    els.input = q("[data-aw-input]");
    els.send = q("[data-aw-send]");
    els.foot = q(".aw-foot");
    els.footLink = q("[data-aw-foot-link]");
    els.root = q(".aw-root");

    if (state.config.zIndex && els.host) els.host.style.zIndex = String(state.config.zIndex);
    state.mounted = true;
    window.__AIVIZED_CHAT_MOUNTED__ = true;

    applyBrand();
    bindEvents();
    loadBookings();
    updateSendState();

    if (state.config.autoOpen) {
      setTimeout(function () {
        if (!state.openedOnce) openChat({ focus: false });
      }, Math.max(0, state.config.openDelayMs || 0));
    } else {
      maybeShowTeaser();
    }
    return getApi();
  }

  function maybeShowTeaser() {
    var cfg = state.config;
    if (!cfg || !cfg.teaser) return;
    if (safeStorageGet("aivized_chat_teaser_seen") === "1") return;
    setTimeout(function () {
      if (!state.mounted || state.isOpen || state.openedOnce) return;
      els.teaser.hidden = false;
    }, Math.max(0, cfg.teaserDelayMs || 0));
  }

  function dismissTeaser(remember) {
    if (!els.teaser) return;
    els.teaser.hidden = true;
    if (remember) safeStorageSet("aivized_chat_teaser_seen", "1");
  }

  function openChat(opts) {
    opts = opts || {};
    if (!state.mounted || state.isOpen) return;
    state.isOpen = true;
    state.openedOnce = true;
    els.root.dataset.open = "true";
    els.panel.hidden = false;
    els.launcher.setAttribute("aria-expanded", "true");
    els.launcher.setAttribute("aria-label", "Close " + state.config.assistantName);
    els.root.classList.add("aw-seen");
    dismissTeaser(true);
    if (!state.started) {
      state.started = true;
      state.welcomePromise = runWelcome();
    }
    if (opts.focus !== false) {
      setTimeout(function () {
        if (window.innerWidth > 860) {
          try {
            els.input.focus({ preventScroll: true });
          } catch (e) {
            els.input.focus();
          }
        }
      }, 240);
    }
    if (typeof state.config.onOpen === "function") {
      try {
        state.config.onOpen();
      } catch (e) {}
    }
    scrollToBottom();
  }

  function closeChat() {
    if (!state.mounted || !state.isOpen) return;
    state.isOpen = false;
    els.root.dataset.open = "false";
    els.panel.hidden = true;
    els.launcher.setAttribute("aria-expanded", "false");
    els.launcher.setAttribute("aria-label", "Open " + state.config.assistantName);
  }

  function toggleChat() {
    if (state.isOpen) closeChat();
    else openChat();
  }

  function configure(partial) {
    if (!state.mounted) return init(partial);
    state.config = mergeConfig(Object.assign({}, state.config, partial || {}));
    applyBrand();
    return getApi();
  }

  /* =====================================================================
   * 5. MESSAGE RENDERING, QUICK REPLIES & CARDS
   * ===================================================================== */
  function scrollToBottom() {
    if (!els.messages) return;
    els.messages.scrollTop = els.messages.scrollHeight;
  }

  function updateSendState() {
    if (!els.send || !els.input) return;
    els.send.disabled = state.busy || !els.input.value.trim();
  }

  function setBusyUI(busy) {
    if (!els.form) return;
    els.form.classList.toggle("aw-busy", !!busy);
    els.quick.classList.toggle("aw-disabled", !!busy);
    updateSendState();
  }

  function recordBot(text) {
    if (!text) return;
    state.transcript.push({ role: "assistant", content: String(text).slice(0, 1200) });
    if (state.transcript.length > 30) state.transcript = state.transcript.slice(-30);
  }

  /* Safe mini-markdown: **bold**, [label](https://url), line breaks */
  function appendInline(parent, text) {
    var re = /(\*\*[^*]+\*\*)|(\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g;
    var last = 0;
    var m;
    while ((m = re.exec(text))) {
      if (m.index > last) parent.appendChild(document.createTextNode(text.slice(last, m.index)));
      if (m[1]) {
        parent.appendChild(el("strong", "", m[1].slice(2, -2)));
      } else {
        var lm = m[2].match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
        if (lm) {
          var a = el("a", "", lm[1]);
          a.href = lm[2];
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          parent.appendChild(a);
        } else {
          parent.appendChild(document.createTextNode(m[2]));
        }
      }
      last = re.lastIndex;
    }
    if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
  }

  function richText(text) {
    var frag = document.createDocumentFragment();
    var lines = String(text || "").split("\n");
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (!line.trim()) continue;
      var bullet = line.match(/^\s*[•\-\u2022]\s+(.*)$/);
      var p = el("p");
      if (bullet) p.style.paddingLeft = "2px";
      appendInline(p, bullet ? "• " + bullet[1] : line);
      frag.appendChild(p);
    }
    return frag;
  }

  function makeAvatarSm() {
    var a = el("div", "aw-avatar-sm");
    if (state.config.logoUrl) {
      var img = new Image();
      img.alt = "";
      img.src = state.config.logoUrl;
      img.onerror = function () {
        a.textContent = "A";
      };
      a.appendChild(img);
    } else {
      a.textContent = "A";
    }
    return a;
  }

  function appendUserRow(text) {
    var row = el("div", "aw-msg aw-user");
    var bubble = el("div", "aw-bubble", text);
    bubble.style.whiteSpace = "pre-wrap";
    row.appendChild(bubble);
    els.messages.appendChild(row);
    scrollToBottom();
  }

  function appendBotRow(text, card) {
    if (card) {
      var cardRow = el("div", "aw-msg aw-bot aw-card-row");
      cardRow.appendChild(card);
      els.messages.appendChild(cardRow);
    } else {
      var row = el("div", "aw-msg aw-bot");
      row.appendChild(makeAvatarSm());
      var bubble = el("div", "aw-bubble");
      bubble.appendChild(richText(text));
      row.appendChild(bubble);
      els.messages.appendChild(row);
    }
    scrollToBottom();
  }

  function showTyping() {
    hideTyping();
    var row = el("div", "aw-msg aw-bot");
    row.setAttribute("data-aw-typing", "1");
    row.appendChild(makeAvatarSm());
    var bubble = el("div", "aw-bubble aw-typing");
    bubble.innerHTML = "<span></span><span></span><span></span>";
    row.appendChild(bubble);
    els.messages.appendChild(row);
    scrollToBottom();
  }

  function hideTyping() {
    if (!els.messages) return;
    var t = els.messages.querySelector("[data-aw-typing]");
    if (t) t.remove();
  }

  function setQuickReplies(list) {
    state.quickReplies = Array.isArray(list) ? list : [];
    els.quick.innerHTML = "";
    state.quickReplies.forEach(function (raw) {
      var item = typeof raw === "string" ? { label: raw } : raw;
      if (!item || !item.label) return;
      var chip = el("button", "aw-chip", item.label);
      chip.type = "button";
      chip.addEventListener("click", function () {
        onChipClick(item);
      });
      els.quick.appendChild(chip);
    });
    scrollToBottom();
  }

  function clearQuickReplies() {
    setQuickReplies([]);
  }

  async function botSay(payload, opts) {
    opts = opts || {};
    if (typeof payload === "string") payload = { text: payload };
    var text = payload.text || "";
    var card = payload.card || null;
    var delay =
      typeof opts.delay === "number"
        ? opts.delay
        : state.reduceMotion
        ? 80
        : card
        ? 560
        : Math.min(920, 340 + Math.min(480, text.length * 5));
    showTyping();
    await wait(delay);
    hideTyping();
    if (text) {
      recordBot(text);
      appendBotRow(text, null);
    }
    if (card) appendBotRow("", card);
    setQuickReplies(opts.quickReplies !== undefined ? opts.quickReplies : payload.quickReplies || []);
    scrollToBottom();
  }

  function welcomeChips() {
    return [
      { label: "Book a free consultation", action: "book" },
      { label: "What services do you offer?" },
      { label: "How much does it cost?" },
      { label: "How long does a project take?" }
    ];
  }

  async function runWelcome() {
    state.busy = true;
    setBusyUI(true);
    try {
      if (!els.messages.querySelector(".aw-msg")) {
        await botSay({ text: state.config.welcome, quickReplies: welcomeChips() }, { delay: state.reduceMotion ? 60 : 460 });
      }
    } finally {
      state.busy = false;
      setBusyUI(false);
    }
  }

  function svgSpan(html, cls) {
    var s = el("span", cls || "");
    s.innerHTML = html;
    s.style.display = "inline-flex";
    s.style.alignItems = "center";
    return s;
  }

  function buildServiceCard(service) {
    var card = el("div", "aw-card");
    card.appendChild(el("p", "aw-card-eyebrow", "Service · " + service.num));
    card.appendChild(el("h3", "aw-card-title", service.name));
    card.appendChild(el("p", "aw-card-tag", service.tagline));
    card.appendChild(el("p", "aw-card-desc", service.description));

    var ul = el("ul", "aw-feature-list");
    service.features.forEach(function (f) {
      ul.appendChild(el("li", "", f));
    });
    card.appendChild(ul);

    var outcome = el("div", "aw-outcome");
    outcome.appendChild(el("strong", "", "Outcome"));
    outcome.appendChild(document.createTextNode(service.outcome));
    card.appendChild(outcome);

    var actions = el("div", "aw-card-actions");
    var book = el("button", "aw-btn aw-btn-primary", "Book a consultation");
    book.type = "button";
    book.setAttribute("data-book-service", service.id);
    actions.appendChild(book);

    var link = el("a", "aw-btn aw-btn-ghost");
    link.href = service.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.appendChild(document.createTextNode("Explore " + service.name));
    link.appendChild(svgSpan(ICON.arrow, ""));
    actions.appendChild(link);
    card.appendChild(actions);

    if (service.related && service.related.length) {
      var relRow = el("div", "aw-link-row");
      service.related.forEach(function (rel) {
        var a = el("a", "aw-text-link");
        a.href = rel.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.appendChild(document.createTextNode(rel.label));
        a.appendChild(svgSpan(ICON.arrow, ""));
        relRow.appendChild(a);
      });
      card.appendChild(relRow);
    }
    return card;
  }

  function buildServicesCard() {
    var card = el("div", "aw-card");
    var head = el("div", "aw-svc-head");
    head.appendChild(el("h3", "aw-svc-head-title", "AIVized services"));
    head.appendChild(el("span", "aw-svc-head-count", KB.services.length + " services"));
    card.appendChild(head);

    KB.services.forEach(function (s) {
      var row = el("button", "aw-svc-row");
      row.type = "button";
      row.setAttribute("data-ask-service", s.id);
      row.appendChild(el("span", "aw-svc-num", s.num));
      var meta = el("span", "aw-svc-meta");
      meta.appendChild(el("span", "aw-svc-name", s.name));
      meta.appendChild(el("span", "aw-svc-tag", s.tagline));
      row.appendChild(meta);
      row.appendChild(svgSpan(ICON.arrow, "aw-svc-arrow"));
      card.appendChild(row);
    });

    var foot = el("div", "aw-svc-foot");
    var btn = el("button", "aw-btn aw-btn-primary", "Book a free consultation");
    btn.type = "button";
    btn.setAttribute("data-book-service", "");
    foot.appendChild(btn);
    card.appendChild(foot);
    return card;
  }

  function buildSummaryList(rows) {
    var dl = el("dl", "aw-summary");
    rows.forEach(function (r) {
      if (r[1] === null || r[1] === undefined || r[1] === "") return;
      var row = el("div", "aw-summary-row");
      row.appendChild(el("dt", "", r[0]));
      row.appendChild(el("dd", "", String(r[1])));
      dl.appendChild(row);
    });
    return dl;
  }

  /* =====================================================================
   * 6. APPOINTMENT BOOKING FLOW (guided conversation)
   * ===================================================================== */
  var UNSURE_LABEL = "Not sure yet — help me choose";
  var CANCEL_LABEL = "Cancel booking";
  var SKIP_RE = /^(skip|no|none|n a|na|nil|n\/a|nothing|rather not|no company|no thanks|prefer not|prefer not to say|not applicable|none of these)$/;
  var CANCEL_RE = /^(cancel|stop|exit|quit|reset|never ?mind|forget it|no thanks|not now)(\s+(booking|this|it|the booking|booking request|request))?$/;
  var GREETING_LIKE_RE = /^(hi+|hello+|hey+|yo|hola|salam|salaam|assalam[ou]? ?alaikum|good (morning|afternoon|evening)|greetings)( there| aivized)?$/;
  var QUESTION_LIKE_RE = /^(what|how|why|who|when|where|which|tell me|show me|explain|can you|could you|do you|does|is it|are you|are there|any idea|help me)\b/;
  // Consultation slots: hourly, 09:00–18:00 in the visitor's chosen time zone (Monday–Friday).
  var SLOT_FIRST_HOUR = 9;
  var SLOT_LAST_HOUR = 18;
  var MAX_DAYS_AHEAD = 90;

  // Detects messages that are clearly chat (a greeting or a question) rather than
  // an answer to the current booking step, so the widget can leave the flow and reply.
  function looksLikeChat(raw, norm) {
    return /\?\s*$/.test(String(raw || "")) || GREETING_LIKE_RE.test(norm) || QUESTION_LIKE_RE.test(norm);
  }

  function validateBookingDate(date, now) {
    var ref = now || new Date();
    var todayNoon = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate(), 12, 0, 0, 0);
    var t = date.getTime();
    if (t <= todayNoon.getTime()) return "That date is today or already passed — please pick a weekday from **tomorrow onward**.";
    if (t > todayNoon.getTime() + MAX_DAYS_AHEAD * 86400000) return "Let's keep it within the next **90 days** so the slot is still fresh. Could you pick an earlier weekday?";
    if (date.getDay() === 0 || date.getDay() === 6) return "We schedule calls Monday to Friday — could you pick a weekday?";
    return "";
  }

  function validateBookingTime(time24) {
    var hm = String(time24 || "").split(":");
    var h = parseInt(hm[0], 10);
    var m = parseInt(hm[1], 10);
    if (!(h >= SLOT_FIRST_HOUR && h <= SLOT_LAST_HOUR) || m !== 0) {
      return (
        "Consultation slots are on the hour between **" + formatTime12(SLOT_FIRST_HOUR, 0) + " and " + formatTime12(SLOT_LAST_HOUR, 0) +
        "** (in the time zone you choose), Monday to Friday. Please pick one of the times below or type another on-the-hour time."
      );
    }
    return "";
  }

  function emptyBookingData() {
    return {
      serviceId: "",
      service: "",
      name: "",
      email: "",
      company: "",
      dateISO: "",
      dateDisplay: "",
      time24: "",
      timeLabel: "",
      timeZone: "Asia/Dubai",
      timeZoneDesc: "Gulf Standard Time, UTC+4",
      notes: ""
    };
  }

  function serviceLabels() {
    return KB.services.map(function (s) {
      return s.name;
    });
  }

  function timeChips() {
    return ["10:00 AM (GST)", "12:00 PM (GST)", "2:00 PM (GST)", "4:00 PM (GST)"];
  }

  function weekdayChips() {
    return nextBusinessDays(3).map(function (d) {
      return d.label;
    });
  }

  function withCancel(list) {
    return (list || []).concat([CANCEL_LABEL]);
  }

  function isUnsureAnswer(norm) {
    return /\b(not sure|no idea|dont know|don t know|unsure|help me choose|you choose|you decide|recommend|not certain|no clue)\b/.test(norm);
  }

  async function startBookingFlow(serviceId) {
    state.flow = { active: true, step: null, data: emptyBookingData() };
    var svc = serviceId && serviceId !== "__unsure__" ? state.engine.getService(serviceId) : null;
    if (svc) {
      state.flow.data.serviceId = svc.id;
      state.flow.data.service = svc.name;
      state.flow.step = "name";
      await botSay(
        { text: "Great — let's set up your **free consultation** for **" + svc.name + "**. What's your name?", quickReplies: [CANCEL_LABEL] },
        { delay: 420 }
      );
    } else {
      state.flow.step = "service";
      await botSay(
        {
          text: "Happy to help you book a **free consultation** — a short discovery call to understand your business and where AI, automation, or growth can help most. Which service would you like to discuss?",
          quickReplies: serviceLabels().concat([UNSURE_LABEL, CANCEL_LABEL])
        },
        { delay: 480 }
      );
    }
  }

  async function askDateQuestion() {
    await botSay(
      {
        text: "What **date** works best for your call? Tap one of the next weekdays or type a date (e.g., 2027-01-15).",
        quickReplies: withCancel(weekdayChips())
      },
      { delay: 360 }
    );
  }

  async function showBookingReview(flow) {
    flow.step = "confirm";
    await botSay(
      {
        text: "Here's a summary of your consultation request — please check the details:",
        card: buildSummaryCard(flow.data),
        quickReplies: [{ label: "✅ Confirm booking" }, { label: "Start over" }, { label: CANCEL_LABEL }]
      },
      { delay: 420 }
    );
  }

  // A visitor asked a normal question mid-booking (e.g. typed "hi" or "tell me
  // about SEO" while the widget was waiting for an email). Drop the unfinished
  // request without saving it and answer the message through the normal flow.
  async function answerOutsideFlow(raw) {
    state.flow = { active: false, step: null, data: {} };
    var last = state.transcript[state.transcript.length - 1];
    if (last && last.role === "user" && last.content === String(raw || "").slice(0, 1000)) state.transcript.pop();
    await processIntent(raw);
  }

  async function handleBookingInput(text) {
    var flow = state.flow;
    var raw = String(text || "").trim();
    var norm = normalize(text).trim();

    var data = flow.data;

    // Optional free-text steps: "no thanks"/"none" means skip there, not cancel.
    if (flow.step === "company" || flow.step === "notes") {
      if (SKIP_RE.test(norm)) {
        if (flow.step === "company") {
          data.company = "";
          flow.step = "date";
          await askDateQuestion();
        } else {
          data.notes = "";
          await showBookingReview(flow);
        }
        return;
      }
    }

    if (CANCEL_RE.test(norm)) {
      state.flow = { active: false, step: null, data: {} };
      await botSay({ text: "No problem — I've cancelled that. What else can I help with?", quickReplies: welcomeChips() });
      return;
    }

    if (flow.step === "service") {
      var found = state.engine.matchService(raw);
      if (found) {
        data.serviceId = found.service.id;
        data.service = found.service.name;
        flow.step = "name";
        await botSay({ text: "Great choice — **" + found.service.name + "**. What's your name?", quickReplies: [CANCEL_LABEL] });
        return;
      }
      if (isUnsureAnswer(norm)) {
        data.serviceId = "";
        data.service = "Not sure yet — help me choose";
        flow.step = "name";
        await botSay({ text: "That's completely fine — on the call we'll work out which service fits best. What's your name?", quickReplies: [CANCEL_LABEL] });
        return;
      }
      if (looksLikeChat(raw, norm)) {
        await answerOutsideFlow(raw);
        return;
      }
      await botSay({
        text: "I didn't catch which service you meant. Tap one below, choose **Not sure yet — help me choose**, or tap **Cancel booking** to ask something else.",
        quickReplies: serviceLabels().concat([UNSURE_LABEL, CANCEL_LABEL])
      });
      return;
    }

    if (flow.step === "name") {
      if (looksLikeChat(raw, norm)) {
        await answerOutsideFlow(raw);
        return;
      }
      var name = raw
        .replace(/\s+/g, " ")
        .replace(/^(my name is|name is|i am|im|i['\u2019]m|this is|it['\u2019]s)\s+/i, "")
        .trim()
        .slice(0, 80);
      if (name.replace(/[^A-Za-z\u00C0-\u024F]/g, "").length < 2) {
        await botSay({
          text: "I'm looking for your **name** (at least 2 letters) so the team knows who they're speaking with. Or tap **Cancel booking** to stop.",
          quickReplies: [CANCEL_LABEL]
        });
        return;
      }
      data.name = name;
      flow.step = "email";
      var first = name.split(" ")[0];
      await botSay({ text: "Thanks, **" + first + "**! What's the best **email address** for the appointment confirmation?", quickReplies: [CANCEL_LABEL] });
      return;
    }

    if (flow.step === "email") {
      if (looksLikeChat(raw, norm)) {
        await answerOutsideFlow(raw);
        return;
      }
      var email = raw.replace(/\s+/g, "").replace(/^mailto:/i, "");
      if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email) || email.length > 120) {
        await botSay({
          text: "That doesn't look like an email address yet — I'm still waiting for your **email** to finish the booking (for example, name@company.com). Tap **Cancel booking** if you'd rather ask me something else.",
          quickReplies: [CANCEL_LABEL]
        });
        return;
      }
      data.email = email;
      flow.step = "company";
      await botSay({
        text: "Got it — I'll use **" + email + "**. Which **company** are you with? (Optional — tap Skip if you'd rather not say.)",
        quickReplies: ["Skip", CANCEL_LABEL]
      });
      return;
    }

    if (flow.step === "company") {
      data.company = raw.replace(/\s+/g, " ").trim().slice(0, 100);
      flow.step = "date";
      await askDateQuestion();
      return;
    }

    if (flow.step === "date") {
      var date = parseDateInput(raw);
      if (!date) {
        if (looksLikeChat(raw, norm)) {
          await answerOutsideFlow(raw);
          return;
        }
        await botSay({
          text: "I couldn't read that date. I'm looking for your preferred **weekday** — tap one below or type it like **2027-01-15** or **15 Jan**. Or tap **Cancel booking** to stop.",
          quickReplies: withCancel(weekdayChips())
        });
        return;
      }
      var dateProblem = validateBookingDate(date, new Date());
      if (dateProblem) {
        await botSay({ text: dateProblem, quickReplies: withCancel(weekdayChips()) });
        return;
      }
      data.dateISO = toISODate(date);
      data.dateDisplay = formatDateLong(date);
      flow.step = "time";
      await botSay({
        text: "Thanks! What **time** works best? Slots are on the hour between **9:00 AM and 6:00 PM**, Monday to Friday — Gulf Standard Time (UTC+4) unless you add your time zone (e.g., **10:00 AM EST**).",
        quickReplies: withCancel(timeChips())
      });
      return;
    }

    if (flow.step === "time") {
      var tm = parseTimeInput(raw);
      if (!tm) {
        if (looksLikeChat(raw, norm)) {
          await answerOutsideFlow(raw);
          return;
        }
        await botSay({
          text: "I couldn't read that time. I'm looking for a time like **2:00 PM GST** or **10:00 AM EST** — tap one below, or tap **Cancel booking** to stop.",
          quickReplies: withCancel(timeChips())
        });
        return;
      }
      var timeProblem = validateBookingTime(tm.time24);
      if (timeProblem) {
        await botSay({ text: timeProblem, quickReplies: withCancel(timeChips()) });
        return;
      }
      data.time24 = tm.time24;
      data.timeLabel = tm.timeLabel;
      data.timeZone = tm.timeZone;
      data.timeZoneDesc = tm.timeZoneDesc;
      flow.step = "notes";
      await botSay({
        text: "Got it — **" + tm.timeLabel + "** (" + tm.timeZoneDesc + "). Anything you'd like the team to know before the call? (Optional — tap Skip to continue.)",
        quickReplies: ["Skip", CANCEL_LABEL]
      });
      return;
    }

    if (flow.step === "notes") {
      data.notes = raw.replace(/\s+/g, " ").trim().slice(0, 500);
      await showBookingReview(flow);
      return;
    }

    if (flow.step === "confirm") {
      if (/start over|restart|^change|^edit|^modify|^go back|^back$|^no$|^nope$/.test(norm)) {
        state.flow = { active: true, step: "service", data: emptyBookingData() };
        await botSay({
          text: "No problem — let's start over. Which service would you like to discuss?",
          quickReplies: serviceLabels().concat([UNSURE_LABEL, CANCEL_LABEL])
        });
        return;
      }
      if (looksLikeChat(raw, norm) && !/\b(confirm|book|send|submit)\b/.test(norm)) {
        await answerOutsideFlow(raw);
        return;
      }
      if (/confirm|^yes|^yeah|^yep|^yup|^ok|^okay|^sure|^send|^submit|go ahead|looks good|^book|^done|^proceed/.test(norm)) {
        await submitBooking();
        return;
      }
      await botSay({
        text: "Please tap **✅ Confirm booking** to send your request, tap **Start over** to change something, or **Cancel booking** to stop.",
        quickReplies: [{ label: "✅ Confirm booking" }, { label: "Start over" }, { label: CANCEL_LABEL }]
      });
      return;
    }

    // Unknown step — recover gracefully
    state.flow = { active: false, step: null, data: {} };
    await processIntent(raw);
  }

  function summaryRows(d) {
    var rows = [
      ["Service", d.service],
      ["Name", d.name],
      ["Email", d.email]
    ];
    if (d.company) rows.push(["Company", d.company]);
    rows.push(["Date", d.dateDisplay]);
    rows.push(["Time", d.timeLabel + (d.timeZoneDesc ? " — " + d.timeZoneDesc : "")]);
    if (d.notes) rows.push(["Notes", d.notes]);
    return rows;
  }

  function buildSummaryCard(data) {
    var card = el("div", "aw-card");
    card.appendChild(el("p", "aw-card-eyebrow", "Consultation request"));
    card.appendChild(buildSummaryList(summaryRows(data)));
    card.appendChild(
      el("p", "aw-confirm-note", "This is a request — the team will confirm your appointment by email. Times can be adjusted to suit your time zone.")
    );
    return card;
  }

  /* ---- date helpers ---- */
  function toISODate(d) {
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }
  function formatDateShort(d) {
    return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  }
  function formatDateLong(d) {
    return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }
  function nextBusinessDays(count) {
    var out = [];
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + 1);
    var guard = 0;
    while (out.length < count && guard < 24) {
      guard++;
      if (d.getDay() !== 0 && d.getDay() !== 6) out.push({ iso: toISODate(d), label: formatDateShort(d) });
      d.setDate(d.getDate() + 1);
    }
    return out;
  }

  var MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  function monthFromWord(w) {
    if (!w || w.length < 3) return -1;
    var idx = MONTHS[w.slice(0, 3)];
    return idx === undefined ? -1 : idx;
  }
  function makeDate(y, mIdx, day) {
    if (mIdx < 0 || mIdx > 11 || day < 1 || day > 31) return null;
    var dt = new Date(y, mIdx, day, 12, 0, 0, 0);
    if (dt.getFullYear() !== y || dt.getMonth() !== mIdx || dt.getDate() !== day) return null;
    return dt;
  }
  function parseDateInput(text) {
    var raw = String(text || "")
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "")
      .replace(/,/g, " ")
      .replace(/\s+/g, " ")
      .replace(/[?!]+\s*$/, "")
      .trim();
    if (!raw) return null;
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
    var m;

    if (raw === "today") return today;
    if (raw === "tomorrow" || raw === "tmrw" || raw === "tomorow") {
      var tm = new Date(today);
      tm.setDate(tm.getDate() + 1);
      return tm;
    }
    if (raw === "next week") {
      var nm = new Date(today);
      var diff = (8 - nm.getDay()) % 7;
      if (diff === 0) diff = 7;
      nm.setDate(nm.getDate() + diff);
      return nm;
    }

    // ISO: 2027-01-15
    m = raw.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/);
    if (m) return makeDate(+m[1], +m[2] - 1, +m[3]);

    // Numeric with 4-digit year: 15/01/2027 (day-first default for UAE/UK)
    m = raw.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/);
    if (m) {
      var a = +m[1], b = +m[2], y = +m[3];
      if (a > 12 && b <= 12) return makeDate(y, b - 1, a);
      if (b > 12 && a <= 12) return makeDate(y, a - 1, b);
      return makeDate(y, b - 1, a);
    }

    // "Mon 29 Dec" / "29 Dec 2026" / "29 December" / "Dec 29" / "December 29 2027"
    var words = raw.split(" ");
    if (words.length >= 2 && words.length <= 4) {
      // weekday + day + month (+ year)
      if (words.length >= 3) {
        var wd = words[0], dnum = parseInt(words[1], 10), mon = monthFromWord(words[2]);
        if (mon >= 0 && !isNaN(dnum) && /^(sun|mon|tue|tues|wed|thu|thur|thurs|fri|sat|sunday|monday|tuesday|wednesday|thursday|friday|saturday)$/.test(wd)) {
          var yr = words[3] ? parseInt(words[3], 10) : now.getFullYear();
          var dtW = makeDate(yr, mon, dnum);
          if (dtW && !words[3] && dtW.getTime() < today.getTime()) dtW = makeDate(yr + 1, mon, dnum);
          return dtW;
        }
      }
      // day month [year]
      m = raw.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]+)(?:\s+(\d{4}))?$/);
      if (m) {
        var mon1 = monthFromWord(m[2]);
        if (mon1 >= 0) {
          var y1 = m[3] ? +m[3] : now.getFullYear();
          var dt1 = makeDate(y1, mon1, +m[1]);
          if (dt1 && !m[3] && dt1.getTime() < today.getTime()) dt1 = makeDate(y1 + 1, mon1, +m[1]);
          return dt1;
        }
      }
      // month day [year]
      m = raw.match(/^([a-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?(?:\s+(\d{4}))?$/);
      if (m) {
        var mon2 = monthFromWord(m[1]);
        if (mon2 >= 0) {
          var y2 = m[3] ? +m[3] : now.getFullYear();
          var dt2 = makeDate(y2, mon2, +m[2]);
          if (dt2 && !m[3] && dt2.getTime() < today.getTime()) dt2 = makeDate(y2 + 1, mon2, +m[2]);
          return dt2;
        }
      }
    }

    // Weekday name: "friday" or "next friday"
    m = raw.match(/^(next\s+)?(sunday|monday|tuesday|wednesday|thursday|friday|saturday|sun|mon|tue|tues|wed|thu|thur|thurs|fri|sat)$/);
    if (m) {
      var map = { sun: 0, mon: 1, tue: 2, tues: 2, wed: 3, thu: 4, thur: 4, thurs: 4, fri: 5, sat: 6 };
      var target = map[m[2].slice(0, 3)];
      var d2 = new Date(today);
      var delta = (target - d2.getDay() + 7) % 7;
      if (delta === 0) delta = 7;
      d2.setDate(d2.getDate() + delta);
      return d2;
    }
    return null;
  }

  /* ---- time & timezone helpers ---- */
  var TZ_RULES = [
    { re: /\b(gst|gulf standard time|utc\+4|dubai|abu dhabi|uae)\b/i, iana: "Asia/Dubai", short: "GST", desc: "Gulf Standard Time, UTC+4" },
    { re: /\b(ist|india|mumbai|delhi|bangalore)\b/i, iana: "Asia/Kolkata", short: "IST", desc: "India Standard Time, UTC+5:30" },
    { re: /\b(pkt|pakistan|karachi|lahore|islamabad)\b/i, iana: "Asia/Karachi", short: "PKT", desc: "Pakistan Standard Time, UTC+5" },
    { re: /\b(cet|cest|berlin|paris|frankfurt|amsterdam|europe)\b/i, iana: "Europe/Berlin", short: "CET", desc: "Central European Time" },
    { re: /\b(gmt|bst|uk|london)\b/i, iana: "Europe/London", short: "UK", desc: "UK Time (GMT/BST)" },
    { re: /\b(est|edt|et|new york|eastern|boston|toronto|miami)\b/i, iana: "America/New_York", short: "ET", desc: "US Eastern Time" },
    { re: /\b(cst|cdt|ct|chicago|central|dallas|houston)\b/i, iana: "America/Chicago", short: "CT", desc: "US Central Time" },
    { re: /\b(pst|pdt|pt|los angeles|pacific|seattle|san francisco)\b/i, iana: "America/Los_Angeles", short: "PT", desc: "US Pacific Time" },
    { re: /\b(utc|coordinated universal time)\b/i, iana: "Etc/UTC", short: "UTC", desc: "Coordinated Universal Time" }
  ];

  // Maps a fixed UTC offset (in minutes) to an IANA zone so calendar invites
  // convert correctly. Whole hours use Etc/GMT±N (note IANA's inverted sign).
  function fixedOffsetZone(offsetMinutes) {
    var presets = {
      0: { iana: "Etc/UTC", short: "UTC", desc: "Coordinated Universal Time" },
      240: { iana: "Asia/Dubai", short: "GST", desc: "Gulf Standard Time, UTC+4" },
      300: { iana: "Asia/Karachi", short: "PKT", desc: "Pakistan Standard Time, UTC+5" },
      330: { iana: "Asia/Kolkata", short: "IST", desc: "India Standard Time, UTC+5:30" }
    };
    if (presets[offsetMinutes]) return presets[offsetMinutes];
    if (offsetMinutes % 60 !== 0) return null;
    var hours = offsetMinutes / 60;
    if (hours < -12 || hours > 14) return null;
    var sign = hours > 0 ? "+" : "-";
    var abs = Math.abs(hours);
    return {
      iana: "Etc/GMT" + (hours > 0 ? "-" : "+") + abs,
      short: "UTC" + sign + abs,
      desc: "UTC" + sign + pad2(abs) + ":00"
    };
  }

  function parseOffsetLabel(original) {
    var m = String(original || "").match(/\b(?:utc|gmt)\s*([+-])\s*(\d{1,2})(?::?(\d{2}))?(?!\d)/i);
    if (!m) return null;
    var hours = parseInt(m[2], 10);
    var mins = m[3] ? parseInt(m[3], 10) : 0;
    if (hours > 14 || mins > 59) return null;
    var total = (hours * 60 + mins) * (m[1] === "-" ? -1 : 1);
    return fixedOffsetZone(total);
  }

  function formatTime12(h, m) {
    var ampm = h >= 12 ? "PM" : "AM";
    var h12 = h % 12;
    if (h12 === 0) h12 = 12;
    return h12 + ":" + pad2(m) + " " + ampm;
  }

  function parseTimeInput(text) {
    var original = String(text == null ? "" : text);
    var t = original.toLowerCase().replace(/[\u2018\u2019]/g, "");
    t = t.replace(/\ba\.?\s?m\.?(?![a-z])/g, "am").replace(/\bp\.?\s?m\.?(?![a-z])/g, "pm");
    t = t.replace(/(\d)\s*\.\s*(\d{2})(?!\d)/g, "$1:$2");
    t = t.replace(/\s+/g, " ").trim();

    var hour = -1, minute = 0;
    var m = t.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)(?![a-z])/);
    if (m) {
      hour = parseInt(m[1], 10);
      minute = m[2] ? parseInt(m[2], 10) : 0;
      if (hour < 1 || hour > 12 || minute > 59) return null;
      if (m[3] === "pm" && hour !== 12) hour += 12;
      if (m[3] === "am" && hour === 12) hour = 0;
    } else {
      m = t.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/);
      if (m) {
        hour = parseInt(m[1], 10);
        minute = parseInt(m[2], 10);
      } else if (/\bnoon\b/.test(t)) {
        hour = 12;
        minute = 0;
      } else {
        return null;
      }
    }

    var tz = { iana: "Asia/Dubai", short: "GST", desc: "Gulf Standard Time, UTC+4" };

    // Explicit IANA timezone in the message (e.g. Europe/Paris)
    var iana = original.match(/\b([A-Za-z]+\/[A-Za-z_]+)\b/);
    if (iana) {
      var ianaName = iana[1];
      var valid = true;
      try {
        new Intl.DateTimeFormat("en-US", { timeZone: ianaName });
      } catch (e) {
        valid = false;
      }
      if (valid) {
        var tzKey = ianaName.toLowerCase();
        var matchedRule = null;
        for (var i = 0; i < TZ_RULES.length; i++) {
          if (TZ_RULES[i].iana.toLowerCase() === tzKey) {
            matchedRule = TZ_RULES[i];
            break;
          }
        }
        if (matchedRule) tz = { iana: matchedRule.iana, short: matchedRule.short, desc: matchedRule.desc };
        else {
          tz = {
            iana: ianaName,
            short: ianaName.split("/").pop().replace(/_/g, " ").toUpperCase(),
            desc: "Time zone: " + ianaName
          };
        }
      }
    } else if (/\b(?:utc|gmt)\s*[+-]\s*\d/i.test(original)) {
      // Explicit numeric offset, e.g. "10:00 AM UTC+5" or "2:00 PM GMT-4"
      var offZone = parseOffsetLabel(original);
      if (!offZone) return null;
      tz = offZone;
    } else {
      for (var r = 0; r < TZ_RULES.length; r++) {
        if (TZ_RULES[r].re.test(t)) {
          tz = { iana: TZ_RULES[r].iana, short: TZ_RULES[r].short, desc: TZ_RULES[r].desc };
          break;
        }
      }
    }

    return {
      hour: hour,
      minute: minute,
      time24: pad2(hour) + ":" + pad2(minute),
      timeLabel: formatTime12(hour, minute) + " " + tz.short,
      timeZone: tz.iana,
      timeZoneDesc: tz.desc
    };
  }

  /* ---- booking storage + submission ---- */
  function makeReference() {
    return (
      "AIV-" +
      Date.now().toString(36).slice(-4).toUpperCase() +
      Math.random().toString(36).slice(2, 4).toUpperCase()
    );
  }

  function loadBookings() {
    try {
      var raw = safeStorageGet("aivized_chat_bookings_v1");
      if (!raw) return;
      var arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        arr.forEach(function (b) {
          if (b && b.reference) state.bookings[b.reference] = b;
        });
      }
    } catch (e) {}
  }

  function saveBooking(payload) {
    try {
      var arr = Object.keys(state.bookings).map(function (k) {
        return state.bookings[k];
      });
      arr = arr.slice(-15);
      safeStorageSet("aivized_chat_bookings_v1", JSON.stringify(arr));
    } catch (e) {}
  }

  async function postBooking(payload) {
    if (!state.config.bookingEndpoint) return { status: "not_configured" };
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 15000) : null;
    try {
      var res = await fetch(state.config.bookingEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl ? ctrl.signal : undefined
      });
      var data = null;
      try {
        data = await res.json();
      } catch (e) {}
      if (!res.ok) {
        return { status: "error", error: (data && data.error) || "Server responded with " + res.status };
      }
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        return { status: "error", error: "Unexpected response from the booking service" };
      }
      if (data.ok === false || data.success === false) {
        return { status: "error", error: data.error || "The booking endpoint rejected the request" };
      }
      return { status: "sent", data: data };
    } catch (e) {
      return {
        status: "error",
        error: e && e.name === "AbortError" ? "The request timed out" : "Network error — please check your connection"
      };
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function submitBooking() {
    var flow = state.flow;
    if (flow.step === "submitting") return;
    flow.step = "submitting";
    var d = flow.data;
    var payload = {
      reference: makeReference(),
      name: d.name,
      email: d.email,
      company: d.company || "",
      service: d.service,
      serviceId: d.serviceId || "",
      date: d.dateISO,
      dateDisplay: d.dateDisplay,
      time: d.time24,
      timeLabel: d.timeLabel,
      timeZone: d.timeZone,
      timeZoneDesc: d.timeZoneDesc,
      notes: d.notes || "",
      source: "aivized-website-chatbot",
      pageUrl: typeof location !== "undefined" ? location.href : "",
      submittedAt: new Date().toISOString(),
      sessionId: state.sessionId
    };
    state.bookings[payload.reference] = payload;
    saveBooking(payload);

    showTyping();
    await wait(state.reduceMotion ? 80 : 650);
    hideTyping();

    var result = await postBooking(payload);
    state.lastBooking = { payload: payload, result: result };
    flow.active = false;
    flow.step = null;

    await showBookingConfirmation(payload, result);
    if (typeof state.config.onBooking === "function") {
      try {
        state.config.onBooking(payload, result);
      } catch (e) {}
    }
  }

  function buildMailto(payload) {
    var to = state.config.notificationEmail || "info@aivized.com";
    var subject = "Consultation request " + payload.reference + " — " + payload.service;
    var body = [
      "Hello AIVized team,",
      "",
      "I would like to book a free consultation. Here are my details:",
      "",
      "Reference: " + payload.reference,
      "Service: " + payload.service,
      "Name: " + payload.name,
      "Email: " + payload.email,
      "Company: " + (payload.company || "—"),
      "Preferred date: " + payload.dateDisplay + " (" + payload.date + ")",
      "Preferred time: " + payload.timeLabel + " — " + payload.timeZoneDesc,
      "Notes: " + (payload.notes || "—"),
      "",
      "Please confirm my appointment.",
      "",
      "Sent from the " + state.config.brandName + " website chat assistant."
    ].join("\n");
    return "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  function buildConfirmCard(payload, result) {
    var delivered = result.status === "sent";
    var failed = result.status === "error";
    var card = el("div", "aw-card aw-confirm-card");
    var head = el("div", "aw-confirm-head");
    head.appendChild(el("div", "aw-confirm-ico" + (failed ? " aw-warn" : ""), failed ? "!" : "✓"));
    head.appendChild(el("p", "aw-confirm-title", delivered ? "Booking request sent" : failed ? "Couldn't send automatically" : "Consultation request ready"));
    card.appendChild(head);
    card.appendChild(el("span", "aw-ref", "Reference · " + payload.reference));
    card.appendChild(buildSummaryList(summaryRows(payload)));

    var actions = el("div", "aw-card-actions");
    var mail = el("a", "aw-btn " + (delivered ? "aw-btn-ghost" : "aw-btn-primary"));
    mail.href = buildMailto(payload);
    mail.appendChild(svgSpan(ICON.mail, ""));
    mail.appendChild(document.createTextNode("Send by email"));
    actions.appendChild(mail);

    var ics = el("button", "aw-btn aw-btn-ghost");
    ics.type = "button";
    ics.setAttribute("data-aw-action", "ics");
    ics.setAttribute("data-ref", payload.reference);
    ics.appendChild(svgSpan(ICON.calendar, ""));
    ics.appendChild(document.createTextNode("Add to calendar (.ics)"));
    actions.appendChild(ics);

    if (state.config.bookingUrl) {
      var live = el("a", "aw-btn aw-btn-ghost");
      live.href = state.config.bookingUrl;
      live.target = "_blank";
      live.rel = "noopener noreferrer";
      live.appendChild(document.createTextNode("Open booking calendar"));
      actions.appendChild(live);
    }
    card.appendChild(actions);
    card.appendChild(
      el(
        "p",
        "aw-confirm-note",
        delivered
          ? "The team will confirm your appointment by email. If your plans change, just reply to that email."
          : "Your request is saved in this chat. The team confirms all appointments by email; times can be adjusted to suit your time zone."
      )
    );
    return card;
  }

  async function showBookingConfirmation(payload, result) {
    var delivered = result.status === "sent";
    var failed = result.status === "error";
    var first = String(payload.name || "").split(" ")[0];
    var intro;
    if (delivered) {
      intro =
        "Thanks, **" + first + "**! Your consultation request has been sent — reference **" + payload.reference +
        "**. The AIVized team will confirm your appointment by email at **" + payload.email + "**, usually within one business day.";
    } else if (failed) {
      intro =
        "I couldn't send the request automatically (" + result.error + "). Your details are saved with reference **" + payload.reference +
        "** — tap **Send by email** below to pass them to the team, or add the slot to your calendar.";
    } else {
      intro =
        "Thanks, **" + first + "**! Your consultation request is ready — reference **" + payload.reference +
        "**. Tap **Send by email** below to pass these details to the AIVized team. They'll confirm your appointment by email, usually within one business day.";
    }
    recordBot(intro);
    appendBotRow(intro, null);
    appendBotRow("", buildConfirmCard(payload, result));
    setQuickReplies([
      { label: "What services do you offer?" },
      { label: "How long does a project take?" }
    ]);
    scrollToBottom();
  }

  /* ---- calendar invite (.ics) ---- */
  function icsEscape(s) {
    return String(s || "")
      .replace(/\\/g, "\\\\")
      .replace(/\r?\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  }
  function icsFold(line) {
    var out = [];
    while (line.length > 74) {
      out.push(line.slice(0, 74));
      line = " " + line.slice(74);
    }
    out.push(line);
    return out.join("\r\n");
  }
  function getUtcFromZoned(dateISO, hour, minute, iana) {
    var p = String(dateISO).split("-").map(Number);
    var guess = new Date(Date.UTC(p[0], p[1] - 1, p[2], hour, minute, 0));
    try {
      var fmt = new Intl.DateTimeFormat("en-US", {
        timeZone: iana || "Asia/Dubai",
        hourCycle: "h23",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
      var map = {};
      fmt.formatToParts(guess).forEach(function (part) {
        map[part.type] = part.value;
      });
      var asUTC = Date.UTC(+map.year, +map.month - 1, +map.day, +map.hour % 24, +map.minute, 0);
      var offset = asUTC - guess.getTime();
      return new Date(guess.getTime() - offset);
    } catch (e) {
      return guess;
    }
  }
  function icsStamp(d) {
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }
  function buildIcs(payload) {
    var hm = String(payload.time || "10:00").split(":").map(Number);
    var start = getUtcFromZoned(payload.date, hm[0] || 10, hm[1] || 0, payload.timeZone);
    var end = new Date(start.getTime() + 30 * 60000);
    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//AIVized//AI Assistant//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:" + payload.reference + "@aivized.com",
      "DTSTAMP:" + icsStamp(new Date()),
      "DTSTART:" + icsStamp(start),
      "DTEND:" + icsStamp(end),
      "SUMMARY:" + icsEscape("AIVized Consultation (Requested) — " + payload.service),
      "DESCRIPTION:" +
        icsEscape(
          "Reference: " + payload.reference + "\nRequested service: " + payload.service + "\nPreferred time: " +
            payload.timeLabel + " (" + payload.timeZoneDesc + ")\nThis is a booking request. AIVized will confirm the appointment by email."
        ),
      "LOCATION:" + icsEscape("Online call — AIVized will share meeting details"),
      "STATUS:TENTATIVE",
      "BEGIN:VALARM",
      "TRIGGER:-PT30M",
      "ACTION:DISPLAY",
      "DESCRIPTION:" + icsEscape("AIVized consultation request — " + payload.reference),
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    ];
    return lines.map(icsFold).join("\r\n");
  }
  function downloadIcs(reference) {
    var payload = state.bookings[reference];
    if (!payload) return;
    var blob = new Blob([buildIcs(payload)], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "AIVized-Consultation-" + payload.reference + ".ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 4000);
  }

  /* =====================================================================
   * 7. INTENTS, OPTIONAL LLM ENDPOINT, CHIP & UI ACTIONS
   * ===================================================================== */
  async function whenIdle() {
    var guard = 0;
    while (state.busy && guard < 240) {
      guard++;
      await wait(40);
    }
  }

  function parseApiQuickReplies(list) {
    var chips = [{ label: "Book a free consultation", action: "book" }];
    if (!Array.isArray(list)) return chips;
    for (var i = 0; i < list.length && chips.length < 4; i++) {
      var label = typeof list[i] === "string" ? list[i] : list[i] && list[i].label;
      if (!label) continue;
      label = String(label).replace(/\s+/g, " ").trim().slice(0, 64);
      if (label) chips.push({ label: label });
    }
    return chips;
  }

  async function callApi(text) {
    if (!state.config.apiEndpoint) return null;
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 20000) : null;
    try {
      var res = await fetch(state.config.apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          message: text,
          sessionId: state.sessionId,
          history: state.transcript.slice(-8),
          pageUrl: typeof location !== "undefined" ? location.href : ""
        }),
        signal: ctrl ? ctrl.signal : undefined
      });
      if (!res.ok) return null;
      var data = await res.json();
      if (!data || data.ok === false || data.success === false) return null;
      var answer = data.answer || data.reply || data.text || data.message;
      if (typeof answer !== "string" || !answer.trim()) return null;
      return {
        answer: answer.trim().slice(0, 6000),
        quickReplies: parseApiQuickReplies(data.quickReplies || data.suggestions)
      };
    } catch (e) {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function pushUserTranscript(text) {
    state.transcript.push({ role: "user", content: String(text || "").slice(0, 1000) });
    if (state.transcript.length > 30) state.transcript = state.transcript.slice(-30);
  }

  async function showServiceById(serviceId) {
    var svc = state.engine.getService(serviceId);
    if (!svc) return;
    await botSay(
      {
        text: "",
        card: buildServiceCard(svc),
        quickReplies: [
          { label: "Book a consultation", action: "book", serviceId: svc.id },
          { label: "What services do you offer?" },
          { label: "How much does it cost?" }
        ]
      },
      { delay: state.reduceMotion ? 60 : 420 }
    );
  }

  async function beginBooking(serviceId) {
    if (state.busy) return false;
    var svc = serviceId && serviceId !== "__unsure__" ? state.engine.getService(serviceId) : null;
    appendUserRow("Book a free consultation" + (svc ? " — " + svc.name : ""));
    state.busy = true;
    setBusyUI(true);
    try {
      await startBookingFlow(svc ? svc.id : null);
    } catch (e) {
      hideTyping();
    } finally {
      state.busy = false;
      setBusyUI(false);
    }
    return true;
  }

  async function askAboutService(serviceId) {
    if (state.busy) return false;
    var svc = state.engine.getService(serviceId);
    if (!svc) return false;
    appendUserRow("Tell me about " + svc.name);
    pushUserTranscript("Tell me about " + svc.name);
    state.busy = true;
    setBusyUI(true);
    try {
      await showServiceById(serviceId);
    } catch (e) {
      hideTyping();
    } finally {
      state.busy = false;
      setBusyUI(false);
    }
    return true;
  }

  function onChipClick(item) {
    if (!item || !item.label) return;
    if (state.busy) return;
    if (item.action === "book") {
      beginBooking(item.serviceId || null);
      return;
    }
    if (item.action === "askService" && item.serviceId) {
      askAboutService(item.serviceId);
      return;
    }
    appendUserRow(item.label);
    processIntent(item.label);
  }

  async function processIntent(text) {
    var raw = String(text == null ? "" : text).trim();
    if (!raw) return;
    state.busy = true;
    setBusyUI(true);
    try {
      if (state.flow.active) {
        pushUserTranscript(raw);
        await handleBookingInput(raw);
        return;
      }

      var intent = state.engine.answer(raw);

      if (intent.kind === "startBooking") {
        // Booking stays fully local even when the LLM endpoint is enabled.
        pushUserTranscript(raw);
        await startBookingFlow(intent.serviceId || null);
        return;
      }

      // Optional LLM answers for free-text questions; local answers are the fallback.
      if (state.config.apiEndpoint && intent.kind === "text") {
        showTyping();
        await wait(state.reduceMotion ? 40 : 220);
        var apiResult = await callApi(raw);
        hideTyping();
        if (apiResult) {
          pushUserTranscript(raw);
          await botSay(
            { text: apiResult.answer, quickReplies: apiResult.quickReplies },
            { delay: state.reduceMotion ? 40 : 160 }
          );
          return;
        }
      }

      pushUserTranscript(raw);

      if (intent.kind === "services") {
        await botSay(
          { text: intent.text, card: buildServicesCard(), quickReplies: intent.quickReplies },
          { delay: state.reduceMotion ? 70 : 480 }
        );
        return;
      }
      if (intent.kind === "service") {
        var svc = state.engine.getService(intent.serviceId);
        if (svc) {
          await botSay(
            { text: "", card: buildServiceCard(svc), quickReplies: intent.quickReplies },
            { delay: state.reduceMotion ? 70 : 480 }
          );
          return;
        }
      }

      await botSay({
        text: intent.text || "Ask me anything about AIVized's services, or book a free consultation.",
        quickReplies: intent.quickReplies || welcomeChips()
      });
    } catch (err) {
      hideTyping();
      await botSay(
        {
          text: "Sorry — something went wrong on my side. Please try again, or email **info@aivized.com** and the team will help.",
          quickReplies: welcomeChips()
        },
        { delay: state.reduceMotion ? 40 : 160 }
      );
    } finally {
      state.busy = false;
      setBusyUI(false);
    }
  }

  /* =====================================================================
   * 8. EVENT BINDING & PUBLIC API
   * ===================================================================== */
  async function handleFormSubmit() {
    if (state.busy) return;
    var text = els.input.value.trim();
    if (!text) return;
    els.input.value = "";
    updateSendState();
    appendUserRow(text);
    await processIntent(text);
    updateSendState();
  }

  function onPanelClick(e) {
    var target = e.target;
    if (!target || typeof target.closest !== "function") return;
    var bookBtn = target.closest("[data-book-service]");
    if (bookBtn && els.panel.contains(bookBtn)) {
      beginBooking(bookBtn.getAttribute("data-book-service") || null);
      return;
    }
    var askRow = target.closest("[data-ask-service]");
    if (askRow && els.panel.contains(askRow)) {
      askAboutService(askRow.getAttribute("data-ask-service"));
      return;
    }
    var icsBtn = target.closest('[data-aw-action="ics"]');
    if (icsBtn && els.panel.contains(icsBtn)) {
      downloadIcs(icsBtn.getAttribute("data-ref"));
    }
  }

  function bindEvents() {
    els.launcher.addEventListener("click", function () {
      toggleChat();
    });
    els.close.addEventListener("click", function () {
      closeChat();
      try { els.launcher.focus({ preventScroll: true }); } catch (e) {}
    });
    els.headBook.addEventListener("click", function () {
      beginBooking(null);
    });
    if (els.teaserMain) {
      els.teaserMain.addEventListener("click", function () {
        openChat();
      });
    }
    if (els.teaserClose) {
      els.teaserClose.addEventListener("click", function (e) {
        e.stopPropagation();
        dismissTeaser(true);
      });
    }
    els.form.addEventListener("submit", function (e) {
      e.preventDefault();
      handleFormSubmit();
    });
    els.input.addEventListener("input", updateSendState);
    els.panel.addEventListener("click", onPanelClick);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.isOpen) {
        closeChat();
        try { els.launcher.focus({ preventScroll: true }); } catch (err) {}
      }
    });
  }

  async function askApi(text) {
    text = String(text == null ? "" : text).trim();
    if (!text) return false;
    openChat({ focus: false });
    if (state.welcomePromise) {
      try {
        await state.welcomePromise;
      } catch (e) {}
    }
    await whenIdle();
    appendUserRow(text);
    await processIntent(text);
    return true;
  }

  async function apiStartBooking(serviceId) {
    openChat({ focus: false });
    if (state.welcomePromise) {
      try {
        await state.welcomePromise;
      } catch (e) {}
    }
    await whenIdle();
    var svc = null;
    if (serviceId) {
      var key = String(serviceId);
      svc = state.engine.getService(key) || (state.engine.matchService(key) || {}).service || null;
    }
    return beginBooking(svc ? svc.id : null);
  }

  async function resetChat() {
    openChat({ focus: false });
    if (state.welcomePromise) {
      try {
        await state.welcomePromise;
      } catch (e) {}
    }
    await whenIdle();
    state.flow = { active: false, step: null, data: {} };
    state.transcript = [];
    state.started = false;
    state.welcomePromise = null;
    els.messages.innerHTML = "";
    els.quick.innerHTML = "";
    state.started = true;
    state.welcomePromise = runWelcome();
    await state.welcomePromise;
    return true;
  }

  function getState() {
    return {
      version: VERSION,
      mounted: state.mounted,
      isOpen: state.isOpen,
      busy: state.busy,
      flowActive: !!(state.flow && state.flow.active),
      flowStep: state.flow ? state.flow.step : null,
      quickReplies: state.quickReplies.map(function (q) {
        return typeof q === "string" ? q : q && q.label ? q.label : "";
      }),
      sessionId: state.sessionId,
      lastBooking: state.lastBooking,
      services: KB.services.map(function (s) {
        return { id: s.id, name: s.name };
      })
    };
  }

  var api = {
    version: VERSION,
    open: openChat,
    close: closeChat,
    toggle: toggleChat,
    ask: askApi,
    startBooking: apiStartBooking,
    reset: resetChat,
    configure: configure,
    isOpen: function () {
      return state.isOpen;
    },
    getState: getState,
    getBooking: function (reference) {
      return state.bookings[reference] || null;
    },
    getLastBooking: function () {
      return state.lastBooking;
    }
  };

  function getApi() {
    return api;
  }

  function autoInit() {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (!state.mounted) init(window.AIVizedChatConfig || {});
    window.AIVizedChat = api;
  }

  if (typeof window !== "undefined" && typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", autoInit, { once: true });
    } else {
      autoInit();
    }
  }

  return {
    VERSION: VERSION,
    KB: KB,
    DEFAULT_CONFIG: DEFAULT_CONFIG,
    createEngine: createEngine,
    normalize: normalize,
    utils: {
      parseDateInput: parseDateInput,
      parseTimeInput: parseTimeInput,
      validateBookingDate: validateBookingDate,
      validateBookingTime: validateBookingTime,
      buildIcs: buildIcs,
      getUtcFromZoned: getUtcFromZoned,
      formatTime12: formatTime12
    },
    api: api
  };
});
