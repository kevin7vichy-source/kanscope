import Link from "next/link";
import { Subnav } from "@/components/Subnav";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { localizeHref, routes } from "@/lib/i18n";
import { servicesSubnav } from "@/lib/nav-data";
import { parseLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";
import { testMedia } from "@/lib/test-media";
import { SectionMedia } from "@/components/SectionMedia";
import { FaqList } from "@/components/FaqList";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = parseLocale((await params).locale);
  return buildMetadata(locale, await getPublicDictionary(locale), "services");
}

export default async function ServicesPage({ params }: Props) {
  const locale = parseLocale((await params).locale);
  const dict = await getPublicDictionary(locale);
  const t = dict.servicesPage;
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
          <Subnav locale={locale} items={servicesSubnav(dict, routes.services)} />
          <SectionMedia locale={locale} src={testMedia.documents} alt={t.title} />
          <div className="product-grid">
            <article className="product-card">
              <p className="num">01</p>
              <h3>{t.formationTitle}</h3>
              <p>{t.formationBody}</p>
              <Link className="text-link" href={href(routes.companyFormation)}>
                {t.linkFormation}
              </Link>
            </article>
            <article className="product-card">
              <p className="num">02</p>
              <h3>{t.secretaryTitle}</h3>
              <p>{t.secretaryBody}</p>
              <Link className="text-link" href={href(routes.companySecretary)}>
                {t.linkSecretary}
              </Link>
            </article>
            <article className="product-card">
              <p className="num">03</p>
              <h3>{t.pricingTitle}</h3>
              <p>{t.pricingBody}</p>
              <Link className="text-link" href={href(routes.pricing)}>
                {t.linkPricing}
              </Link>
            </article>
          </div>
          <div className="page-hero-cta" style={{ marginTop: 56 }}>
            <Link className="btn btn-solid btn-lg" href={href(routes.contact)}>
              {dict.common.getQuote}
            </Link>
            <Link className="btn btn-ghost btn-lg" href={href(routes.pricing)}>
              {dict.common.viewPricing}
            </Link>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <FaqList locale={locale} topics={["services", "general"]} />
        </div>
      </section>
    </main>
  );
}
