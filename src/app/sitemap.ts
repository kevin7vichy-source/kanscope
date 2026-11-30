import type { MetadataRoute } from "next";
import { localizeHref, routes } from "@/lib/i18n";
import { absoluteUrl, languageAlternates } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.siteUrl) {
    return [];
  }
  return Object.values(routes).map((path) => ({
    url: absoluteUrl(localizeHref("zh-HK", path)),
    alternates: { languages: languageAlternates(path) },
  }));
}
