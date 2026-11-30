"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { isAdminAuthConfigured } from "@/lib/auth/config";
import { createSession, destroySession, requireSession, verifyAdminCredentials } from "@/lib/auth/session";
import { writeAudit } from "@/lib/cms/audit";
import { getReadiness } from "@/lib/cms/readiness";
import { db } from "@/lib/db";
import { centres, faqs, insights, media, pageCopies, prices, siteSettings, submissions } from "@/lib/db/schema";
import { PAGE_KEYS, PRICE_KEYS, type ContentSet, type PricingMode } from "@/lib/cms/types";
import { locales } from "@/lib/i18n";
import { mkdir, writeFile, unlink } from "node:fs/promises";
import { join } from "node:path";
import { randomBytes } from "node:crypto";

function revalidatePublic() {
  revalidatePath("/", "layout");
  revalidatePath("/admin", "layout");
}

export async function loginAction(formData: FormData): Promise<{ error?: string }> {
  if (!isAdminAuthConfigured()) {
    return { error: "尚未配置管理员密码。请在运行环境设置 ADMIN_PASSWORD_HASH 或哈希/密码文件路径，不要在对话中发送密码。" };
  }
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const ok = await verifyAdminCredentials(username, password);
  if (!ok) {
    return { error: "用户名或密码不正确。" };
  }
  await createSession(username);
  await writeAudit({ username, action: "登录", target: "session" });
  redirect("/admin");
}

export async function logoutAction() {
  const session = await requireSession();
  await writeAudit({ username: session.username, action: "退出", target: "session" });
  await destroySession();
  redirect("/admin/login");
}

export async function updateSubmissionStatus(formData: FormData) {
  const session = await requireSession();
  const id = Number(formData.get("id"));
  const status = String(formData.get("status")) === "processed" ? "processed" : "new";
  if (!Number.isFinite(id)) return;
  await db.update(submissions).set({ status }).where(eq(submissions.id, id));
  await writeAudit({ username: session.username, action: "更新提交状态", target: `submission:${id}`, detail: status });
  revalidatePath("/admin/inbox");
}

export async function saveSettingsAction(formData: FormData): Promise<{ error?: string }> {
  const session = await requireSession();
  const officialPricingMode = String(formData.get("officialPricingMode") ?? "unset") as PricingMode;
  const mode: PricingMode = ["unset", "amounts", "enquiry"].includes(officialPricingMode)
    ? officialPricingMode
    : "unset";
  const wantOfficial = String(formData.get("testMode")) === "off";

  const patch = {
    officialPricingMode: mode,
    siteUrl: String(formData.get("siteUrl") ?? "").trim(),
    testPhone: String(formData.get("testPhone") ?? "").trim(),
    testEmail: String(formData.get("testEmail") ?? "").trim(),
    testWhatsapp: String(formData.get("testWhatsapp") ?? "").trim(),
    testAddressZhHk: String(formData.get("testAddressZhHk") ?? "").trim(),
    testAddressSc: String(formData.get("testAddressSc") ?? "").trim(),
    testAddressEn: String(formData.get("testAddressEn") ?? "").trim(),
    testHoursZhHk: String(formData.get("testHoursZhHk") ?? "").trim(),
    testHoursSc: String(formData.get("testHoursSc") ?? "").trim(),
    testHoursEn: String(formData.get("testHoursEn") ?? "").trim(),
    officialPhone: String(formData.get("officialPhone") ?? "").trim(),
    officialEmail: String(formData.get("officialEmail") ?? "").trim(),
    officialWhatsapp: String(formData.get("officialWhatsapp") ?? "").trim(),
    officialAddressZhHk: String(formData.get("officialAddressZhHk") ?? "").trim(),
    officialAddressSc: String(formData.get("officialAddressSc") ?? "").trim(),
    officialAddressEn: String(formData.get("officialAddressEn") ?? "").trim(),
    officialHoursZhHk: String(formData.get("officialHoursZhHk") ?? "").trim(),
    officialHoursSc: String(formData.get("officialHoursSc") ?? "").trim(),
    officialHoursEn: String(formData.get("officialHoursEn") ?? "").trim(),
    updatedAt: new Date(),
  };

  // Persist field values first so readiness is computed against the new official set.
  await db.update(siteSettings).set(patch).where(eq(siteSettings.id, 1));

  const readiness = await getReadiness();
  if (wantOfficial && !readiness.ready) {
    await db.update(siteSettings).set({ testMode: true, updatedAt: new Date() }).where(eq(siteSettings.id, 1));
    await writeAudit({
      username: session.username,
      action: "保存站点配置",
      target: "site_settings",
      detail: "试图关闭测试标记，因正式字段未备齐已保持锁定",
    });
    revalidatePublic();
    return { error: `正式字段未备齐，测试标记仍锁定。${readiness.missing.join("；")}` };
  }

  const testMode = wantOfficial ? false : true;
  if (!readiness.ready && !testMode) {
    await db.update(siteSettings).set({ testMode: true, updatedAt: new Date() }).where(eq(siteSettings.id, 1));
  } else {
    await db.update(siteSettings).set({ testMode, updatedAt: new Date() }).where(eq(siteSettings.id, 1));
  }

  await writeAudit({
    username: session.username,
    action: wantOfficial && readiness.ready ? "关闭测试标记" : "保存站点配置",
    target: "site_settings",
    detail: `testMode=${readiness.ready && wantOfficial ? "off" : "on"}`,
  });
  revalidatePublic();
  return {};
}

