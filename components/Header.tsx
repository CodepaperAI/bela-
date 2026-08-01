import Link from "next/link";
import { site } from "@/lib/site";

const navItems = [
  { label: "Home", href: site.brandUrl, external: true },
  { label: "Services", href: `${site.brandUrl}/our-services`, external: true },
  { label: "Blog", href: "/", external: false },
  { label: "About", href: `${site.brandUrl}/about-us`, external: true },
  { label: "Contact", href: `${site.brandUrl}/contact-us`, external: true },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:rgba(216,163,0,0.15)] bg-[color:rgba(255,247,232,0.9)] backdrop-blur-md">
      <div className="container-bela flex items-center justify-between gap-6 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <span
            aria-hidden
            className="relative grid h-10 w-10 place-items-center rounded-full bg-[var(--color-navajo)] transition-transform group-hover:scale-105"
          >
            <span className="script text-2xl leading-none">B</span>
            <span
              aria-hidden
              className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[var(--color-brand)]"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="script text-xl md:text-2xl">Bela</span>
            <span className="text-[0.65rem] uppercase tracking-[0.18em] text-[var(--color-brand-ink)]">
              Face Painting & Balloons
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7 text-sm font-semibold">
            {navItems.map((item) => (
              <li key={item.label}>
                {item.external ? (
                  <a
                    href={item.href}
                    className="relative py-1 text-[var(--color-ink-2)] transition-colors hover:text-[var(--color-brand)]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="relative py-1 text-[var(--color-ink)] after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-100 after:bg-[var(--color-brand)] after:content-['']"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <a href={site.phoneHref} className="btn-primary hidden sm:inline-flex">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.94.35 1.86.66 2.75a2 2 0 0 1-.45 2.11L8 9.91a16 16 0 0 0 6 6l1.33-1.32a2 2 0 0 1 2.11-.45c.89.31 1.81.53 2.75.66A2 2 0 0 1 22 16.92z" />
          </svg>
          {site.phone}
        </a>
      </div>

      <nav
        aria-label="Mobile"
        className="border-t border-[color:rgba(216,163,0,0.12)] bg-[color:rgba(255,235,205,0.6)] md:hidden"
      >
        <ul className="container-bela flex items-center gap-5 overflow-x-auto py-2 text-xs font-semibold uppercase tracking-wider">
          {navItems.map((item) => (
            <li key={item.label} className="shrink-0">
              {item.external ? (
                <a href={item.href} className="text-[var(--color-ink-2)]">
                  {item.label}
                </a>
              ) : (
                <Link href={item.href} className="text-[var(--color-brand)]">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
