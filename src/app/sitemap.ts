import type { MetadataRoute } from "next";
import { getPublishedSeries } from "@/data/series";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();

  return [
    { url: `${site}/`, changeFrequency: "weekly", priority: 1 },
    ...getPublishedSeries().map((s) => ({
      url: `${site}/stories/${s.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
