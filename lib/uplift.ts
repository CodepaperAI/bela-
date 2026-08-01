export type BlogStatus = "PUBLISH" | "DRAFT" | "ALL";

export interface BlogMeta {
  seoTitle?: string;
  seoDescription?: string;
  focusKeyword?: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  ogUrl?: string;
  ogSiteName?: string;
  ogLocale?: string;
  articleAuthor?: string;
  articleSection?: string;
  articleTags?: string[];
}

export interface BlogFreshness {
  lastUpdatedAt?: string;
  ageDays?: number;
  needsRefresh?: boolean;
  freshnessThresholdDays?: number;
}

export interface BlogAnalytics {
  contentQualityScore?: number;
  rankingPotential?: string;
  conversionPotential?: string;
  externalLinksCount?: number;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  status: BlogStatus;
  publishDate?: string;
  publishTime?: string;
  featuredImage?: string;
  categories?: string[];
  tags?: string[];
  seoScore?: number;
  createdAt?: string;
  updatedAt?: string;
  authorName?: string;
  authorUrl?: string;
  freshness?: BlogFreshness;
  analytics?: BlogAnalytics;
  meta?: BlogMeta;
  customFields?: Record<string, unknown>;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface ListResponse {
  success: boolean;
  data?: { blogs: Blog[]; pagination: Pagination };
  error?: string;
}

interface DetailResponse {
  success: boolean;
  data?: { blog: Blog };
  error?: string;
}

const API_BASE = "https://api.upliftai.co/api/public/v1";

function token(): string {
  const t = process.env.UPLIFTAI_TOKEN;
  if (!t) {
    throw new Error(
      "UPLIFTAI_TOKEN env var missing. Add it to .env.local (dev) and Vercel Project Settings (prod).",
    );
  }
  return t;
}

interface ListOptions {
  page?: number;
  limit?: number;
  status?: BlogStatus;
  revalidateSeconds?: number;
}

export async function listBlogs(
  opts: ListOptions = {},
): Promise<{ blogs: Blog[]; pagination: Pagination }> {
  const { page = 1, limit = 24, status = "PUBLISH", revalidateSeconds = 300 } = opts;
  const url = new URL(`${API_BASE}/blogs`);
  url.searchParams.set("page", String(page));
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("status", status);

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${token()}` },
    next: { revalidate: revalidateSeconds, tags: ["blogs"] },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`UpliftAI listBlogs ${res.status}: ${text || res.statusText}`);
  }

  const json = (await res.json()) as ListResponse;
  if (!json.success || !json.data) {
    throw new Error(json.error || "UpliftAI listBlogs: unknown error");
  }
  return json.data;
}

export async function getBlog(
  slug: string,
  revalidateSeconds = 300,
): Promise<Blog | null> {
  const res = await fetch(`${API_BASE}/blog/${encodeURIComponent(slug)}`, {
    headers: { Authorization: `Bearer ${token()}` },
    next: { revalidate: revalidateSeconds, tags: ["blogs", `blog:${slug}`] },
  });

  if (res.status === 404) return null;
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`UpliftAI getBlog ${res.status}: ${text || res.statusText}`);
  }

  const json = (await res.json()) as DetailResponse;
  if (!json.success || !json.data?.blog) {
    if (json.error === "Blog not found") return null;
    throw new Error(json.error || "UpliftAI getBlog: unknown error");
  }
  return json.data.blog;
}

export async function listAllPublishedSlugs(): Promise<
  Array<{ slug: string; updatedAt?: string }>
> {
  const all: Array<{ slug: string; updatedAt?: string }> = [];
  let page = 1;
  const limit = 100;
  while (true) {
    const { blogs, pagination } = await listBlogs({ page, limit, status: "PUBLISH" });
    for (const b of blogs) all.push({ slug: b.slug, updatedAt: b.updatedAt });
    if (page >= pagination.totalPages || blogs.length === 0) break;
    page += 1;
  }
  return all;
}

export function readingTime(html: string | undefined): string {
  if (!html) return "1 min read";
  const text = html.replace(/<[^>]+>/g, " ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 220));
  return `${mins} min read`;
}
