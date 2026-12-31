import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, Search } from "lucide-react";

import { getSortedPosts, POSTS_PER_PAGE } from "@/lib/blog-data";
import { SITE } from "@/lib/site";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PageHero } from "@/components/site/page-hero";
import { ContactCta } from "@/components/site/contact-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

type BlogSearchParams = { page?: string; category?: string; q?: string };

/**
 * SEO: plain /blog and each ?page=n are self-canonical so paginated
 * pages stay indexable; search/category filter views canonicalise
 * back to /blog to avoid duplicate filtered URLs.
 */
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<BlogSearchParams>;
}): Promise<Metadata> {
  const { page, category, q } = await searchParams;
  const pageNum = parseInt(page ?? "1", 10);
  const isFiltered = Boolean(category || q);
  const canonical =
    !isFiltered && !Number.isNaN(pageNum) && pageNum > 1
      ? `/blog?page=${pageNum}`
      : "/blog";
  return {
    title:
      !isFiltered && !Number.isNaN(pageNum) && pageNum > 1
        ? `Blog — Page ${pageNum} | Web Development, SEO & AI Automation Advice`
        : "Blog — Web Development, SEO & AI Automation Advice",
    description:
      "Practical articles on web development, SEO, AI automation, website rescue and maintenance — written from real client work for service businesses.",
    alternates: { canonical },
    openGraph: {
      title: "Blog | Asif.dev",
      description:
        "Practical, no-nonsense articles on websites, SEO and automation that bring in real business.",
      url: `${SITE.url}/blog`,
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Asif.dev blog" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Blog | Asif.dev",
      description:
        "Practical, no-nonsense articles on websites, SEO and automation that bring in real business.",
      images: ["/og.jpg"],
    },
  };
}

