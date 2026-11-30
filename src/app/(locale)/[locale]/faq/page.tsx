import { FaqList } from "@/components/FaqList";
import { SectionMedia } from "@/components/SectionMedia";
import { parseLocale } from "@/lib/params";
import { loc, tCopy } from "@/lib/test-copy";
import { testMedia } from "@/lib/test-media";
import type { Metadata } from "next";
import { absoluteUrl, languageAlternates } from "@/lib/seo";
import { localizeHref, routes } from "@/lib/i18n";
import { getHero } from "@/lib/cms/overlay";
import { getPublicSettings } from "@/lib/cms/public";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = parseLocale((await params).locale);
  const hero = await getHero(locale, "faq");
  const path = routes.faq;
  return {
    title: hero.title,
    description: hero.lead,
    alternates: { canonical: absoluteUrl(localizeHref(locale, path)), languages: languageAlternates(path) },
  };
}

export default async function FaqPage({ params }: Props) {
  const locale = parseLocale((await params).locale);
  const hero = await getHero(locale, "faq");
  const settings = await getPublicSettings();

  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          {settings.testMode ? <p className="section-label">{loc(tCopy.testBadge, locale)}</p> : null}
          <h1>{hero.title}</h1>
          <p className="page-hero-lead">{hero.lead}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionMedia locale={locale} src={testMedia.documents} alt={hero.title} />
          <FaqList
            locale={locale}
            topics={["general", "services", "formation", "secretary", "pricing", "workspaces", "visit"]}
          />
        </div>
      </section>
    </main>
  );
}
