import { htmlLang, type Locale } from "@/lib/i18n";
import { LocaleDocumentClient } from "@/components/LocaleDocumentClient";

/** Sets html lang before paint, and again after client navigations. */
export function LocaleDocument({ locale }: { locale: Locale }) {
  const lang = htmlLang(locale);
  const code = `document.documentElement.lang=${JSON.stringify(lang)};document.documentElement.dataset.locale=${JSON.stringify(locale)};`;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: code }} />
      <LocaleDocumentClient locale={locale} />
    </>
  );
}
