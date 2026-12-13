import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/study-in-germany", "/scholarships", "/about", "/contact", "/privacy", "/terms"];
  return pages.map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p === "/privacy" || p === "/terms" ? 0.2 : 0.8,
  }));
}
