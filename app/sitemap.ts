import type { MetadataRoute } from "next";
import { listAllPublishedSlugs } from "@/lib/uplift";
import { site, absoluteUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes: MetadataRoute.Sitemap = [
    {
      url: site.blogUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  try {
    const slugs = await listAllPublishedSlugs();
    for (const { slug, updatedAt } of slugs) {
      routes.push({
        url: absoluteUrl(`/${slug}`),
        lastModified: updatedAt ? new Date(updatedAt) : new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  } catch (e) {
    console.error("sitemap: failed to list blog slugs", e);
  }

  return routes;
}
