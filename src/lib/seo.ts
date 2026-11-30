import type { Metadata } from "next";
import type { Dictionary } from "@/lib/dictionaries";
import { withBasePath } from "@/lib/base-path";
import { type Locale, htmlLang, localizeHref, ogLocale, routes, type RouteKey } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export function publicOrigin(): string {
  return siteConfig.siteUrl.replace(/\/$/, "") || (process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "").replace(/\/$/, "");
}

export type ContentKey = Exclude<RouteKey, "locations" | "insights" | "faq"> | "notFound";

const metaKey: Record<ContentKey, keyof Dictionary["meta"]> = {
  home: "home",
  services: "services",
  companyFormation: "companyFormation",
  companySecretary: "companySecretary",
  pricing: "pricing",
  workspaces: "workspaces",
  virtualOffice: "virtualOffice",
  coworking: "coworking",
  servicedOffice: "servicedOffice",
  about: "about",
  contact: "contact",
  visit: "visit",
  privacy: "privacy",
  terms: "terms",
  notFound: "notFound",
};

export function routePath(key: ContentKey): string {
  if (key === "notFound") return "/";
  return routes[key];
}

export function absoluteUrl(pathname: string): string {
  const path = withBasePath(pathname.startsWith("/") ? pathname : `/${pathname}`);
  const origin = publicOrigin();
  if (!origin) return path;
  return `${origin}${path}`;
}

export function languageAlternates(path: string) {
  return {
    "zh-HK": absoluteUrl(localizeHref("zh-HK", path)),
    "zh-CN": absoluteUrl(localizeHref("sc", path)),
    en: absoluteUrl(localizeHref("en", path)),
    "x-default": absoluteUrl(localizeHref("zh-HK", path)),
  };
}

export function buildMetadata(
  locale: Locale,
  dict: Dictionary,
  key: ContentKey,
): Metadata {
  const entry = dict.meta[metaKey[key]] as { title: string; description: string };
  const path = routePath(key);
  const canonical = absoluteUrl(localizeHref(locale, path));
  const isHome = key === "home";

  return {
    title: isHome ? { absolute: entry.title } : entry.title,
    description: entry.description,
    alternates: {
      canonical,
      languages: languageAlternates(path),
    },
    openGraph: {
      title: entry.title,
      description: entry.description,
      locale: ogLocale(locale),
      type: "website",
      url: canonical,
    },
    robots: key === "notFound" ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export function organizationJsonLd() {
  const origin = publicOrigin();
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalNameEn,
    alternateName: [
      siteConfig.brand,
      siteConfig.legalNameZhHant,
      siteConfig.legalNameZhHans,
    ],
    identifier: {
      "@type": "PropertyValue",
      name: "TCSP Licence",
      value: siteConfig.licenseNumber,
    },
  };
  if (origin) {
    data.url = origin;
    data.logo = `${origin}${withBasePath("/brand/KanScope-logo.png")}`;
  }
  // Intentionally omit address, telephone and email until confirmed.
  return data;
}

export { htmlLang };
