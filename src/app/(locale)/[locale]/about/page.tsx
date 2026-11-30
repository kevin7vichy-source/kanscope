import { getPublicDictionary } from "@/lib/cms/overlay";
import { parseLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";
import { testMedia } from "@/lib/test-media";
import { WhyUs } from "@/components/WhyUs";
import { SectionMedia } from "@/components/SectionMedia";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = parseLocale((await params).locale);
  return buildMetadata(locale, await getPublicDictionary(locale), "about");
}

export default async function AboutPage({ params }: Props) {
  const locale = parseLocale((await params).locale);
  const dict = await getPublicDictionary(locale);
  const t = dict.aboutPage;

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
          <SectionMedia locale={locale} src={testMedia.reception} alt={t.title} />
          <div className="section-head">
            <h2>{t.brandTitle}</h2>
            <p>{t.brandBody}</p>
          </div>
          <h2 className="section-label">{t.entitiesTitle}</h2>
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
          <p className="caveat">
            {t.alsoNote} {dict.legal.alsoEn} / {dict.legal.alsoLocal}
          </p>
          <div className="section-head" style={{ marginTop: 72, marginBottom: 0 }}>
            <h2>{t.complianceTitle}</h2>
            <p>{t.complianceBody}</p>
          </div>
        </div>
      </section>
      <WhyUs locale={locale} />
    </main>
  );
}
