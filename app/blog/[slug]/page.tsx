import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { POSTS, getPostBySlug, getRelatedPosts, type Block } from "@/lib/blog-data";
import { BLOG_FAQS } from "@/lib/blog-faqs";
import { SITE } from "@/lib/site";
import { blogPostingSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ContactCta } from "@/components/site/contact-cta";
import { Faq } from "@/components/site/faq";
import { PageHero } from "@/components/site/page-hero";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${SITE.url}/blog/${post.slug}`,
      publishedTime: post.dateISO,
      authors: [SITE.personName],
      images: [{ url: post.cover, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.cover],
    },
  };
}

function ContentBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "p":
      return <p>{block.text}</p>;
    case "ul":
      return (
        <ul className="art-list">
          {block.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote
          style={{
            borderLeft: "4px solid #008187",
            background: "#f2f8f8",
            padding: "22px 26px",
            margin: "36px 0 28px",
            fontSize: 20,
            fontWeight: 700,
            lineHeight: 1.55,
            color: "#07363b",
          }}
        >
          {block.text}
        </blockquote>
      );
    default:
      return null;
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const related = getRelatedPosts(slug, 3);
  // Every article shows FAQs; schema uses exactly these questions.
  const faqs = post.faqs ?? BLOG_FAQS[post.slug] ?? [];

  return (
    <>
      <JsonLd
        data={[
          blogPostingSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          ...(faqs.length > 0 ? [faqSchema(faqs)] : []),
        ]}
      />
      <Navbar />
      <main>
        <PageHero
          eyebrow={post.category}
          crumb={`Blog / ${post.category}`}
          title={post.title}
          text={`${post.date} · ${post.read} · By Asif Rao`}
          image={post.cover}
          imageAlt={post.title}
        >
          <Link className="btn light" href="/blog">
            ← Back to blog
          </Link>
        </PageHero>

        <section>
          <div className="wrap">
            <article className="art-body">
              <p className="art-lead">{post.excerpt}</p>
              {post.content.map((block, i) => (
                <ContentBlock key={i} block={block} />
              ))}

              {post.service ? (
                <div className="art-service">
                  <p className="eyebrow">Related service</p>
                  <h3>Want this done for your business?</h3>
                  <p>
                    See how my {post.service.label} service works, what is
                    included, and how to get a fixed quote within 24 hours.
                  </p>
                  <div className="cta-btns">
                    <Link className="btn solid" href={post.service.href}>
                      {post.service.label} →
                    </Link>
                    <Link className="btn ghost" href="/contact">
                      Contact me
                    </Link>
                  </div>
                </div>
              ) : null}
            </article>
          </div>
        </section>

        {faqs.length > 0 ? (
          <section style={{ background: "#f2f8f8" }}>
            <div className="wrap">
              <Faq
                items={faqs}
                eyebrow="FAQ"
                title={
                  <>
                    Common <em>questions</em>
                  </>
                }
                lead="Anything else on your mind? Send a message — I reply within 24 hours."
              />
            </div>
          </section>
        ) : null}

        {related.length > 0 && (
          <section>
            <div className="wrap">
              <div className="sec-head">
                <div>
                  <p className="eyebrow">Keep reading</p>
                  <h2>
                    More from <em>the blog</em>
                  </h2>
                </div>
                <Link className="p-link" href="/blog">
                  View all articles →
                </Link>
              </div>
              <div className="rel-grid">
                {related.map((p) => (
                  <article className="rel-card" key={p.slug}>
                    <Link
                      className="p-img"
                      href={`/blog/${p.slug}`}
                      aria-label={p.title}
                    >
                      <Image
                        src={p.cover}
                        alt={p.title}
                        width={900}
                        height={563}
                        sizes="(max-width: 1020px) 100vw, 33vw"
                      />
                    </Link>
                    <p className="p-cat" style={{ marginTop: 20 }}>
                      {p.category} · {p.read}
                    </p>
                    <h3>
                      <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                    </h3>
                    <p>{p.excerpt}</p>
                    <Link className="p-link" href={`/blog/${p.slug}`}>
                      Read the article →
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