export async function savePricesAction(formData: FormData) {
  const session = await requireSession();
  for (const set of ["test", "official"] as const) {
    for (const key of PRICE_KEYS) {
      const amount = String(formData.get(`amount_${set}_${key}`) ?? "").trim();
      const unitZhHk = String(formData.get(`unitZhHk_${set}_${key}`) ?? "").trim();
      const unitSc = String(formData.get(`unitSc_${set}_${key}`) ?? "").trim();
      const unitEn = String(formData.get(`unitEn_${set}_${key}`) ?? "").trim();
      await db
        .insert(prices)
        .values({ key, contentSet: set, amount, unitZhHk, unitSc, unitEn })
        .onConflictDoUpdate({
          target: [prices.key, prices.contentSet],
          set: { amount, unitZhHk, unitSc, unitEn },
        });
    }
  }
  await writeAudit({ username: session.username, action: "更新价目", target: "prices" });
  revalidatePublic();
}

export async function saveCopyAction(formData: FormData) {
  const session = await requireSession();
  const set = String(formData.get("contentSet")) === "official" ? "official" : "test";
  for (const key of PAGE_KEYS) {
    for (const locale of locales) {
      const title = String(formData.get(`title_${key}_${locale}`) ?? "");
      const lead = String(formData.get(`lead_${key}_${locale}`) ?? "");
      await db
        .insert(pageCopies)
        .values({ pageKey: key, contentSet: set, locale, title, lead })
        .onConflictDoUpdate({
          target: [pageCopies.pageKey, pageCopies.contentSet, pageCopies.locale],
          set: { title, lead },
        });
    }
  }
  await writeAudit({ username: session.username, action: "更新文案", target: `page_copies:${set}` });
  revalidatePublic();
}

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};
const MAX_UPLOAD = 5 * 1024 * 1024;

function uploadDir() {
  return process.env.UPLOAD_DIR?.trim() || join(process.cwd(), "data/uploads");
}

export async function uploadMediaAction(formData: FormData): Promise<{ error?: string }> {
  const session = await requireSession();
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "请选择要上传的图片。" };
  }
  if (file.size > MAX_UPLOAD) {
    return { error: "图片不能超过 5MB。" };
  }
  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    return { error: "仅支持 JPEG、PNG、WebP 或 GIF。" };
  }
  const buf = Buffer.from(await file.arrayBuffer());
  const filename = `${randomBytes(16).toString("hex")}${ext}`;
  const dir = uploadDir();
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, filename), buf, { mode: 0o600 });
  const [row] = await db
    .insert(media)
    .values({
      filename,
      originalName: file.name.slice(0, 200),
      mime: file.type,
      sizeBytes: file.size,
      alt: String(formData.get("alt") ?? "").trim(),
      caption: String(formData.get("caption") ?? "").trim(),
      purpose: String(formData.get("purpose") ?? "").trim(),
    })
    .returning();
  await writeAudit({ username: session.username, action: "上传图片", target: `media:${row?.id}` });
  revalidatePath("/admin/media");
  return {};
}

