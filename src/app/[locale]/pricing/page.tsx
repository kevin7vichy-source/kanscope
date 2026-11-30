import Link from "next/link";
import { Subnav } from "@/components/Subnav";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { localizeHref, planValues, routes, type PlanValue } from "@/lib/i18n";
import { servicesSubnav } from "@/lib/nav-data";
import { parseLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";
import { loc, tCopy } from "@/lib/test-copy";
import { testMedia } from "@/lib/test-media";
import { TestPriceFor } from "@/components/PriceMark";
import { SectionMedia } from "@/components/SectionMedia";
import { FaqList } from "@/components/FaqList";
import { getPublicSettings } from "@/lib/cms/public";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = parseLocale((await params).locale);
  return buildMetadata(locale, await getPublicDictionary(locale), "pricing");
}

export default async function PricingPage({ params }: Props) {
  const locale = parseLocale((await params).locale);
  const dict = await getPublicDictionary(locale);
  const settings = await getPublicSettings();
  const t = dict.pricingPage;
  const href = (path: string) => localizeHref(locale, path);

  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <p className="section-label">{t.label}</p>
          <h1>{t.title}</h1>
          <p className="page-hero-lead">{t.intro}</p>
          {settings.testMode ? (
            <p className="section-disclaimer">{loc(tCopy.samplePrice, locale)} · {loc(tCopy.govFeesNote, locale)}</p>
          ) : (
            <p className="section-disclaimer">{loc(tCopy.govFeesNote, locale)}</p>
          )}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Subnav locale={locale} items={servicesSubnav(dict, routes.pricing)} />
          <SectionMedia locale={locale} src={testMedia.documents} alt={t.title} />
          <div className="plan-grid">
            {planValues.map((key: PlanValue, index) => {
              const plan = t.plans[key];
              return (
                <article className="plan-card" key={key}>
                  <p className="num" style={{ fontSize: 13, letterSpacing: "0.08em", color: "var(--muted)", marginBottom: 20 }}>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3>{plan.name}</h3>
                  <p className="for-whom">
                    <span className="plan-label" style={{ display: "block", marginBottom: 4 }}>{t.forWhom}</span>
                    {plan.forWhom}
                  </p>
                  <div className="include-box">
                    <p className="plan-label">{t.includes}</p>
                    <ul>
                      {plan.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="include-box excludes">
                    <p className="plan-label">{t.excludes}</p>
                    <ul>
                      {plan.excludes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="gov-note">{dict.common.govFeesExtra}</p>
                  <TestPriceFor locale={locale} id={key} />
                  <Link className="btn btn-solid" href={href(`${routes.contact}?plan=${key}`)}>
                    {dict.common.applyPlan}
                  </Link>
                </article>
              );
            })}
          </div>
          <h2 className="section-label" style={{ marginTop: 72 }}>{loc(tCopy.centresTitle, locale)}</h2>
          <div className="split-2" style={{ marginTop: 24 }}>
            <div>
              <h3>{dict.home.typeVirtual}</h3>
              <TestPriceFor locale={locale} id="virtual" />
            </div>
            <div>
              <h3>{dict.home.typeCowork}</h3>
              <TestPriceFor locale={locale} id="cowork" />
            </div>
            <div>
              <h3>{dict.home.typeServiced}</h3>
              <TestPriceFor locale={locale} id="serviced" />
            </div>
            <div>
              <h3>{loc(tCopy.meetingTitle, locale)}</h3>
              <TestPriceFor locale={locale} id="meeting" />
            </div>
          </div>
          <p className="section-disclaimer">{t.disclaimer} {loc(tCopy.govFeesNote, locale)}</p>
          <FaqList locale={locale} topics={["pricing", "general"]} />
        </div>
      </section>
    </main>
  );
}
