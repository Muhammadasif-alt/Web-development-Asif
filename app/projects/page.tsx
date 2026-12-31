import type { Metadata } from "next";
import Link from "next/link";

import { PROJECTS } from "@/lib/projects-data";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, portfolioSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ProjectsExplorer } from "@/components/site/projects-explorer";
import { ContactCta } from "@/components/site/contact-cta";
import { PageHero } from "@/components/site/page-hero";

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
        {/* Preview hero: dark teal gradient + grid, no image */}
        <PageHero
          eyebrow="All work"
          crumb="Work"
          title={
            <>
              Every project, <em>live and working</em>
            </>
          }
          text="The complete portfolio — landscaping and home-services websites, full legal-tech platforms, online stores and custom web apps. Filter by type, tap any project to visit it live."
        >
          <Link className="btn light" href="/contact">
            Start your project →
          </Link>
          <Link className="btn light" href="/services">
            Explore services
          </Link>
        </PageHero>

        <section id="work">
          <div className="wrap">
            <ProjectsExplorer />
          </div>
        </section>

        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
