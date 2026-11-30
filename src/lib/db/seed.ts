import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { testPageCopy } from "@/lib/cms/test-snapshot";
import { PAGE_KEYS, PRICE_KEYS } from "@/lib/cms/types";
import { getDatabaseUrl } from "@/lib/db";
import { locales } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { faqs, insights, locations, testPrices } from "@/lib/test-copy";
import postgres from "postgres";

function loadEnvLocal() {
  const path = resolve(process.cwd(), ".env.local");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq);
    let value = trimmed.slice(eq + 1);
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}
loadEnvLocal();

export async function seed(url = getDatabaseUrl()) {
  const sql = postgres(url, { max: 1, onnotice: () => undefined });
  try {
    const contact = siteConfig.contact;
    await sql`
      INSERT INTO site_settings (
        id, test_mode, official_pricing_mode, site_url,
        test_phone, test_email, test_whatsapp,
        test_address_zh_hk, test_address_sc, test_address_en,
        test_hours_zh_hk, test_hours_sc, test_hours_en,
        official_phone, official_email, official_whatsapp,
        official_address_zh_hk, official_address_sc, official_address_en,
        official_hours_zh_hk, official_hours_sc, official_hours_en
      ) VALUES (
        1, true, 'unset', ${siteConfig.siteUrl},
        ${contact.phone}, ${contact.email}, ${contact.whatsapp},
        ${contact.address["zh-HK"]}, ${contact.address.sc}, ${contact.address.en},
        ${contact.hours["zh-HK"]}, ${contact.hours.sc}, ${contact.hours.en},
        '', '', '', '', '', '', '', '', ''
      )
      ON CONFLICT (id) DO UPDATE SET
        test_phone = EXCLUDED.test_phone,
        test_email = EXCLUDED.test_email,
        test_whatsapp = EXCLUDED.test_whatsapp,
        test_address_zh_hk = EXCLUDED.test_address_zh_hk,
        test_address_sc = EXCLUDED.test_address_sc,
        test_address_en = EXCLUDED.test_address_en,
        test_hours_zh_hk = EXCLUDED.test_hours_zh_hk,
        test_hours_sc = EXCLUDED.test_hours_sc,
        test_hours_en = EXCLUDED.test_hours_en
    `;

    for (const key of PRICE_KEYS) {
      const price = testPrices[key];
      await sql`
        INSERT INTO prices (key, content_set, amount, unit_zh_hk, unit_sc, unit_en)
        VALUES (${key}, 'test', ${price.amount}, ${price.unit["zh-HK"]}, ${price.unit.sc}, ${price.unit.en})
        ON CONFLICT (key, content_set) DO UPDATE SET
          amount = EXCLUDED.amount,
          unit_zh_hk = EXCLUDED.unit_zh_hk,
          unit_sc = EXCLUDED.unit_sc,
          unit_en = EXCLUDED.unit_en
      `;
      await sql`
        INSERT INTO prices (key, content_set, amount, unit_zh_hk, unit_sc, unit_en)
        VALUES (${key}, 'official', '', '', '', '')
        ON CONFLICT (key, content_set) DO NOTHING
      `;
    }

    for (const key of PAGE_KEYS) {
      for (const locale of locales) {
        const copy = testPageCopy(locale, key);
        await sql`
          INSERT INTO page_copies (page_key, content_set, locale, title, lead)
          VALUES (${key}, 'test', ${locale}, ${copy.title}, ${copy.lead})
          ON CONFLICT (page_key, content_set, locale) DO UPDATE SET
            title = EXCLUDED.title,
            lead = EXCLUDED.lead
        `;
        await sql`
          INSERT INTO page_copies (page_key, content_set, locale, title, lead)
          VALUES (${key}, 'official', ${locale}, '', '')
          ON CONFLICT (page_key, content_set, locale) DO NOTHING
        `;
      }
    }

    let sort = 0;
    for (const centre of locations) {
      const offers = JSON.stringify(centre.offers);
      const rooms = JSON.stringify(centre.rooms);
      const images = JSON.stringify(centre.images);
      await sql`
        INSERT INTO centres (
          slug, content_set, published, sort,
          name_zh_hk, name_sc, name_en,
          area_zh_hk, area_sc, area_en,
          address_zh_hk, address_sc, address_en,
          summary_zh_hk, summary_sc, summary_en,
          offers, rooms, images
        ) VALUES (
          ${centre.slug}, 'test', true, ${sort},
          ${centre.name["zh-HK"]}, ${centre.name.sc}, ${centre.name.en},
          ${centre.area["zh-HK"]}, ${centre.area.sc}, ${centre.area.en},
          ${centre.address["zh-HK"]}, ${centre.address.sc}, ${centre.address.en},
          ${centre.summary["zh-HK"]}, ${centre.summary.sc}, ${centre.summary.en},
          ${offers}::jsonb, ${rooms}::jsonb, ${images}::jsonb
        )
        ON CONFLICT (slug, content_set) DO UPDATE SET
          published = EXCLUDED.published,
          sort = EXCLUDED.sort,
          name_zh_hk = EXCLUDED.name_zh_hk,
          name_sc = EXCLUDED.name_sc,
          name_en = EXCLUDED.name_en,
          area_zh_hk = EXCLUDED.area_zh_hk,
          area_sc = EXCLUDED.area_sc,
          area_en = EXCLUDED.area_en,
          address_zh_hk = EXCLUDED.address_zh_hk,
          address_sc = EXCLUDED.address_sc,
          address_en = EXCLUDED.address_en,
          summary_zh_hk = EXCLUDED.summary_zh_hk,
          summary_sc = EXCLUDED.summary_sc,
          summary_en = EXCLUDED.summary_en,
          offers = EXCLUDED.offers,
          rooms = EXCLUDED.rooms,
          images = EXCLUDED.images
      `;
      sort += 1;
    }

    const existingFaqs = await sql<{ count: number }[]>`SELECT count(*)::int AS count FROM faqs WHERE content_set = 'test'`;
    if ((existingFaqs[0]?.count ?? 0) === 0) {
      let faqSort = 0;
      for (const [topic, items] of Object.entries(faqs)) {
        for (const item of items) {
          await sql`
            INSERT INTO faqs (
              topic, content_set, published, sort,
              q_zh_hk, q_sc, q_en, a_zh_hk, a_sc, a_en
            ) VALUES (
              ${topic}, 'test', true, ${faqSort},
              ${item.q["zh-HK"]}, ${item.q.sc}, ${item.q.en},
              ${item.a["zh-HK"]}, ${item.a.sc}, ${item.a.en}
            )
          `;
          faqSort += 1;
        }
      }
    } else {
      // Update existing test FAQ answers in place by question (zh-HK) when possible.
      for (const items of Object.values(faqs)) {
        for (const item of items) {
          await sql`
            UPDATE faqs SET
              q_sc = ${item.q.sc}, q_en = ${item.q.en},
              a_zh_hk = ${item.a["zh-HK"]}, a_sc = ${item.a.sc}, a_en = ${item.a.en}
            WHERE content_set = 'test' AND q_zh_hk = ${item.q["zh-HK"]}
          `;
        }
      }
    }

    let insightSort = 0;
    for (const article of insights) {
      const body = JSON.stringify(article.body);
      await sql`
        INSERT INTO insights (
          slug, content_set, published, sort, published_on,
          title_zh_hk, title_sc, title_en,
          summary_zh_hk, summary_sc, summary_en,
          body, image
        ) VALUES (
          ${article.slug}, 'test', true, ${insightSort}, ${article.date},
          ${article.title["zh-HK"]}, ${article.title.sc}, ${article.title.en},
          ${article.summary["zh-HK"]}, ${article.summary.sc}, ${article.summary.en},
          ${body}::jsonb, ${article.image}
        )
        ON CONFLICT (slug, content_set) DO UPDATE SET
          published = EXCLUDED.published,
          sort = EXCLUDED.sort,
          published_on = EXCLUDED.published_on,
          title_zh_hk = EXCLUDED.title_zh_hk,
          title_sc = EXCLUDED.title_sc,
          title_en = EXCLUDED.title_en,
          summary_zh_hk = EXCLUDED.summary_zh_hk,
          summary_sc = EXCLUDED.summary_sc,
          summary_en = EXCLUDED.summary_en,
          body = EXCLUDED.body,
          image = EXCLUDED.image
      `;
      insightSort += 1;
    }

    const existingSubs = await sql<{ count: number }[]>`SELECT count(*)::int AS count FROM submissions`;
    if ((existingSubs[0]?.count ?? 0) === 0) {
      await sql`
        INSERT INTO submissions (
          type, locale, source_page, services, name, email, phone, interest, message, status
        ) VALUES (
          'lead', 'zh-HK', '/contact', ARRAY['secretary']::text[],
          '測試聯絡人', 'visitor@kanscope.test', '0000 0000',
          '公司秘書（測試）', '這是一筆標明為測試資料的示例留資，用於檢查收件箱與匯出。', 'new'
        )
      `;
      await sql`
        INSERT INTO submissions (
          type, locale, source_page, services, name, email, phone, interest, message,
          visit_date, time_slot, status
        ) VALUES (
          'visit', 'sc', '/sc/visit', ARRAY['visit']::text[],
          '测试访客', 'visit@kanscope.test', '0000 0000',
          '测试中心・岛区示例', '这是一笔标明为测试资料的示例预约，用于检查收件箱。',
          '2026-12-08', 'morning', 'new'
        )
      `;
    }

    console.log("seed complete");
  } finally {
    await sql.end();
  }
}

const invoked = process.argv[1]?.includes("seed.ts");
if (invoked) {
  seed().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