export async function updateMediaAction(formData: FormData) {
  const session = await requireSession();
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;
  await db
    .update(media)
    .set({
      alt: String(formData.get("alt") ?? "").trim(),
      caption: String(formData.get("caption") ?? "").trim(),
      purpose: String(formData.get("purpose") ?? "").trim(),
    })
    .where(eq(media.id, id));
  await writeAudit({ username: session.username, action: "更新媒体说明", target: `media:${id}` });
  revalidatePath("/admin/media");
}

export async function deleteMediaAction(formData: FormData) {
  const session = await requireSession();
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;
  const [row] = await db.select().from(media).where(eq(media.id, id)).limit(1);
  if (!row) return;
  try {
    await unlink(join(uploadDir(), row.filename));
  } catch {
    // File may already be absent.
  }
  await db.delete(media).where(eq(media.id, id));
  await writeAudit({ username: session.username, action: "删除图片", target: `media:${id}` });
  revalidatePath("/admin/media");
}

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function parseLStringJson(raw: string) {
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export async function saveCentreAction(formData: FormData): Promise<{ error?: string; id?: number }> {
  const session = await requireSession();
  const idRaw = String(formData.get("id") ?? "");
  const contentSet: ContentSet = String(formData.get("contentSet")) === "official" ? "official" : "test";
  const slug = slugify(String(formData.get("slug") ?? ""));
  if (!slug) return { error: "请填写英文路径别名（slug）。" };
  const values = {
    slug,
    contentSet,
    published: String(formData.get("published")) === "on",
    sort: Number(formData.get("sort") ?? 0) || 0,
    nameZhHk: String(formData.get("nameZhHk") ?? "").trim(),
    nameSc: String(formData.get("nameSc") ?? "").trim(),
    nameEn: String(formData.get("nameEn") ?? "").trim(),
    areaZhHk: String(formData.get("areaZhHk") ?? "").trim(),
    areaSc: String(formData.get("areaSc") ?? "").trim(),
    areaEn: String(formData.get("areaEn") ?? "").trim(),
    addressZhHk: String(formData.get("addressZhHk") ?? "").trim(),
    addressSc: String(formData.get("addressSc") ?? "").trim(),
    addressEn: String(formData.get("addressEn") ?? "").trim(),
    summaryZhHk: String(formData.get("summaryZhHk") ?? "").trim(),
    summarySc: String(formData.get("summarySc") ?? "").trim(),
    summaryEn: String(formData.get("summaryEn") ?? "").trim(),
    offers: parseLStringJson(String(formData.get("offers") ?? "[]")),
    rooms: parseLStringJson(String(formData.get("rooms") ?? "[]")),
    images: parseLStringJson(String(formData.get("images") ?? "[]")),
  };
  try {
    if (idRaw) {
      const id = Number(idRaw);
      await db.update(centres).set(values).where(eq(centres.id, id));
      await writeAudit({ username: session.username, action: "更新中心", target: `centre:${id}` });
      revalidatePublic();
      return { id };
    }
    const [row] = await db.insert(centres).values(values).returning();
    await writeAudit({ username: session.username, action: "新增中心", target: `centre:${row?.id}` });
    revalidatePublic();
    return { id: row?.id };
  } catch {
    return { error: "保存失败，可能是同一内容套已有相同路径别名。" };
  }
}

export async function toggleCentrePublished(formData: FormData) {
  const session = await requireSession();
  const id = Number(formData.get("id"));
  const published = String(formData.get("published")) === "true";
  if (!Number.isFinite(id)) return;
  await db.update(centres).set({ published }).where(eq(centres.id, id));
  await writeAudit({
    username: session.username,
    action: published ? "发布中心" : "下架中心",
    target: `centre:${id}`,
  });
  revalidatePublic();
}

export async function deleteCentreAction(formData: FormData) {
  const session = await requireSession();
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;
  await db.delete(centres).where(eq(centres.id, id));
  await writeAudit({ username: session.username, action: "删除中心", target: `centre:${id}` });
  revalidatePublic();
}

export async function saveFaqAction(formData: FormData): Promise<{ error?: string }> {
  const session = await requireSession();
  const idRaw = String(formData.get("id") ?? "");
  const values = {
    topic: String(formData.get("topic") ?? "general").trim() || "general",
    contentSet: (String(formData.get("contentSet")) === "official" ? "official" : "test") as ContentSet,
    published: String(formData.get("published")) === "on",
    sort: Number(formData.get("sort") ?? 0) || 0,
    qZhHk: String(formData.get("qZhHk") ?? "").trim(),
    qSc: String(formData.get("qSc") ?? "").trim(),
    qEn: String(formData.get("qEn") ?? "").trim(),
    aZhHk: String(formData.get("aZhHk") ?? "").trim(),
    aSc: String(formData.get("aSc") ?? "").trim(),
    aEn: String(formData.get("aEn") ?? "").trim(),
  };
  if (idRaw) {
    await db.update(faqs).set(values).where(eq(faqs.id, Number(idRaw)));
    await writeAudit({ username: session.username, action: "更新常见问题", target: `faq:${idRaw}` });
  } else {
    const [row] = await db.insert(faqs).values(values).returning();
    await writeAudit({ username: session.username, action: "新增常见问题", target: `faq:${row?.id}` });
  }
  revalidatePublic();
  return {};
}

export async function deleteFaqAction(formData: FormData) {
  const session = await requireSession();
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;
  await db.delete(faqs).where(eq(faqs.id, id));
  await writeAudit({ username: session.username, action: "删除常见问题", target: `faq:${id}` });
  revalidatePublic();
}

export async function saveInsightAction(formData: FormData): Promise<{ error?: string; id?: number }> {
  const session = await requireSession();
  const idRaw = String(formData.get("id") ?? "");
  const contentSet: ContentSet = String(formData.get("contentSet")) === "official" ? "official" : "test";
  const slug = slugify(String(formData.get("slug") ?? ""));
  if (!slug) return { error: "请填写英文路径别名（slug）。" };
  const values = {
    slug,
    contentSet,
    published: String(formData.get("published")) === "on",
    sort: Number(formData.get("sort") ?? 0) || 0,
    publishedOn: String(formData.get("publishedOn") ?? "").trim() || null,
    titleZhHk: String(formData.get("titleZhHk") ?? "").trim(),
    titleSc: String(formData.get("titleSc") ?? "").trim(),
    titleEn: String(formData.get("titleEn") ?? "").trim(),
    summaryZhHk: String(formData.get("summaryZhHk") ?? "").trim(),
    summarySc: String(formData.get("summarySc") ?? "").trim(),
    summaryEn: String(formData.get("summaryEn") ?? "").trim(),
    body: parseLStringJson(String(formData.get("body") ?? "[]")),
    image: String(formData.get("image") ?? "").trim(),
  };
  try {
    if (idRaw) {
      const id = Number(idRaw);
      await db.update(insights).set(values).where(eq(insights.id, id));
      await writeAudit({ username: session.username, action: "更新指南", target: `insight:${id}` });
      revalidatePublic();
      return { id };
    }
    const [row] = await db.insert(insights).values(values).returning();
    await writeAudit({ username: session.username, action: "新增指南", target: `insight:${row?.id}` });
    revalidatePublic();
    return { id: row?.id };
  } catch {
    return { error: "保存失败，可能是同一内容套已有相同路径别名。" };
  }
}

export async function deleteInsightAction(formData: FormData) {
  const session = await requireSession();
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;
  await db.delete(insights).where(eq(insights.id, id));
  await writeAudit({ username: session.username, action: "删除指南", target: `insight:${id}` });
  revalidatePublic();
}

export async function toggleFaqPublished(formData: FormData) {
  const session = await requireSession();
  const id = Number(formData.get("id"));
  const published = String(formData.get("published")) === "true";
  if (!Number.isFinite(id)) return;
  await db.update(faqs).set({ published }).where(eq(faqs.id, id));
  await writeAudit({ username: session.username, action: published ? "发布常见问题" : "下架常见问题", target: `faq:${id}` });
  revalidatePublic();
}

export async function toggleInsightPublished(formData: FormData) {
  const session = await requireSession();
  const id = Number(formData.get("id"));
  const published = String(formData.get("published")) === "true";
  if (!Number.isFinite(id)) return;
  await db.update(insights).set({ published }).where(eq(insights.id, id));
  await writeAudit({ username: session.username, action: published ? "发布指南" : "下架指南", target: `insight:${id}` });
  revalidatePublic();
}

