import { site } from "@/lib/site";

export default function Hero({ postCount }: { postCount?: number }) {
  return (
    <section className="relative overflow-hidden pb-20 pt-14 md:pb-28 md:pt-20">
      <div aria-hidden className="blob blob-peach -left-16 top-10 h-80 w-80" />
      <div aria-hidden className="blob blob-navajo right-0 top-32 h-96 w-96" />
      <div aria-hidden className="blob blob-blossom -bottom-16 left-1/3 h-72 w-72" />

      <div className="container-bela relative z-10 grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div className="animate-fade-up">
          <div className="mb-6 flex items-center gap-3">
            <span className="chip">The Bela Journal</span>
            {typeof postCount === "number" && postCount > 0 && (
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-brand-ink)]">
                {postCount} {postCount === 1 ? "story" : "stories"}
              </span>
            )}
          </div>

          <h1 className="font-serif text-[clamp(2.75rem,7vw,5.25rem)] leading-[1.02] text-[var(--color-ink)]">
            Party ideas,{" "}
            <span className="script text-[1.1em] leading-none text-[var(--color-brand)]">
              face-painting
            </span>{" "}
            &amp; balloon magic.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-ink-3)]">
            Tips, themes and behind-the-brush stories from Bela &mdash; Vancouver
            &amp; the Lower Mainland&rsquo;s most-booked kids&rsquo; party entertainers.
            Fresh reads for parents, planners and party pros.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={site.phoneHref} className="btn-primary">
              Book your event
            </a>
            <a href={`${site.brandUrl}/our-services`} className="btn-ghost">
              Explore services
            </a>
          </div>

          <p className="mt-6 flex items-center gap-2 text-sm text-[var(--color-brand-ink)]">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-[var(--color-brand)]" fill="currentColor" aria-hidden>
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            Trusted for 500+ parties across the Lower Mainland
          </p>
        </div>

        <div className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 rounded-[var(--radius-blob)] bg-[var(--color-navajo)] animate-float" />
            <div className="absolute inset-4 rounded-[var(--radius-blob)] bg-[var(--color-peach)] animate-float [animation-delay:-2s]" />
            <div className="absolute inset-10 rounded-[var(--radius-blob)] bg-[var(--color-blossom)] animate-float [animation-delay:-4s]" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <span className="script block text-[clamp(3.5rem,10vw,5.5rem)] leading-none text-[var(--color-ink)]">
                  Bela
                </span>
                <span className="mt-2 block text-xs font-bold uppercase tracking-[0.35em] text-[var(--color-ink-2)]">
                  Journal &amp; Ideas
                </span>
              </div>
            </div>
            <span aria-hidden className="absolute right-6 top-2 text-4xl animate-float">🎈</span>
            <span aria-hidden className="absolute -left-2 top-1/3 text-3xl animate-float [animation-delay:-3s]">🎨</span>
            <span aria-hidden className="absolute bottom-4 right-4 text-3xl animate-float [animation-delay:-1s]">✨</span>
          </div>
        </div>
      </div>
    </section>
  );
}
