import { getDictionary } from "@/lib/dictionaries";
import { type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { faqs, insights, locations, tCopy, testPrices } from "@/lib/test-copy";
import {
  PAGE_KEYS,
  PRICE_KEYS,
  type PageCopy,
  type PageKey,
  type PriceKey,
  type PublicCentre,
  type PublicFaq,
  type PublicInsight,
  type PublicPrice,
} from "@/lib/cms/types";

/**
 * Test-set content derived from the same sources as db/seed.ts.
 * The static GitHub Pages build reads this instead of PostgreSQL.
 * Official contact and price fields stay empty.
 */

function homeTitle(locale: Locale): string {
  const d = getDictionary(locale).home;
  return `${d.titleLine1}\n${d.titleLine2}`;
}

function joinLeadParts(...parts: string[]): string {
  return parts.reduce((acc, part) => {
    if (!part) return acc;
    if (!acc) return part;
    const needsSpace = /[A-Za-z0-9.]$/.test(acc) && /^[A-Za-z]/.test(part);
    return acc + (needsSpace ? " " : "") + part;
  }, "");
}

function homeLead(locale: Locale): string {
  const d = getDictionary(locale).home;
  return joinLeadParts(d.leadBefore, d.leadHighlight1, d.leadMid, d.leadHighlight2);
}

export function testPageCopy(locale: Locale, key: PageKey): { title: string; lead: string } {
  const d = getDictionary(locale);
  const pair = (title: string, lead: string) => ({ title, lead });
  switch (key) {
    case "home":
      return pair(homeTitle(locale), homeLead(locale));
    case "services":
      return pair(d.servicesPage.title, d.servicesPage.intro);
    case "company-formation":
      return pair(d.formationPage.title, d.formationPage.intro);
    case "company-secretary":
      return pair(d.secretaryPage.title, d.secretaryPage.intro);
    case "pricing":
      return pair(d.pricingPage.title, d.pricingPage.intro);
    case "workspaces":
      return pair(d.workspacesPage.title, d.workspacesPage.intro);
    case "virtual-office":
      return pair(d.virtualPage.title, d.virtualPage.intro);
    case "coworking":
      return pair(d.coworkPage.title, d.coworkPage.intro);
    case "serviced-office":
      return pair(d.servicedPage.title, d.servicedPage.intro);
    case "about":
      return pair(d.aboutPage.title, d.aboutPage.intro);
    case "contact":
      return pair(d.contactPage.title, d.contactPage.intro);
    case "visit":
      return pair(d.visitPage.title, d.visitPage.intro);
    case "locations":
      return pair(tCopy.centresTitle[locale], tCopy.centresIntro[locale]);
    case "faq":
      return pair(tCopy.faqTitle[locale], tCopy.faqIntro[locale]);
    case "insights":
      return pair(tCopy.insightsTitle[locale], tCopy.insightsIntro[locale]);
    case "privacy":
      return pair(d.legalPage.privacyTitle, d.legalPage.privacyBody);
    case "terms":
      return pair(d.legalPage.termsTitle, d.legalPage.termsBody);
  }
}

export function staticPublicSettings() {
  const contact = siteConfig.contact;
  return {
    testMode: true,
    pricingMode: "amounts" as const,
    siteUrl: siteConfig.siteUrl,
    contact: {
      phone: contact.phone,
      email: contact.email,
      whatsapp: contact.whatsapp,
      address: {
        "zh-HK": contact.address["zh-HK"],
        sc: contact.address.sc,
        en: contact.address.en,
      },
      hours: {
        "zh-HK": contact.hours["zh-HK"],
        sc: contact.hours.sc,
        en: contact.hours.en,
      },
    },
  };
}

export function staticPageCopies(locale: Locale): Map<string, PageCopy> {
  const map = new Map<string, PageCopy>();
  for (const key of PAGE_KEYS) {
    const copy = testPageCopy(locale, key);
    map.set(key, { pageKey: key, title: copy.title, lead: copy.lead });
  }
  return map;
}

export function staticPrices(): Map<PriceKey, PublicPrice> {
  const map = new Map<PriceKey, PublicPrice>();
  for (const key of PRICE_KEYS) {
    const price = testPrices[key];
    if (!price.amount.trim()) continue;
    map.set(key, {
      key,
      amount: price.amount,
      unit: price.unit,
      isSample: true,
    });
  }
  return map;
}

export function staticPublicCentres(): PublicCentre[] {
  return locations.map((centre, index) => ({
    id: index + 1,
    slug: centre.slug,
    contentSet: "test" as const,
    published: true,
    name: centre.name,
    area: centre.area,
    address: centre.address,
    summary: centre.summary,
    offers: centre.offers,
    rooms: centre.rooms,
    images: centre.images,
  }));
}

export function staticPublicFaqs(): PublicFaq[] {
  const rows: PublicFaq[] = [];
  let sort = 0;
  let id = 1;
  for (const [topic, items] of Object.entries(faqs)) {
    for (const item of items) {
      rows.push({
        id,
        topic,
        contentSet: "test",
        published: true,
        sort,
        q: item.q,
        a: item.a,
      });
      id += 1;
      sort += 1;
    }
  }
  return rows;
}

export function staticPublicInsights(): PublicInsight[] {
  return insights.map((article, index) => ({
    id: index + 1,
    slug: article.slug,
    contentSet: "test" as const,
    published: true,
    date: article.date,
    title: article.title,
    summary: article.summary,
    body: article.body,
    image: article.image,
  }));
}
