import type { ReactNode } from "react";
import { DocumentShell } from "@/components/DocumentShell";
import { PublicShell } from "@/components/PublicShell";
import { prefixedLocales, locales, type Locale } from "@/lib/i18n";
import { parseLocale } from "@/lib/params";
import { rootMetadata } from "@/lib/root-metadata";
import "../../globals.css";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  const list: readonly Locale[] = process.env.PAGES_EXPORT === "1" ? prefixedLocales : locales;
  return list.map((locale) => ({ locale }));
}

export const dynamicParams = false;

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const locale = parseLocale((await params).locale);
  return rootMetadata(locale);
}

export default async function LocaleLayout({ children, params }: Props) {
  const locale = parseLocale((await params).locale);
  return (
    <DocumentShell locale={locale}>
      <PublicShell locale={locale}>{children}</PublicShell>
    </DocumentShell>
  );
}
