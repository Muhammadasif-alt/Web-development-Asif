import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { PROJECTS, SELECTED_PROJECTS } from "@/lib/projects-data";
import { MAIN_SERVICES, SUPPORT_SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { businessSchema, faqSchema, personSchema, websiteSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { HeroVideo } from "@/components/site/hero-video";
import { ProjectCard } from "@/components/site/project-card";
import { ContactCta } from "@/components/site/contact-cta";
import { Faq } from "@/components/site/faq";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

const STATS = [
  { value: "5+", label: "Years of experience" },
  { value: "50+", label: "Projects delivered" },
  { value: "24h", label: "Reply time" },
  { value: "100%", label: "Remote, worldwide" },
];

const TECH = [
  "WordPress", "Shopify", "WooCommerce", "Laravel", "PHP", "Next.js",
  "React", "Node.js", "TypeScript", "MongoDB", "Tailwind CSS", "SEO",
];

const HOME_FAQS = [
  {
    q: "What kind of projects do you take on?",
    a: "Business websites and online stores on WordPress, Shopify and WooCommerce; custom web apps and SaaS platforms on Next.js, Laravel and the MERN stack; plus SEO, AI automation, website rescue and ongoing maintenance. If your project spans more than one of those, that is normal — it is exactly why I work full stack.",
  },
  {
    q: "How long does a project take?",
    a: "A business site is usually 1–3 weeks, a store 2–4 weeks depending on catalogue size, and custom web apps are scoped in phases from about 4 weeks. You get a clear timeline before we start.",
  },
  {
    q: "How much do you charge?",
    a: "Every project gets a fixed quote after a quick chat about your goals — scope, timeline and price written down before any work starts, so there are no surprises.",
  },
  {
    q: "My website went down or I can't get it live. Can you help?",
    a: "Yes. I restore sites after a domain or hosting expiry, fix WordPress errors like 503s caused by plugins, and plan and deploy sites people have built themselves — including projects written with AI tools. Send me the domain and what happened, and you get a fixed quote within 24 hours.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Flexible maintenance plans cover updates, backups, security, uptime monitoring and small changes, so your project stays fast and secure long after launch.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={[personSchema(), businessSchema(), websiteSchema(), faqSchema(HOME_FAQS)]} />
      <Navbar />
      <main>
        {/* ===== HERO — Asif white t-shirt video, slightly stronger overlay for a cleaner headline, he and the screens still show clearly ===== */}
        <section className="relative overflow-hidden bg-white">
          <HeroVideo
            src="/asif-hero-white.mp4"
            poster="/asif-hero-white-poster.jpg"
            className="object-[82%_center] lg:object-center"
          />
          {/* Mobile: white wash behind the text at the top, video clear below */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(235,247,247,0.97)_0%,rgba(255,255,255,0.90)_42%,rgba(255,255,255,0.65)_72%,rgba(255,255,255,0.38)_100%)] lg:hidden"
          />
          {/* Desktop: light gradient on the text side only, Asif + screens clear on the right */}
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-[linear-gradient(100deg,rgba(235,247,247,0.99)_0%,rgba(255,255,255,0.94)_40%,rgba(255,255,255,0.62)_72%,rgba(255,255,255,0.30)_100%)] lg:block"
          />
          <div className="relative mx-auto w-full max-w-[1440px] px-5 py-20 lg:px-10 lg:py-32">
            <Badge variant="outline" className="border-mint bg-white/75 font-bold text-teal">
              Full-Stack Developer · Open for new projects
            </Badge>
            <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-tight text-teal [text-shadow:0_2px_18px_rgba(255,255,255,0.95)] sm:text-5xl lg:text-[68px]">
              Websites, stores &amp; platforms that{" "}
              <span className="text-mint underline decoration-mint/50 decoration-4 underline-offset-8">win customers.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed font-medium text-teal/90 [text-shadow:0_1px_12px_rgba(255,255,255,0.95)] lg:text-xl">
              I&apos;m Asif — a full-stack developer and SEO specialist with 5+
              years of experience, including 50+ projects delivered for US
              businesses through my company and employer work. From a
              landscaping site that generates calls to a SaaS platform with
              logins, payments and document delivery, I build it, rank it
              and support it.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <StartProjectButton size="lg" className="h-12 bg-teal-gradient px-7 text-base font-bold text-white hover:opacity-90">Start a project <ArrowRight /></StartProjectButton>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-teal/35 bg-white/70 px-7 text-base font-bold text-teal hover:bg-white hover:text-teal"
              >
                <Link href="/projects">View my work</Link>
              </Button>
            </div>
            <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-6 border-t border-teal/20 pt-8 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dd className="text-3xl font-extrabold text-teal [text-shadow:0_1px_10px_rgba(255,255,255,0.9)]">{s.value}</dd>
                  <dt className="mt-1 text-sm font-semibold text-teal/70">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ===== ABOUT — right below the hero ===== */}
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
              <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">About me</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-teal lg:text-5xl">
                One developer, full stack — no hand-offs
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                For 5+ years I have built web apps, online stores and business
                websites for clients in the US, UK, Australia, the UAE and
                Pakistan. React, Node and Laravel for custom products; WordPress
                and Shopify for content and commerce — so every project gets the
                right tool instead of being forced into the same one.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                You work directly with the developer doing the work. A fixed
                quote before we start, progress you can see every week, and
                support after launch from the person who built the site.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  "Design, front-end, back-end and deployment handled by the same person",
                  "Fast loads and strong Core Web Vitals from day one — never an upsell",
                  "Clean, documented code your next developer can pick up without a rewrite",
                  "Straight communication: replies within 24 hours, plain language",
                ].map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed text-teal">
                    <Check className="mt-1 size-5 shrink-0 text-mint" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button asChild size="lg" variant="outline" className="border-teal/25 font-semibold text-teal hover:bg-mist">
                  <Link href="/about">
                    More about me <ArrowRight />
                  </Link>
                </Button>
                <span className="text-sm font-semibold text-muted-foreground">
                  {TECH.slice(0, 6).join(" · ")} and more
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ===== SERVICES — big clear blocks, 3 per line on desktop ===== */}
        <section className="bg-mist">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">Services</p>
                <h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-teal lg:text-5xl">
                  Everything your business needs online
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  Three core services I specialise in — website, Google
                  visibility and follow-up automation from one developer —
                  plus rescue and maintenance support when you need it.
                </p>
              </div>
              <Button asChild variant="outline" size="lg" className="border-teal/25 bg-transparent font-semibold text-teal hover:bg-white">
                <Link href="/services">
                  All services <ArrowRight />
                </Link>
              </Button>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {MAIN_SERVICES.map((s, i) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex flex-col rounded-2xl bg-white p-8 transition-shadow hover:shadow-[0_18px_45px_-18px_rgba(0,129,135,0.35)] lg:p-10"
                >
                  <span className="flex items-center justify-between">
                    <span className="flex size-14 items-center justify-center rounded-full bg-teal">
                      <s.icon className="size-7 text-mint-light" />
                    </span>
                    <span className="font-mono text-sm font-bold text-mint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="mt-6 text-2xl font-extrabold tracking-tight text-teal lg:text-[28px]">
                    {s.name}
                  </span>
                  <span className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground lg:text-lg">
                    {s.tagline}
                  </span>
                  <span className="mt-7 inline-flex items-center gap-1.5 font-bold text-teal underline decoration-mint decoration-2 underline-offset-4">
                    Explore service
                    <ArrowUpRight className="size-5 text-mint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              ))}
            </div>

            {/* Support offers — smaller, under the main three */}
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {SUPPORT_SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex items-start gap-5 rounded-2xl border border-teal/10 bg-white/70 p-6 transition-shadow hover:shadow-[0_14px_35px_-18px_rgba(0,129,135,0.35)] lg:p-7"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mist">
                    <s.icon className="size-5 text-teal" />
                  </span>
                  <span>
                    <span className="flex flex-wrap items-center gap-2 text-lg font-extrabold tracking-tight text-teal">
                      {s.name}
                      <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-mint uppercase">
                        Support
                      </span>
                    </span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-muted-foreground">
                      {s.tagline}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-teal underline decoration-mint decoration-2 underline-offset-4">
                      Explore service
                      <ArrowUpRight className="size-4 text-mint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SELECTED WORK — six only, the rest lives on /projects ===== */}
        <section className="bg-white">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">Selected work</p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-teal lg:text-5xl">
                  Work that ships and performs
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  Six of {PROJECTS.length} live projects — landscaping sites, legal
                  and immigration platforms, a home decor site and a job portal.
                  Every one is live; click through and check.
                </p>
              </div>
              <Button asChild size="lg" className="bg-teal font-semibold text-white hover:bg-teal-deep">
                <Link href="/projects">
                  All work <ArrowRight />
                </Link>
              </Button>
            </div>

            <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {SELECTED_PROJECTS.map((p, i) => (
                <ProjectCard key={p.title} project={p} index={i} />
              ))}
            </div>

            <div className="mt-16 text-center">
              <Button asChild size="lg" variant="outline" className="h-12 border-teal/25 bg-transparent px-8 font-semibold text-teal hover:bg-mist">
                <Link href="/projects">
                  See all {PROJECTS.length} projects <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* ===== PROCESS ===== */}
        <section className="bg-mist">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
            <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">How it works</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-teal lg:text-5xl">
              From your idea to a working website
            </h2>
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
              {[
                ["Discovery", "We talk through your business and goals. You get a clear scope and a fixed quote."],
                ["Planning", "Pages, features and the right stack agreed before anything is designed or built."],
                ["Design & build", "Built in stages on a live preview link — real progress you can comment on."],
                ["Testing", "Forms, payments, every device, speed and SEO basics checked and fixed."],
                ["Launch & support", "Go-live with a full handover, then ongoing help whenever you need it."],
              ].map(([title, desc], i) => (
                <div key={title} className="border-t-2 border-mint pt-5">
                  <p className="font-mono text-sm font-bold text-mint">Step {i + 1}</p>
                  <h3 className="mt-2 text-xl font-extrabold text-teal">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="bg-white">
          <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:px-10 lg:py-24">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">FAQ</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-teal lg:text-5xl">
                Got questions? I&apos;ve got answers.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                The questions clients ask most before we start. Anything else on
                your mind? Send a message — I reply within 24 hours.
              </p>
            </div>
            <Faq items={HOME_FAQS} />
          </div>
        </section>

        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
