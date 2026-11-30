import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { SectionMedia } from "@/components/SectionMedia";
import { localizeHref, routes } from "@/lib/i18n";
import { parseLocale } from "@/lib/params";
import { loc, tCopy } from "@/lib/test-copy";
import { testMedia } from "@/lib/test-media";
import type { Metadata } from "next";
import { absoluteUrl, languageAlternates } from "@/lib/seo";
import { getHero } from "@/lib/cms/overlay";
import { getPublishedInsights, getPublicSettings } from "@/lib/cms/public";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = parseLocale((await params).locale);
  const hero = await getHero(locale, "insights");
  const path = routes.insights;
  return {
    title: hero.title,
    description: hero.lead,
    alternates: { canonical: absoluteUrl(localizeHref(locale, path)), languages: languageAlternates(path) },
  };
}

export default async function InsightsPage({ params }: Props) {
  const locale = parseLocale((await params).locale);
  const href = (path: string) => localizeHref(locale, path);
  const hero = await getHero(locale, "insights");
  const settings = await getPublicSettings();
  const articles = await getPublishedInsights();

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
          <div className="card-grid-3">
            {articles.map((article) => (
              <article className="teaser-card" key={article.slug}>
                <SectionMedia locale={locale} src={article.image} alt={loc(article.title, locale)} />
                <p className="section-label">
                  {loc(tCopy.publishedLabel, locale)} {article.date}
                </p>
                <h3>{loc(article.title, locale)}</h3>
                <p>{loc(article.summary, locale)}</p>
                <Link className="text-link" href={href(`${routes.insights}/${article.slug}`)}>
                  {loc(tCopy.readArticle, locale)}
                </Link>
              </article>
            ))}
          </div>
          <FaqList locale={locale} topics={["general"]} />
        </div>
      </section>
    </main>
  );
}
