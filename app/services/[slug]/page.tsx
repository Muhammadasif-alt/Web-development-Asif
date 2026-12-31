import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { PROJECTS } from "@/lib/projects-data";
import { SERVICES, serviceBySlug } from "@/lib/services";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ProjectRow } from "@/components/site/project-row";
import { ContactCta } from "@/components/site/contact-cta";
import { Faq } from "@/components/site/faq";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { StartProjectButton } from "@/components/site/start-project";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return {};
  return {
    title: service.meta.title,
    description: service.meta.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.meta.title} | Asif.dev`,
      description: service.meta.description,
      url: `${SITE.url}/services/${service.slug}`,
      type: "website",
      images: [{ url: service.images.hero, alt: service.images.heroAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.meta.title} | Asif.dev`,
      description: service.meta.description,
      images: [service.images.hero],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  const related = service.related
    .map((title) => PROJECTS.find((p) => p.title === title))
    .filter((p) => p !== undefined);
  const others = SERVICES.filter((s) => s.slug !== service.slug);
  const flipOverview = SERVICES.findIndex((s) => s.slug === service.slug) % 2 === 1;

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: service.name,
            description: service.meta.description,
            slug: service.slug,
          }),
          faqSchema(service.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <Navbar />
      <main>
        {/* Hero — service image background, light teal overlay */}
        <section className="relative overflow-hidden bg-teal-deep">
          <Image
            src={service.images.hero}
            alt={service.images.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover brightness-125 saturate-[1.15]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,78,84,0.74)_0%,rgba(0,129,135,0.52)_48%,rgba(0,129,135,0.18)_100%)]"
          />
          <div className="relative mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-28">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/75 transition-colors hover:text-mint-light"
            >
              <ArrowLeft className="size-4" /> All services
            </Link>
            <p className="mt-8 flex items-center gap-3 text-sm font-bold tracking-[0.2em] text-mint uppercase">
              <service.icon className="size-6" /> Service
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white [text-shadow:0_2px_18px_rgba(0,78,84,0.55)] lg:text-6xl">
              {service.name}
            </h1>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-white/85 [text-shadow:0_1px_12px_rgba(0,78,84,0.6)]">
              {service.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <StartProjectButton service={service.name} size="lg" className="h-12 bg-teal-gradient px-7 text-base font-bold text-white hover:opacity-90">Start a project <ArrowRight /></StartProjectButton>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-white/40 bg-teal-deep/30 px-7 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/projects">See related work</Link>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              {service.tech.map((t) => (
                <Badge key={t} variant="outline" className="border-white/30 bg-teal-deep/30 text-white/90">
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Overview — big image one side, content the other */}
        <section className="bg-white">
          <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
            <div className={flipOverview ? "overflow-hidden rounded-2xl lg:order-2" : "overflow-hidden rounded-2xl"}>
              <Image
                src={service.images.side}
                alt={service.images.sideAlt}
                width={1400}
                height={933}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div className={flipOverview ? "lg:order-1" : undefined}>
              <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">Overview</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-teal lg:text-[44px] lg:leading-[1.1]">
                {service.tagline}
              </h2>
              {service.intro.map((para) => (
                <p key={para.slice(0, 32)} className="mt-5 text-lg leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
              <ul className="mt-7 space-y-3">
                {service.included.slice(0, 3).map((item) => (
                  <li key={item.title} className="flex gap-3 leading-relaxed text-teal">
                    <Check className="mt-1 size-5 shrink-0 text-mint" />
                    <span className="font-semibold">{item.title}</span>
                  </li>
                ))}
              </ul>
              <StartProjectButton service={service.name} size="lg" className="mt-8 bg-teal font-semibold text-white hover:bg-teal-deep">Get a fixed quote <ArrowRight /></StartProjectButton>
            </div>
          </div>
        </section>

        {/* What's included — clean numbered rows, no card clutter */}
        <section className="bg-mist">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">What&apos;s included</p>
                <h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-teal lg:text-5xl">
                  Everything covered, nothing upsold later
                </h2>
              </div>
              <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
                One fixed quote covers the work below. If something is not
                needed for your project, I will tell you before we start.
              </p>
            </div>
            <div className="mt-12 grid gap-x-14 lg:grid-cols-2">
              {service.included.map((item, i) => (
                <div
                  key={item.title}
                  className="flex gap-5 border-t border-teal/15 py-7"
                >
                  <span className="font-mono text-sm font-bold text-mint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight text-teal">
                      {item.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process — clear step line */}
        <section className="bg-teal-gradient-deep">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
            <p className="text-sm font-bold tracking-[0.2em] text-mint-light uppercase">Process</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white">
              How {service.name.toLowerCase()} work runs
            </h2>
            <div
              className={`mt-12 grid gap-10 sm:grid-cols-2 ${
                service.process.length >= 5 ? "lg:grid-cols-5 lg:gap-8" : "lg:grid-cols-4 lg:gap-10"
              }`}
            >
              {service.process.map((step, i) => (
                <div key={step.title} className="border-t-2 border-mint-light pt-5">
                  <p className="font-mono text-sm font-bold text-mint-light">Step {i + 1}</p>
                  <h3 className="mt-2 text-xl font-extrabold text-white">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/70">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related work */}
        <section className="bg-white">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">Related work</p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-teal">
                  Live projects in this area
                </h2>
              </div>
              <Button asChild variant="outline" size="lg" className="border-teal/25 font-semibold text-teal hover:bg-mist">
                <Link href="/projects">
                  All work <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="mt-14 flex flex-col gap-16 lg:gap-20">
              {related.map((p, i) => (
                <ProjectRow key={p.title} project={p} index={i} flip={i % 2 === 1} />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-mist">
          <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:px-10 lg:py-24">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">FAQ</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-teal">
                {service.name} questions, answered
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Anything else on your mind? Send a message — I reply within 24 hours.
              </p>
            </div>
            <Faq items={service.faqs} />
          </div>
        </section>

        {/* Other services */}
        <section className="bg-white">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-14 lg:px-10">
            <h2 className="text-2xl font-extrabold tracking-tight text-teal">Other services</h2>
            <div className="mt-6">
              {others.map((s) => (
                <div key={s.slug}>
                  <Separator />
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span className="flex items-center gap-3 text-lg font-bold text-teal transition-colors group-hover:text-mint-light">
                      <s.icon className="size-6 text-mint" />
                      {s.name}
                      <span className="hidden font-normal text-muted-foreground md:inline">
                        — {s.tagline}
                      </span>
                    </span>
                    <ArrowRight className="size-5 shrink-0 text-mint transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              ))}
              <Separator />
            </div>
          </div>
        </section>

        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
