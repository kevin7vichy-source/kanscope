import type { ReactNode } from "react";
import { PublicShell } from "@/components/PublicShell";
import { locales, prefixedLocales } from "@/lib/i18n";
import { parseLocale } from "@/lib/params";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  const list = process.env.KAN_STATIC === "1" ? prefixedLocales : locales;
  return list.map((locale) => ({ locale }));
}

export const dynamicParams = false;

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: raw } = await params;
  const locale = parseLocale(raw);
  return <PublicShell locale={locale}>{children}</PublicShell>;
}
