import type { ReactNode } from "react";

/**
 * Inner-page hero — preview .page-hero: dark teal gradient (or a background
 * image with the preview shade), breadcrumb, eyebrow, big Archivo h1
 * (wrap the accent words in <em> for the light-teal colour) and lead text.
 *
 * Props are backward compatible with the previous version: `image`/`imageAlt`
 * are now optional (no image = gradient + grid pattern), and `crumb` adds the
 * "HOME / X" breadcrumb above the eyebrow.
 */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  crumb,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  image?: string;
  imageAlt?: string;
  /** Breadcrumb label after "Home /", e.g. "Blog". Defaults to the eyebrow. */
  crumb?: string;
  children?: ReactNode;
}) {
  return (
    <section
      className={`page-hero${image ? " has-img" : ""}`}
      style={image ? { backgroundImage: `url(${image})` } : undefined}
      aria-label={imageAlt}
    >
      <div className="wrap">
        <p className="crumb">
          <a href="/">Home</a> / {crumb ?? eyebrow}
        </p>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        {children ? <div className="hero-ctas">{children}</div> : null}
      </div>
    </section>
  );
}
