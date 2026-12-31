import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock, Search } from "lucide-react";

import { getSortedPosts, POSTS_PER_PAGE } from "@/lib/blog-data";
import { SITE } from "@/lib/site";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PageHero } from "@/components/site/page-hero";
import { ContactCta } from "@/components/site/contact-cta";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StartProjectButton } from "@/components/site/start-project";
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
  const recent = allPosts.slice(0, 5);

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
      <Navbar />
      <main>
        <PageHero
          eyebrow="Blog"
          title="Advice you can actually use"
          text="Practical, no-nonsense articles on web development, SEO, AI automation and keeping a business website healthy — written from real client work."
          image="/services/seo-hero.webp"
          imageAlt="Laptop showing website analytics charts and graphs"
        >
          <StartProjectButton size="lg" className="h-12 bg-teal-gradient px-7 text-base font-bold text-white hover:opacity-90">Start a project <ArrowRight /></StartProjectButton>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 border-white/40 bg-teal-deep/30 px-7 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/services">View services</Link>
          </Button>
        </PageHero>

        <section className="bg-white">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
            <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">Latest articles</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-teal">
              Build smarter, rank higher, follow up faster
            </h2>
            {(activeCategory || query) && (
              <p className="mt-4 text-lg text-muted-foreground">
                {filtered.length} article{filtered.length === 1 ? "" : "s"}
                {activeCategory ? (
                  <>
                    {" "}in <span className="font-bold text-teal">{activeCategory}</span>
                  </>
                ) : null}
                {query ? (
                  <>
                    {" "}matching <span className="font-bold text-teal">&ldquo;{query}&rdquo;</span>
                  </>
                ) : null}
                {" — "}
                <Link href="/blog" className="font-bold text-teal underline decoration-mint decoration-2 underline-offset-4">
                  clear filters
                </Link>
              </p>
            )}

            <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
              {/* ===== Articles: 3 per row on desktop ===== */}
              <div className="min-w-0">
                {shown.length === 0 ? (
                  <div className="rounded-2xl bg-mist p-10 text-center">
                    <p className="text-xl font-bold text-teal">No articles found</p>
                    <p className="mt-2 text-muted-foreground">
                      Try a different search or category.
                    </p>
                    <Button asChild className="mt-6 bg-teal font-semibold text-white hover:bg-teal-deep">
                      <Link href="/blog">View all articles</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                    {shown.map((p) => (
                      <article key={p.slug} className="group min-w-0">
                        <Link href={`/blog/${p.slug}`} className="block overflow-hidden rounded-2xl">
                          <Image
                            src={p.cover}
                            alt={p.title}
                            width={1200}
                            height={750}
                            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                            className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                          />
                        </Link>
                        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-semibold">
                          <span className="tracking-wide text-mint uppercase">{p.category}</span>
                          <span className="inline-flex items-center gap-1 text-muted-foreground">
                            <Calendar className="size-3.5" />
                            <time dateTime={p.dateISO}>{p.date}</time>
                          </span>
                          <span className="inline-flex items-center gap-1 text-muted-foreground">
                            <Clock className="size-3.5" /> {p.read}
                          </span>
                        </div>
                        <h3 className="mt-2 text-xl font-extrabold leading-snug tracking-tight text-teal">
                          <Link href={`/blog/${p.slug}`} className="transition-colors hover:text-mint">
                            {p.title}
                          </Link>
                        </h3>
                        <p className="mt-2 leading-relaxed text-muted-foreground">{p.excerpt}</p>
                        <Link
                          href={`/blog/${p.slug}`}
                          className="mt-3 inline-flex items-center gap-1.5 font-bold text-teal transition-colors hover:text-mint"
                        >
                          Read article
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </article>
                    ))}
                  </div>
                )}

                {totalPages > 1 && (
                  <nav aria-label="Blog pagination" className="mt-16 flex flex-wrap items-center justify-center gap-2">
                    {current > 1 ? (
                      <Link
                        href={pageHref(current - 1)}
                        className="inline-flex h-11 items-center gap-1.5 rounded-full border border-teal/25 px-5 font-semibold text-teal transition-colors hover:bg-mist"
                      >
                        <ArrowLeft className="size-4" /> Previous
                      </Link>
                    ) : (
                      <span aria-disabled="true" className="inline-flex h-11 items-center gap-1.5 rounded-full border border-teal/10 px-5 font-semibold text-teal/35">
                        <ArrowLeft className="size-4" /> Previous
                      </span>
                    )}
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                      <Link
                        key={n}
                        href={pageHref(n)}
                        aria-current={n === current ? "page" : undefined}
                        className={
                          n === current
                            ? "grid size-11 place-items-center rounded-full bg-teal font-bold text-white"
                            : "grid size-11 place-items-center rounded-full border border-teal/25 font-bold text-teal transition-colors hover:bg-mist"
                        }
                      >
                        {n}
                      </Link>
                    ))}
                    {current < totalPages ? (
                      <Link
                        href={pageHref(current + 1)}
                        className="inline-flex h-11 items-center gap-1.5 rounded-full border border-teal/25 px-5 font-semibold text-teal transition-colors hover:bg-mist"
                      >
                        Next <ArrowRight className="size-4" />
                      </Link>
                    ) : (
                      <span aria-disabled="true" className="inline-flex h-11 items-center gap-1.5 rounded-full border border-teal/10 px-5 font-semibold text-teal/35">
                        Next <ArrowRight className="size-4" />
                      </span>
                    )}
                  </nav>
                )}
              </div>

              {/* ===== Sidebar ===== */}
              <aside className="min-w-0 space-y-10 lg:sticky lg:top-24">
                <div>
                  <h3 className="border-b-2 border-mint pb-3 text-lg font-extrabold tracking-tight text-teal">
                    Search articles
                  </h3>
                  <form action="/blog" method="get" className="mt-4 flex gap-2" role="search">
                    {activeCategory ? <input type="hidden" name="category" value={activeCategory} /> : null}
                    <Input
                      type="search"
                      name="q"
                      defaultValue={query}
                      placeholder="Search the blog…"
                      aria-label="Search articles"
                      className="h-11 min-w-0 flex-1"
                    />
                    <Button type="submit" size="icon" className="size-11 shrink-0 bg-teal text-white hover:bg-teal-deep" aria-label="Search">
                      <Search className="size-5" />
                    </Button>
                  </form>
                </div>

                <nav aria-label="Blog categories">
                  <h3 className="border-b-2 border-mint pb-3 text-lg font-extrabold tracking-tight text-teal">
                    Categories
                  </h3>
                  <ul className="mt-2 divide-y divide-border/70">
                    <li>
                      <Link
                        href={buildHref({ q: query })}
                        className={`flex items-center justify-between py-2.5 font-semibold transition-colors hover:text-mint ${!activeCategory ? "text-mint" : "text-teal"}`}
                      >
                        All articles
                        <span className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-bold text-teal">{allPosts.length}</span>
                      </Link>
                    </li>
                    {categories.map((c) => (
                      <li key={c.name}>
                        <Link
                          href={buildHref({ category: c.name, q: query })}
                          aria-current={activeCategory === c.name ? "page" : undefined}
                          className={`flex items-center justify-between py-2.5 font-semibold transition-colors hover:text-mint ${activeCategory === c.name ? "text-mint" : "text-teal"}`}
                        >
                          {c.name}
                          <span className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-bold text-teal">{c.count}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div>
                  <h3 className="border-b-2 border-mint pb-3 text-lg font-extrabold tracking-tight text-teal">
                    Recent posts
                  </h3>
                  <ul className="mt-4 space-y-4">
                    {recent.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/blog/${p.slug}`} className="group flex items-start gap-3">
                          <Image
                            src={p.cover}
                            alt={p.title}
                            width={160}
                            height={110}
                            className="aspect-[16/11] w-20 shrink-0 rounded-lg object-cover"
                          />
                          <span className="min-w-0">
                            <span className="block text-[15px] font-bold leading-snug text-teal transition-colors group-hover:text-mint">
                              {p.title}
                            </span>
                            <span className="mt-1 block text-[13px] font-medium text-muted-foreground">
                              <time dateTime={p.dateISO}>{p.date}</time> · {p.read}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-teal-gradient-deep p-7">
                  <p className="text-sm font-bold tracking-[0.18em] text-mint-light uppercase">Start a project</p>
                  <p className="mt-2 text-xl font-extrabold leading-snug text-white">
                    Need a website that brings in customers?
                  </p>
                  <p className="mt-2 leading-relaxed text-white/75">
                    Fixed quote, replies within 24 hours. Email {SITE.email} or message me on WhatsApp.
                  </p>
                  <StartProjectButton className="mt-5 w-full bg-white font-bold text-teal-deep hover:bg-mint-soft">Get a fixed quote <ArrowRight /></StartProjectButton>
                </div>
              </aside>
            </div>
          </div>
        </section>
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
