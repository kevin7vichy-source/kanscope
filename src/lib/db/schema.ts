import { boolean, date, index, integer, jsonb, pgTable, serial, text, timestamp, unique, varchar } from "drizzle-orm/pg-core";

export const admins = pgTable("admins", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
});

export const sessions = pgTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    adminId: integer("admin_id")
      .notNull()
      .references(() => admins.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("sessions_expires_at_idx").on(table.expiresAt)],
);

export const submissions = pgTable(
  "submissions",
  {
    id: serial("id").primaryKey(),
    type: text("type").notNull().$type<"lead" | "visit">(),
    locale: text("locale").notNull(),
    sourcePage: text("source_page").notNull().default(""),
    services: text("services").array().notNull().default([]),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull(),
    interest: text("interest").notNull().default(""),
    message: text("message").notNull().default(""),
    visitDate: date("visit_date"),
    timeSlot: text("time_slot").notNull().default(""),
    status: text("status").notNull().default("new").$type<"new" | "processed">(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("submissions_created_at_idx").on(table.createdAt)],
);

export const siteSettings = pgTable("site_settings", {
  id: integer("id").primaryKey(),
  testMode: boolean("test_mode").notNull().default(true),
  officialPricingMode: text("official_pricing_mode")
    .notNull()
    .default("unset")
    .$type<"unset" | "amounts" | "enquiry">(),
  siteUrl: text("site_url").notNull().default(""),
  testPhone: text("test_phone").notNull().default(""),
  testEmail: text("test_email").notNull().default(""),
  testWhatsapp: text("test_whatsapp").notNull().default(""),
  testAddressZhHk: text("test_address_zh_hk").notNull().default(""),
  testAddressSc: text("test_address_sc").notNull().default(""),
  testAddressEn: text("test_address_en").notNull().default(""),
  testHoursZhHk: text("test_hours_zh_hk").notNull().default(""),
  testHoursSc: text("test_hours_sc").notNull().default(""),
  testHoursEn: text("test_hours_en").notNull().default(""),
  officialPhone: text("official_phone").notNull().default(""),
  officialEmail: text("official_email").notNull().default(""),
  officialWhatsapp: text("official_whatsapp").notNull().default(""),
  officialAddressZhHk: text("official_address_zh_hk").notNull().default(""),
  officialAddressSc: text("official_address_sc").notNull().default(""),
  officialAddressEn: text("official_address_en").notNull().default(""),
  officialHoursZhHk: text("official_hours_zh_hk").notNull().default(""),
  officialHoursSc: text("official_hours_sc").notNull().default(""),
  officialHoursEn: text("official_hours_en").notNull().default(""),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const prices = pgTable(
  "prices",
  {
    id: serial("id").primaryKey(),
    key: text("key").notNull(),
    contentSet: text("content_set").notNull().$type<"test" | "official">(),
    amount: text("amount").notNull().default(""),
    unitZhHk: text("unit_zh_hk").notNull().default(""),
    unitSc: text("unit_sc").notNull().default(""),
    unitEn: text("unit_en").notNull().default(""),
  },
  (table) => [unique().on(table.key, table.contentSet)],
);

export const pageCopies = pgTable(
  "page_copies",
  {
    id: serial("id").primaryKey(),
    pageKey: text("page_key").notNull(),
    contentSet: text("content_set").notNull().$type<"test" | "official">(),
    locale: text("locale").notNull().$type<"zh-HK" | "sc" | "en">(),
    title: text("title").notNull().default(""),
    lead: text("lead").notNull().default(""),
  },
  (table) => [unique().on(table.pageKey, table.contentSet, table.locale)],
);

export const centres = pgTable(
  "centres",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull(),
    contentSet: text("content_set").notNull().$type<"test" | "official">(),
    published: boolean("published").notNull().default(true),
    sort: integer("sort").notNull().default(0),
    nameZhHk: text("name_zh_hk").notNull().default(""),
    nameSc: text("name_sc").notNull().default(""),
    nameEn: text("name_en").notNull().default(""),
    areaZhHk: text("area_zh_hk").notNull().default(""),
    areaSc: text("area_sc").notNull().default(""),
    areaEn: text("area_en").notNull().default(""),
    addressZhHk: text("address_zh_hk").notNull().default(""),
    addressSc: text("address_sc").notNull().default(""),
    addressEn: text("address_en").notNull().default(""),
    summaryZhHk: text("summary_zh_hk").notNull().default(""),
    summarySc: text("summary_sc").notNull().default(""),
    summaryEn: text("summary_en").notNull().default(""),
    offers: jsonb("offers").$type<{ "zh-HK": string; sc: string; en: string }[]>().notNull().default([]),
    rooms: jsonb("rooms")
      .$type<
        {
          name: { "zh-HK": string; sc: string; en: string };
          detail: { "zh-HK": string; sc: string; en: string };
          image: string;
        }[]
      >()
      .notNull()
      .default([]),
    images: jsonb("images").$type<string[]>().notNull().default([]),
  },
  (table) => [unique().on(table.slug, table.contentSet)],
);

export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  topic: text("topic").notNull(),
  contentSet: text("content_set").notNull().$type<"test" | "official">(),
  published: boolean("published").notNull().default(true),
  sort: integer("sort").notNull().default(0),
  qZhHk: text("q_zh_hk").notNull().default(""),
  qSc: text("q_sc").notNull().default(""),
  qEn: text("q_en").notNull().default(""),
  aZhHk: text("a_zh_hk").notNull().default(""),
  aSc: text("a_sc").notNull().default(""),
  aEn: text("a_en").notNull().default(""),
});

export const insights = pgTable(
  "insights",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull(),
    contentSet: text("content_set").notNull().$type<"test" | "official">(),
    published: boolean("published").notNull().default(true),
    sort: integer("sort").notNull().default(0),
    publishedOn: date("published_on"),
    titleZhHk: text("title_zh_hk").notNull().default(""),
    titleSc: text("title_sc").notNull().default(""),
    titleEn: text("title_en").notNull().default(""),
    summaryZhHk: text("summary_zh_hk").notNull().default(""),
    summarySc: text("summary_sc").notNull().default(""),
    summaryEn: text("summary_en").notNull().default(""),
    body: jsonb("body").$type<{ "zh-HK": string; sc: string; en: string }[]>().notNull().default([]),
    image: text("image").notNull().default(""),
  },
  (table) => [unique().on(table.slug, table.contentSet)],
);

export const media = pgTable("media", {
  id: serial("id").primaryKey(),
  filename: text("filename").notNull(),
  originalName: text("original_name").notNull(),
  mime: varchar("mime", { length: 128 }).notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  alt: text("alt").notNull().default(""),
  caption: text("caption").notNull().default(""),
  purpose: text("purpose").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  username: text("username").notNull(),
  action: text("action").notNull(),
  target: text("target").notNull().default(""),
  detail: text("detail").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
