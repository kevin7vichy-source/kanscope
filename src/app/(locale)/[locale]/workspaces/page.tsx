import Link from "next/link";
import { SpaceArt } from "@/components/SpaceArt";
import { Subnav } from "@/components/Subnav";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { localizeHref, routes } from "@/lib/i18n";
import { workspacesSubnav } from "@/lib/nav-data";
import { parseLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";
import { loc, tCopy } from "@/lib/test-copy";
import { testMedia } from "@/lib/test-media";
import { MediaGallery } from "@/components/SectionMedia";
import { FaqList } from "@/components/FaqList";
import { CentreTeaser } from "@/components/CentreTeaser";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = parseLocale((await params).locale);
  return buildMetadata(locale, await getPublicDictionary(locale), "workspaces");
}

export default async function WorkspacesPage({ params }: Props) {
  const locale = parseLocale((await params).locale);
  const dict = await getPublicDictionary(locale);
  const t = dict.workspacesPage;
  const h = dict.home;
  const href = (path: string) => localizeHref(locale, path);

  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <p className="section-label">{t.label}</p>
          <h1>{t.title}</h1>
          <p className="page-hero-lead">{t.intro}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Subnav locale={locale} items={workspacesSubnav(dict, routes.workspaces, locale)} />
          <MediaGallery locale={locale} items={[
            { src: testMedia.facade, alt: loc(tCopy.centresTitle, locale) },
            { src: testMedia.corridor, alt: loc(tCopy.facilitiesTitle, locale) },
            { src: testMedia.coworking, alt: dict.home.typeCowork },
            { src: testMedia.privateOffice, alt: dict.home.typeServiced },
          ]} />
          <div className="section-head" style={{ marginBottom: 48 }}>
            <h2>{t.upgradeTitle}</h2>
            <p>{t.upgradeBody}</p>
          </div>
          <div className="space-types">
            <Link className="space-type" href={href(routes.virtualOffice)}>
              <span className="idx">01</span>
              <strong>{h.typeVirtual}</strong>
            </Link>
            <Link className="space-type" href={href(routes.coworking)}>
              <span className="idx">02</span>
              <strong>{h.typeCowork}</strong>
            </Link>
            <Link className="space-type" href={href(routes.servicedOffice)}>
              <span className="idx">03</span>
              <strong>{h.typeServiced}</strong>
            </Link>
          </div>
          <div className="space-grid">
            <figure className="space-card">
              <SpaceArt kind="virtual" label={dict.a11y.spaceVirtual} badge={dict.common.demoBadge} />
              <figcaption>
                <h3>{h.spaceVirtualTitle}</h3>
                <p>{h.spaceVirtualBody}</p>
                <Link className="text-link" href={href(routes.virtualOffice)} style={{ marginTop: 16, display: "inline-flex" }}>
                  {t.linkVirtual}
                </Link>
              </figcaption>
            </figure>
            <figure className="space-card">
              <SpaceArt kind="cowork" label={dict.a11y.spaceCowork} badge={dict.common.demoBadge} />
              <figcaption>
                <h3>{h.spaceCoworkTitle}</h3>
                <p>
                  {h.spaceCoworkBodyBefore}
                  <span className="nb">{h.spaceCoworkBodyHighlight}</span>
                </p>
                <Link className="text-link" href={href(routes.coworking)} style={{ marginTop: 16, display: "inline-flex" }}>
                  {t.linkCowork}
                </Link>
              </figcaption>
            </figure>
            <figure className="space-card">
              <SpaceArt kind="serviced" label={dict.a11y.spaceServiced} badge={dict.common.demoBadge} />
              <figcaption>
                <h3>{h.spaceServicedTitle}</h3>
                <p>
                  {h.spaceServicedBodyBefore}
                  <span className="nb">{h.spaceServicedBodyHighlight}</span>
                </p>
                <Link className="text-link" href={href(routes.servicedOffice)} style={{ marginTop: 16, display: "inline-flex" }}>
                  {t.linkServiced}
                </Link>
              </figcaption>
            </figure>
          </div>
          <p className="space-note">{t.inventoryNote}</p>
          <div className="page-hero-cta" style={{ marginTop: 48 }}>
            <Link className="btn btn-ghost btn-lg" href={href(routes.visit)}>
              {dict.common.bookVisit}
            </Link>
            <Link className="btn btn-solid btn-lg" href={href(routes.contact)}>
              {dict.common.getQuote}
            </Link>
          </div>
        </div>
      </section>
      <CentreTeaser locale={locale} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <FaqList locale={locale} topics={["workspaces", "visit"]} />
        </div>
      </section>
    </main>
  );
}
