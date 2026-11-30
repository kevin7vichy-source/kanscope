import Link from "next/link";
import { CentreTeaser } from "@/components/CentreTeaser";
import { FaqList } from "@/components/FaqList";
import { InsightTeaser } from "@/components/InsightTeaser";
import { LeadForm } from "@/components/LeadForm";
import { SpaceArt } from "@/components/SpaceArt";
import { WhyUs } from "@/components/WhyUs";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { localizeHref, routes } from "@/lib/i18n";
import { parseLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = parseLocale((await params).locale);
  return buildMetadata(locale, await getPublicDictionary(locale), "home");
}

export default async function HomePage({ params }: Props) {
  const locale = parseLocale((await params).locale);
  const dict = await getPublicDictionary(locale);
  const t = dict.home;
  const href = (path: string) => localizeHref(locale, path);

  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div className="hero-inner">
            <p className="kicker">
              <span className="iris-dots" aria-hidden="true">
                <i className="d-rose" />
                <i className="d-gold" />
                <i className="d-emerald" />
              </span>
              {t.kicker}
            </p>
            <h1 id="hero-title">
              {t.titleLine1}
              <br />
              {t.titleLine2}
            </h1>
            <p className="lead">
              {t.leadBefore}
              <span className="nb">{t.leadHighlight1}</span>
              <br />
              {t.leadMid}
              <span className="nb">{t.leadHighlight2}</span>
            </p>
            <div className="hero-cta">
              <Link className="btn btn-solid btn-lg" href={href(routes.services)}>
                {t.ctaServices}
              </Link>
              <Link className="btn btn-ghost btn-lg" href={href(routes.workspaces)}>
                {t.ctaWorkspaces}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-wash" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head">
            <p className="section-label">{t.servicesLabel}</p>
            <h2 id="services-title">{t.servicesTitle}</h2>
            <p>
              {t.servicesIntroBefore}
              <span className="nb">{t.servicesIntroHighlight}</span>
              {t.servicesIntroAfter}
            </p>
          </div>
          <div className="product-grid">
            <article className="product-card">
              <p className="num">01</p>
              <h3>{t.card1Title}</h3>
              <p>{t.card1Body}</p>
              <Link className="text-link" href={href(routes.services)}>
                {t.card1Link}
              </Link>
            </article>
            <article className="product-card">
              <p className="num">02</p>
              <h3>{t.card2Title}</h3>
              <p>
                {t.card2BodyBefore}
                <span className="nb">{t.card2BodyHighlight}</span>
              </p>
              <Link className="text-link" href={href(routes.workspaces)}>
                {t.card2Link}
              </Link>
            </article>
            <article className="product-card">
              <p className="num">03</p>
              <h3>{t.card3Title}</h3>
              <p>
                {t.card3BodyBefore}
                <span className="nb">{t.card3BodyHighlight}</span>
              </p>
              <Link className="text-link" href={href(routes.servicedOffice)}>
                {t.card3Link}
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="trust" id="about" aria-labelledby="about-title">
        <div className="wrap">
          <div className="section-head">
            <p className="section-label">{t.aboutLabel}</p>
            <h2 id="about-title">{t.aboutTitle}</h2>
            <p>{t.aboutIntro}</p>
          </div>
          <dl className="trust-facts">
            <div>
              <dt>{dict.legal.entityLabel}</dt>
              <dd>
                {dict.legal.entityEn}
                <br />
                {dict.legal.entityLocal}
              </dd>
            </div>
            <div>
              <dt>{dict.legal.qualificationLabel}</dt>
              <dd>{dict.legal.licenseType}</dd>
            </div>
            <div>
              <dt>{dict.legal.licenseLabel}</dt>
              <dd>{dict.legal.licenseNumber}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section section-wash" id="workspaces" aria-labelledby="workspaces-title">
        <div className="wrap">
          <div className="section-head">
            <p className="section-label">{t.workspacesLabel}</p>
            <h2 id="workspaces-title">
              {t.workspacesTitleLine1}
              <br />
              {t.workspacesTitleLine2}
            </h2>
            <p>{t.workspacesIntro}</p>
          </div>

          <div className="space-types">
            <Link className="space-type" href={href(routes.virtualOffice)}>
              <span className="idx">01</span>
              <strong>{t.typeVirtual}</strong>
            </Link>
            <Link className="space-type" href={href(routes.coworking)}>
              <span className="idx">02</span>
              <strong>{t.typeCowork}</strong>
            </Link>
            <Link className="space-type" href={href(routes.servicedOffice)}>
              <span className="idx">03</span>
              <strong>{t.typeServiced}</strong>
            </Link>
          </div>

          <div className="space-grid">
            <figure className="space-card" id="space-virtual">
              <SpaceArt kind="virtual" label={dict.a11y.spaceVirtual} badge={dict.common.demoBadge} />
              <figcaption>
                <h3>{t.spaceVirtualTitle}</h3>
                <p>{t.spaceVirtualBody}</p>
              </figcaption>
            </figure>
            <figure className="space-card" id="space-cowork">
              <SpaceArt kind="cowork" label={dict.a11y.spaceCowork} badge={dict.common.demoBadge} />
              <figcaption>
                <h3>{t.spaceCoworkTitle}</h3>
                <p>
                  {t.spaceCoworkBodyBefore}
                  <span className="nb">{t.spaceCoworkBodyHighlight}</span>
                </p>
              </figcaption>
            </figure>
            <figure className="space-card" id="space-serviced">
              <SpaceArt kind="serviced" label={dict.a11y.spaceServiced} badge={dict.common.demoBadge} />
              <figcaption>
                <h3>{t.spaceServicedTitle}</h3>
                <p>
                  {t.spaceServicedBodyBefore}
                  <span className="nb">{t.spaceServicedBodyHighlight}</span>
                </p>
              </figcaption>
            </figure>
          </div>
          <p className="space-note">{t.spaceNote}</p>
        </div>
      </section>

      <WhyUs locale={locale} />
      <CentreTeaser locale={locale} />

      <section className="section" id="contact" aria-labelledby="contact-title">
        <div className="wrap contact-grid">
          <div className="contact-copy">
            <p className="section-label">{t.contactLabel}</p>
            <h2 id="contact-title">{t.contactTitle}</h2>
            <p>{t.contactIntro}</p>
          </div>
          <LeadForm dict={dict} variant="home" locale={locale} sourcePage="/" />
        </div>
      </section>
      <div className="wrap" style={{ paddingBottom: 48 }}>
        <FaqList locale={locale} topics={["general", "visit"]} />
      </div>
      <InsightTeaser locale={locale} />
    </main>
  );
}
