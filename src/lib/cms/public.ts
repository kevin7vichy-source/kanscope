import { cache } from "react";
import { unstable_noStore as noStore } from "next/cache";
import { and, asc, eq } from "drizzle-orm";
import { centres, faqs, insights, pageCopies, prices, siteSettings } from "@/lib/db/schema";
import {
  staticPageCopies,
  staticPrices,
  staticPublicCentres,
  staticPublicFaqs,
  staticPublicInsights,
  staticPublicSettings,
} from "@/lib/cms/test-snapshot";
import type { Locale } from "@/lib/i18n";
import type {
  ContactFields,
  ContentSet,
  PageCopy,
  PageKey,
  PriceKey,
  PricingMode,
  PublicCentre,
  PublicFaq,
  PublicInsight,
  PublicPrice,
} from "@/lib/cms/types";
import { PRICE_KEYS } from "@/lib/cms/types";
import { hasValue } from "@/lib/site-config";

export type PublicSettings = {
  testMode: boolean;
  pricingMode: PricingMode;
  siteUrl: string;
  contact: ContactFields;
};

function isStaticPreview(): boolean {
  return process.env.KAN_STATIC === "1";
}

async function database() {
  const { db } = await import("@/lib/db");
  return db;
}

function emptyContact(): ContactFields {
  return {
    phone: "",
    email: "",
    whatsapp: "",
    address: { "zh-HK": "", sc: "", en: "" },
    hours: { "zh-HK": "", sc: "", en: "" },
  };
}

function settingsToPublic(row: typeof siteSettings.$inferSelect): PublicSettings {
  const testMode = row.testMode;
  const contact: ContactFields = testMode
    ? {
        phone: row.testPhone,
        email: row.testEmail,
        whatsapp: row.testWhatsapp,
        address: { "zh-HK": row.testAddressZhHk, sc: row.testAddressSc, en: row.testAddressEn },
        hours: { "zh-HK": row.testHoursZhHk, sc: row.testHoursSc, en: row.testHoursEn },
      }
    : {
        phone: row.officialPhone,
        email: row.officialEmail,
        whatsapp: row.officialWhatsapp,
        address: { "zh-HK": row.officialAddressZhHk, sc: row.officialAddressSc, en: row.officialAddressEn },
        hours: { "zh-HK": row.officialHoursZhHk, sc: row.officialHoursSc, en: row.officialHoursEn },
      };
  return {
    testMode,
    pricingMode: testMode ? "amounts" : row.officialPricingMode,
    siteUrl: row.siteUrl,
    contact,
  };
}

export const getPublicSettings = cache(async (): Promise<PublicSettings> => {
  if (isStaticPreview()) return staticPublicSettings();
  noStore();
  const db = await database();
  const [row] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);
  if (!row) {
    return { testMode: true, pricingMode: "amounts", siteUrl: "", contact: emptyContact() };
  }
  return settingsToPublic(row);
});

export async function getAdminSettings() {
  noStore();
  const db = await database();
  const [row] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);
  return row ?? null;
}

export const getPageCopies = cache(async (locale: Locale): Promise<Map<string, PageCopy>> => {
  if (isStaticPreview()) return staticPageCopies(locale);
  noStore();
  const db = await database();
  const settings = await getPublicSettings();
  const set: ContentSet = settings.testMode ? "test" : "official";
  const rows = await db
    .select()
    .from(pageCopies)
    .where(and(eq(pageCopies.contentSet, set), eq(pageCopies.locale, locale)));
  const map = new Map<string, PageCopy>();
  for (const row of rows) {
    map.set(row.pageKey, { pageKey: row.pageKey, title: row.title, lead: row.lead });
  }
  return map;
});

export async function getPageCopy(locale: Locale, key: PageKey): Promise<PageCopy | undefined> {
  const map = await getPageCopies(locale);
  return map.get(key);
}

export const getPublicPrices = cache(async (): Promise<Map<PriceKey, PublicPrice>> => {
  if (isStaticPreview()) return staticPrices();
  noStore();
  const db = await database();
  const settings = await getPublicSettings();
  if (!settings.testMode && settings.pricingMode === "enquiry") {
    return new Map();
  }
  const set: ContentSet = settings.testMode ? "test" : "official";
  const rows = await db.select().from(prices).where(eq(prices.contentSet, set));
  const map = new Map<PriceKey, PublicPrice>();
  for (const row of rows) {
    if (!PRICE_KEYS.includes(row.key as PriceKey)) continue;
    if (!row.amount.trim()) continue;
    map.set(row.key as PriceKey, {
      key: row.key as PriceKey,
      amount: row.amount,
      unit: { "zh-HK": row.unitZhHk, sc: row.unitSc, en: row.unitEn },
      isSample: settings.testMode,
    });
  }
  return map;
});

