import Link from "next/link";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden className="blob blob-peach -left-16 top-12 h-72 w-72" />
      <div aria-hidden className="blob blob-navajo -bottom-16 right-4 h-80 w-80" />
      <div className="container-bela relative z-10 max-w-2xl text-center">
        <span className="chip">404</span>
        <h1 className="mt-4 font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-tight text-[var(--color-ink)]">
          Oops! This party moved.
        </h1>
        <p className="mt-4 text-lg text-[var(--color-ink-3)]">
          The post you were looking for isn&rsquo;t here anymore &mdash; or maybe it hasn&rsquo;t
          been thrown yet. Head back to the blog and grab a fresh story.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            Back to the blog
          </Link>
          <a href={site.brandUrl} className="btn-ghost">
            Visit belabeautyco.com
          </a>
        </div>
      </div>
    </section>
  );
}
