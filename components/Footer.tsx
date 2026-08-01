import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-[var(--color-ink)] text-[color:rgba(255,247,232,0.85)]">
      <div
        aria-hidden
        className="blob blob-peach -top-24 -left-24 h-72 w-72 opacity-20"
      />
      <div
        aria-hidden
        className="blob blob-navajo -bottom-24 -right-16 h-80 w-80 opacity-25"
      />

      <div className="container-bela relative z-10 grid gap-12 py-16 md:grid-cols-3">
        <div>
          <span className="script text-4xl text-[var(--color-navajo)]">Bela</span>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">
            {site.tagline} Booking kids&rsquo; birthday parties, family events, school
            fairs and corporate fun days across the Lower Mainland since 2018.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand)]">
            Explore
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={site.brandUrl} className="hover:text-[var(--color-navajo)]">
                Main website
              </a>
            </li>
            <li>
              <a href={`${site.brandUrl}/our-services`} className="hover:text-[var(--color-navajo)]">
                Our services
              </a>
            </li>
            <li>
              <Link href="/" className="hover:text-[var(--color-navajo)]">
                Blog home
              </Link>
            </li>
            <li>
              <a href={`${site.brandUrl}/about-us`} className="hover:text-[var(--color-navajo)]">
                About Bela
              </a>
            </li>
            <li>
              <a href={`${site.brandUrl}/contact-us`} className="hover:text-[var(--color-navajo)]">
                Contact us
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand)]">
            Book your event
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={site.phoneHref} className="hover:text-[var(--color-navajo)]">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-[var(--color-navajo)]">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.whatsapp} className="hover:text-[var(--color-navajo)]">
                WhatsApp us
              </a>
            </li>
            <li className="pt-2 text-xs text-[color:rgba(255,247,232,0.6)]">
              Serving {site.serviceArea}.
            </li>
          </ul>
          <a href={site.phoneHref} className="btn-primary mt-6 bg-[var(--color-brand)] text-[var(--color-ink)] hover:bg-[var(--color-navajo)]">
            Book Your Event
          </a>
        </div>
      </div>

      <div className="relative z-10 border-t border-[color:rgba(255,222,173,0.15)]">
        <div className="container-bela flex flex-col items-center justify-between gap-3 py-6 text-xs md:flex-row">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>
            <a href={site.brandUrl} className="text-[var(--color-navajo)] hover:underline">
              belabeautyco.com
            </a>{" "}
            · Made with love in {site.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
