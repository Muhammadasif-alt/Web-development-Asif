import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { SITE } from "@/lib/site";
import { breadcrumbSchema, faqSchema, personSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ContactCta } from "@/components/site/contact-cta";
import { Faq } from "@/components/site/faq";
import { HeroVideo } from "@/components/site/hero-video";

export const metadata: Metadata = {
  title: "About Asif Rao — Full-Stack Developer & SEO Specialist",
  description:
    "Asif Rao is a full-stack developer and SEO specialist with 5+ years of experience building websites, stores and SaaS platforms for businesses in the US, UK, Australia, the UAE and Pakistan.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Asif Rao | Asif.dev",
    description:
      "5+ years building websites, online stores and platforms — one developer, full stack, no hand-offs.",
    url: `${SITE.url}/about`,
    type: "profile",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Asif Rao — Full-Stack Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Asif Rao | Asif.dev",
    description:
      "5+ years building websites, online stores and platforms — one developer, full stack, no hand-offs.",
    images: ["/og.jpg"],
  },
};

/* Preview FAQ questions, answered from the same facts as the page copy. */
const ABOUT_FAQS = [
  {
    q: "Where are you based, and which time zones do you cover?",
    a: "I am based in Bahawalpur, Pakistan, and work 100% remote with businesses in the US, UK, Australia, the UAE and Pakistan. Replies come within 24 hours, and calls are scheduled around your timezone.",
  },
  {
    q: "How much does a project cost?",
    a: "Every project gets a fixed quote upfront, after a quick chat about your goals — scope, timeline and price agreed in writing before work starts. Budgets on the quote form start from $199, or you can enter your own custom amount.",
  },
  {
    q: "Can you handle more than one service together?",
    a: "Yes — that is the point of working with one developer. Web development, SEO and AI automation can run together so your website, rankings and enquiry follow-up all pull in the same direction, with website rescue and maintenance as support when you need them.",
  },
  {
    q: "Do I own my website and accounts?",
    a: "Yes. You own your website, domain and accounts. Everything is handed over cleanly at launch, documented so you — or any developer — can maintain it.",
  },
  {
    q: "What do you need from me to start?",
    a: "A few lines about your business and what the website needs to achieve. Tick the services you need on the quote form, add your website link if you have one, and pick a budget — I reply within 24 hours with a clear plan and a fixed quote.",
  },
  {
    q: "How fast will you reply?",
    a: "Within 24 hours, every enquiry. Rescue work is prioritised: a diagnosis and fixed quote within 24 hours.",
  },
];

const STACK = [
  "WordPress", "Shopify", "WooCommerce", "Elementor", "Laravel", "PHP",
  "React", "Next.js", "Node.js", "TypeScript", "MongoDB", "Tailwind CSS",
];

const FACTS: [string, ReactNode][] = [
  ["Experience", <>5<span>+</span> years</>],
  ["Projects delivered", <>50<span>+</span> for US businesses</>],
  ["Based in", "Bahawalpur, Pakistan"],
  ["Working with", "US · UK · AU · UAE · PK"],
  ["Reply time", "Within 24 hours"],
  ["Availability", "Worldwide — 100% remote"],
  ["Pricing", "Fixed quote, upfront"],
];

const BEST = [
  ["Web Development", "Websites, stores and platforms on WordPress, Shopify, Laravel and Next.js — fast, responsive and built to turn visitors into enquiries."],
  ["SEO & Growth", "Technical SEO, local pages and content that answers real customer questions, with reporting you can check yourself."],
  ["AI Automation & Agents", "Instant enquiry replies, lead follow-ups and workflow automation connected to your website, WhatsApp and email."],
  ["Website Rescue", "Support when it matters most: a down, broken or stuck website diagnosed, fixed and deployed — fixed quote within 24 hours."],
  ["Maintenance & Support", "Updates, backups, monitoring and small changes handled every month, so the site keeps working after launch."],
];

const VALUES = [
  ["Direct with the developer", "You talk to the person doing the work — no account managers, no hand-offs, no lost messages."],
  ["Fixed quote upfront", "Scope, timeline and price agreed in writing before work starts, so the budget never drifts quietly."],
  ["Live preview, real progress", "Work happens on a preview link you can open any time, with updates you can actually see."],
  ["Support after launch", "Handover, training and optional maintenance — your site keeps working long after launch day."],
];

