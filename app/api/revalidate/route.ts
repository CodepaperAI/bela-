import { NextResponse } from "next/server";
import { updateTag, revalidatePath } from "next/cache";

/**
 * Webhook endpoint for UpliftAI to trigger cache purges when blogs are
 * created/updated/deleted.
 *
 * Usage:
 *   POST /api/revalidate?secret=YOUR_SECRET
 *   Body (optional): { "slug": "my-post" }
 *
 * If slug is present, only that post + the index/sitemap are purged.
 * Otherwise all blog data is purged.
 */
export async function POST(req: Request) {
  const url = new URL(req.url);
  const secret = url.searchParams.get("secret");
  const expected = process.env.REVALIDATE_SECRET;

  if (!expected || secret !== expected) {
    return NextResponse.json({ ok: false, error: "invalid secret" }, { status: 401 });
  }

  let slug: string | undefined;
  try {
    const body = (await req.json().catch(() => null)) as { slug?: string } | null;
    slug = body?.slug || url.searchParams.get("slug") || undefined;
  } catch {}

  updateTag("blogs");
  if (slug) updateTag(`blog:${slug}`);
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  if (slug) revalidatePath(`/${slug}`);

  return NextResponse.json({ ok: true, revalidated: slug || "all", now: Date.now() });
}
