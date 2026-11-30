import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localizeHref, routes } from "@/lib/i18n";
import { SectionMedia } from "@/components/SectionMedia";
import { loc, tCopy } from "@/lib/test-copy";
import { getPublishedInsights, getPublicSettings } from "@/lib/cms/public";
import { getHero } from "@/lib/cms/overlay";

export async function InsightTeaser({ locale }: { locale: Locale }) {
  const articles = await getPublishedInsights();
  if (articles.length === 0) return null;
  const settings = await getPublicSettings();
  const hero = await getHero(locale, "insights");

  return (
    <section className="section" aria-labelledby="insights-title">
      <div className="wrap">
        <div className="section-head">
          {settings.testMode ? <p className="section-label">{loc(tCopy.testBadge, locale)}</p> : null}
          <h2 id="insights-title">{hero.title}</h2>
          <p>{hero.lead}</p>
        </div>
        <div className="card-grid-3">
          {articles.map((article) => (
            <article className="teaser-card" key={article.slug}>
              <SectionMedia
                locale={locale}
                src={article.image}
                alt={loc(article.title, locale)}
              />
              <p className="section-label">{article.date}</p>
              <h3>{loc(article.title, locale)}</h3>
              <p>{loc(article.summary, locale)}</p>
              <Link className="text-link" href={localizeHref(locale, `${routes.insights}/${article.slug}`)}>
                {loc(tCopy.readArticle, locale)}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
