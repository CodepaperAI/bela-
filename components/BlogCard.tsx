import Link from "next/link";
import Image from "next/image";
import type { Blog } from "@/lib/uplift";

interface Props {
  blog: Blog;
  featured?: boolean;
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

export default function BlogCard({ blog, featured = false }: Props) {
  const href = `/${blog.slug}`;
  const category = blog.categories?.[0];
  const date = formatDate(blog.publishDate || blog.updatedAt || blog.createdAt);
  const readingTime = (blog.customFields?.readingTime as string) || null;

  return (
    <article className={`card group relative flex flex-col ${featured ? "md:col-span-2 md:flex-row" : ""}`}>
      <Link
        href={href}
        aria-label={blog.title}
        className={`relative block overflow-hidden ${featured ? "md:w-1/2" : ""}`}
      >
        <div className={`relative w-full ${featured ? "aspect-[4/3] md:h-full" : "aspect-[16/10]"}`}>
          {blog.featuredImage ? (
            <Image
              src={blog.featuredImage}
              alt={blog.title}
              fill
              sizes={featured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
              className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-[var(--color-navajo)]">
              <span className="script text-6xl text-[var(--color-brand)]">Bela</span>
            </div>
          )}
          {category && (
            <span className="absolute left-4 top-4 chip bg-[color:rgba(255,247,232,0.95)]">
              {category}
            </span>
          )}
        </div>
      </Link>

      <div className={`flex flex-1 flex-col gap-4 p-6 md:p-7 ${featured ? "md:w-1/2 md:justify-center md:p-10" : ""}`}>
        <div className="flex items-center gap-3 text-xs text-[var(--color-brand-ink)]">
          {date && <time dateTime={blog.publishDate || blog.createdAt}>{date}</time>}
          {date && readingTime && <span aria-hidden>·</span>}
          {readingTime && <span>{readingTime}</span>}
        </div>

        <h3
          className={`font-serif leading-[1.15] text-[var(--color-ink)] ${
            featured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"
          }`}
        >
          <Link href={href} className="transition-colors group-hover:text-[var(--color-brand)]">
            {blog.title}
          </Link>
        </h3>

        {blog.excerpt && (
          <p className={`text-sm leading-relaxed text-[var(--color-ink-3)] ${featured ? "md:text-base" : ""}`}>
            {blog.excerpt}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-2">
          {blog.authorName && (
            <span className="text-xs text-[var(--color-brand-ink)]">
              By <span className="font-semibold text-[var(--color-ink-2)]">{blog.authorName}</span>
            </span>
          )}
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand)] transition-transform group-hover:translate-x-1"
          >
            Read more
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
