import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PageHero } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, businessSchema } from "@/lib/schema";
import { INDUSTRIES } from "@/lib/industries-data";
import { SITE } from "@/lib/site";
import { PROJECTS } from "@/lib/projects-data";
import { StartProjectButton } from "@/components/site/start-project";

export const metadata: Metadata = {
  title: "Industries I Build For | Landscaping, Construction, Property, E-commerce",
  description:
    "Websites and SEO built around one trade at a time — landscaping, construction, real estate, and online stores. Real projects in each. Fixed quotes, 24h replies.",
  alternates: { canonical: "/industries" },
  openGraph: {
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Industries Asif.dev builds for" }],
    title: "Industries I Build For",
    description:
      "Websites and SEO built around one trade at a time — landscaping, construction, real estate, and online stores.",
    url: `${SITE.url}/industries`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Industries I Build For | Asif.dev",
    description:
      "Websites and SEO built around one trade at a time — landscaping, construction, real estate, and online stores.",
    images: ["/og.jpg"],
  },
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={[
          businessSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
          ]),
        ]}
      />

      <Navbar />
      <PageHero
        eyebrow="Who I build for"
        title="Industries I build for"
        text="A site that knows your trade beats a site that knows none. I build for a handful of industries properly rather than every industry vaguely — each with its own approach, proof, and way of turning visitors into enquiries."
        image="/services/web-development-side.webp"
        imageAlt="Hands coding a website on a laptop"
      >
        <StartProjectButton size="lg" className="h-12 bg-teal-gradient px-7 text-base font-bold text-white hover:opacity-90">Start a project <ArrowRight /></StartProjectButton>
        <Button asChild size="lg" variant="outline" className="h-12 border-white/40 bg-teal-deep/30 px-7 text-base font-semibold text-white hover:bg-white/10 hover:text-white">
          <Link href="/projects">See all work</Link>
        </Button>
      </PageHero>

      <main className="bg-background text-foreground">
        <section className="px-5 py-16 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-[1440px] space-y-6">
            {INDUSTRIES.map((ind, i) => {
              const count = PROJECTS.filter((p) => ind.projectTags.includes(p.tag)).length;
              return (
                <div
                  key={ind.slug}
                  className="grid gap-8 rounded-3xl border border-border bg-card p-8 lg:grid-cols-2 lg:gap-12 lg:p-10"
                >
                  <div>
                    <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#008187]">
                      <span className="h-2 w-2 rounded-full bg-[#008187]" />
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-5 text-3xl font-extrabold tracking-tight">{ind.name}</h2>
                    <p className="mt-3 text-lg font-semibold text-[#008187] dark:text-[#008187]">
                      {ind.hero.taglineTitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {ind.hero.taglineText}
                    </p>

                    {count > 0 && (
                      <p className="mt-6 inline-block rounded-full border border-[#008187]/30 bg-[#008187]/8 px-4 py-2 text-sm text-muted-foreground">
                        <span className="font-bold text-[#008187]">{count}</span>{" "}
                        {count === 1 ? "project" : "projects"} built in this industry
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6fb8bb] to-[#008187] px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-105"
                      >
                        See the {ind.name.toLowerCase()} approach
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      <StartProjectButton
                        variant="outline"
                        className="h-auto gap-2 rounded-full border-border px-6 py-3 text-sm font-bold text-foreground transition-colors hover:bg-foreground/10"
                      >
                        Get a quote
                      </StartProjectButton>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border bg-[var(--panel)]/40 p-6 lg:p-8">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#008187]">
                      What&apos;s included
                    </h3>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {ind.included.slice(0, 6).map((it) => (
                        <li key={it.title} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#008187]" />
                          {it.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="px-5 py-16 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Not on the list?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              These are the trades I have built for most, not the only ones I take. If your business
              is somewhere else entirely, the work is the same — tell me what you do and what you need
              it to bring in.
            </p>
            <StartProjectButton
              className="group mt-8 h-auto gap-2.5 rounded-full bg-teal-gradient px-8 py-4 text-sm font-bold text-white transition-transform hover:scale-105 hover:opacity-95"
            >
              Tell me about your business
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </StartProjectButton>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
