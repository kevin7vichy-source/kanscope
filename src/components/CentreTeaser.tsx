import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localizeHref, routes } from "@/lib/i18n";
import { SectionMedia } from "@/components/SectionMedia";
import { loc, tCopy } from "@/lib/test-copy";
import { getPublishedCentres, getPublicSettings } from "@/lib/cms/public";
import { getHero } from "@/lib/cms/overlay";

export async function CentreTeaser({ locale }: { locale: Locale }) {
  const centres = await getPublishedCentres();
  if (centres.length === 0) return null;
  const settings = await getPublicSettings();
  const hero = await getHero(locale, "locations");

  return (
    <section className="section section-wash" aria-labelledby="centres-title">
      <div className="wrap">
        <div className="section-head">
          {settings.testMode ? <p className="section-label">{loc(tCopy.testBadge, locale)}</p> : null}
          <h2 id="centres-title">{hero.title}</h2>
          <p>{hero.lead}</p>
        </div>
        <div className="card-grid-2">
          {centres.map((centre) => (
            <article className="teaser-card" key={centre.slug}>
              <SectionMedia
                locale={locale}
                src={centre.images[0]}
                alt={loc(centre.name, locale)}
              />
              <h3>{loc(centre.name, locale)}</h3>
              <p className="muted">{loc(centre.area, locale)}</p>
              <p>{loc(centre.summary, locale)}</p>
              <Link className="text-link" href={localizeHref(locale, `${routes.locations}/${centre.slug}`)}>
                {loc(tCopy.viewCentre, locale)}
              </Link>
            </article>
          ))}
        </div>
        {settings.testMode ? <p className="section-disclaimer">{hero.lead}</p> : null}
      </div>
    </section>
  );
}
