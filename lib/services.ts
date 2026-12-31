import {
  Bot,
  Code2,
  LifeBuoy,
  Search,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/**
 * The services actually on offer. Every service gets its own page at
 * /services/<slug>, generated from this data — one source of truth for the
 * home list, the services index, the nav dropdown, the footer and the sitemap.
 */
export type Service = {
  slug: string;
  name: string;
  /** main = the three core offers shown big; support = smaller add-on offers */
  tier: "main" | "support";
  icon: LucideIcon;
  /** Services-page description (preview services copy) */
  tagline: string;
  /** Home-page card description (preview home copy) */
  short: string;
  /** Tag pills on the services page (preview services copy) */
  tags: string[];
  /** Tag pills on the home card, when they differ from the services page */
  homeTags?: string[];
  /** Hero background + overview side image, free stock in public/services/ */
  images: { hero: string; side: string; heroAlt: string; sideAlt: string };
  intro: string[];
  included: { title: string; desc: string }[];
  process: { title: string; desc: string }[];
  /** Titles from lib/projects-data.ts shown as related work */
  related: string[];
  tech: string[];
  faqs: { q: string; a: string }[];
  meta: { title: string; description: string };
};

export const SERVICES: Service[] = [
  {
    slug: "web-development",
    tier: "main",
    images: { hero: "/services/svc-web-hero.jpg", side: "/services/svc-web-side.jpg", heroAlt: "Developers reviewing code on a large screen", sideAlt: "Hands coding a website on a laptop" },
    name: "Web Development",
    icon: Code2,
    tagline: "Fast, responsive websites, web apps and online stores shaped around your goals — from first idea to launch and beyond.",
    short: "Fast, responsive websites, web apps and online stores shaped around your goals — from first idea to launch and beyond.",
    tags: ["WordPress", "Shopify", "Laravel", "Next.js / MERN", "WooCommerce"],
    homeTags: ["WordPress", "Shopify", "Laravel", "Next.js / MERN"],
    intro: [
      "For 5+ years I have built websites, online stores and custom web applications for businesses in the US, UK, Australia, the UAE and Pakistan — much of it on 50+ projects delivered for US businesses through my company and employer work. WordPress and Shopify when you need to manage content and products yourself; Laravel, Next.js and the MERN stack when the product needs real logic behind it — logins, dashboards, payments and document delivery.",
      "Every build starts with a clear scope and a fixed quote. You see progress on a live preview link, pages are tested on real devices, and SEO basics — clean structure, metadata, schema, speed — are built in from day one, never sold back to you as an extra.",
    ],
    included: [
      { title: "Business websites", desc: "WordPress builds that are fast, easy to edit and shaped around getting enquiries — services, locations, reviews and a clear contact path." },
      { title: "E-commerce stores", desc: "Shopify and WooCommerce stores with clean product and checkout flows, payments, shipping and catalogue setup done properly." },
      { title: "Custom web apps & SaaS", desc: "Dashboards, client portals, booking systems and document platforms on Next.js, Laravel or MERN — auth, roles, payments and admin included." },
      { title: "Redesigns & rebuilds", desc: "An old or slow site rebuilt on a modern stack without losing your content, URLs or search rankings." },
      { title: "Speed & Core Web Vitals", desc: "Image, caching and code tuning so pages load fast on mobile and pass Google's speed checks." },
      { title: "Launch & handover", desc: "Domain, hosting, SSL, analytics and Search Console set up, with a clean handover you or any developer can maintain." },
    ],
    process: [
      { title: "Discovery", desc: "We talk through your business, your customers and what the site must achieve. You get a written scope and a fixed quote." },
      { title: "Planning", desc: "Pages, features and the right stack are agreed before design starts — no surprises halfway through." },
      { title: "Design & build", desc: "Built in stages on a live preview link, so you comment on real progress every week." },
      { title: "Testing", desc: "Forms, payments, layouts on every device, speed and SEO basics checked before launch." },
      { title: "Launch & support", desc: "Go-live, handover, and ongoing help whenever you need a change." },
    ],
    related: ["Ridge Rock Landscaping", "AZ Car Parts", "JobGader"],
    tech: ["WordPress", "Shopify", "WooCommerce", "Laravel", "Next.js", "React", "Node.js", "TypeScript", "Tailwind CSS"],
    faqs: [
      { q: "How long does a website take?", a: "A business site is usually 1–3 weeks. A store depends on catalogue size, typically 2–4 weeks. Custom web apps are scoped in phases and start from about 4 weeks. You get a clear timeline before we start." },
      { q: "How much do you charge?", a: "Every project gets a fixed quote after a quick chat about your goals — scope, timeline and price written down before any work starts, so there are no surprises." },
      { q: "Can you take over an existing project?", a: "Yes. I regularly pick up half-finished builds and inherited codebases. I start with an audit so you know exactly what you have before deciding what to fix." },
      { q: "Will my site be fast and SEO-friendly?", a: "Always. Clean code, proper meta tags, schema and Core Web Vitals tuning are baked into every build — never charged as an extra." },
    ],
    meta: {
      title: "Web Development Services — WordPress, Shopify, Laravel & Next.js",
      description: "Fast, SEO-ready websites, Shopify and WooCommerce stores, and custom web apps on Laravel, Next.js and MERN. Fixed quote, replies within 24 hours.",
    },
  },
  {
    slug: "seo",
    tier: "main",
    images: { hero: "/services/svc-seo-hero.jpg", side: "/services/svc-seo-side.jpg", heroAlt: "Laptop showing website analytics charts and graphs", sideAlt: "Analytics graph on a laptop screen" },
    name: "SEO & Growth",
    icon: Search,
    tagline: "Search optimisation grounded in your audience — technical fixes, local SEO, content that answers real questions, and honest reporting on what moved.",
    short: "Technical fixes, local SEO and content that answers real customer questions — with honest reporting on what moved.",
    tags: ["Technical SEO", "Local SEO", "AI Search / GEO", "Content"],
    homeTags: ["Technical SEO", "Local SEO", "AI Search / GEO"],
    intro: [
      "A beautiful site is useless if nobody finds it. I do SEO the way I build sites — from the technical foundation up: crawlability, indexation, site structure, metadata, schema and speed first, then content mapped to what your customers actually search for.",
      "No fake guarantees and no vanity numbers. You get an honest audit, a prioritised fix list, service and location pages built properly, and reporting that shows what moved and why. It is the same system I run on the platforms in my portfolio, where hundreds of pages compete in some of the hardest niches on Google.",
    ],
    included: [
      { title: "Technical SEO audit", desc: "Crawl, indexation, canonicals, sitemaps, robots and structure checked end to end, with a prioritised action plan." },
      { title: "On-page optimisation", desc: "Unique titles, meta descriptions, headings and internal links on every page that matters." },
      { title: "Service & location pages", desc: "Proper pages for each service and area you cover — real content, FAQs and forms, not thin doorway pages." },
      { title: "Schema & rich results", desc: "Structured data for your business, services, FAQs and articles so Google understands every page." },
      { title: "Content & blog system", desc: "A content plan built on competitor research and real search demand, written to answer buyer questions." },
      { title: "Search Console & reporting", desc: "Google Search Console and analytics set up correctly, with plain-language reports on impressions, clicks and positions." },
    ],
    process: [
      { title: "Audit", desc: "Your site, your competitors and your current rankings checked before anything is promised." },
      { title: "Fix the foundation", desc: "Technical issues, metadata, schema and speed fixed first — rankings cannot grow on a broken base." },
      { title: "Build the pages", desc: "Service, location and content pages added in batches you approve before they go live." },
      { title: "Measure & improve", desc: "Search Console data reviewed regularly; what works gets more, what does not gets fixed." },
    ],
    related: ["JusticeParalegals", "JustSimpleDivorce", "Discover Times"],
    tech: ["Google Search Console", "GA4", "Schema", "Core Web Vitals", "Keyword Research", "Technical Audits"],
    faqs: [
      { q: "How long does SEO take to work?", a: "Technical fixes can show in weeks; meaningful ranking and traffic growth usually takes 3–6 months of consistent work. Anyone promising page one in days is not being honest with you." },
      { q: "Do you guarantee rankings?", a: "No — nobody honest can. I guarantee the work: a clean technical foundation, proper pages and content, and transparent reporting on what moved." },
      { q: "Can you do SEO on a site you did not build?", a: "Yes. I start with a technical audit of your current site and fix what is holding it back, whatever platform it runs on." },
      { q: "What do you need from me?", a: "Access to Google Search Console if you have it, and a short call about your services and the areas you cover. I handle the research and the work from there." },
    ],
    meta: {
      title: "SEO & Growth Services — Technical, On-Page & Local SEO",
      description: "Technical SEO audits, on-page optimisation, service and location pages, schema and Core Web Vitals — honest SEO with clear reporting and no fake guarantees.",
    },
  },
  {
    slug: "ai-automation",
    tier: "main",
    images: { hero: "/services/svc-ai-hero.jpg", side: "/services/svc-ai-side.jpg", heroAlt: "Robotic hand touching a glowing digital network", sideAlt: "Robotic hand against a blue background" },
    name: "AI Automation & Agents",
    icon: Bot,
    tagline: "AI agents and automations that answer enquiries, follow up leads and remove repetitive work — connected to the tools you already use.",
    short: "AI agents that answer enquiries, follow up leads and remove repetitive work — connected to the tools you already use.",
    tags: ["AI Chat Agents", "Lead Follow-up", "Workflow Automation"],
    homeTags: ["AI Chat Agents", "Lead Follow-up", "Automation"],
    intro: [
      "Most businesses lose leads in the gap between an enquiry arriving and somebody replying. I build AI automation that closes that gap: instant first replies, lead qualification, follow-up sequences, and agents that handle the repetitive questions your team answers all day.",
      "This is practical automation wired into the tools you already use — your website forms, WhatsApp, email and CRM — with a human always able to step in. Scoped like any other project: what it must do, what it must never do, and a fixed quote before work starts.",
    ],
    included: [
      { title: "AI lead follow-up", desc: "New enquiries get an instant, personal first reply and a follow-up sequence until a human takes over." },
      { title: "Website chat agents", desc: "An agent trained on your services, prices and FAQs that answers visitors and captures qualified leads." },
      { title: "WhatsApp & email automation", desc: "Automated replies, reminders and re-engagement messages on the channels your customers actually use." },
      { title: "CRM & workflow automation", desc: "Forms, spreadsheets, CRMs and invoicing connected so data moves itself instead of being re-typed." },
      { title: "AI content & document workflows", desc: "Drafting, summarising and document generation pipelines with human review built in." },
      { title: "Custom AI integrations", desc: "OpenAI and other model APIs integrated into your existing website or web app." },
    ],
    process: [
      { title: "Map the workflow", desc: "We find the repetitive work worth automating and what a good result looks like." },
      { title: "Scope & guardrails", desc: "What the agent may say and do, where a human approves, and how it hands over — written down first." },
      { title: "Build & test", desc: "Built on your real enquiries and tested against the awkward cases before it ever talks to a customer." },
      { title: "Launch & tune", desc: "Live with monitoring, then tuned on real conversations until it earns its keep." },
    ],
    related: ["WersantMail", "JobGader", "VO Immigration"],
    tech: ["OpenAI API", "AI Agents", "WhatsApp API", "CRM Automation", "Zapier / Make", "Node.js", "Next.js"],
    faqs: [
      { q: "Will an AI agent replace my team?", a: "No — it handles first replies, FAQs and follow-ups so your team spends time on real conversations and closing work. A human can step into any thread at any time." },
      { q: "What tools can you connect?", a: "Website forms, WhatsApp, email, most CRMs, Google Sheets, and tools like Zapier or Make. If it has an API, it can usually be connected." },
      { q: "How do you stop the AI saying the wrong thing?", a: "The agent works from your approved information with clear guardrails, and anything outside them is handed to a human instead of guessed." },
      { q: "How much does automation cost?", a: "It depends on the workflow. After a short call you get a fixed quote for the build, plus a clear picture of any monthly tool or API costs." },
    ],
    meta: {
      title: "AI Automation & Agents — Lead Follow-Up, Chat Agents & Workflows",
      description: "AI automation for small businesses: instant lead follow-up, website chat agents, WhatsApp and CRM workflows with human handover. Fixed quote, honest scope.",
    },
  },
  {
    slug: "website-rescue",
    tier: "support",
    images: { hero: "/services/svc-rescue-hero.jpg", side: "/services/svc-rescue-side.jpg", heroAlt: "Blue-lit server room with network racks", sideAlt: "Blue network cables plugged into a switch" },
    name: "Website Rescue",
    icon: LifeBuoy,
    tagline: "Site down, broken, or stuck before launch? Domain expired, a WordPress 503 after a plugin update, or a site you built yourself that won't go live — I restore, fix and deploy it.",
    short: "Site down, broken, or stuck before launch? I diagnose it, quote a fixed price, then restore, fix and deploy it properly.",
    tags: ["Restore", "Fix", "Deploy", "Migrate"],
    intro: [
      "Domain or hosting expired, a WordPress 503 after a plugin update, a white screen, or a site you built yourself — even with AI tools — that you cannot get live. These are the calls I get every month, and most of them do not need a rebuild. They need someone who knows where to look.",
      "Send me the domain and what happened. I will tell you honestly what is wrong, what it takes to fix, and a fixed quote within 24 hours — before you commit to anything.",
    ],
    included: [
      { title: "Restore after expiry", desc: "Site brought back from backup after a domain or hosting expiry, reconnected and secured." },
      { title: "WordPress error fixes", desc: "503s, white screens, plugin and theme conflicts, PHP version issues — found and fixed safely." },
      { title: "Get self-built sites live", desc: "Hosting, domain, SSL and deployment planned and done for sites built with page builders or AI tools." },
      { title: "Migrations", desc: "Moving between hosts or platforms without downtime or lost rankings." },
      { title: "Hacked site cleanup", desc: "Malware removed, entry point closed, logins and file permissions hardened." },
      { title: "Small fixes & improvements", desc: "The list of little things that never got done — forms, speed, layout, content updates." },
    ],
    process: [
      { title: "Tell me what happened", desc: "Domain, what changed, and any error message you can see. Screenshots help." },
      { title: "Honest diagnosis", desc: "I check the site and tell you the real cause and the fix — within 24 hours." },
      { title: "Fixed quote", desc: "One price for the rescue, agreed before work starts. No open-ended hourly billing." },
      { title: "Fix, verify, protect", desc: "Site restored and tested, then backups and updates set up so it does not happen again." },
    ],
    related: ["Discover Times", "H&M Gardening", "AZ Car Parts"],
    tech: ["WordPress", "cPanel / Hostinger", "DNS & SSL", "Vercel", "Backups", "Malware Cleanup"],
    faqs: [
      { q: "My domain expired — is my site gone forever?", a: "Usually not. Domains have a grace period and most hosts keep backups. The sooner you act, the better the chances — send me the domain today." },
      { q: "I built my site with AI and cannot deploy it. Can you help?", a: "Yes, this is now one of my most common jobs. I plan the hosting, connect the domain, fix what breaks in production and get it live properly." },
      { q: "How fast can you start?", a: "Rescue work is prioritised. Diagnosis and a fixed quote within 24 hours, and most fixes are done within a few days of approval." },
      { q: "What if the site cannot be saved?", a: "Then I will tell you straight, show you what can be recovered — content, images, rankings — and quote a rebuild only if that is genuinely the better route." },
    ],
    meta: {
      title: "Website Rescue — Restore, Fix & Launch Help",
      description: "Website down after domain or hosting expiry, WordPress 503 or plugin errors, or a self-built site that will not go live? Honest diagnosis and a fixed quote within 24 hours.",
    },
  },
  {
    slug: "maintenance-support",
    tier: "support",
    images: { hero: "/services/svc-maint-hero.jpg", side: "/services/svc-maint-side.jpg", heroAlt: "Support team with headsets helping customers", sideAlt: "Headset resting on a computer monitor" },
    name: "Maintenance & Support",
    icon: Wrench,
    tagline: "Hosting, security updates, backups, uptime monitoring and ongoing fixes — so your website keeps working instead of quietly breaking.",
    short: "Updates, backups, security checks and small changes handled every month — so your site keeps working instead of quietly breaking.",
    tags: ["Updates", "Backups", "Security", "Monitoring"],
    intro: [
      "Launching is only the start. Plugins go out of date, security holes appear, speed quietly slips and small problems turn into downtime. My maintenance plans keep your site fast, secure and online while you focus on running the business.",
      "You deal with me directly — the developer who knows your site — with replies within 24 hours and a monthly report in plain language. Flexible plans, documented handover, and you are never locked in.",
    ],
    included: [
      { title: "Updates & backups", desc: "WordPress, plugins, themes and dependencies kept current, with automated off-site backups you can restore from." },
      { title: "Security & monitoring", desc: "Hardened logins, firewall, malware scanning and uptime monitoring so problems are caught early." },
      { title: "Speed care", desc: "Core Web Vitals kept green as content grows; broken links and crawl errors fixed before they hurt rankings." },
      { title: "Bug fixes & small changes", desc: "Content updates, layout tweaks and small features handled without a new project every time." },
      { title: "Monthly report", desc: "What was updated, backed up, fixed and improved — in plain language, every month." },
      { title: "Priority support", desc: "A direct line to your developer with replies within 24 hours when something matters." },
    ],
    process: [
      { title: "Site health check", desc: "Current state audited — updates, security, speed, backups — before the plan starts." },
      { title: "Protect first", desc: "Backups, security hardening and monitoring set up in the first week." },
      { title: "Monthly care", desc: "Updates tested, applied and verified; small changes handled as they come up." },
      { title: "Report & review", desc: "A clear monthly summary and a plan you can scale up, down or cancel anytime." },
    ],
    related: ["JusticeParalegals", "DivorceQueen", "Wink Sleep"],
    tech: ["WordPress Care", "Backups", "Cloudflare", "Uptime Monitoring", "Security Hardening", "Git"],
    faqs: [
      { q: "Do you maintain sites you did not build?", a: "Yes. I start with a health check so we both know the state of the site, then take over updates, backups and security from there." },
      { q: "What if my site goes down?", a: "Monitoring alerts me, backups mean it can be restored, and rescue work for maintenance clients goes to the front of the queue." },
      { q: "Am I locked into a contract?", a: "No. Plans are monthly and flexible, everything is documented, and your site, domain and data stay yours." },
      { q: "How much does maintenance cost?", a: "It depends on the site and the level of care. After a quick health check you get a clear monthly price — no surprises." },
    ],
    meta: {
      title: "Website Maintenance & Support Plans",
      description: "Monthly website maintenance: updates, backups, security, uptime monitoring, speed care and small changes — with replies within 24 hours and a plain-language report.",
    },
  },
];

export const serviceBySlug = (slug: string) =>
  SERVICES.find((s) => s.slug === slug);

/** The three core services shown as big cards on the home page. */
export const MAIN_SERVICES = SERVICES.filter((s) => s.tier === "main");

/** The two smaller support offers shown under the main three. */
export const SUPPORT_SERVICES = SERVICES.filter((s) => s.tier === "support");

export const HOME_SERVICES = MAIN_SERVICES;
