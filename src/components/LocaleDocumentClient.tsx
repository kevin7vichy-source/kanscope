"use client";

import { useEffect } from "react";
import { htmlLang, type Locale } from "@/lib/i18n";

export function LocaleDocumentClient({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = htmlLang(locale);
    document.documentElement.dataset.locale = locale;
  }, [locale]);
  return null;
}
