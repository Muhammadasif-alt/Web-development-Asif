import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";
import "./globals.css";

/**
 * Preview fonts, self-hosted by Next at build time (next/font) so they
 * always load on live — no runtime Google Fonts request that can fail
 * and drop the header/site back to a fallback face.
 * Archivo = headings + logo, Manrope = body + nav + buttons.
 */
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});
import { SITE } from "@/lib/site";
import { StartProjectDialog } from "@/components/site/start-project";

export const metadata: Metadata = {
  // Makes every canonical, OG, and twitter URL on the site absolute.
  metadataBase: new URL(SITE.url),
  title: {
    default: "Full-Stack Developer | Web Apps, Laravel, WordPress, Shopify & AI Automation | Asif.dev",
    template: "%s | Asif.dev",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.personName, url: SITE.url }],
  creator: SITE.personName,
  publisher: SITE.personName,
  keywords: [
    "freelance web developer",
    "SEO specialist",
    "WordPress developer",
    "Shopify developer",
    "Next.js developer",
    "web development services",
    "AI automation",
    "e-commerce development",
    "website rescue",
    "website maintenance",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    url: SITE.url,
    title: "Full-Stack Developer | Web Apps, Laravel, WordPress, Shopify & AI Automation | Asif.dev",
    description: SITE.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.jobTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Full-Stack Developer | Web Apps, Laravel, WordPress, Shopify & AI Automation | Asif.dev",
    description: SITE.description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

/**
 * Resolve the theme before first paint. Day is the default a first-time visitor
 * lands on; a saved choice overrides it. Running this in <head> avoids the
 * flash of the wrong theme a useEffect would produce.
 */
const themeScript = `(function(){try{var t=localStorage.getItem('theme')||'light';document.documentElement.classList.toggle('dark',t==='dark');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${archivo.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full antialiased">
        {children}
        <StartProjectDialog />
      </body>
    </html>
  );
}
