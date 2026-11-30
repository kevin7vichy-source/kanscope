import Link from "next/link";
import { Subnav } from "@/components/Subnav";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { localizeHref, routes } from "@/lib/i18n";
import { servicesSubnav } from "@/lib/nav-data";
import { parseLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";
import { loc, tCopy } from "@/lib/test-copy";
import { testMedia } from "@/lib/test-media";
import { TestPriceFor } from "@/components/PriceMark";
import { SectionMedia } from "@/components/SectionMedia";
import { FaqList } from "@/components/FaqList";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = parseLocale((await params).locale);
  return buildMetadata(locale, await getPublicDictionary(locale), "companySecretary");
}

export default async function SecretaryPage({ params }: Props) {
  const locale = parseLocale((await params).locale);
  const dict = await getPublicDictionary(locale);
  const t = dict.secretaryPage;
  const href = (path: string) => localizeHref(locale, path);

  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <p className="section-label">{t.label}</p>
          <h1>{t.title}</h1>
          <p className="page-hero-lead">{t.intro}</p>
          <TestPriceFor locale={locale} id="secretary" />
          <p className="section-disclaimer">{loc(tCopy.govFeesNote, locale)}</p>
          <div className="page-hero-cta">
            <Link className="btn btn-solid btn-lg" href={href(`${routes.contact}?plan=secretary`)}>
              {dict.common.getQuote}
            </Link>
            <Link className="btn btn-ghost btn-lg" href={href(routes.pricing)}>
              {dict.common.viewPricing}
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Subnav locale={locale} items={servicesSubnav(dict, routes.companySecretary)} />
          <SectionMedia locale={locale} src={testMedia.mailDesk} alt={t.title} />
          <div className="split-2">
            <div className="include-box">
              <h3>{t.includeTitle}</h3>
              <ul>
                {t.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="include-box excludes">
              <h3>{t.excludeTitle}</h3>
              <ul>
                {t.excludes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="caveat">{t.note}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <FaqList locale={locale} topics={["secretary", "general"]} />
        </div>
      </section>
    </main>
  );
}
