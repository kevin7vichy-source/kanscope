import type { Metadata } from "next";
import type { Dictionary } from "@/lib/dictionaries";
import { type Locale, htmlLang, localizeHref, ogLocale, routes, type RouteKey } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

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
  const origin = siteConfig.siteUrl.replace(/\/$/, "");
  if (!origin) return pathname;
  return `${origin}${pathname}`;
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
  const origin = siteConfig.siteUrl.replace(/\/$/, "");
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
    data.logo = `${origin}/brand/KanScope-logo.png`;
  }
  // Intentionally omit address, telephone and email until confirmed.
  return data;
}

export { htmlLang };
