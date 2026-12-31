import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { PROJECTS, projectShot } from "@/lib/projects-data";
import { SERVICES, serviceBySlug } from "@/lib/services";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ContactCta } from "@/components/site/contact-cta";
import { Faq } from "@/components/site/faq";
import { PageHero } from "@/components/site/page-hero";

/**
 * Preview copy per service (hero, intro, included, steps, related, FAQ).
 * Repo data in lib/services.ts still drives metadata/schema/sitemap and the
 * services index; this map is the preview-exact page content.
 */
type PreviewService = {
  heroTitle: ReactNode;
  heroLead: string;
  caption: string;
  introTitle: ReactNode;
  intro: ReactNode[];
  points: string[];
  included: [string, string][];
  steps: [string, string][];
  related: { title: string; cat: string; desc: string }[];
  faqs: { q: string; a: string }[];
};

const PREVIEW: Record<string, PreviewService> = {
  "web-development": {
    heroTitle: (
      <>
        Websites &amp; web apps that <em>win clients</em>
      </>
    ),
    heroLead:
      "Business websites, online stores and custom platforms — designed, built and launched by one full-stack developer with 5+ years of experience, so nothing gets lost between hand-offs.",
    caption: "Design, build & launch — one developer",
    introTitle: (
      <>
        Web Development, <em>done properly</em>
      </>
    ),
    intro: [
      <>
        Every build starts with your business, not a template. We map what your
        customers need to see, trust and do — then choose the right stack for the
        job: <b>WordPress or Shopify</b> for content and commerce,{" "}
        <b>Laravel, Next.js or MERN</b> for custom products with logins,
        dashboards and payments.
      </>,
      "You watch it come together on a live preview link, stage by stage. Speed, mobile layout, forms and SEO basics are tested before launch — not patched after. When it goes live, you get a full handover and a site you actually own.",
    ],
    points: ["Business websites", "Online stores", "Custom web apps & platforms"],
    included: [
      ["Business websites", "Service pages, local trust signals and quote paths that turn visitors into enquiries — built for landscaping, roofing, legal and other service businesses."],
      ["Online stores", "Shopify and WooCommerce stores with clean product presentation, search, and a checkout path that does not fight the customer."],
      ["Custom web apps & platforms", "Logins, client dashboards, admin panels, purchase-gated downloads and payment flows — full platforms, not just pages."],
      ["Landing pages", "Focused pages built around one offer and one action — made to turn a visit into an enquiry."],
      ["Redesigns & rebuilds", "An outdated or slow site rebuilt properly — content, structure and rankings protected through the move."],
      ["Integrations", "Contact forms to your inbox or CRM, WhatsApp chat, booking, payments and the tools you already use."],
    ],
    steps: [
      ["Discovery", "Your goals, customers and scope — with a fixed quote before work starts."],
      ["Planning", "Pages and features mapped, stack chosen, structure agreed."],
      ["Design & Build", "Built in stages on a live preview link you can comment on."],
      ["Test & Launch", "Devices, forms, speed and SEO checked, then launched with handover."],
    ],
    related: [
      { title: "Ridge Rock Landscaping", cat: "Landscaping · Outdoor Living", desc: "Premium outdoor living and landscaping company website with large project imagery and a design that matches the quality of the work." },
      { title: "VO Immigration", cat: "Immigration Platform · Client Dashboard", desc: "Premium immigration documentation platform — 22 service packages, client login and dashboard, admin-managed forms and purchase-gated downloads." },
      { title: "JobGader", cat: "Web App · Jobs Platform", desc: "Jobs, internships and scholarships portal for students and graduates across 16 countries, built as a custom Next.js web app." },
    ],
    faqs: [
      { q: "How long does a website take?", a: "A business site is usually 1–3 weeks. A store depends on catalogue size, typically 2–4 weeks. Custom web apps are scoped in phases and start from about 4 weeks. You get a clear timeline before we start." },
      { q: "WordPress, Shopify or custom code — which do I need?", a: "WordPress for content-led business sites you edit yourself, Shopify or WooCommerce for stores, and Laravel, Next.js or MERN when the product needs logins, dashboards or payments. I recommend per project, honestly — whichever fits the job, not whichever I prefer." },
      { q: "Will I be able to update the site myself?", a: "Yes, if you want that. WordPress and Shopify builds are handed over cleanly with training, and you own your website, domain and accounts. If you prefer not to touch it, a maintenance plan means I handle updates for you." },
      { q: "What do you need from me to start?", a: "A few lines about your business, what the website needs to achieve, and your budget. Tick the services you need on the quote form below — I reply within 24 hours with a clear plan and a fixed quote." },
    ],
  },
  seo: {
    heroTitle: (
      <>
        Get found on Google — <em>and in AI answers</em>
      </>
    ),
    heroLead:
      "Technical SEO, local search and content built around what your customers actually search for — with honest reporting on what moved, not vanity charts.",
    caption: "Rankings measured, not guessed",
    introTitle: (
      <>
        SEO &amp; Growth, <em>done properly</em>
      </>
    ),
    intro: [
      "Most sites do not have a traffic problem, they have a foundation problem: slow pages, broken structure, missing schema, service pages that never mention the town they serve. I fix the foundation first, then build the pages and content that earn rankings.",
      "Search is changing, so the work covers AI search visibility (GEO) too — clear, structured, answer-first content that tools like ChatGPT and Google AI Overviews can cite. Every month you see what was done, what moved, and what is next.",
    ],
    points: ["Technical SEO audit & fixes", "Local SEO", "Service & location pages"],
    included: [
      ["Technical SEO audit & fixes", "Crawl errors, speed and Core Web Vitals, indexation, redirects, schema and site structure — found, fixed, verified."],
      ["Local SEO", "Google Business Profile alignment, location and service-area pages, and local signals that put you in the map results."],
      ["Service & location pages", "Proper pages for each service and area you cover — written for customers first, structured for search."],
      ["Content that answers questions", "Guides and FAQs based on real customer questions and competitor research — no filler, no keyword stuffing."],
      ["AI search / GEO", "Answer-first structure, entity clarity and llms.txt so AI tools can find, understand and cite your business."],
      ["Honest reporting", "Search Console data, rankings and enquiries — what improved, what did not, and the next steps."],
    ],
    steps: [
      ["Audit", "Technical health, rankings, competitors and quick wins — in plain language."],
      ["Fix the foundation", "Speed, structure, schema and indexation sorted first."],
      ["Build & publish", "Service pages and content in small, reviewed batches."],
      ["Measure & improve", "Monthly reporting against real enquiries, then the next round."],
    ],
    related: [
      { title: "H&M Gardening", cat: "Landscaping · Palos Park, IL", desc: "Landscaping and gardening services website for a Palos Park, Illinois business — clear services, local trust signals and an easy quote path." },
      { title: "DivorceQueen", cat: "Legal Tech Platform · Self-Help Software", desc: "Divorce self-help education and document software platform — 119 forms with purchase-gated PDF delivery, state resources and a full education library." },
      { title: "Discover Times", cat: "Featured · Home Decoration", desc: "Home decoration studio website with room-by-room services, portfolio and consultation booking — built for speed and on-page SEO from the first line." },
    ],
    faqs: [
      { q: "How long before SEO shows results?", a: "Technical fixes can show in weeks; meaningful ranking and traffic growth usually takes 3–6 months of consistent work. Anyone promising page one in days is not being honest with you." },
      { q: "Do you guarantee rankings?", a: "No — nobody honest can. I guarantee the work: a clean technical foundation, proper pages and content, and transparent reporting on what moved." },
      { q: "What is GEO / AI search optimisation?", a: "GEO is making your business findable and citable in AI answers — ChatGPT, Google AI Overviews and similar tools. It means clear, structured, answer-first content, entity clarity and llms.txt, built on the same technical foundation as good SEO." },
      { q: "Can you do SEO on a site someone else built?", a: "Yes. I start with a technical audit of your current site and fix what is holding it back, whatever platform it runs on." },
    ],
  },
  "ai-automation": {
    heroTitle: (
      <>
        AI agents that answer, <em>follow up &amp; save hours</em>
      </>
    ),
    heroLead:
      "Practical AI for small businesses: agents that reply to enquiries in seconds, follow up leads you would otherwise lose, and automations that remove the repetitive admin from your week.",
    caption: "Replies in seconds, day and night",
    introTitle: (
      <>
        AI Automation &amp; Agents, <em>done properly</em>
      </>
    ),
    intro: [
      "The highest-value AI for a small business is not a chatbot gimmick — it is speed to lead. Most enquiries go to whoever replies first. An agent trained on your services, prices and FAQs can answer instantly on your website or WhatsApp, qualify the lead, and hand you a ready conversation.",
      "Behind the scenes, automations connect your forms, email, CRM and spreadsheets so leads are logged, follow-ups are sent and reminders happen without anyone remembering. Everything is built around your real workflow — and a human can step in at any point.",
    ],
    points: ["Website AI chat agent", "WhatsApp & inbox replies", "Lead follow-up sequences"],
    included: [
      ["Website AI chat agent", "Trained on your services and FAQs, answering visitors instantly and capturing name, contact and job details."],
      ["WhatsApp & inbox replies", "First-response messages that greet, qualify and book — while you are on site or asleep."],
      ["Lead follow-up sequences", "Automatic, polite follow-ups for quotes and enquiries that have gone quiet."],
      ["Workflow automation", "Forms to CRM, new-lead alerts, review requests, invoice reminders — connected end to end."],
      ["Document & content help", "Drafting replies, summaries and first versions of routine documents from your own material."],
      ["Training & handover", "You see exactly what the agent says, can edit its answers, and know how to take over any conversation."],
    ],
    steps: [
      ["Map the workflow", "Where enquiries arrive, where they get lost, what eats your time."],
      ["Build the agent", "Trained on your services, prices, areas and tone — tested against real questions."],
      ["Connect the tools", "Website, WhatsApp, email and CRM wired together with alerts to you."],
      ["Review & tune", "We read real conversations together and sharpen answers and follow-ups."],
    ],
    related: [
      { title: "WersantMail", cat: "SaaS Platform · Email Campaigns", desc: "Permission-based email campaign and delivery software — write a campaign like an email, with list management, preview, sending and honest reporting." },
      { title: "VO Immigration", cat: "Immigration Platform · Client Dashboard", desc: "Premium immigration documentation platform — 22 service packages, client login and dashboard, admin-managed forms and purchase-gated downloads." },
      { title: "JusticeParalegals", cat: "Legal Tech Platform · Forms & Directory", desc: "Legal forms and paralegal services platform — guided document software, professional profiles, service pages and a growing guides library." },
    ],
    faqs: [
      { q: "Will the AI say wrong things to my customers?", a: "The agent works from your approved information — your services, prices and FAQs — with clear guardrails, and anything outside them is handed to a human instead of guessed. We test it against real questions before it ever talks to a customer." },
      { q: "Do I need a new website for this?", a: "No. Agents and automations connect to the website, WhatsApp, email and CRM you already use. If your current site is holding things back, I will tell you honestly — but a rebuild is not a prerequisite." },
      { q: "What does it cost to run?", a: "It depends on the workflow and message volume. After a short call you get a fixed quote for the build, plus a clear picture of any monthly tool or API costs before anything starts." },
      { q: "Can it book jobs or take payments?", a: "It can qualify enquiries and book into your calendar or booking tool, and hand over to you for anything sensitive like payments. What the agent may do, and where a human approves, is written down before we build." },
    ],
  },
  "website-rescue": {
    heroTitle: (
      <>
        Website down or stuck? <em>I get it back.</em>
      </>
    ),
    heroLead:
      "Expired domain or hosting, a plugin update that took WordPress down, or a site you built yourself — even with AI tools — that you cannot get live. Send the domain and what happened; you get a fixed quote within 24 hours.",
    caption: "Diagnosed first, fixed quote, then repaired",
    introTitle: (
      <>
        Website Rescue, <em>done properly</em>
      </>
    ),
    intro: [
      "A down website is lost enquiries every hour, and most rescue jobs are simpler than they look once someone experienced reads the error. I diagnose first — domain, DNS, hosting, WordPress, or code — then tell you exactly what it takes to fix, with a fixed quote before I touch anything.",
      "Built your site with an AI builder or a template and cannot deploy it? That is a rescue too: I take the project, wire up hosting, domain, SSL and forms, and hand you a live site that actually works.",
    ],
    points: ["Down-site diagnosis", "Domain & hosting recovery", "WordPress repair"],
    included: [
      ["Down-site diagnosis", "White screen, 503, 500, redirect loops — find the real cause instead of guessing."],
      ["Domain & hosting recovery", "Expired domains, DNS mistakes, SSL problems and hosting moves handled end to end."],
      ["WordPress repair", "Plugin and theme conflicts, broken updates, hacked or defaced sites cleaned and secured."],
      ["Deploy what you built", "AI-built, template or half-finished projects taken live on proper hosting with your domain."],
      ["Migration without downtime", "Moving hosts or platforms with redirects and SEO protected."],
      ["Prevention setup", "Backups, updates and monitoring so the same failure does not happen twice."],
    ],
    steps: [
      ["Send the details", "Domain, what happened, and any error you see. Screenshots help."],
      ["Diagnosis & fixed quote", "I find the cause and quote the fix — within 24 hours."],
      ["Restore & repair", "Site back online, forms and pages verified working."],
      ["Secure & hand over", "Backups and protection in place, with a plain-English summary."],
    ],
    related: [
      { title: "AZ Car Parts", cat: "E-commerce · Auto Parts", desc: "Online car parts store with search and a full catalogue, built on WooCommerce for easy product management." },
      { title: "KSJ Contracting", cat: "Contracting · Construction", desc: "Contracting and construction company website presenting services and past work with a clean, credible layout." },
      { title: "FLA Builders", cat: "Construction · Builders", desc: "Construction and builders company website built for enquiries — services, projects and contact, without the clutter." },
    ],
    faqs: [
      { q: "How fast can you start?", a: "Rescue work is prioritised. Diagnosis and a fixed quote within 24 hours, and most fixes are done within a few days of approval." },
      { q: "My domain expired. Is the site gone?", a: "Usually not. Domains have a grace period and most hosts keep backups. The sooner you act, the better the chances — send me the domain today." },
      { q: "I built my site with AI and can't deploy it. Can you?", a: "Yes, this is now one of my most common jobs. I plan the hosting, connect the domain, fix what breaks in production and get it live properly." },
      { q: "What if the site cannot be saved?", a: "Then I will tell you straight, show you what can be recovered — content, images, rankings — and quote a rebuild only if that is genuinely the better route." },
    ],
  },
  "maintenance-support": {
    heroTitle: (
      <>
        Your website, <em>looked after properly</em>
      </>
    ),
    heroLead:
      "Updates, backups, security and small changes handled every month — so your site stays fast, safe and working instead of quietly breaking behind your back.",
    caption: "Updates, backups & monitoring — handled",
    introTitle: (
      <>
        Maintenance &amp; Support, <em>done properly</em>
      </>
    ),
    intro: [
      "Most website disasters are slow-motion: a plugin nobody updated, a backup nobody tested, a form that stopped sending months ago. Maintenance is the boring work that prevents the expensive work — done on schedule, checked by a human, reported in plain language.",
      "You also get a developer on call for the small stuff: a new page, a price change, a photo swap. No ticket queues, no account managers — you message me, it gets done.",
    ],
    points: ["Updates, safely", "Tested backups", "Security & monitoring"],
    included: [
      ["Updates, safely", "WordPress, plugins, themes and dependencies updated with a backup taken first — and checked after."],
      ["Tested backups", "Regular backups stored off-site, with restores actually verified, not assumed."],
      ["Security & monitoring", "Uptime checks, malware scanning, login protection and SSL kept valid."],
      ["Speed & health checks", "Page speed, broken links, form tests and Search Console errors reviewed monthly."],
      ["Small changes included", "Text, photos, prices and small layout tweaks handled without a new quote each time."],
      ["Monthly report", "What was updated, what was fixed, what to watch — one short, honest summary."],
    ],
    steps: [
      ["Health check", "Full audit of updates, backups, security and speed on day one."],
      ["Set the safety net", "Backups, monitoring and protection configured and tested."],
      ["Monthly care", "Updates, checks and your small changes, done and reported."],
      ["Priority help", "When something breaks, you are first in line — not in a queue."],
    ],
    related: [
      { title: "Adeline Waterson", cat: "E-commerce · Beds & Mattresses", desc: "Premium beds and mattresses online store on Shopify — upholstered, divan and ottoman beds with a clean product presentation and smooth checkout path." },
      { title: "Wink Sleep", cat: "E-commerce · Sleep Products", desc: "Mattress and sleep products online store on WooCommerce, structured around product benefits and easy buying." },
      { title: "Pure Perfection Landscaping", cat: "Landscaping · Lead Generation", desc: "Landscaping and outdoor services website built to generate leads — service pages, proof of work and contact paths on every screen." },
    ],
    faqs: [
      { q: "What sites do you maintain?", a: "WordPress, Shopify, WooCommerce and custom Next.js or Laravel sites — including sites I did not build. I start with a health check so we both know the state of the site, then take over updates, backups and security from there." },
      { q: "How do I request a change?", a: "Message me directly — email or WhatsApp. Small changes like text, photos and prices are handled without a new quote each time, and you get a monthly report of what was done." },
      { q: "What if my site goes down?", a: "Monitoring alerts me, backups mean it can be restored, and rescue work for maintenance clients goes to the front of the queue." },
      { q: "Can I cancel anytime?", a: "Yes. Plans are monthly and flexible, everything is documented, and your site, domain and data stay yours." },
    ],
  },
};

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return {};
  return {
    title: service.meta.title,
    description: service.meta.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.meta.title} | Asif.dev`,
      description: service.meta.description,
      url: `${SITE.url}/services/${service.slug}`,
      type: "website",
      images: [{ url: service.images.hero, alt: service.images.heroAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.meta.title} | Asif.dev`,
      description: service.meta.description,
      images: [service.images.hero],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();
  const preview = PREVIEW[service.slug];
  const index = SERVICES.findIndex((s) => s.slug === service.slug);
  const num = String(index + 1).padStart(2, "0");
  const others = SERVICES.filter((s) => s.slug !== service.slug);
  const related = (preview?.related ?? []).map((r) => ({
    ...r,
    project: PROJECTS.find((p) => p.title === r.title),
  }));

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: service.name,
            description: service.meta.description,
            slug: service.slug,
          }),
          faqSchema(preview?.faqs ?? service.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <PageHero
          eyebrow={`Service / ${num}`}
          crumb={`Services / ${service.name}`}
          title={preview?.heroTitle ?? service.name}
          text={preview?.heroLead ?? service.tagline}
          image={service.images.hero}
          imageAlt={service.images.heroAlt}
        >
          <Link className="btn gold" href="/contact">
            Start a project →
          </Link>
          <a
            className="btn light"
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            💬 WhatsApp me
          </a>
        </PageHero>

        {/* ===== ABOUT THIS SERVICE ===== */}
        <section>
          <div className="wrap svc-split">
            <figure className="svc-media">
              <Image
                src={service.images.side}
                alt={service.images.sideAlt}
                width={1400}
                height={933}
                sizes="(max-width: 1020px) 100vw, 50vw"
              />
              <figcaption>
                <b>{num}</b> {preview?.caption}
              </figcaption>
            </figure>
            <div className="svc-copy">
              <p className="eyebrow">About this service</p>
              <h2>{preview?.introTitle}</h2>
              {(preview?.intro ?? service.intro).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <ul className="svc-points">
                {(preview?.points ?? []).map((point) => (
                  <li key={point}>
                    <i aria-hidden="true">✓</i>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="svc-tags">
                {service.tags.map((t) => (
                  <i key={t}>{t}</i>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== WHAT'S INCLUDED ===== */}
        <section style={{ background: "#f2f8f8" }}>
          <div className="wrap">
            <div className="inc-head">
              <div>
                <p className="eyebrow">What&apos;s included</p>
                <h2>
                  Everything in <em>{service.name}</em>
                </h2>
              </div>
              <p className="inc-count">
                06<span>.</span>
                <small>Things included · Fixed quote upfront</small>
              </p>
            </div>
            <div className="inc-grid">
              {(preview?.included ?? []).map(([title, desc], i) => (
                <div className="inc" key={title}>
                  <span className="inc-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== HOW IT WORKS ===== */}
        <section>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow">How it works</p>
                <h2>
                  Four clear <em>steps</em>
                </h2>
              </div>
              <p>You always know which stage we are in and what comes next.</p>
            </div>
            <div className="svc-steps">
              {(preview?.steps ?? []).map(([title, desc], i) => (
                <div className="step" key={title}>
                  <b>Step {String(i + 1).padStart(2, "0")}</b>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== RELATED WORK ===== */}
        <section style={{ background: "#f2f8f8" }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow">Related work</p>
                <h2>
                  Real projects, <em>live now</em>
                </h2>
              </div>
              <Link className="p-link" href="/projects">
                View all projects →
              </Link>
            </div>
            <div className="rel-grid">
              {related.map((r) =>
                r.project ? (
                  <article className="rel-card" key={r.title}>
                    <a
                      className="p-img"
                      href={r.project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${r.title} — view live site`}
                    >
                      <Image
                        src={projectShot(r.project.url)}
                        alt={`${r.title} website`}
                        width={900}
                        height={563}
                        sizes="(max-width: 1020px) 100vw, 33vw"
                      />
                    </a>
                    <p className="p-cat" style={{ marginTop: 20 }}>
                      {r.cat}
                    </p>
                    <h3>{r.title}</h3>
                    <p>{r.desc}</p>
                    <a
                      className="p-link"
                      href={r.project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View live site ↗
                    </a>
                  </article>
                ) : null
              )}
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section>
          <div className="wrap">
            <Faq
              items={preview?.faqs ?? service.faqs}
              eyebrow="FAQ"
              title={
                <>
                  {service.name} questions, <em>answered.</em>
                </>
              }
              lead="Anything else on your mind? Send a message — I reply within 24 hours."
            />
          </div>
        </section>

        <ContactCta />

        {/* ===== CTA BAND + OTHER SERVICES ===== */}
        <section className="cta-band">
          <div className="wrap">
            <p className="eyebrow">{service.name}</p>
            <h2>
              Ready when <em>you are.</em>
            </h2>
            <p>
              Tell me about your project and get a clear plan with a fixed quote
              within 24 hours. No obligation — just an honest next step.
            </p>
            <div className="cta-btns">
              <a className="btn light" href={`mailto:${SITE.email}`}>
                ✉️ {SITE.email}
              </a>
              <a
                className="btn light"
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                💬 WhatsApp {SITE.phoneDisplay}
              </a>
              <Link className="btn light" href="/contact">
                Get a fixed quote →
              </Link>
            </div>
            <p
              style={{
                margin: "44px 0 14px",
                fontSize: 12.5,
                fontWeight: 800,
                letterSpacing: ".2em",
                textTransform: "uppercase",
                color: "#9fc6c8",
              }}
            >
              Other services
            </p>
            <div className="other-svc">
              {others.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>
                  {s.name} →
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
