import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { centres, prices, siteSettings } from "@/lib/db/schema";
import { PRICE_KEYS, type PricingMode, type Readiness } from "@/lib/cms/types";

function filled(value: string | null | undefined): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

export function officialContactsComplete(row: {
  officialPhone: string;
  officialEmail: string;
  officialAddressZhHk: string;
  officialAddressSc: string;
  officialAddressEn: string;
  officialHoursZhHk: string;
  officialHoursSc: string;
  officialHoursEn: string;
}): boolean {
  return (
    filled(row.officialPhone) &&
    filled(row.officialEmail) &&
    filled(row.officialAddressZhHk) &&
    filled(row.officialAddressSc) &&
    filled(row.officialAddressEn) &&
    filled(row.officialHoursZhHk) &&
    filled(row.officialHoursSc) &&
    filled(row.officialHoursEn)
  );
}

export async function getReadiness(): Promise<Readiness> {
  const [settings] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);
  const officialRows = await db.select().from(prices).where(eq(prices.contentSet, "official"));
  const publishedTestCentres = await db
    .select({ id: centres.id })
    .from(centres)
    .where(and(eq(centres.contentSet, "test"), eq(centres.published, true)));

  const contactsOk = settings ? officialContactsComplete(settings) : false;
  const mode: PricingMode = settings?.officialPricingMode ?? "unset";
  const byKey = new Map(officialRows.map((row) => [row.key, row]));
  const amountsOk =
    mode === "amounts" &&
    PRICE_KEYS.every((key) => filled(byKey.get(key)?.amount ?? ""));
  const pricingOk = mode === "enquiry" || amountsOk;
  const centresOk = publishedTestCentres.length === 0;

  const missing: string[] = [];
  if (!contactsOk) missing.push("正式联系方式未备齐（电话、电邮、三语地址与办公时间；WhatsApp 可留空）");
  if (!pricingOk) missing.push("正式价目未备齐（填写正式金额，或改为全站询价）");
  if (!centresOk) missing.push("仍有已发布的测试中心，需下架或改为正式中心后再关闭测试标记");

  return {
    ready: contactsOk && pricingOk && centresOk,
    officialContactsComplete: contactsOk,
    officialPricingReady: pricingOk,
    testCentresCleared: centresOk,
    missing,
  };
}
