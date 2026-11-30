"use server";

import { headers } from "next/headers";
import { db } from "@/lib/db";
import { submissions } from "@/lib/db/schema";
import { serviceValues, timeSlotValues, type Locale, isLocale, type ServiceValue } from "@/lib/i18n";
import { allowFormSubmit, formClientKey } from "@/lib/forms/rate-limit";

export type FormState = {
  ok: boolean;
  message?: string;
  errors?: {
    services?: string;
    name?: string;
    email?: string;
    phone?: string;
  };
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const messages = {
  "zh-HK": {
    rate: "提交過於頻密，請稍後再試。",
    generic: "未能送出，請稍後再試。",
  },
  sc: {
    rate: "提交过于频繁，请稍后再试。",
    generic: "未能送出，请稍后再试。",
  },
  en: {
    rate: "Too many submissions. Please try again later.",
    generic: "The form could not be sent. Please try again later.",
  },
};

function localeOf(value: string): Locale {
  return isLocale(value) ? value : "zh-HK";
}

function parseServices(raw: FormDataEntryValue[]): ServiceValue[] {
  return raw
    .map((item) => String(item).trim())
    .filter((item): item is ServiceValue => (serviceValues as readonly string[]).includes(item));
}

function clientIp(headerList: Headers): string {
  const forwarded = headerList.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return headerList.get("x-real-ip")?.trim() || headerList.get("cf-connecting-ip")?.trim() || "local";
}

function safePath(value: string): string {
  if (!value.startsWith("/")) return "";
  if (value.startsWith("//") || value.includes("\\")) return "";
  return value.slice(0, 200);
}

export async function submitPublicForm(_prev: FormState | null, formData: FormData): Promise<FormState> {
  const locale = localeOf(String(formData.get("locale") ?? ""));
  const copy = messages[locale];
  const errors: NonNullable<FormState["errors"]> = {};

  // Honeypot: silently accept and drop.
  const honey = String(formData.get("website") ?? "").trim();
  if (honey) {
    return { ok: true };
  }

  const headerList = await headers();
  if (!allowFormSubmit(formClientKey(clientIp(headerList), locale))) {
    return { ok: false, message: copy.rate };
  }

  const variant = String(formData.get("variant") ?? "contact");
  const type = variant === "visit" ? "visit" : "lead";
  const services = parseServices(formData.getAll("service"));
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const interest = String(formData.get("interest") ?? "").trim().slice(0, 200);
  const message = String(formData.get("message") ?? "").trim().slice(0, 4000);
  const visitDateRaw = String(formData.get("date") ?? "").trim();
  const timeSlotRaw = String(formData.get("timeSlot") ?? "").trim();
  const sourcePage = safePath(String(formData.get("sourcePage") ?? ""));

  if (services.length === 0) errors.services = "required";
  if (!name) errors.name = "required";
  if (!emailRe.test(email)) errors.email = "invalid";
  if (!phone) errors.phone = "required";
  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const timeSlot =
    timeSlotRaw && (timeSlotValues as readonly string[]).includes(timeSlotRaw) ? timeSlotRaw : "";
  const visitDate = type === "visit" && /^\d{4}-\d{2}-\d{2}$/.test(visitDateRaw) ? visitDateRaw : null;

  try {
    await db.insert(submissions).values({
      type,
      locale,
      sourcePage,
      services,
      name,
      email,
      phone,
      interest,
      message,
      visitDate,
      timeSlot,
      status: "new",
    });
  } catch {
    console.error("submitPublicForm failed");
    return { ok: false, message: copy.generic };
  }

  return { ok: true };
}
