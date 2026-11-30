import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { faqs, insights, locations, testPrices, tCopy } from "@/lib/test-copy";
import {
  PAGE_KEYS,
  PRICE_KEYS,
  type ContactFields,
  type PageCopy,
  type PageKey,
  type PricingMode,
  type PublicCentre,
  type PublicFaq,
  type PublicInsight,
  type PublicPrice,
} from "@/lib/cms/types";

type FixtureSettings = {
  testMode: boolean;
  pricingMode: PricingMode;
  siteUrl: string;
  contact: ContactFields;
};

function homeTitle(locale: Locale): string {
  const home = getDictionary(locale).home;
  return `${home.titleLine1}\n${home.titleLine2}`;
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
  const home = getDictionary(locale).home;
  return joinLeadParts(home.leadBefore, home.leadHighlight1, home.leadMid, home.leadHighlight2);
}

/** Same test-set copy the database seed writes, without opening PostgreSQL. */
export function fixturePageCopy(locale: Locale, key: PageKey): { title: string; lead: string } {
  const dict = getDictionary(locale);
  const pair = (title: string, lead: string) => ({ title, lead });
  switch (key) {
    case "home":
      return pair(homeTitle(locale), homeLead(locale));
    case "services":
      return pair(dict.servicesPage.title, dict.servicesPage.intro);
    case "company-formation":
      return pair(dict.formationPage.title, dict.formationPage.intro);
    case "company-secretary":
      return pair(dict.secretaryPage.title, dict.secretaryPage.intro);
    case "pricing":
      return pair(dict.pricingPage.title, dict.pricingPage.intro);
    case "workspaces":
      return pair(dict.workspacesPage.title, dict.workspacesPage.intro);
    case "virtual-office":
      return pair(dict.virtualPage.title, dict.virtualPage.intro);
    case "coworking":
      return pair(dict.coworkPage.title, dict.coworkPage.intro);
    case "serviced-office":
      return pair(dict.servicedPage.title, dict.servicedPage.intro);
    case "about":
      return pair(dict.aboutPage.title, dict.aboutPage.intro);
    case "contact":
      return pair(dict.contactPage.title, dict.contactPage.intro);
    case "visit":
      return pair(dict.visitPage.title, dict.visitPage.intro);
    case "locations":
      return pair(tCopy.centresTitle[locale], tCopy.centresIntro[locale]);
    case "faq":
      return pair(tCopy.faqTitle[locale], tCopy.faqIntro[locale]);
    case "insights":
      return pair(tCopy.insightsTitle[locale], tCopy.insightsIntro[locale]);
    case "privacy":
      return pair(dict.legalPage.privacyTitle, dict.legalPage.privacyBody);
    case "terms":
      return pair(dict.legalPage.termsTitle, dict.legalPage.termsBody);
  }
}

export function getFixtureSettings(): FixtureSettings {
  const contact = siteConfig.contact;
  return {
    testMode: true,
    pricingMode: "amounts",
    siteUrl: siteConfig.siteUrl,
    contact: {
      phone: contact.phone,
      email: contact.email,
      whatsapp: contact.whatsapp,
      address: { ...contact.address },
      hours: { ...contact.hours },
    },
  };
}

export function getFixturePageCopies(locale: Locale): Map<string, PageCopy> {
  const map = new Map<string, PageCopy>();
  for (const key of PAGE_KEYS) {
    const copy = fixturePageCopy(locale, key);
    map.set(key, { pageKey: key, title: copy.title, lead: copy.lead });
  }
  return map;
}

export function getFixturePrices(): Map<(typeof PRICE_KEYS)[number], PublicPrice> {
  const map = new Map<(typeof PRICE_KEYS)[number], PublicPrice>();
  for (const key of PRICE_KEYS) {
    const price = testPrices[key];
    map.set(key, {
      key,
      amount: price.amount,
      unit: price.unit,
      isSample: true,
    });
  }
  return map;
}

export function getFixtureCentres(): PublicCentre[] {
  return locations.map((centre, index) => ({
    id: index + 1,
    slug: centre.slug,
    contentSet: "test",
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

export function getFixtureFaqs(): PublicFaq[] {
  const list: PublicFaq[] = [];
  let id = 1;
  let sort = 0;
  for (const [topic, items] of Object.entries(faqs)) {
    for (const item of items) {
      list.push({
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
  return list;
}

export function getFixtureInsights(): PublicInsight[] {
  return insights.map((article, index) => ({
    id: index + 1,
    slug: article.slug,
    contentSet: "test",
    published: true,
    date: article.date,
    title: article.title,
    summary: article.summary,
    body: article.body,
    image: article.image,
  }));
}
