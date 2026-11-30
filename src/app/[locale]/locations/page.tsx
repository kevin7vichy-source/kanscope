import Link from "next/link";
import { SectionMedia } from "@/components/SectionMedia";
import { Subnav } from "@/components/Subnav";
import { FaqList } from "@/components/FaqList";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { getHero } from "@/lib/cms/overlay";
import { getPublishedCentres, getPublicSettings } from "@/lib/cms/public";
import { localizeHref, routes } from "@/lib/i18n";
import { workspacesSubnav } from "@/lib/nav-data";
import { parseLocale } from "@/lib/params";
import { loc, tCopy } from "@/lib/test-copy";
import { testMedia } from "@/lib/test-media";
import type { Metadata } from "next";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = parseLocale((await params).locale);
  const hero = await getHero(locale, "locations");
  const path = routes.locations;
  return {
    title: hero.title,
    description: hero.lead,
    alternates: { canonical: absoluteUrl(localizeHref(locale, path)), languages: languageAlternates(path) },
  };
}

export default async function LocationsPage({ params }: Props) {
  const locale = parseLocale((await params).locale);
  const dict = await getPublicDictionary(locale);
  const href = (path: string) => localizeHref(locale, path);
  const centres = await getPublishedCentres();
  const settings = await getPublicSettings();
  const hero = await getHero(locale, "locations");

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
          <Subnav locale={locale} items={workspacesSubnav(dict, routes.locations, locale)} />
          <SectionMedia locale={locale} src={testMedia.facade} alt={hero.title} />
          <div className="card-grid-2">
            {centres.map((centre) => (
              <article className="teaser-card" key={centre.slug}>
                <SectionMedia locale={locale} src={centre.images[0]} alt={loc(centre.name, locale)} />
                <h3>{loc(centre.name, locale)}</h3>
                <p className="muted">{loc(centre.area, locale)}</p>
                <p>{loc(centre.summary, locale)}</p>
                <p className="section-disclaimer">{loc(centre.address, locale)}</p>
                <Link className="text-link" href={href(`${routes.locations}/${centre.slug}`)}>
                  {loc(tCopy.viewCentre, locale)}
                </Link>
              </article>
            ))}
          </div>
          <FaqList locale={locale} topics={["workspaces", "general"]} />
        </div>
      </section>
    </main>
  );
}
