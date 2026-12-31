import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { PROJECTS } from "@/lib/projects-data";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, faqSchema, personSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ContactCta } from "@/components/site/contact-cta";
import { Faq } from "@/components/site/faq";
import { StartProjectButton } from "@/components/site/start-project";
import { HeroVideo } from "@/components/site/hero-video";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

const ABOUT_FAQS = [
  {
    q: "Where are you based, and which countries do you work with?",
    a: "I am based in Bahawalpur, Pakistan, and work 100% remote with businesses in the US, UK, Australia, the UAE and Pakistan. Replies come within 24 hours, and calls are scheduled around your timezone.",
  },
  {
    q: "How much experience do you have?",
    a: "5+ years as a full-stack developer and SEO specialist, including 50+ projects delivered for US businesses through my company and employer work — from landscaping sites to legal and immigration SaaS platforms.",
  },
  {
    q: "What services do you offer?",
    a: "Three core services — web development, SEO, and AI automation and agents — plus website rescue and maintenance support. Each service has its own page on this site with what is included.",
  },
  {
    q: "How do we start a project?",
    a: "Tap Start a project anywhere on this site and answer three quick steps — your details, the services you need and your budget. I reply within 24 hours with a clear plan and a fixed quote before any work starts.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Maintenance plans cover updates, backups, security, monitoring and small changes, handled by me directly — the developer who built your site.",
  },
];

