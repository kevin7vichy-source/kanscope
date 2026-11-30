import type { MetadataRoute } from "next";
import { withBasePath } from "@/lib/base-path";
import { absoluteUrl, publicOrigin } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const admin = withBasePath("/admin");
  return {
    rules: { userAgent: "*", allow: withBasePath("/") || "/", disallow: [admin, `${admin}/`] },
    sitemap: publicOrigin() ? absoluteUrl("/sitemap.xml") : undefined,
  };
}
