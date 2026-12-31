import Link from "next/link";

/**
 * Asif.dev logo — preview mark: teal gradient rounded square with a white
 * "<A>" (code brackets either side of the A monogram), Archivo 900 wordmark
 * "Asif" in ink + ".dev" in teal. `dark` is for dark backgrounds (footer),
 * where the wordmark turns white and ".dev" light teal. Sizes come from the
 * preview CSS (.logo-mark svg 44px, 50px in the footer, 38px on small screens).
 */
export function LogoMark({ className }: { dark?: boolean; className?: string }) {
  return (
    <span className={`logo-mark ${className ?? ""}`} aria-hidden="true">
      <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="asif-logo-teal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6fb8bb" />
            <stop offset="55%" stopColor="#008187" />
            <stop offset="100%" stopColor="#00575d" />
          </linearGradient>
        </defs>
        <rect
          className="lm-bg"
          x="1.5"
          y="1.5"
          width="45"
          height="45"
          rx="11"
          fill="url(#asif-logo-teal)"
        />
        {/* code brackets */}
        <path d="M11 18 L6.5 24 L11 30" fill="none" stroke="#cdebec" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
        <path d="M37 18 L41.5 24 L37 30" fill="none" stroke="#cdebec" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
        {/* A monogram */}
        <path d="M16.5 34 L24 13.5 L31.5 34" fill="none" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19.8 27.5 H28.2" stroke="#6fb8bb" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="logo" aria-label="Asif.dev — home">
      <LogoMark dark={dark} />
      <span className="logo-word" style={dark ? { color: "#fff" } : undefined}>
        Asif<span style={dark ? { color: "var(--gold)" } : undefined}>.dev</span>
      </span>
    </Link>
  );
}
