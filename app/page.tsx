import type { Metadata } from "next";
import Link from "next/link";

import { PROJECTS } from "@/lib/projects-data";
import { MAIN_SERVICES, SUPPORT_SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { businessSchema, faqSchema, personSchema, websiteSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { HeroVideo } from "@/components/site/hero-video";
import { ProjectCard } from "@/components/site/project-card";
import { ContactCta } from "@/components/site/contact-cta";
import { StartProjectButton } from "@/components/site/start-project";

export const metadata: Metadata = {
  title: "Full-Stack Developer | Web Apps, Laravel, WordPress, Shopify & AI Automation",
  description:
    "Asif Rao — full-stack developer and SEO specialist with 5+ years of experience. Websites, online stores, SaaS platforms, SEO and AI automation for businesses in the US, UK, Australia, the UAE and Pakistan.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Full-Stack Developer | Asif.dev",
    description:
      "Websites, online stores, SaaS platforms, SEO and AI automation — 5+ years, 50+ projects, fixed quote, replies within 24 hours.",
    url: SITE.url,
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.jobTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Full-Stack Developer | Asif.dev",
    description:
      "Websites, online stores, SaaS platforms, SEO and AI automation — 5+ years, fixed quote, replies within 24 hours.",
    images: ["/og.jpg"],
  },
};

/* Hero stats band — preview copy, preview order. */
const STATS = [
  {
    value: (
      <>
        50<span>+</span>
      </>
    ),
    label: "Projects for US businesses through my company work",
  },
  {
    value: (
      <>
        5<span>+</span>
      </>
    ),
    label: "Years of experience, full stack & SEO",
  },
  {
    value: <>US · UK · AU</>,
    label: "Clients also in the UAE & Pakistan — 100% remote",
  },
  {
    value: (
      <>
        24<span>h</span>
      </>
    ),
    label: "Reply time, every enquiry",
  },
];

/* Marquee tech strip — preview list, duplicated for the loop. */
const TECH = [
  "WordPress",
  "Shopify",
  "Laravel",
  "Next.js",
  "React",
  "Node.js",
  "SEO",
  "AI Automation",
  "WooCommerce",
  "TypeScript",
  "Website Rescue",
  "Maintenance & Support",
];

/**
 * The six selected projects in preview order, with the exact preview
 * category / description / tags. URL + screenshot come from
 * lib/projects-data.ts (public/shots), matched by title.
 */
const SELECTED = [
  {
    title: "Ridge Rock Landscaping",
    label: "Landscaping · Outdoor Living",
    desc: "Premium outdoor living and landscaping company website with large project imagery and a design that matches the quality of the work.",
    tags: ["WordPress", "Elementor"],
  },
  {
    title: "H&M Gardening",
    label: "Landscaping · Palos Park, IL",
    desc: "Landscaping and gardening services website for a Palos Park, Illinois business — clear services, local trust signals and an easy quote path.",
    tags: ["WordPress", "Elementor", "Local SEO"],
  },
  {
    title: "VO Immigration",
    label: "Immigration Platform · Client Dashboard",
    desc: "Premium immigration documentation platform — 22 service packages, client login and dashboard, admin-managed forms and purchase-gated downloads.",
    tags: ["Next.js", "22 Packages", "Client Dashboard", "Payments"],
  },
  {
    title: "JusticeParalegals",
    label: "Legal Tech Platform · Forms & Directory",
    desc: "Legal forms and paralegal services platform — guided document software, professional profiles, service pages and a growing guides library.",
    tags: ["Next.js", "Forms Software", "Profiles", "Guides"],
  },
  {
    title: "Discover Times",
    label: "Featured · Home Decoration",
    desc: "Home decoration studio website with room-by-room services, portfolio and consultation booking — built for speed and on-page SEO from the first line.",
    tags: ["Laravel", "PHP", "SEO"],
  },
  {
    title: "JobGader",
    label: "Web App · Jobs Platform",
    desc: "Jobs, internships and scholarships portal for students and graduates across 16 countries, built as a custom Next.js web app.",
    tags: ["Next.js", "MERN"],
  },
];

/* How It Works — preview copy. */
const STEPS = [
  {
    title: "Discovery",
    desc: "We talk through your business, your customers and what the project needs to achieve. You get a clear scope and a fixed quote.",
  },
  {
    title: "Planning",
    desc: "Pages and features are mapped, the right stack is chosen, and we agree the structure before anything is built.",
  },
  {
    title: "Design & Build",
    desc: "Built in stages on a live preview link, so you can see and comment on real progress every week.",
  },
  {
    title: "Testing",
    desc: "Forms, layouts on every device, speed and SEO basics are checked and fixed before anyone else sees the site.",
  },
  {
    title: "Launch & Support",
    desc: "The site goes live with a full handover, and I stay on hand for updates, fixes and the next round of improvements.",
  },
];

/* FAQ — the preview's seven questions and answers; also the FAQPage schema. */
const HOME_FAQS = [
  {
    q: "What kind of projects do you take on?",
    a: "Custom web applications on MERN, Next.js or Laravel; online stores on Shopify and WooCommerce; fast business websites on WordPress; plus SEO and AI automation. If your project spans more than one of those, that is normal — it is exactly why I work full stack.",
  },
  {
    q: "How long does a project take?",
    a: "A business site is usually 1–3 weeks. A store depends on catalogue size, typically 2–4 weeks. Custom web apps are scoped in phases and start from about 4 weeks. You get a clear timeline before we start.",
  },
  {
    q: "How much do you charge?",
    a: "Every project gets a fixed quote after a quick chat about your goals — scope, timeline and price written down before any work starts, so there are no surprises.",
  },
  {
    q: "Can you take over an existing project?",
    a: "Yes. I regularly pick up half-finished builds, inherited codebases and sites left by a previous developer. I start with an audit so you know exactly what you have before deciding what to fix.",
  },
  {
    q: "Will my site be fast and SEO-friendly?",
    a: "Always. Clean code, proper meta tags, schema and Core Web Vitals tuning are baked into every build — never charged as an extra.",
  },
  {
    q: "My website went down. Can you help?",
    a: "Yes. I restore sites after domain or hosting expiry, fix WordPress errors like 503s caused by plugins, and deploy sites people have built themselves — including projects written with AI tools.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes — flexible maintenance plans for updates, backups, security and small changes, so your project stays fast and secure long after launch.",
  },
];

export default function HomePage() {
  const selected = SELECTED.map((s) => ({
    ...s,
    project: PROJECTS.find((p) => p.title === s.title)!,
  })).filter((s) => s.project);

  return (
    <>
      <JsonLd data={[personSchema(), businessSchema(), websiteSchema(), faqSchema(HOME_FAQS)]} />
      <Navbar />
      <main>
        {/* ===== HERO — white t-shirt video, dark teal shade, stats band ===== */}
        <div className="hero-v">
          <HeroVideo src="/asif-hero-white.mp4" poster="/asif-hero-white-poster.jpg" />
          <div className="hero-shade" />
          <div className="wrap">
            <div className="hero-inner">
              <p className="eyebrow">Full-Stack Developer · SEO Specialist</p>
              <h1>
                Websites that <em>win clients.</em>
                <br />
                Built, ranked &amp; automated.
              </h1>
              <p className="hero-sub">
                I&apos;m <b>Asif Rao</b> — I design, build and launch websites,
                web apps and online stores for growing businesses, then help
                them rank on Google and run on smart AI automation. One
                developer, start to finish.
              </p>
              <div className="hero-ctas">
                <Link className="btn gold" href="/projects">
                  View my work →
                </Link>
                <Link className="btn light" href="/contact">
                  Start a project
                </Link>
              </div>
              <p className="hero-live">
                <i></i>Open for new projects · Reply within 24 hours
              </p>
            </div>
          </div>
          <div className="hero-stats">
            <div className="wrap">
              {STATS.map((s) => (
                <div className="stat" key={s.label}>
                  <b>{s.value}</b>
                  <small>{s.label}</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ===== MARQUEE — tech strip ===== */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...TECH, ...TECH].map((t, i) => (
              <span key={`${t}-${i}`}>{t}</span>
            ))}
          </div>
        </div>

        {/* ===== SERVICES — 3 core blocks + 2 support minis ===== */}
        <section id="services">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow">Services</p>
                <h2>
                  Everything your business <em>needs online</em>
                </h2>
              </div>
              <p>
                Three core services — web development, SEO and AI automation —
                plus website rescue and maintenance support when you need
                them. Fixed quote before any work starts.
              </p>
            </div>
            <div className="svc-grid">
              {MAIN_SERVICES.map((s, i) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className={i === 0 ? "svc-block featured" : "svc-block"}
                >
                  <div className="svc-top">
                    <span className="svc-ic">
                      <s.icon aria-hidden="true" />
                    </span>
                    <span className="svc-num">/ {String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                  <div className="svc-tags">
                    {(s.homeTags ?? s.tags).map((t) => (
                      <i key={t}>{t}</i>
                    ))}
                  </div>
                  <span className="svc-explore">
                    Explore service <span className="arr">→</span>
                  </span>
                </Link>
              ))}
            </div>
            <p className="svc-support-label">Support services</p>
            <div className="svc-support">
              {SUPPORT_SERVICES.map((s, i) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="svc-mini">
                  <span className="svc-ic">
                    <s.icon aria-hidden="true" />
                  </span>
                  <span>
                    <h3>
                      {s.name}
                      <span className="svc-num">
                        / {String(MAIN_SERVICES.length + i + 1).padStart(2, "0")}
                      </span>
                    </h3>
                    <p>{s.short}</p>
                    <span className="svc-explore">
                      Explore service <span className="arr">→</span>
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SELECTED WORK — six projects, paper background ===== */}
        <section id="work">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow">Selected Work · 01 / 06</p>
                <h2>
                  Work that ships <em>and performs</em>
                </h2>
              </div>
              <p>
                Six selected projects — landscaping, full legal-tech
                platforms, home decoration and a web app. The complete
                portfolio lives on the All Work page.
              </p>
            </div>
            <div className="sel-grid">
              {selected.map((s, i) => (
                <ProjectCard
                  key={s.title}
                  project={s.project}
                  index={i}
                  label={s.label}
                  desc={s.desc}
                  tags={s.tags}
                  total={selected.length}
                />
              ))}
            </div>
            <div className="all-work-cta">
              <p>
                <b>Want to see everything?</b> All {PROJECTS.length} projects —
                landscaping, platforms &amp; legal tech, stores and web apps —
                are on one page with filters.
              </p>
              <Link className="btn solid" href="/projects">
                View all projects →
              </Link>
            </div>
          </div>
        </section>

        {/* ===== RESCUE BAND ===== */}
        <div className="rescue">
          <div className="wrap">
            <p className="eyebrow">Website Rescue</p>
            <h2>
              Website down, broken, or <em>stuck before launch?</em>
            </h2>
            <p>
              Expired domain or hosting, a plugin update that took WordPress
              down, or a site built with AI tools that you can&apos;t get
              live. Send me the domain and what happened — you get a fixed
              quote within 24 hours.
            </p>
            <StartProjectButton
              service="Website Rescue"
              variant="ghost"
              className="btn light h-auto rounded-full px-7 py-3.5 text-[15px] font-extrabold hover:bg-transparent"
            >
              Get my site back →
            </StartProjectButton>
          </div>
        </div>

        {/* ===== HOW IT WORKS — dark ink, 5 steps ===== */}
        <section id="process">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow">How It Works</p>
                <h2>
                  From your idea to a{" "}
                  <em style={{ color: "var(--gold)" }}>working website</em>
                </h2>
              </div>
              <p>
                Five clear steps, each with something you can see. You always
                know which stage we are in and what comes next.
              </p>
            </div>
            <div className="steps">
              {STEPS.map((s, i) => (
                <div className="step" key={s.title}>
                  <b>STEP {String(i + 1).padStart(2, "0")}</b>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ — 7 preview questions ===== */}
        <section id="faq">
          <div className="wrap faq-grid">
            <div>
              <p className="eyebrow">FAQ</p>
              <h2>
                Got questions?
                <br />
                I&apos;ve got answers.
              </h2>
              <p className="lead">
                The questions clients ask most before we start. Anything else
                on your mind? Send a message — I reply within 24 hours.
              </p>
            </div>
            <div>
              {HOME_FAQS.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <span className="plus">+</span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== QUOTE FORM ===== */}
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
