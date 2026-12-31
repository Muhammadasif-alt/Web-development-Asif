import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";

import { POSTS, getPostBySlug, getRelatedPosts, type Block } from "@/lib/blog-data";
import { BLOG_FAQS } from "@/lib/blog-faqs";
import { SITE } from "@/lib/site";
import { blogPostingSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ContactCta } from "@/components/site/contact-cta";
import { Faq } from "@/components/site/faq";
import { Button } from "@/components/ui/button";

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
      return (
        <h2 className="mt-12 text-3xl font-extrabold tracking-tight text-teal">{block.text}</h2>
      );
    case "p":
      return <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{block.text}</p>;
    case "ul":
      return (
        <ul className="mt-5 space-y-3">
          {block.items.map((it) => (
            <li key={it} className="flex items-start gap-3 text-lg leading-relaxed text-muted-foreground">
              <span className="mt-3 size-1.5 shrink-0 rounded-full bg-mint" />
              {it}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="mt-10 border-l-4 border-mint bg-mist px-6 py-5 text-xl font-semibold leading-relaxed text-teal">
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
  const related = getRelatedPosts(slug, 2);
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
        {/* Article hero — cover image background, light teal overlay */}
        <section className="relative overflow-hidden bg-teal-deep">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover brightness-125 saturate-[1.15]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,78,84,0.80)_0%,rgba(0,129,135,0.60)_55%,rgba(0,129,135,0.30)_100%)]"
          />
          <div className="relative mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition-colors hover:text-mint-light"
            >
              <ArrowLeft className="size-4" /> Back to blog
            </Link>
            <p className="mt-8 text-sm font-bold tracking-[0.2em] text-mint-light uppercase">{post.category}</p>
            <h1 className="mt-3 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white [text-shadow:0_2px_18px_rgba(0,78,84,0.55)] lg:text-[52px]">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-medium text-white/85">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-4 text-mint-light" />
                <time dateTime={post.dateISO}>{post.date}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4 text-mint-light" /> {post.read}
              </span>
              <span>By Asif Rao</span>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <article className="mx-auto w-full max-w-3xl px-5 py-14 lg:py-20">
            <p className="text-xl font-medium leading-relaxed text-teal">{post.excerpt}</p>
            {post.content.map((block, i) => (
              <ContentBlock key={i} block={block} />
            ))}

            {post.service ? (
              <div className="mt-14 bg-mist p-8">
                <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">Related service</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-teal">
                  Want this done for your business?
                </h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  See how my {post.service.label} service works, what is included, and how to get a
                  fixed quote within 24 hours.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild size="lg" className="h-12 bg-teal px-6 font-bold text-white hover:bg-teal-deep">
                    <Link href={post.service.href}>
                      {post.service.label} <ArrowRight />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-12 border-teal/25 bg-white px-6 font-semibold text-teal hover:bg-white"
                  >
                    <Link href="/contact">Contact me</Link>
                  </Button>
                </div>
              </div>
            ) : null}
          </article>
        </section>

        {faqs.length > 0 ? (
          <section className="bg-mist">
            <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:px-10 lg:py-24">
              <div>
                <p className="text-sm font-bold tracking-[0.2em] text-mint uppercase">FAQ</p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-teal">
                  Common questions
                </h2>
              </div>
              <Faq items={faqs} />
            </div>
          </section>
        ) : null}

        {related.length > 0 && (
          <section className="bg-white">
            <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-20">
              <h2 className="text-3xl font-extrabold tracking-tight text-teal">Keep reading</h2>
              <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-2">
                {related.map((p) => (
                  <article key={p.slug} className="group">
                    <Link href={`/blog/${p.slug}`} className="block overflow-hidden rounded-2xl">
                      <Image
                        src={p.cover}
                        alt={p.title}
                        width={1200}
                        height={750}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="mt-4 flex items-center gap-4 text-sm font-semibold">
                      <span className="tracking-wide text-mint uppercase">{p.category}</span>
                      <span className="text-muted-foreground">{p.read}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-extrabold leading-snug tracking-tight text-teal">
                      <Link href={`/blog/${p.slug}`} className="transition-colors hover:text-mint-light">
                        {p.title}
                      </Link>
                    </h3>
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
