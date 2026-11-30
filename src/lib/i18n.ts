export const locales = ["zh-HK", "sc", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh-HK";
export const prefixedLocales = ["sc", "en"] as const;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function htmlLang(locale: Locale): string {
  if (locale === "zh-HK") return "zh-HK";
  if (locale === "sc") return "zh-CN";
  return "en";
}

export function ogLocale(locale: Locale): string {
  if (locale === "zh-HK") return "zh_HK";
  if (locale === "sc") return "zh_CN";
  return "en_US";
}

/** Path without a locale prefix, always starting with / */
export function stripLocalePrefix(pathname: string): string {
  let path = pathname || "/";
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1) || "/";
  for (const prefix of ["/sc", "/en", "/zh-HK"]) {
    if (path === prefix) return "/";
    if (path.startsWith(`${prefix}/`)) {
      path = path.slice(prefix.length);
      break;
    }
  }
  return path.startsWith("/") ? path : `/${path}`;
}

export function localizeHref(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "zh-HK") return normalized;
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export const routes = {
  home: "/",
  services: "/services",
  companyFormation: "/company-formation",
  companySecretary: "/company-secretary",
  pricing: "/pricing",
  workspaces: "/workspaces",
  virtualOffice: "/virtual-office",
  coworking: "/coworking",
  servicedOffice: "/serviced-office",
  about: "/about",
  contact: "/contact",
  visit: "/visit",
  privacy: "/privacy",
  terms: "/terms",
  locations: "/locations",
  insights: "/insights",
  faq: "/faq",
} as const;

export type RouteKey = keyof typeof routes;

export const serviceValues = [
  "formation",
  "secretary",
  "virtual",
  "cowork",
  "serviced",
  "visit",
] as const;
export type ServiceValue = (typeof serviceValues)[number];

export const planValues = ["formation", "secretary", "bundled"] as const;
export type PlanValue = (typeof planValues)[number];

export const timeSlotValues = ["morning", "afternoon", "evening"] as const;
export type TimeSlotValue = (typeof timeSlotValues)[number];
