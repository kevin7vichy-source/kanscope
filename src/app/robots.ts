import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const sitemap = siteConfig.siteUrl
    ? `${siteConfig.siteUrl.replace(/\/$/, "")}/sitemap.xml`
    : undefined;
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/admin/"] },
    sitemap,
  };
}
