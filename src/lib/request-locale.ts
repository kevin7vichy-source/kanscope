import { cache } from "react";
import { defaultLocale, type Locale } from "@/lib/i18n";

const requestLocale = cache(() => ({ current: defaultLocale as Locale }));

export function setRequestLocale(locale: Locale) {
  requestLocale().current = locale;
}

export function getRequestLocale(): Locale {
  return requestLocale().current;
}
