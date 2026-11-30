import { getDictionary, type Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { loc, tCopy } from "@/lib/test-copy";
import { getPageCopies, getPublicSettings } from "@/lib/cms/public";
import type { PageCopy } from "@/lib/cms/types";

const OFFICIAL_FALLBACK: Record<string, Record<Locale, { title: string; lead: string }>> = {
  locations: {
    "zh-HK": { title: "辦公中心", lead: "" },
    sc: { title: "办公中心", lead: "" },
    en: { title: "Centres", lead: "" },
  },
  faq: {
    "zh-HK": { title: "常見問題", lead: "" },
    sc: { title: "常见问题", lead: "" },
    en: { title: "Questions", lead: "" },
  },
  insights: {
    "zh-HK": { title: "指南", lead: "" },
    sc: { title: "指南", lead: "" },
    en: { title: "Guides", lead: "" },
  },
};

function applyCopy(
  dict: Dictionary,
  copies: Map<string, PageCopy>,
) {
  const take = (key: string) => copies.get(key);

  const home = take("home");
  if (home?.title.trim()) {
    const [line1, ...rest] = home.title.split("\n");
    dict.home.titleLine1 = line1;
    dict.home.titleLine2 = rest.join("\n");
  }
  if (home?.lead.trim()) {
    dict.home.leadBefore = home.lead;
    dict.home.leadHighlight1 = "";
    dict.home.leadMid = "";
    dict.home.leadHighlight2 = "";
  }

  const mapPage = (
    key: string,
    target: { title: string; intro: string },
  ) => {
    const copy = take(key);
    if (copy?.title.trim()) target.title = copy.title;
    if (copy?.lead.trim()) target.intro = copy.lead;
  };

  mapPage("services", dict.servicesPage);
  mapPage("company-formation", dict.formationPage);
  mapPage("company-secretary", dict.secretaryPage);
  mapPage("pricing", dict.pricingPage);
  mapPage("workspaces", dict.workspacesPage);
  mapPage("virtual-office", dict.virtualPage);
  mapPage("coworking", dict.coworkPage);
  mapPage("serviced-office", dict.servicedPage);
  mapPage("about", dict.aboutPage);
  mapPage("contact", dict.contactPage);
  mapPage("visit", dict.visitPage);

  const privacy = take("privacy");
  if (privacy?.title.trim()) dict.legalPage.privacyTitle = privacy.title;
  if (privacy?.lead.trim()) dict.legalPage.privacyBody = privacy.lead;
  const terms = take("terms");
  if (terms?.title.trim()) dict.legalPage.termsTitle = terms.title;
  if (terms?.lead.trim()) dict.legalPage.termsBody = terms.lead;
}

export async function getPublicDictionary(locale: Locale): Promise<Dictionary> {
  const dict = structuredClone(getDictionary(locale));
  const copies = await getPageCopies(locale);
  applyCopy(dict, copies);
  return dict;
}

export async function getHero(locale: Locale, key: "locations" | "faq" | "insights"): Promise<{
  title: string;
  lead: string;
}> {
  const settings = await getPublicSettings();
  const copies = await getPageCopies(locale);
  const copy = copies.get(key);
  const title = copy?.title.trim() ?? "";
  const lead = copy?.lead.trim() ?? "";
  if (title) return { title, lead };
  if (!settings.testMode) {
    return OFFICIAL_FALLBACK[key][locale];
  }
  if (key === "locations") return { title: loc(tCopy.centresTitle, locale), lead: lead || loc(tCopy.centresIntro, locale) };
  if (key === "faq") return { title: loc(tCopy.faqTitle, locale), lead: lead || loc(tCopy.faqIntro, locale) };
  return { title: loc(tCopy.insightsTitle, locale), lead: lead || loc(tCopy.insightsIntro, locale) };
}
