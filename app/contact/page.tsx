import type { Metadata } from "next";

import { SITE } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ContactForm } from "@/components/site/contact-form";
import { PageHero } from "@/components/site/page-hero";
import { SocialLinks } from "@/components/site/social-links";

export const metadata: Metadata = {
  title: "Contact — Start a Project",
  description:
    "Tell Asif Rao what you want to build. Replies within 24 hours with a clear plan and a fixed quote — websites, stores, SaaS platforms, SEO and AI automation.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Asif.dev",
    description: "Start a project — replies within 24 hours, fixed quote, no obligation.",
    url: `${SITE.url}/contact`,
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Contact Asif Rao" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Asif.dev",
    description:
      "Start a project — replies within 24 hours, fixed quote, no obligation.",
    images: ["/og.jpg"],
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Navbar />
      <main>
        <PageHero
          eyebrow="Contact"
          crumb="Contact"
          title={
            <>
              Let&apos;s start <em>your project</em>
            </>
          }
          text="Tell me what you want to build and I'll reply within 24 hours with a clear plan and a fixed quote. No obligation — just an honest next step."
          image="/services/hero-hub-poster.jpg"
          imageAlt="Dark developer desk with code on multiple monitors"
        >
          <a className="btn gold" href={`mailto:${SITE.email}`}>
            ✉️ Email me
          </a>
          <a
            className="btn light"
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            💬 WhatsApp {SITE.phoneDisplay}
          </a>
        </PageHero>

        <section style={{ background: "#f2f8f8" }}>
          <div className="wrap contact-page-grid">
            <ContactForm />

            <div className="contact-panel">
              <p className="eyebrow">Direct contact</p>
              <h2>
                Talk to the developer, <em>not a salesperson</em>
              </h2>
              <p>
                You work directly with me from first message to launch. Pick
                whichever channel suits you:
              </p>

              <a className="c-line" href={`mailto:${SITE.email}`}>
                <span className="ic" aria-hidden="true">
                  ✉️
                </span>
                <span>
                  <small>Email</small>
                  {SITE.email}
                </span>
              </a>
              <a
                className="c-line"
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="ic" aria-hidden="true">
                  💬
                </span>
                <span>
                  <small>Phone / WhatsApp</small>
                  {SITE.phoneDisplay}
                </span>
              </a>
              <div className="c-line">
                <span className="ic" aria-hidden="true">
                  🌍
                </span>
                <span>
                  <small>Availability</small>
                  Remote — working worldwide
                </span>
              </div>
              <div className="c-line">
                <span className="ic" aria-hidden="true">
                  📍
                </span>
                <span>
                  <small>Based in</small>
                  Bahawalpur, Pakistan
                </span>
              </div>

              <SocialLinks className="foot-social" />

              <div className="contact-assure">
                <div>
                  <b>
                    24<span>h</span>
                  </b>
                  <small>Reply within 24 hours, every enquiry</small>
                </div>
                <div>
                  <b>Fixed quote</b>
                  <small>Scope, timeline and price agreed upfront</small>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
