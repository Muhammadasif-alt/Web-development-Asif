/**
 * Central site config. Set NEXT_PUBLIC_SITE_URL in Vercel once a custom
 * domain is connected; everything else (canonicals, sitemap, JSON-LD, OG)
 * follows from here.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://webdevelopmentbyasif.vercel.app"
).replace(/\/$/, "");

export const SITE = {
  url: SITE_URL,
  name: "Asif.dev",
  personName: "Rao Asif Riyasat",
  jobTitle: "Full-Stack Developer & SEO Specialist",
  email: "raoasifriyasat@gmail.com",
  phone: "+923088663440",
  phoneDisplay: "0308 8663440",
  whatsapp: "https://wa.me/923088663440",
  description:
    "Full-stack developer and SEO specialist with 5+ years of experience building websites, online stores, SaaS platforms and AI automation for businesses in the US, UK, Australia, the UAE and Pakistan. Replies within 24 hours, fixed quote before work starts.",
  ogImage: `${SITE_URL}/og.jpg`,
} as const;

/** Public profiles. Rendered in the footer and emitted as schema `sameAs`. */
export const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com/AsifRao440" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ranaasifriyasat" },
  { label: "Instagram", href: "https://www.instagram.com/asifdev.pk" },
  { label: "GitHub", href: "https://github.com/Muhammadasif-alt" },
] as const;

export const SOCIAL_URLS = SOCIALS.map((s) => s.href);

export const abs = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
