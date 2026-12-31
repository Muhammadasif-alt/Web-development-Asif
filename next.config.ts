import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Retired URLs redirect instead of 404ing, so no link equity is lost:
   * old location pages, and service pages for offers that are no longer
   * sold standalone (app/mobile development, social media & ads, marketing,
   * UI/UX, e-commerce and web apps now live inside the five core services).
   */
  async redirects() {
    return [
      { source: "/web-developer-usa", destination: "/services", permanent: true },
      { source: "/web-developer-uk", destination: "/services", permanent: true },
      { source: "/web-developer-australia", destination: "/services", permanent: true },
      { source: "/web-developer-pakistan", destination: "/services", permanent: true },
      { source: "/services/ads-social-media", destination: "/services", permanent: true },
      { source: "/services/cybersecurity", destination: "/services", permanent: true },
      { source: "/services/app-development", destination: "/services", permanent: true },
      { source: "/services/mobile-apps", destination: "/services/web-development", permanent: true },
      { source: "/services/web-apps", destination: "/services/web-development", permanent: true },
      { source: "/services/ecommerce", destination: "/services/web-development", permanent: true },
      { source: "/services/ui-ux-design", destination: "/services/web-development", permanent: true },
      { source: "/services/marketing", destination: "/services/seo", permanent: true },
      { source: "/services/social-media-ads", destination: "/services/seo", permanent: true },
      { source: "/services/support-maintenance", destination: "/services/maintenance-support", permanent: true },
    ];
  },
};

export default nextConfig;
