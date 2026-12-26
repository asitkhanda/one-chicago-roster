import type { MetadataRoute } from "next";

import { loadDataset } from "@/lib/episodes";
import { GUIDES } from "@/lib/guides";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const dataset = loadDataset();
  const lastModified = new Date(dataset.syncedAt);

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "daily",
      priority: 1,
    },
    ...Object.values(GUIDES).map((guide) => ({
      url: `${siteUrl}${guide.path}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    {
      url: `${siteUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
