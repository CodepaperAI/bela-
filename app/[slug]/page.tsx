import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlog, listAllPublishedSlugs, listBlogs, readingTime } from "@/lib/uplift";
import { site, absoluteUrl } from "@/lib/site";
import BlogCard from "@/components/BlogCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const slugs = await listAllPublishedSlugs();
    return slugs.map(({ slug }) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug).catch(() => null);
  if (!blog) {
    return { title: "Post not found", robots: { index: false, follow: false } };
  }

  const title = blog.meta?.seoTitle || blog.title;
  const description =
    blog.meta?.seoDescription ||
    blog.excerpt ||
    `${blog.title} — from the Bela Face Painting blog.`;
  const url = absoluteUrl(`/${blog.slug}`);
  const image = blog.featuredImage;

  return {
    title,
    description,
    keywords: blog.meta?.keywords || blog.tags,
    alternates: { canonical: url },
    authors: blog.authorName
      ? [{ name: blog.authorName, url: blog.authorUrl }]
      : undefined,
    openGraph: {
      type: "article",
      title: blog.meta?.ogTitle || title,
      description: blog.meta?.ogDescription || description,
      url,
      siteName: blog.meta?.ogSiteName || `${site.name} — Blog`,
      locale: blog.meta?.ogLocale || "en_CA",
      publishedTime: blog.publishDate || blog.createdAt,
      modifiedTime: blog.updatedAt,
      authors: blog.meta?.articleAuthor ? [blog.meta.articleAuthor] : undefined,
      section: blog.meta?.articleSection || blog.categories?.[0],
      tags: blog.meta?.articleTags || blog.tags,
      images: image ? [{ url: image, alt: blog.title }] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

function formatDate(input?: string): string | null {
  if (!input) return null;
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-CA", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await getBlog(slug).catch(() => null);
  if (!blog) notFound();

  const date = formatDate(blog.publishDate || blog.updatedAt || blog.createdAt);
  const minRead = (blog.customFields?.readingTime as string) || readingTime(blog.content);
  const canonical = absoluteUrl(`/${blog.slug}`);

  // Related posts (same category, exclude self)
  let related: Awaited<ReturnType<typeof listBlogs>>["blogs"] = [];
  try {
    const { blogs } = await listBlogs({ limit: 8, status: "PUBLISH" });
    related = blogs
      .filter((b) => b.slug !== blog.slug)
      .filter((b) => {
        if (!blog.categories?.length) return true;
        return b.categories?.some((c) => blog.categories?.includes(c));
      })
      .slice(0, 3);
    if (related.length < 3) {
      const filler = blogs
        .filter((b) => b.slug !== blog.slug && !related.find((r) => r.slug === b.slug))
        .slice(0, 3 - related.length);
      related = [...related, ...filler];
    }
  } catch {}

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.meta?.seoDescription || blog.excerpt,
    image: blog.featuredImage ? [blog.featuredImage] : undefined,
    datePublished: blog.publishDate || blog.createdAt,
    dateModified: blog.updatedAt || blog.publishDate,
    author: {
      "@type": "Person",
      name: blog.authorName || site.name,
      url: blog.authorUrl,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.brandUrl,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/favicon.svg"),
      },
    },
    mainEntityOfPage: canonical,
    keywords: (blog.meta?.keywords || blog.tags || []).join(", ") || undefined,
    articleSection: blog.meta?.articleSection || blog.categories?.[0],
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Blog", item: site.blogUrl },
      { "@type": "ListItem", position: 2, name: blog.title, item: canonical },
    ],
  };

  return (
    <article className="relative overflow-hidden">
      <div aria-hidden className="blob blob-navajo -left-24 top-24 h-96 w-96" />
      <div aria-hidden className="blob blob-peach right-0 top-96 h-72 w-72" />

      <div className="container-bela relative z-10 pt-8 md:pt-14">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--color-brand-ink)]">
          <Link href="/" className="hover:text-[var(--color-brand)]">Blog</Link>
          <span aria-hidden>›</span>
          <span className="truncate">{blog.categories?.[0] || "Article"}</span>
        </nav>

        <header className="mx-auto max-w-3xl text-center">
          {blog.categories?.[0] && (
            <span className="chip mb-6">{blog.categories[0]}</span>
          )}
          <h1 className="font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.08] text-[var(--color-ink)]">
            {blog.title}
          </h1>
          {blog.excerpt && (
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-ink-3)]">
              {blog.excerpt}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[var(--color-brand-ink)]">
            {blog.authorName && (
              <span>
                By{" "}
                {blog.authorUrl ? (
                  <a href={blog.authorUrl} className="font-semibold text-[var(--color-ink-2)] hover:text-[var(--color-brand)]">
                    {blog.authorName}
                  </a>
                ) : (
                  <span className="font-semibold text-[var(--color-ink-2)]">{blog.authorName}</span>
                )}
              </span>
            )}
            {date && (
              <time dateTime={blog.publishDate || blog.createdAt}>
                {date}
              </time>
            )}
            {minRead && <span>{minRead}</span>}
          </div>
        </header>

        {blog.featuredImage && (
          <div className="relative mx-auto mt-12 aspect-[16/9] max-w-5xl overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(74,65,53,0.4)]">
            <Image
              src={blog.featuredImage}
              alt={blog.title}
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <div
          className="prose-bela mx-auto mt-14 max-w-3xl"
          dangerouslySetInnerHTML={{ __html: blog.content || "" }}
        />

        {(blog.tags && blog.tags.length > 0) && (
          <div className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-brand-ink)]">
              Tags
            </span>
            {blog.tags.map((t) => (
              <span key={t} className="chip">
                #{t}
              </span>
            ))}
          </div>
        )}

        <div className="mx-auto my-16 max-w-3xl rounded-[28px] bg-[var(--color-navajo)] p-8 md:p-10">
          <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="script text-3xl text-[var(--color-brand)]">Ready to celebrate?</span>
              <p className="mt-1 text-lg font-semibold text-[var(--color-ink)]">
                Bela can bring the smiles to your next party.
              </p>
              <p className="text-sm text-[var(--color-ink-2)]">
                Serving {site.serviceArea}.
              </p>
            </div>
            <a href={site.phoneHref} className="btn-primary shrink-0">
              Book &mdash; {site.phone}
            </a>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="container-bela relative z-10 pb-24">
          <h2 className="mb-8 font-serif text-3xl text-[var(--color-ink)] md:text-4xl">
            Keep reading
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {related.map((b) => (
              <BlogCard key={b.id} blog={b} />
            ))}
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </article>
  );
}
