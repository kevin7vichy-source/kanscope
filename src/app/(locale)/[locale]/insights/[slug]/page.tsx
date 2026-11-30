import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionMedia } from "@/components/SectionMedia";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { getPublishedInsight, getPublicSettings } from "@/lib/cms/public";
import { localizeHref, routes } from "@/lib/i18n";
import { parseLocale } from "@/lib/params";
import { insightSlugs, loc, tCopy } from "@/lib/test-copy";
import type { Metadata } from "next";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  if (process.env.PAGES_EXPORT !== "1") return [];
  return insightSlugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = parseLocale(raw);
  const article = await getPublishedInsight(slug);
  if (!article) return {};
  const path = `${routes.insights}/${slug}`;
  return {
    title: loc(article.title, locale),
    description: loc(article.summary, locale),
    alternates: { canonical: absoluteUrl(localizeHref(locale, path)), languages: languageAlternates(path) },
  };
}

export default async function InsightArticlePage({ params }: Props) {
  const { locale: raw, slug } = await params;
  const locale = parseLocale(raw);
  const article = await getPublishedInsight(slug);
  if (!article) notFound();
  const dict = await getPublicDictionary(locale);
  const settings = await getPublicSettings();

  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <p className="section-label">
            {settings.testMode ? `${loc(tCopy.testBadge, locale)} · ` : ""}
            {loc(tCopy.publishedLabel, locale)} {article.date}
          </p>
          <h1>{loc(article.title, locale)}</h1>
          <p className="page-hero-lead">{loc(article.summary, locale)}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionMedia locale={locale} src={article.image} alt={loc(article.title, locale)} />
          <div className="article-body">
            {article.body.map((para, index) => (
              <p key={`${index}-${loc(para, locale)}`}>{loc(para, locale)}</p>
            ))}
            {settings.testMode ? <p className="section-disclaimer">{loc(tCopy.insightsIntro, locale)}</p> : null}
            <Link className="text-link" href={localizeHref(locale, routes.insights)}>
              {loc(tCopy.insightsTitle, locale)}
            </Link>
            <div className="page-hero-cta" style={{ marginTop: 36 }}>
              <Link className="btn btn-solid" href={localizeHref(locale, routes.contact)}>
                {dict.common.getQuote}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