function mapCentre(row: typeof centres.$inferSelect): PublicCentre {
  return {
    id: row.id,
    slug: row.slug,
    contentSet: row.contentSet,
    published: row.published,
    name: { "zh-HK": row.nameZhHk, sc: row.nameSc, en: row.nameEn },
    area: { "zh-HK": row.areaZhHk, sc: row.areaSc, en: row.areaEn },
    address: { "zh-HK": row.addressZhHk, sc: row.addressSc, en: row.addressEn },
    summary: { "zh-HK": row.summaryZhHk, sc: row.summarySc, en: row.summaryEn },
    offers: row.offers ?? [],
    rooms: row.rooms ?? [],
    images: row.images ?? [],
  };
}

export const getPublishedCentres = cache(async (): Promise<PublicCentre[]> => {
  if (isStaticPreview()) return staticPublicCentres();
  noStore();
  const db = await database();
  const settings = await getPublicSettings();
  const set: ContentSet = settings.testMode ? "test" : "official";
  const rows = await db
    .select()
    .from(centres)
    .where(and(eq(centres.contentSet, set), eq(centres.published, true)))
    .orderBy(asc(centres.sort), asc(centres.id));
  return rows.map(mapCentre);
});

export async function getPublishedCentre(slug: string): Promise<PublicCentre | undefined> {
  const list = await getPublishedCentres();
  return list.find((item) => item.slug === slug);
}

function mapFaq(row: typeof faqs.$inferSelect): PublicFaq {
  return {
    id: row.id,
    topic: row.topic,
    contentSet: row.contentSet,
    published: row.published,
    sort: row.sort,
    q: { "zh-HK": row.qZhHk, sc: row.qSc, en: row.qEn },
    a: { "zh-HK": row.aZhHk, sc: row.aSc, en: row.aEn },
  };
}

export const getPublishedFaqs = cache(async (): Promise<PublicFaq[]> => {
  if (isStaticPreview()) return staticPublicFaqs();
  noStore();
  const db = await database();
  const settings = await getPublicSettings();
  const set: ContentSet = settings.testMode ? "test" : "official";
  const rows = await db
    .select()
    .from(faqs)
    .where(and(eq(faqs.contentSet, set), eq(faqs.published, true)))
    .orderBy(asc(faqs.sort), asc(faqs.id));
  return rows.map(mapFaq);
});

export async function getPublishedFaqsByTopics(topics: string[]): Promise<PublicFaq[]> {
  const all = await getPublishedFaqs();
  const allow = new Set(topics);
  return all.filter((item) => allow.has(item.topic));
}

function mapInsight(row: typeof insights.$inferSelect): PublicInsight {
  return {
    id: row.id,
    slug: row.slug,
    contentSet: row.contentSet,
    published: row.published,
    date: row.publishedOn ?? "",
    title: { "zh-HK": row.titleZhHk, sc: row.titleSc, en: row.titleEn },
    summary: { "zh-HK": row.summaryZhHk, sc: row.summarySc, en: row.summaryEn },
    body: row.body ?? [],
    image: row.image,
  };
}

export const getPublishedInsights = cache(async (): Promise<PublicInsight[]> => {
  if (isStaticPreview()) return staticPublicInsights();
  noStore();
  const db = await database();
  const settings = await getPublicSettings();
  const set: ContentSet = settings.testMode ? "test" : "official";
  const rows = await db
    .select()
    .from(insights)
    .where(and(eq(insights.contentSet, set), eq(insights.published, true)))
    .orderBy(asc(insights.sort), asc(insights.id));
  return rows.map(mapInsight);
});

export async function getPublishedInsight(slug: string): Promise<PublicInsight | undefined> {
  const list = await getPublishedInsights();
  return list.find((item) => item.slug === slug);
}

export function whatsappHref(whatsapp: string): string | undefined {
  if (!hasValue(whatsapp)) return undefined;
  const digits = whatsapp.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : undefined;
}
