import type { ReactNode } from "react";
import { LocaleDocument } from "@/components/LocaleDocument";
import { OrganizationJsonLd } from "@/components/JsonLd";
import { SiteChrome } from "@/components/SiteChrome";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { getPublicSettings } from "@/lib/cms/public";
import type { Locale } from "@/lib/i18n";

export async function PublicShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const dict = await getPublicDictionary(locale);
  const settings = await getPublicSettings();

  return (
    <>
      <LocaleDocument locale={locale} />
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
