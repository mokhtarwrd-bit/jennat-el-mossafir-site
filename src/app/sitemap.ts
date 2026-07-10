import type { MetadataRoute } from "next";
import { SITE_URL, LANGS } from "@/lib/site";

const ROUTES = ["", "/about", "/rooms", "/services", "/contact", "/reservation"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return LANGS.flatMap((lang) =>
    ROUTES.map((r) => ({
      url: `${SITE_URL}/${lang}${r}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : 0.8,
    }))
  );
}
