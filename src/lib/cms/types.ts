import type { Locale } from "@/lib/i18n";

export type ContentSet = "test" | "official";
export type PricingMode = "unset" | "amounts" | "enquiry";

export type LString = Record<Locale, string>;

export const PAGE_KEYS = [
  "home",
  "services",
  "company-formation",
  "company-secretary",
  "pricing",
  "workspaces",
  "virtual-office",
  "coworking",
  "serviced-office",
  "about",
  "contact",
  "visit",
  "locations",
  "faq",
  "insights",
  "privacy",
  "terms",
] as const;

export type PageKey = (typeof PAGE_KEYS)[number];

export const PRICE_KEYS = [
  "formation",
  "secretary",
  "bundled",
  "virtual",
  "cowork",
  "serviced",
  "meeting",
] as const;

export type PriceKey = (typeof PRICE_KEYS)[number];

export const FAQ_TOPICS = [
  "general",
  "services",
  "formation",
  "secretary",
  "pricing",
  "workspaces",
  "visit",
] as const;

export type FaqTopic = (typeof FAQ_TOPICS)[number];

export type ContactFields = {
  phone: string;
  email: string;
  whatsapp: string;
  address: LString;
  hours: LString;
};

export type Readiness = {
  ready: boolean;
  officialContactsComplete: boolean;
  officialPricingReady: boolean;
  testCentresCleared: boolean;
  missing: string[];
};

export type PageCopy = {
  pageKey: string;
  title: string;
  lead: string;
};

export type PublicPrice = {
  key: PriceKey;
  amount: string;
  unit: LString;
  isSample: boolean;
};

export type PublicCentre = {
  id: number;
  slug: string;
  contentSet: ContentSet;
  published: boolean;
  name: LString;
  area: LString;
  address: LString;
  summary: LString;
  offers: LString[];
  rooms: { name: LString; detail: LString; image: string }[];
  images: string[];
};

export type PublicFaq = {
  id: number;
  topic: string;
  contentSet: ContentSet;
  published: boolean;
  sort: number;
  q: LString;
  a: LString;
};

export type PublicInsight = {
  id: number;
  slug: string;
  contentSet: ContentSet;
  published: boolean;
  date: string;
  title: LString;
  summary: LString;
  body: LString[];
  image: string;
};
