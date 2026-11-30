import { getPublicDictionary } from "@/lib/cms/overlay";
import { parseLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";
import { legalExtra, loc, tCopy } from "@/lib/test-copy";
import { testMedia } from "@/lib/test-media";
import { SectionMedia } from "@/components/SectionMedia";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = parseLocale((await params).locale);
  return buildMetadata(locale, await getPublicDictionary(locale), "privacy");
}

export default async function Page({ params }: Props) {
  const locale = parseLocale((await params).locale);
  const dict = await getPublicDictionary(locale);
  const t = dict.legalPage;

  return (
    <main id="main">
      <section className="legal-page">
        <div className="wrap">
          <p className="placeholder-kicker">{t.placeholder}</p>
          <h1>{t.privacyTitle}</h1>
          <SectionMedia locale={locale} src={testMedia.documents} alt={t.privacyTitle} />
          <p>{loc(tCopy.notALegalText, locale)}</p>
          <p>{t.privacyBody}</p>
          {legalExtra.privacyParagraphs.map((para) => (
            <p key={loc(para, locale)}>{loc(para, locale)}</p>
          ))}
        </div>
      </section>
    </main>
  );
}
