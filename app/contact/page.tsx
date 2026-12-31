import type { Metadata } from "next";
import { BadgeCheck, Clock, Globe, Mail, MessageCircle } from "lucide-react";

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

const DETAILS = [
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: MessageCircle, label: "Phone / WhatsApp", value: SITE.phoneDisplay, href: SITE.whatsapp },
  { icon: Clock, label: "Reply time", value: "Within 24 hours", href: undefined },
  { icon: Globe, label: "Location", value: "Remote — working worldwide", href: undefined },
  { icon: BadgeCheck, label: "Quote", value: "Fixed quote before work starts", href: undefined },
] as const;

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
          title="Let's start your project"
          text="Tell me what you want to build and I'll reply within 24 hours with a clear plan and a fixed quote. No obligation — just an honest next step."
          image="/services/web-development-hero.webp"
          imageAlt="Developers reviewing code on a large screen"
        />

        <section className="bg-mist">
          <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-10 lg:py-24">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-teal">
                Direct contact
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                You deal with me directly — the developer who will do the work.
                Email or WhatsApp, whichever is easier.
              </p>
              <dl className="mt-10 space-y-7">
                {DETAILS.map((d) => (
                  <div key={d.label} className="flex gap-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-teal">
                      <d.icon className="size-5 text-mint-light" />
                    </span>
                    <div>
                      <dt className="text-sm font-bold tracking-wide text-muted-foreground uppercase">
                        {d.label}
                      </dt>
                      <dd className="mt-0.5 text-lg font-bold text-teal">
                        {d.href ? (
                          <a href={d.href} className="transition-colors hover:text-mint">
                            {d.value}
                          </a>
                        ) : (
                          d.value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
              <h3 className="mt-12 text-sm font-bold tracking-[0.18em] text-mint uppercase">
                Follow my work
              </h3>
              <SocialLinks dark={false} className="mt-4" />
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-10">
              <h2 className="text-2xl font-extrabold tracking-tight text-teal">
                Project enquiry
              </h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                A few lines is enough to start. The more you share about goals
                and timeline, the sharper the quote.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
