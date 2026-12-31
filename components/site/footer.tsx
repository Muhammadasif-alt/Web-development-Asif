import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

import { SITE, SOCIALS } from "@/lib/site";
import { Logo } from "@/components/site/logo";

const PAGE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work — All Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

const SERVICE_LINKS = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "SEO & Growth", href: "/services/seo" },
  { label: "AI Automation & Agents", href: "/services/ai-automation" },
  { label: "Website Rescue", href: "/services/website-rescue" },
  { label: "Maintenance & Support", href: "/services/maintenance-support" },
] as const;

/** Preview footer socials: Facebook, LinkedIn, Instagram only (no GitHub). */
const SOCIAL_ICONS: Record<string, typeof FaFacebookF> = {
  Facebook: FaFacebookF,
  LinkedIn: FaLinkedinIn,
  Instagram: FaInstagram,
};

/** Site footer — preview style: dark teal gradient, brand / Pages / Services / Contact. */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot">
          <div className="foot-brand">
            <Logo dark />
            <p className="foot-name">Asif Rao</p>
            <p>
              Full-stack developer &amp; SEO specialist building websites, stores
              and AI automation that win clients — 5+ years, working remotely
              with businesses worldwide.
            </p>
            <span className="foot-avail">
              <i aria-hidden="true" />
              Open for new projects
            </span>
            <div className="foot-social">
              {SOCIALS.filter((s) => s.label in SOCIAL_ICONS).map((s) => {
                const Icon = SOCIAL_ICONS[s.label];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Asif Rao on ${s.label}`}
                    title={s.label}
                  >
                    <Icon aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="foot-col">
            <h4>Pages</h4>
            <nav aria-label="Pages">
              {PAGE_LINKS.map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="foot-col">
            <h4>Services</h4>
            <nav aria-label="Services">
              {SERVICE_LINKS.map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="foot-col contact">
            <h4>Contact</h4>
            <ul className="foot-contact">
              <li>
                <small>Email</small>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <small>Phone / WhatsApp</small>
                <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
              </li>
              <li>
                <small>Availability</small>
                <span className="val">Remote — working worldwide</span>
              </li>
              <li>
                <small>Reply time</small>
                <span className="val">Within 24 hours</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot-base">
          <span>© 2026 Asif Rao · Asif.dev — All rights reserved.</span>
          <span>Full-Stack Developer &amp; SEO Specialist · Bahawalpur, Pakistan</span>
        </div>
      </div>
    </footer>
  );
}