const EXPERTISE: [string, string[]][] = [
  ["Frontend", ["React", "Next.js", "TypeScript", "Tailwind CSS", "Responsive Design"]],
  ["Backend & Apps", ["Laravel", "PHP", "Node.js", "MongoDB", "APIs", "Payments"]],
  ["CMS & E-commerce", ["WordPress", "Elementor", "WooCommerce", "Shopify", "Liquid"]],
  ["Growth & Automation", ["Technical SEO", "Local SEO", "AI Search / GEO", "AI Agents", "Lead Follow-up", "Website Maintenance"]],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          personSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          faqSchema(ABOUT_FAQS),
        ]}
      />
      <Navbar />
      <main>
        {/* ===== ABOUT HERO — black blazer video ===== */}
        <section className="hero-v hero-about">
          <HeroVideo src="/asif-about-blazer.mp4" poster="/asif-about-blazer-poster.jpg" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="wrap">
            <div className="hero-inner">
              <p className="crumb">
                <Link href="/">Home</Link> / About
              </p>
              <p className="eyebrow">About me</p>
              <h1>
                Hi, I&apos;m Asif — a developer <em>who ships.</em>
              </h1>
              <p className="hero-sub">
                Full-stack developer &amp; SEO specialist with <b>5+ years</b> building
                websites, stores and platforms for businesses in the US, UK,
                Australia, the UAE and Pakistan — 100% remote, reply within 24 hours.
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
                <i aria-hidden="true" /> Open for new projects · Reply within 24 hours
              </p>
            </div>
          </div>
        </section>

        {/* ===== MY STORY ===== */}
        <section>
          <div className="wrap about-grid">
            <div className="about-copy">
              <p className="eyebrow">My story</p>
              <h2>
                One developer, <em>start to finish.</em>
              </h2>
              <p>
                For <b>5+ years</b> I have built web apps, online stores and business
                websites for clients in the <b>US, UK, Australia, the UAE and
                Pakistan</b> — including <b>50+ projects for US businesses</b>{" "}
                delivered through my company work.
              </p>
              <p>
                I work across the full stack — React, Node and Laravel for custom
                products; WordPress and Shopify for content and commerce — so every
                project gets the right tool instead of being forced into the same one.
              </p>
              <p>
                You work directly with the developer doing the work. No account
                managers, no hand-off, no disappearing once the invoice clears. You
                always know what is being built, why, and what it costs.
              </p>
              <div className="stack">
                {STACK.map((t) => (
                  <i key={t}>{t}</i>
                ))}
              </div>
            </div>
            <div>
              <div className="about-panel">
                <p className="big">
                  5<span>+</span> years
                </p>
                <p>
                  Building websites, stores and platforms end to end — design, code,
                  launch, SEO and automation under one roof.
                </p>
                <div className="about-nums">
                  <div>
                    <b>
                      50<span>+</span>
                    </b>
                    <small>Projects for US businesses through my company work</small>
                  </div>
                  <div>
                    <b>
                      5 <span>countries</span>
                    </b>
                    <small>Clients in the US, UK, Australia, UAE &amp; Pakistan</small>
                  </div>
                </div>
              </div>
              <div>
                {FACTS.map(([label, value]) => (
                  <div className="fact" key={label}>
                    <small>{label}</small>
                    <b>{value}</b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== WHAT I DO BEST ===== */}
        <section style={{ background: "#f2f8f8" }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow">What I do best</p>
                <h2>
                  Three core services, <em>plus support</em> when you need it
                </h2>
              </div>
              <p>
                One developer across build, rankings and automation — so your
                website, SEO and enquiry follow-up all pull in the same direction.
              </p>
            </div>
            <div className="inc-grid">
              {BEST.map(([title, desc], i) => (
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

        {/* ===== HOW I WORK ===== */}
        <section>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow">How I work</p>
                <h2>
                  Clear scope. Fixed quote. <em>No surprises.</em>
                </h2>
              </div>
              <p>
                The same working style on every project, whether it is a $199 fix
                or a full platform.
              </p>
            </div>
            <div className="values-grid">
              {VALUES.map(([title, desc], i) => (
                <div className="step" key={title}>
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== EXPERTISE ===== */}
        <section style={{ background: "#f2f8f8" }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow">Expertise</p>
                <h2>
                  The tools behind <em>the work</em>
                </h2>
              </div>
              <p>
                Chosen per project, not forced on every project — the right stack
                for your goals and budget.
              </p>
            </div>
            <div className="exp-grid">
              {EXPERTISE.map(([title, items]) => (
                <div className="exp-card" key={title}>
                  <h3>{title}</h3>
                  <div className="stack">
                    {items.map((t) => (
                      <i key={t}>{t}</i>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section>
          <div className="wrap">
            <Faq
              items={ABOUT_FAQS}
              eyebrow="FAQ"
              title={
                <>
                  Working with me, <em>answered.</em>
                </>
              }
              lead="The questions clients ask before we start. Anything else? Use the form below — I reply within 24 hours."
            />
          </div>
        </section>

        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
