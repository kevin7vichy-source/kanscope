import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";

export function parseLocale(locale: string): Locale {
  if (!isLocale(locale)) notFound();
  return locale;
}
