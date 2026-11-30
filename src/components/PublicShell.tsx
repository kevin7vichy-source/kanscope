import type { ReactNode } from "react";
import { OrganizationJsonLd } from "@/components/JsonLd";
import { SiteChrome } from "@/components/SiteChrome";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { getPublicSettings } from "@/lib/cms/public";
import type { Locale } from "@/lib/i18n";
import { setRequestLocale } from "@/lib/request-locale";

export async function PublicShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  setRequestLocale(locale);
  const dict = await getPublicDictionary(locale);
  const settings = await getPublicSettings();

  return (
    <>
      <OrganizationJsonLd />
      <a className="skip" href="#main">
        {dict.a11y.skip}
      </a>
      <SiteChrome locale={locale} dict={dict} isTestData={settings.testMode}>
        {children}
      </SiteChrome>
    </>
  );
}
