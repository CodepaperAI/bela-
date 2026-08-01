"use client";

import { useMemo, useState } from "react";
import BlogCard from "./BlogCard";
import type { Blog } from "@/lib/uplift";

interface Props {
  blogs: Blog[];
}

export default function CategoryFilter({ blogs }: Props) {
  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const b of blogs) for (const c of b.categories || []) set.add(c);
    return ["All", ...Array.from(set).sort()];
  }, [blogs]);

  const [active, setActive] = useState<string>("All");

  const filtered = useMemo(() => {
    if (active === "All") return blogs;
    return blogs.filter((b) => (b.categories || []).includes(active));
  }, [active, blogs]);

  const [featured, ...rest] = filtered;

  return (
    <section className="container-bela relative z-10 pb-24">
      {categories.length > 2 && (
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {categories.map((c) => {
            const isActive = c === active;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-[var(--color-ink)] text-[var(--color-cream)] shadow-md"
                    : "bg-[var(--color-blanched)] text-[var(--color-ink-2)] hover:bg-[var(--color-navajo)]"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="rounded-2xl bg-[var(--color-blanched)] p-8 text-center text-[var(--color-ink-2)]">
          No posts in <strong>{active}</strong> yet. Check back soon!
        </p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured && <BlogCard blog={featured} featured />}
          {rest.map((b) => (
            <BlogCard key={b.id} blog={b} />
          ))}
        </div>
      )}
    </section>
  );
}
