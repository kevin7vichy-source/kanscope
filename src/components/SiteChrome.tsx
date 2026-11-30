"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TestBanner } from "@/components/TestBanner";
import type { Dictionary } from "@/lib/dictionaries";
import { stripLocalePrefix, type Locale } from "@/lib/i18n";

export function SiteChrome({
  locale,
  dict,
  isTestData,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  isTestData: boolean;
  children: ReactNode;
}) {
  const pathname = usePathname() || "/";
  const path = stripLocalePrefix(pathname);
  return (
    <>
      <TestBanner locale={locale} visible={isTestData} />
      <Header locale={locale} path={path} dict={dict} />
      {children}
      <Footer locale={locale} path={path} dict={dict} />
    </>
  );
}
