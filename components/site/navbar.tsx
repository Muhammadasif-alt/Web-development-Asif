"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bot, Code2, LifeBuoy, Search, Wrench } from "lucide-react";

import { Logo } from "@/components/site/logo";
import { openStartProject } from "@/components/site/start-project";

/** Preview nav labels (footer/dropdown wording) mapped to service routes. */
/* Services dropdown: live wala design Asif ne rakhnay ko kaha hai —
   icon + teal name + chhoti description, hover halka teal, neeche All services. */
const SERVICE_LINKS = [
  { label: "Web Development", href: "/services/web-development", icon: Code2, desc: "Websites, online stores and web apps — built fast, built to rank." },
  { label: "SEO", href: "/services/seo", icon: Search, desc: "Technical and on-page SEO that turns searches into enquiries." },
  { label: "AI Automation & Agents", href: "/services/ai-automation", icon: Bot, desc: "AI workflows and agents that follow up, qualify and save hours." },
  { label: "Website Rescue", href: "/services/website-rescue", icon: LifeBuoy, desc: "Site down, broken, or stuck before launch? I get it back." },
  { label: "Maintenance & Support", href: "/services/maintenance-support", icon: Wrench, desc: "Updates, backups, security and fixes — handled every month." },
] as const;

/**
 * Site header — preview style: fixed, white 92% + blur, 72px tall.
 * Home / About / Services (hover dropdown) / Work / Blog / Contact,
 * "Open for new projects" dot and a gradient Start a project pill that
 * opens the StartProjectDialog (mounted once in the root layout).
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="wrap nav">
        <Logo />

        <nav className="nav-links" aria-label="Main">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <span className="nav-item">
            <Link href="/services" aria-haspopup="true">
              Services <span aria-hidden="true" style={{ fontSize: 11 }}>▾</span>
            </Link>
            <span className="dropdown svc-dropdown" role="menu" aria-label="Services">
              {SERVICE_LINKS.map((s) => (
                <Link key={s.href} href={s.href} role="menuitem" className="svc-dd-item">
                  <s.icon aria-hidden="true" />
                  <span>
                    <b>{s.label}</b>
                    <small>{s.desc}</small>
                  </span>
                </Link>
              ))}
              <Link href="/services" role="menuitem" className="svc-dd-all">
                All services <ArrowRight aria-hidden="true" />
              </Link>
            </span>
          </span>
          <Link href="/projects">Work</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <div className="nav-cta">
          <span className="avail">
            <i aria-hidden="true" />
            Open for new projects
          </span>
          <button type="button" className="btn solid" onClick={() => openStartProject()}>
            Start a project
          </button>
          <button
            type="button"
            className="burger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      <nav className={`mobile-menu${menuOpen ? " open" : ""}`} aria-label="Mobile">
        <Link href="/" onClick={close}>Home</Link>
        <Link href="/about" onClick={close}>About</Link>
        <Link href="/services" onClick={close}>Services</Link>
        <span className="sub">
          {SERVICE_LINKS.map((s) => (
            <Link key={s.href} href={s.href} onClick={close}>
              {s.label}
            </Link>
          ))}
        </span>
        <Link href="/projects" onClick={close}>Work</Link>
        <Link href="/blog" onClick={close}>Blog</Link>
        <Link href="/contact" onClick={close}>Contact</Link>
        <button
          type="button"
          className="btn solid"
          style={{ width: "100%", justifyContent: "center", marginTop: 20 }}
          onClick={() => {
            close();
            openStartProject();
          }}
        >
          Start a project
        </button>
      </nav>
    </header>
  );
}
