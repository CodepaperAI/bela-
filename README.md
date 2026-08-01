# Bela Blog

The blog subdomain for **[belabeautyco.com](https://belabeautyco.com)** — Bela Face Painting & Balloon Twisting, Vancouver & the Lower Mainland's most-booked kids' party entertainers.

Content is authored in **UpliftAI** and rendered here via the UpliftAI Public Blog API.

- **Framework**: Next.js 15 (App Router, TypeScript, Tailwind CSS v4)
- **Fonts**: Dancing Script, Gentium Book Plus, Quicksand (via `next/font/google`)
- **Palette**: navajowhite (`#FFDEAD`), peach (`#FACE83`), gold (`#D8A300`), warm cream (`#FFF7E8`), ink (`#161616`) — sampled from belabeautyco.com
- **Deploy target**: Vercel (`blog.belabeautyco.com` subdomain)

---

## Local development

```bash
npm install
cp .env.example .env.local
# fill in UPLIFTAI_TOKEN
npm run dev
```

Open <http://localhost:3000>.

---

## Environment variables

| Variable | Required | Where | What it does |
|---|---|---|---|
| `UPLIFTAI_TOKEN` | ✅ | Server only | UpliftAI Public Blog API token. Never expose to the client. |
| `NEXT_PUBLIC_SITE_URL` | ✅ | Client + server | Public origin of the blog subdomain (e.g. `https://blog.belabeautyco.com`). Used for canonicals, sitemap, OG tags. |
| `REVALIDATE_SECRET` | Optional | Server only | Shared secret guarding `POST /api/revalidate`. Configure UpliftAI to hit this URL on publish/edit for instant cache purge. Without it the built-in ISR (`revalidate: 300`) still refreshes every 5 min. |

### Vercel setup

1. Import the repo into Vercel.
2. **Project Settings → Environment Variables** — add the three vars above for **Production, Preview and Development**.
3. **Project Settings → Domains** — add `blog.belabeautyco.com` and follow Vercel's DNS instructions (CNAME `blog` → `cname.vercel-dns.com`).
4. Push to `main` — Vercel deploys automatically.

---

## Content refresh

- **ISR**: all pages revalidate every 5 minutes automatically.
- **On-demand**: send a webhook from UpliftAI on publish/update:

  ```
  POST https://blog.belabeautyco.com/api/revalidate?secret=YOUR_REVALIDATE_SECRET
  Content-Type: application/json

  { "slug": "the-post-slug" }
  ```

  Omit the body to purge *all* blog data.

---

## What's inside

| Path | What it is |
|---|---|
| `app/page.tsx` | Blog index (hero + filterable grid) |
| `app/[slug]/page.tsx` | Blog post detail (JSON-LD, related posts, breadcrumb) |
| `app/sitemap.ts` | Dynamic sitemap from all published posts |
| `app/robots.ts` | robots.txt |
| `app/api/revalidate/route.ts` | Webhook endpoint for cache purges |
| `lib/uplift.ts` | Typed UpliftAI API client (`listBlogs`, `getBlog`, `listAllPublishedSlugs`) |
| `lib/site.ts` | Brand constants (name, phone, colors, service area) |
| `lib/fonts.ts` | `next/font` definitions |
| `components/Header.tsx` | Sticky header with brand link back to main site |
| `components/Footer.tsx` | Contact info + service area |
| `components/Hero.tsx` | Landing hero with animated blobs |
| `components/BlogCard.tsx` | Post card (regular + featured variants) |
| `components/CategoryFilter.tsx` | Client-side category filter |

---

## Design notes

The palette, fonts and voice are matched to [belabeautyco.com](https://belabeautyco.com) so the blog feels like a first-class part of the brand, not a bolt-on. Header/nav link back to the main site's real pages (`/our-services`, `/about-us`, `/contact-us`).

**No animation libraries.** All motion is CSS keyframes so the blog stays lean and fast — critical for SEO on a subdomain that should rank organically.

**SEO first.**
- Dynamic sitemap fed from UpliftAI.
- Per-post canonicals from `NEXT_PUBLIC_SITE_URL`.
- Full Open Graph + Twitter + JSON-LD (`BlogPosting`, `BreadcrumbList`, `LocalBusiness`) on every route.
- Metadata pulled from UpliftAI's `meta` block (SEO title, description, focus keyword, article tags) when authored, with sensible fallbacks.

---

## License

Proprietary — Bela Face Painting & Balloon Twisting.
