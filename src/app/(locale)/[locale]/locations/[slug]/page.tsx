import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqList } from "@/components/FaqList";
import { MediaGallery, SectionMedia } from "@/components/SectionMedia";
import { Subnav } from "@/components/Subnav";
import { TestPriceFor } from "@/components/PriceMark";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { getPublishedCentre, getPublicSettings } from "@/lib/cms/public";
import { localizeHref, routes } from "@/lib/i18n";
import { workspacesSubnav } from "@/lib/nav-data";
import { parseLocale } from "@/lib/params";
import { loc, locationSlugs, tCopy } from "@/lib/test-copy";
import type { Metadata } from "next";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  if (process.env.PAGES_EXPORT !== "1") return [];
  return locationSlugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = parseLocale(raw);
  const centre = await getPublishedCentre(slug);
  if (!centre) return {};
  const path = `${routes.locations}/${slug}`;
  return {
    title: loc(centre.name, locale),
    description: loc(centre.summary, locale),
    alternates: { canonical: absoluteUrl(localizeHref(locale, path)), languages: languageAlternates(path) },
  };
}

export default async function LocationDetailPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  const locale = parseLocale(raw);
  const centre = await getPublishedCentre(slug);
  if (!centre) notFound();
  const dict = await getPublicDictionary(locale);
  const settings = await getPublicSettings();
  const href = (path: string) => localizeHref(locale, path);

  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <p className="section-label">
            {settings.testMode ? `${loc(tCopy.testBadge, locale)} · ` : ""}
            {loc(centre.area, locale)}
          </p>
          <h1>{loc(centre.name, locale)}</h1>
          <p className="page-hero-lead">{loc(centre.summary, locale)}</p>
          <p className="section-disclaimer">{loc(centre.address, locale)}</p>
          <div className="page-hero-cta">
            <Link className="btn btn-ghost btn-lg" href={href(routes.visit)}>
              {dict.common.bookVisit}
            </Link>
            <Link className="btn btn-solid btn-lg" href={href(routes.contact)}>
              {dict.common.getQuote}
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Subnav locale={locale} items={workspacesSubnav(dict, routes.locations, locale)} />
          <SectionMedia locale={locale} src={centre.images[1] ?? centre.images[0]} alt={loc(centre.name, locale)} />
          {settings.testMode ? <p className="section-disclaimer">{loc(tCopy.inventoryNote, locale)}</p> : null}
          <div className="offer-pills">
            {centre.offers.map((offer) => (
              <span key={loc(offer, locale)}>{loc(offer, locale)}</span>
            ))}
          </div>
          <h2>{loc(tCopy.roomsTitle, locale)}</h2>
          <div className="room-grid">
            {centre.rooms.map((room) => (
              <article key={loc(room.name, locale)}>
                <SectionMedia locale={locale} src={room.image} alt={loc(room.name, locale)} />
                <h3>{loc(room.name, locale)}</h3>
                <p className="muted">{loc(room.detail, locale)}</p>
              </article>
            ))}
          </div>
          <h2 style={{ marginTop: 64 }}>{loc(tCopy.meetingTitle, locale)}</h2>
          <p className="page-hero-lead">{loc(tCopy.meetingBody, locale)}</p>
          <TestPriceFor locale={locale} id="meeting" />
          <TestPriceFor locale={locale} id="serviced" />
          <h2 style={{ marginTop: 64 }}>{loc(tCopy.facilitiesTitle, locale)}</h2>
          <MediaGallery
            locale={locale}
            items={centre.images.map((src) => ({ src, alt: loc(centre.name, locale) }))}
          />
          <FaqList locale={locale} topics={["workspaces", "visit"]} />
        </div>
      </section>
    </main>
  );
}
