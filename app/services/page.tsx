import type { Metadata } from "next";
import Link from "next/link";

import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ContactCta } from "@/components/site/contact-cta";
import { PageHero } from "@/components/site/page-hero";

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
        <PageHero
          eyebrow="Services"
          crumb="Services"
          title={
            <>
              Everything your business <em>needs online</em>
            </>
          }
          text="Three core services — web development, SEO and AI automation — plus website rescue and maintenance support. Each has its own page: what is included, how it works, real related projects and straight answers. Fixed quote before any work starts."
          image="/services/svc-web-hero.jpg"
          imageAlt="Dark developer desk with code on multiple monitors"
        />

        <section>
          <div className="wrap">
            <div className="svc-grid">
              {SERVICES.map((s, i) => (
                <article
                  key={s.slug}
                  className={`svc-block${i === 0 ? " featured" : ""}${s.tier === "support" ? " support" : ""}`}
                >
                  <div className="svc-top">
                    <span className="svc-ic">
                      <s.icon aria-hidden="true" />
                    </span>
                    <span className="svc-num">/ {String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{s.name}</h3>
                  <p>{s.tagline}</p>
                  <div className="svc-tags">
                    {s.tags.map((t) => (
                      <i key={t}>{t}</i>
                    ))}
                  </div>
                  <Link className="svc-explore" href={`/services/${s.slug}`}>
                    Explore service{" "}
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ContactCta />

        {/* ===== CTA BAND ===== */}
        <section className="cta-band">
          <div className="wrap">
            <p className="eyebrow">Not sure which one?</p>
            <h2>
              Tell me the goal. <em>I&apos;ll map the service.</em>
            </h2>
            <p>
              Send a short message about your business and what the website needs
              to achieve. You get an honest plan and a fixed quote within 24 hours.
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
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
