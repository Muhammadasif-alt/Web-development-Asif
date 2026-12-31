import Link from "next/link";
import { Globe, Mail, MessageCircle } from "lucide-react";

import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { Logo } from "@/components/site/logo";
import { SocialLinks } from "@/components/site/social-links";
import { Separator } from "@/components/ui/separator";

/** Site footer — brand, then Pages, Services and Contact in that order. */
export function Footer() {
  return (
    <footer className="bg-teal-gradient-deep text-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-14 lg:px-10 lg:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-sm leading-relaxed text-white/70">
              Asif Rao — full-stack developer &amp; SEO specialist with 5+ years
              of experience. Websites, stores, SaaS platforms and AI automation,
              built fast and supported after launch.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <nav aria-label="Pages">
            <h3 className="text-sm font-bold tracking-[0.18em] text-mint-light uppercase">Pages</h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Projects", href: "/projects" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/80 transition-colors hover:text-mint-light-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h3 className="text-sm font-bold tracking-[0.18em] text-mint-light uppercase">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-white/80 transition-colors hover:text-mint-light-light">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-bold tracking-[0.18em] text-mint-light uppercase">Contact</h3>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 flex items-center gap-2.5 font-semibold break-all text-white transition-colors hover:text-mint-light-light"
            >
              <Mail className="size-5 shrink-0 text-mint-light" /> {SITE.email}
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-mint-light-light"
            >
              <MessageCircle className="size-5 shrink-0 text-mint-light" /> WhatsApp {SITE.phoneDisplay}
            </a>
            <p className="mt-3 flex items-center gap-2.5 text-white/80">
              <Globe className="size-5 shrink-0 text-mint-light" /> Remote — working worldwide
            </p>
            <p className="mt-4 leading-relaxed text-white/60">
              I reply within 24 hours with a clear plan and a fixed quote.
            </p>
          </div>
        </div>

        <Separator className="my-10 bg-white/15" />
        <div className="flex flex-col gap-2 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Asif.dev — Asif Rao. All rights reserved.</p>
          <p>Websites · Stores · SaaS Platforms · SEO · AI Automation</p>
        </div>
      </div>
    </footer>
  );
}
