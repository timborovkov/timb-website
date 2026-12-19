import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getPosts } from "@/lib/writing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();

  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/projects`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/background`, changeFrequency: "monthly", priority: 0.8 },
    // The writing index joins the sitemap with the first published article.
    ...(posts.length > 0
      ? [{ url: `${SITE_URL}/writing`, changeFrequency: "weekly" as const, priority: 0.8 }]
      : []),
    ...posts.map((post) => ({
      url: `${SITE_URL}/writing/${post.slug}`,
      lastModified: post.date,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/workdelta`,
      changeFrequency: "monthly",
      priority: 0.6,
      images: [`${SITE_URL}/workdelta/opengraph-image`],
    },
    {
      url: `${SITE_URL}/lineguard`,
      changeFrequency: "monthly",
      priority: 0.6,
      images: [`${SITE_URL}/lineguard/opengraph-image`],
    },
  ];
}
