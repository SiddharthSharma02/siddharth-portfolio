import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Bump this when a page's content meaningfully changes. A build timestamp
// would tell Google the pages changed on every deploy, which they didn't.
const UPDATED = new Date("2026-11-10");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/references`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.8 },
  ];
}
