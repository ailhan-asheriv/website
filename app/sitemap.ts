import type { MetadataRoute } from "next";
import { listCompanySlugs, loadMrvPanel } from "../lib/mrv-panel";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.asheriv.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const panel = loadMrvPanel();
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/en/mrv-check`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  for (const v of panel.vessels) {
    entries.push({
      url: `${baseUrl}/en/mrv-check/${v.imo}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const slug of listCompanySlugs()) {
    entries.push({
      url: `${baseUrl}/en/mrv-check/fleet/${slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  return entries;
}
