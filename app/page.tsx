import Hero from "@/components/Hero";
import CategoryFilter from "@/components/CategoryFilter";
import { listBlogs } from "@/lib/uplift";
import { absoluteUrl, site } from "@/lib/site";

export const revalidate = 300;

export default async function BlogIndexPage() {
  let blogs: Awaited<ReturnType<typeof listBlogs>>["blogs"] = [];
  let error: string | null = null;

  try {
    const data = await listBlogs({ limit: 100, status: "PUBLISH" });
    blogs = data.blogs;
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load blogs.";
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${site.name} — Blog`,
    url: site.blogUrl,
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.brandUrl,
    },
    blogPost: blogs.slice(0, 10).map((b) => ({
      "@type": "BlogPosting",
      headline: b.title,
      url: absoluteUrl(`/${b.slug}`),
      datePublished: b.publishDate || b.createdAt,
      dateModified: b.updatedAt || b.publishDate,
      author: { "@type": "Person", name: b.authorName || site.name },
      image: b.featuredImage,
    })),
  };

  return (
    <>
      <Hero postCount={blogs.length} />

      {error && (
        <section className="container-bela pb-16">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
            <p className="font-semibold">We couldn&rsquo;t load the latest posts.</p>
            <p className="mt-1 text-red-700">{error}</p>
            <p className="mt-2 text-xs text-red-600">
              If you&rsquo;re the site admin, check the <code>UPLIFTAI_TOKEN</code> env var.
            </p>
          </div>
        </section>
      )}

      <CategoryFilter blogs={blogs} />

      <section className="relative overflow-hidden bg-[var(--color-navajo)] py-16 md:py-24">
        <div aria-hidden className="blob blob-peach -top-24 right-8 h-64 w-64 opacity-40" />
        <div className="container-bela relative z-10 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <h2 className="font-serif text-3xl leading-tight text-[var(--color-ink)] md:text-5xl">
              Planning a party? Let&rsquo;s make it{" "}
              <span className="script text-[1.1em] text-[var(--color-brand)]">unforgettable</span>.
            </h2>
            <p className="mt-4 max-w-xl text-lg text-[var(--color-ink-2)]">
              From face painting to balloon animals to glitter tattoos &mdash;
              we bring the wow for kids of every age, all across the Lower Mainland.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <a href={site.phoneHref} className="btn-primary">
              Call {site.phone}
            </a>
            <a href={`${site.brandUrl}/contact-us`} className="btn-ghost">
              Book online
            </a>
            <span className="text-xs text-[var(--color-ink-2)]">
              Serving {site.city} &amp; the Lower Mainland
            </span>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
