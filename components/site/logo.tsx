import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Asif.dev logo — Cosway teal gradient rounded square (#6FB8BB into #008187),
 * white "A" monogram with a light-teal crossbar and a subtle code-bracket hint either side. Same mark as
 * app/icon.svg (favicon). `dark` is for teal backgrounds (footer).
 */
export function LogoMark({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-hidden="true" className={cn("size-10 shrink-0", className)}>
      <defs>
        <linearGradient id="asif-logo-teal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6fb8bb" />
          <stop offset="55%" stopColor="#008187" />
          <stop offset="100%" stopColor="#00565c" />
        </linearGradient>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="11"
        fill="url(#asif-logo-teal)"
        stroke={dark ? "#6fb8bb" : "#008187"}
        strokeWidth="1.6"
      />
      {/* code brackets */}
      <path d="M11 18 L6.5 24 L11 30" fill="none" stroke="#cdebec" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
      <path d="M37 18 L41.5 24 L37 30" fill="none" stroke="#cdebec" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
      {/* A monogram */}
      <path d="M16.5 34 L24 13.5 L31.5 34" fill="none" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19.8 27.5 H28.2" stroke="#6fb8bb" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Asif.dev — home">
      <LogoMark dark={dark} />
      <span className="flex items-baseline">
        <span className={cn("text-[22px] font-extrabold tracking-tight", dark ? "text-white" : "text-teal")}>
          Asif
        </span>
        <span className={cn("text-[22px] font-extrabold tracking-tight", dark ? "text-mint-light" : "text-mint")}>.dev</span>
      </span>
    </Link>
  );
}
