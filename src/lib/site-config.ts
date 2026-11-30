/**
 * Central site configuration.
 *
 * Seed defaults for the test content set. Runtime contact fields, prices and
 * the test/official toggle are read from PostgreSQL after pnpm db:up.
 * Do not invent official contacts or a licence business address.
 * Empty WhatsApp must not be rendered as a wa.me link.
 */
export const siteConfig = {
  brand: "KanScope",
  legalNameEn: "Kanscope (Hong Kong) Limited",
  legalNameZhHant: "看視界香港有限公司",
  legalNameZhHans: "看视界香港有限公司",
  alsoNameEn: "Kanscope Development Limited",
  alsoNameZhHant: "看視界發展有限公司",
  alsoNameZhHans: "看视界发展有限公司",
  licenseNumber: "TC010670",
  copyrightYear: 2026,
  /**
   * Public site origin for canonical URLs, e.g. "https://example.com".
   * Leave empty until the domain is decided — metadata then uses relative paths.
   */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, ""),
  /** When true, the UI must label contacts, prices and inventory as test/demo data. */
  isTestData: true,
  contact: {
    phone: "0000 0000",
    email: "demo@kanscope.test",
    /** WhatsApp number digits only, no URL. Left empty in this test fixture. */
    whatsapp: "" as string,
    address: {
      "zh-HK": "香港（示例區域）示範道 1 號 測試大廈 00 樓（測試地址，並非實際營業地址）",
      sc: "香港（示例区域）示范道 1 号 测试大厦 00 楼（测试地址，并非实际营业地址）",
      en: "Test Building, Floor 00, 1 Demonstration Road, Hong Kong (sample area). This is a test address, not a place of business.",
    },
    hours: {
      "zh-HK": "星期一至星期五 09:00–18:00（測試時段，示例）",
      sc: "星期一至星期五 09:00–18:00（测试时段，示例）",
      en: "Monday to Friday, 09:00–18:00 (sample test hours).",
    },
  },
} as const;

export type SiteContact = typeof siteConfig.contact;

export function hasValue(value: string | undefined | null): value is string {
  return typeof value === "string" && value.trim().length > 0;
}