/** "2026-10-27" -> "27 OCT 2026" (screenshot card style) */
function cardDate(dateISO: string) {
  const d = new Date(`${dateISO}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return dateISO;
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/**
 * Blog card style per Asif's screenshot (image-ff7e4456), in teal instead
 * of the screenshot's red: full-width square-corner image, category pill
 * overlapping the image's bottom-left edge, calendar date + clock read
 * time uppercase, big title, excerpt, hairline divider, READ MORE →.
 * Page-level CSS so it never clashes with the globals port.
 */
const BLOG_CSS = `
.bc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(28px,3vw,40px) clamp(20px,2.2vw,30px)}
.bc-card{display:flex;flex-direction:column;background:#fff;border:none;border-radius:0;box-shadow:0 22px 44px -22px rgba(0,60,66,.28);min-width:0}
.bc-media{position:relative;display:block}
.bc-media img{width:100%;aspect-ratio:3/2;object-fit:cover;object-position:top;border-radius:0;display:block}
.bc-pill{position:absolute;left:16px;bottom:-17px;z-index:2;background:linear-gradient(135deg,#00939b 0%,#008187 55%,#00575d 100%);color:#fff;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;padding:10px 18px;border-radius:999px;white-space:nowrap;max-width:calc(100% - 32px);overflow:hidden;text-overflow:ellipsis}
.bc-body{display:flex;flex-direction:column;flex:1;padding:42px 26px 26px}
.bc-meta{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#44565b;margin-bottom:9px}
.bc-meta svg{width:15px;height:15px;flex:none;color:#44565b}
.bc-title{font-size:clamp(23px,1.9vw,27px);font-weight:650;line-height:1.3;letter-spacing:-.01em;margin:10px 0 14px;color:#07363b}
.bc-title a:hover{color:#008187}
.bc-excerpt{color:#4e666b;font-size:15.5px;font-weight:500;line-height:1.65;flex:1}
.bc-divider{border:none;border-top:1px solid #e3ecec;margin:24px 0 18px}
.bc-more{display:inline-flex;align-items:center;gap:10px;font-size:14px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#008187}
.bc-more .arr{transition:transform .2s}
.bc-more:hover{color:#00575d}
.bc-more:hover .arr{transform:translateX(4px)}
.filters a{min-height:48px;padding:12px 24px;border-radius:999px;border:1.5px solid var(--line,#d8e8e8);background:#fff;font-weight:800;font-size:14.5px;display:inline-flex;align-items:center;transition:.2s}
.filters a.active{background:linear-gradient(135deg,#008187,#00575d);color:#fff;border-color:transparent}
.side-cats a{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:48px;padding:12px 4px;border-bottom:1px solid var(--line,#d8e8e8);font-weight:800;font-size:15.5px;color:#07363b;transition:.2s}
.side-cats a:last-child{border-bottom:none}
.side-cats a:hover,.side-cats a.active{color:#007a80}
.side-cats a i{font-style:normal;font-size:12.5px;font-weight:800;background:#e0f1f1;color:#00575d;padding:4px 11px;border-radius:999px}
.side-cats a.active i{background:#6fb8bb;color:#07363b}
.pagination a,.pagination span.pg-disabled{min-width:48px;min-height:48px;padding:12px 20px;border-radius:999px;border:1.5px solid var(--line,#d8e8e8);background:#fff;font-weight:800;font-size:15px;display:inline-flex;align-items:center;justify-content:center;gap:8px;color:#07363b;transition:.2s}
.pagination a.pg-num{padding:12px 0;width:48px}
.pagination a:hover:not(.active){border-color:#6fb8bb;color:#007a80}
.pagination a.active{background:linear-gradient(135deg,#00939b,#008187 55%,#00575d);border-color:transparent;color:#fff}
.pagination span.pg-disabled{opacity:.45;cursor:not-allowed}
@media(max-width:1180px){.bc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:640px){.bc-grid{grid-template-columns:minmax(0,1fr)}.bc-body{padding:40px 22px 24px}}
`;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<BlogSearchParams>;
}) {
  const allPosts = getSortedPosts();
  const { page, category, q } = await searchParams;
  const activeCategory = category?.trim() || "";
  const query = q?.trim() || "";

  const categories = Array.from(
    allPosts.reduce((map, p) => map.set(p.category, (map.get(p.category) ?? 0) + 1), new Map<string, number>()),
  )
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const filtered = allPosts.filter((p) => {
    if (activeCategory && p.category !== activeCategory) return false;
    if (query) {
      const haystack = `${p.title} ${p.excerpt} ${p.category}`.toLowerCase();
      if (!haystack.includes(query.toLowerCase())) return false;
    }
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const requested = parseInt(page ?? "1", 10);
  const current = Math.min(Math.max(1, Number.isNaN(requested) ? 1 : requested), totalPages);
  const start = (current - 1) * POSTS_PER_PAGE;
  const shown = filtered.slice(start, start + POSTS_PER_PAGE);
  const recent = allPosts.slice(0, 4);

  const buildHref = (params: { page?: number; category?: string; q?: string }) => {
    const sp = new URLSearchParams();
    if (params.category) sp.set("category", params.category);
    if (params.q) sp.set("q", params.q);
    if (params.page && params.page > 1) sp.set("page", String(params.page));
    const qs = sp.toString();
    return qs ? `/blog?${qs}` : "/blog";
  };
  const pageHref = (p: number) => buildHref({ page: p, category: activeCategory, q: query });

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <style>{BLOG_CSS}</style>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Blog"
          crumb="Blog"
          title={
            <>
              Guides that help your business <em>win work online</em>
            </>
          }
          text="Practical, honest articles on websites, local SEO, AI automation and rescuing broken sites — written from real client work, without the hype."
          image="/services/svc-ai-side.jpg"
          imageAlt="Robotic hand touching a glowing digital network"
        />

        <section style={{ background: "#f2f8f8" }}>
          <div className="wrap blog-layout">
            <div className="blog-main">
              <div className="filters" aria-label="Filter articles by category">
                <Link
                  href={buildHref({ q: query })}
                  className={!activeCategory ? "active" : undefined}
                  aria-current={!activeCategory ? "page" : undefined}
                >
                  All
                </Link>
                {categories.map((c) => (
                  <Link
                    key={c.name}
                    href={buildHref({ category: c.name, q: query })}
                    className={activeCategory === c.name ? "active" : undefined}
                    aria-current={activeCategory === c.name ? "page" : undefined}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>

              {(activeCategory || query) && (
                <p className="count-note" style={{ marginBottom: 24 }}>
                  {filtered.length} article{filtered.length === 1 ? "" : "s"}
                  {activeCategory ? <> in {activeCategory}</> : null}
                  {query ? <> matching &ldquo;{query}&rdquo;</> : null}
                  {" — "}
                  <Link href="/blog" style={{ textDecoration: "underline" }}>
                    clear filters
                  </Link>
                </p>
              )}

              {shown.length === 0 ? (
                <div className="blog-empty">
                  <h3>No articles found</h3>
                  <p>Try a different search or category.</p>
                  <Link className="btn solid" href="/blog">
                    View all articles
                  </Link>
                </div>
              ) : (
                <div className="bc-grid">
                  {shown.map((p) => (
                    <article key={p.slug} className="bc-card">
                      <Link
                        href={`/blog/${p.slug}`}
                        className="bc-media"
                        aria-label={p.title}
                      >
                        <Image
                          src={p.cover}
                          alt={p.title}
                          width={900}
                          height={600}
                          sizes="(max-width: 640px) 100vw, (max-width: 1180px) 50vw, 33vw"
                        />
                        <span className="bc-pill">{p.category}</span>
                      </Link>
                      <div className="bc-body">
                        <p className="bc-meta">
                          <Calendar aria-hidden="true" />
                          <time dateTime={p.dateISO}>{cardDate(p.dateISO)}</time>
                        </p>
                        <p className="bc-meta">
                          <Clock aria-hidden="true" />
                          {p.read}
                        </p>
                        <h3 className="bc-title">
                          <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                        </h3>
                        <p className="bc-excerpt">{p.excerpt}</p>
                        <hr className="bc-divider" />
                        <Link href={`/blog/${p.slug}`} className="bc-more">
                          Read more{" "}
                          <span className="arr" aria-hidden="true">
                            →
                          </span>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {totalPages > 1 && (
                <nav aria-label="Blog pagination" className="pagination">
                  {current > 1 ? (
                    <Link href={pageHref(current - 1)}>← Prev</Link>
                  ) : (
                    <span className="pg-disabled" aria-disabled="true">
                      ← Prev
                    </span>
                  )}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <Link
                      key={n}
                      href={pageHref(n)}
                      aria-current={n === current ? "page" : undefined}
                      className={`pg-num${n === current ? " active" : ""}`}
                    >
                      {n}
                    </Link>
                  ))}
                  {current < totalPages ? (
                    <Link href={pageHref(current + 1)}>Next →</Link>
                  ) : (
                    <span className="pg-disabled" aria-disabled="true">
                      Next →
                    </span>
                  )}
                </nav>
              )}
            </div>

            {/* ===== Sidebar ===== */}
            <aside className="blog-side">
              <div className="side-box">
                <h3>Search the blog</h3>
                <form action="/blog" method="get" className="side-search" role="search">
                  {activeCategory ? (
                    <input type="hidden" name="category" value={activeCategory} />
                  ) : null}
                  <input
                    type="search"
                    name="q"
                    defaultValue={query}
                    placeholder="Search articles..."
                    aria-label="Search articles"
                  />
                  <button type="submit" aria-label="Search">
                    <Search aria-hidden="true" />
                  </button>
                </form>
              </div>

              <nav className="side-box" aria-label="Blog categories">
                <h3>Categories</h3>
                <div className="side-cats">
                  <Link
                    href={buildHref({ q: query })}
                    className={!activeCategory ? "active" : undefined}
                    aria-current={!activeCategory ? "page" : undefined}
                  >
                    All articles <i>{allPosts.length}</i>
                  </Link>
                  {categories.map((c) => (
                    <Link
                      key={c.name}
                      href={buildHref({ category: c.name, q: query })}
                      className={activeCategory === c.name ? "active" : undefined}
                      aria-current={activeCategory === c.name ? "page" : undefined}
                    >
                      {c.name} <i>{c.count}</i>
                    </Link>
                  ))}
                </div>
              </nav>

              <div className="side-box">
                <h3>Recent posts</h3>
                <div className="side-recent">
                  {recent.map((p) => (
                    <Link key={p.slug} href={`/blog/${p.slug}`}>
                      <Image src={p.cover} alt={p.title} width={160} height={122} />
                      <span>
                        <b>{p.title}</b>
                        <small>
                          {p.category} · {p.read}
                        </small>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="side-box side-cta">
                <h3>
                  Need a website that <em>wins clients?</em>
                </h3>
                <p>
                  Tell me about your project and get a clear plan with a fixed
                  quote within 24 hours.
                </p>
                <Link className="btn gold" href="/contact">
                  Start a project →
                </Link>
                <a className="side-mail" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </div>
            </aside>
          </div>
        </section>

        <ContactCta />

        {/* ===== CTA BAND ===== */}
        <section className="cta-band">
          <div className="wrap">
            <p className="eyebrow">Start a project</p>
            <h2>
              Reading is good. <em>Done for you is better.</em>
            </h2>
            <p>
              Tell me about your project and get a clear plan with a fixed quote
              within 24 hours.
            </p>
            <div className="cta-btns">
              <Link className="btn gold" href="/contact">
                Get a fixed quote →
              </Link>
              <Link className="btn light" href="/services">
                Explore services
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
