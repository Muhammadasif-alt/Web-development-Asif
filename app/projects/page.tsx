import type { Metadata } from "next";

import { PROJECTS } from "@/lib/projects-data";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, portfolioSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ProjectsExplorer } from "@/components/site/projects-explorer";
import { ContactCta } from "@/components/site/contact-cta";

export const metadata: Metadata = {
  title: "Projects & Portfolio — Websites, Stores and Platforms",
  description:
    "51 live projects: landscaping websites, legal and immigration SaaS platforms, e-commerce stores and web apps built with WordPress, Shopify, Next.js and Laravel.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects & Portfolio | Asif.dev",
    description:
      "Live work across landscaping, legal tech, immigration, e-commerce and web apps — every project clickable.",
    url: `${SITE.url}/projects`,
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Asif.dev projects and portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects & Portfolio | Asif.dev",
    description:
      "Live work across landscaping, legal tech, immigration, e-commerce and web apps — every project clickable.",
    images: ["/og.jpg"],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={[
          portfolioSchema(PROJECTS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <section className="bg-teal-gradient-deep">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
            <p className="text-sm font-bold tracking-[0.2em] text-mint-light uppercase">The work</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white lg:text-6xl">
              Built to perform, not just to look good
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
              Every project here started with a goal: more leads, more sales, or
              a platform that handles real users and payments. Filter by type —
              from landscaping websites to legal and immigration SaaS platforms —
              and click through to the live sites.
            </p>
            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
              {[
                [`${PROJECTS.length}`, "Live projects listed"],
                ["5+", "Years of experience"],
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
          <div className="mx-auto w-full max-w-[1440px] px-5 py-14 lg:px-10 lg:py-20">
            <ProjectsExplorer />
          </div>
        </section>

        <ContactCta
          title="Want to be the next project?"
          text="Tell me what you are building and I will get back within 24 hours with a clear plan and a fixed quote. No obligation — just an honest next step."
        />
      </main>
      <Footer />
    </>
  );
}