const STACK = [
  "WordPress", "Shopify", "WooCommerce", "Elementor", "Laravel", "PHP",
  "Next.js", "React", "Node.js", "Express", "TypeScript", "MongoDB",
  "PostgreSQL", "Tailwind CSS", "SEO", "AI Automation",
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
        {/* ===== ABOUT HERO — black blazer video, light teal gradient on text side ===== */}
        <section className="relative overflow-hidden bg-teal-deep">
          <HeroVideo
            src="/asif-about-blazer.mp4"
            poster="/asif-about-blazer-poster.jpg"
            className="object-[72%_center] lg:object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,64,70,0.92)_0%,rgba(0,98,104,0.78)_45%,rgba(0,129,135,0.45)_78%,rgba(0,129,135,0.20)_100%)]"
          />
          <div className="relative mx-auto w-full max-w-[1440px] px-5 py-20 lg:px-10 lg:py-28">
            <p className="text-sm font-bold tracking-[0.2em] text-mint-light uppercase">About me</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white [text-shadow:0_2px_20px_rgba(0,64,70,0.85)] lg:text-6xl">
              Hi, I&apos;m Asif — a developer who ships.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90 [text-shadow:0_1px_14px_rgba(0,64,70,0.85)]">
              Full-stack developer and SEO specialist based in Bahawalpur,
              Pakistan, working with businesses in the US, UK, Australia, the
              UAE and Pakistan — 100% remote, replies within 24 hours.
            </p>
            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
              {[
                ["5+", "Years of experience"],
                ["50+", "Projects delivered"],
                [`${PROJECTS.length}`, "Live projects listed here"],
                ["24h", "Reply time"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dd className="text-3xl font-extrabold text-white">{value}</dd>
                  <dt className="mt-1 text-sm text-white/60">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/desk-code.png"
                alt="A developer workspace with code on screen"
                width={1536}
                height={1024}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-teal lg:text-4xl">
                The right tool for every project
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                For 5+ years I have built web apps, online stores and business
                websites — including 50+ projects delivered for US businesses
                through my company and employer work. I work across the full
                stack: React, Node and Laravel for custom products; WordPress
                and Shopify for content and commerce. Every project gets the
                right tool instead of being forced into the same one.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                I focus on what moves your numbers: fast pages, solid search
                rankings, clean code and interfaces that turn visitors into
                clients. You always know what is being built, why, and what it
                costs — no black box, no bloated templates.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  "One developer for design, front-end, back-end and deployment",
                  "Fixed quote before work starts, progress visible every week",
                  "SEO and speed built in from day one, never an extra",
                  "Support after launch from the person who built the site",
                ].map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed text-teal">
                    <Check className="mt-1 size-5 shrink-0 text-mint" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-mist">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-20">
            <h2 className="text-3xl font-extrabold tracking-tight text-teal lg:text-4xl">
              What I work with
            </h2>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {STACK.map((t) => (
                <Badge key={t} variant="outline" className="border-teal/20 bg-white px-4 py-1.5 text-sm font-semibold text-teal">
                  {t}
                </Badge>
              ))}
            </div>

            <h2 className="mt-16 text-3xl font-extrabold tracking-tight text-teal lg:text-4xl">
              How I can help
            </h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s) => (
                <div key={s.slug} className="border-t-2 border-mint pt-5">
                  <s.icon className="size-7 text-mint" />
                  <h3 className="mt-3 text-xl font-extrabold text-teal">{s.name}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{s.tagline}</p>
                  <Link
                    href={`/services/${s.slug}`}
                    className="mt-3 inline-flex items-center gap-1.5 font-semibold text-teal underline decoration-mint decoration-2 underline-offset-4 hover:text-mint"
                  >
                    Explore service <ArrowRight className="size-4" />
                  </Link>
                </div>
              ))}
              <div className="border-t-2 border-teal pt-5">
                <h3 className="text-xl font-extrabold text-teal">See the work</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {PROJECTS.length} live projects — landscaping, legal tech,
                  immigration, e-commerce and web apps.
                </p>
                <Button asChild className="mt-4 bg-teal font-semibold text-white hover:bg-teal-deep">
                  <Link href="/projects">
                    All work <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>


        {/* ===== HOW I WORK ===== */}
        <section className="bg-white">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
            <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">How I work</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-teal lg:text-5xl">
              Clear scope, fixed quote, visible progress
            </h2>
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {[
                ["1. Tell me the goal", "Use the Start a project form or WhatsApp. Tell me the problem, the services you need and your budget — three quick steps."],
                ["2. Plan & fixed quote", "Within 24 hours you get a clear plan, timeline and one fixed quote. No open-ended hourly billing, no surprises."],
                ["3. Build in the open", "Work happens in stages on a live preview link, so you see real progress and comment before anything goes live."],
                ["4. Launch & support", "Testing, go-live and a clean handover — then maintenance and support from the person who built it."],
              ].map(([title, desc]) => (
                <div key={title} className="border-t-2 border-mint pt-5">
                  <h3 className="text-xl font-extrabold text-teal">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== WHY WORK WITH ME ===== */}
        <section className="bg-teal-gradient-deep">
          <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-mint-light uppercase">Why work with me</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white lg:text-5xl">
                You deal with the developer, not a sales layer
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/80">
                No account managers, no hand-offs, no black box. The person who
                quotes your project is the person who designs, builds, ranks
                and supports it — and tells you honestly when something is not
                worth your money.
              </p>
              <StartProjectButton size="lg" className="mt-8 h-12 bg-white px-7 text-base font-bold text-teal-deep hover:bg-mint-soft">
                Start a project <ArrowRight />
              </StartProjectButton>
            </div>
            <ul className="space-y-5">
              {[
                ["Full stack, one person", "Design, front-end, back-end, SEO, ads, security and deployment — nothing falls between teams."],
                ["Honest scope & pricing", "Fixed quote before work starts. If a cheaper route does the job, I will say so."],
                ["Built to perform", "Fast loads, clean code, schema and Core Web Vitals from day one — never sold as an extra."],
                ["Support after launch", "Updates, backups, security and small changes handled monthly, replies within 24 hours."],
              ].map(([title, desc]) => (
                <li key={title} className="flex gap-3">
                  <Check className="mt-1 size-5 shrink-0 text-mint-light" />
                  <span>
                    <span className="block text-lg font-extrabold text-white">{title}</span>
                    <span className="mt-1 block leading-relaxed text-white/75">{desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== INDUSTRIES & NUMBERS ===== */}
        <section className="bg-white">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
            <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">Industries</p>
            <h2 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-teal lg:text-5xl">
              Trades, stores and platforms — built around how each one sells
            </h2>
            <div className="mt-10 flex flex-wrap gap-2.5">
              {[
                "Landscaping & roofing", "Construction", "Legal tech", "Immigration",
                "E-commerce & retail", "Real estate", "Healthcare", "Education",
                "Accounting & finance", "Home services", "SaaS platforms", "Local businesses",
              ].map((t) => (
                <Badge key={t} variant="outline" className="border-teal/20 bg-mist px-4 py-1.5 text-sm font-semibold text-teal">
                  {t}
                </Badge>
              ))}
            </div>
            <dl className="mt-14 grid grid-cols-2 gap-8 border-t border-teal/15 pt-10 lg:grid-cols-4">
              {[
                ["5+", "Years of experience"],
                ["50+", "Projects delivered"],
                [`${PROJECTS.length}`, "Live projects listed here"],
                ["24h", "Reply time, fixed quote"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dd className="text-4xl font-extrabold text-teal">{value}</dd>
                  <dt className="mt-1 font-semibold text-muted-foreground">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ===== ABOUT FAQ ===== */}
        <section className="bg-mist">
          <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:px-10 lg:py-24">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">FAQ</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-teal">
                Questions about working with me
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Anything else on your mind? Start a project or send a message —
                I reply within 24 hours.
              </p>
            </div>
            <Faq items={ABOUT_FAQS} />
          </div>
        </section>

        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
