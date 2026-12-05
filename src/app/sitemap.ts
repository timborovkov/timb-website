import type { MetadataRoute } from "next";

const SITE_URL = "https://timb.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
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
