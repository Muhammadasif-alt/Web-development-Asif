import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { PROJECTS, projectShot } from "@/lib/projects-data";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ContactCta } from "@/components/site/contact-cta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services — Web Development, SEO & AI Automation",
  description:
    "Three core services from one full-stack developer — web development, SEO and AI automation — plus website rescue and maintenance support. Fixed quotes, replies within 24 hours.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Asif.dev",
    description:
      "Web development, SEO and AI automation, plus website rescue and maintenance — each with its own page, process and real related work.",
    url: `${SITE.url}/services`,
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Asif.dev services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | Asif.dev",
    description:
      "Web development, SEO and AI automation, plus rescue and maintenance support — fixed quotes, replies within 24 hours.",
    images: ["/og.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <Navbar />
      <main>
        <section className="bg-teal-gradient-deep">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
            <p className="text-sm font-bold tracking-[0.2em] text-mint-light uppercase">Services</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white lg:text-6xl">
              Everything your business needs online
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
              Three core services — web development, SEO and AI automation —
              plus website rescue and maintenance support. One developer, 5+
              years of experience, each service with its own page, process,
              real related projects and honest answers.
            </p>
          </div>
        </section>

        {SERVICES.map((s, i) => {
          const related = s.related
            .map((title) => PROJECTS.find((p) => p.title === title))
            .filter(Boolean)
            .slice(0, 2);
          return (
            <section key={s.slug} className={i % 2 === 1 ? "bg-mist" : "bg-white"}>
              <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-20">
                <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
                  <p className="font-mono text-sm font-bold text-mint">
                    {String(i + 1).padStart(2, "0")} — {s.tier === "main" ? "Core service" : "Support service"}
                  </p>
                  <h2 className="mt-2 flex items-center gap-3 text-3xl font-extrabold tracking-tight text-teal lg:text-4xl">
                    <s.icon className="size-8 shrink-0 text-mint" />
                    {s.name}
                  </h2>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{s.tagline}</p>
                  <ul className="mt-6 space-y-2.5">
                    {s.included.slice(0, 4).map((item) => (
                      <li key={item.title} className="flex gap-2.5 text-teal">
                        <Check className="mt-0.5 size-5 shrink-0 text-mint" />
                        <span className="font-medium">{item.title}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.tech.slice(0, 6).map((t) => (
                      <Badge key={t} variant="outline" className="border-border text-muted-foreground">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <Button asChild size="lg" className="mt-8 bg-teal font-semibold text-white hover:bg-teal-deep">
                    <Link href={`/services/${s.slug}`}>
                      Explore {s.name} <ArrowRight />
                    </Link>
                  </Button>
                </div>

                <div className={`grid gap-5 sm:grid-cols-2 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  {related.map((p) =>
                    p ? (
                      <a
                        key={p.title}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                      >
                        <span className="block overflow-hidden rounded-2xl bg-white">
                          <Image
                            src={projectShot(p.url)}
                            alt={`${p.title} website`}
                            width={900}
                            height={675}
                            className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </span>
                        <span className="mt-3 flex items-center gap-1.5 font-bold text-teal">
                          {p.title}
                          <ArrowUpRight className="size-4 text-mint" />
                        </span>
                        <span className="text-sm text-muted-foreground">{p.tag}</span>
                      </a>
                    ) : null
                  )}
                </div>
              </div>
            </section>
          );
        })}

        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
