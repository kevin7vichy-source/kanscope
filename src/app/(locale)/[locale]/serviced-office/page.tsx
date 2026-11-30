import Link from "next/link";
import { SpaceArt } from "@/components/SpaceArt";
import { Subnav } from "@/components/Subnav";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { localizeHref, routes } from "@/lib/i18n";
import { workspacesSubnav } from "@/lib/nav-data";
import { parseLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";
import { CentreTeaser } from "@/components/CentreTeaser";
import { loc, tCopy } from "@/lib/test-copy";
import { testMedia } from "@/lib/test-media";
import { TestPriceFor } from "@/components/PriceMark";
import { SectionMedia } from "@/components/SectionMedia";
import { FaqList } from "@/components/FaqList";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = parseLocale((await params).locale);
  return buildMetadata(locale, await getPublicDictionary(locale), "servicedOffice");
}

export default async function Page({ params }: Props) {
  const locale = parseLocale((await params).locale);
  const dict = await getPublicDictionary(locale);
  const t = dict.servicedPage;
  const href = (path: string) => localizeHref(locale, path);

  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <p className="section-label">{t.label}</p>
          <h1>{t.title}</h1>
          <p className="page-hero-lead">{t.intro}</p>
          <TestPriceFor locale={locale} id="serviced" />
          <p className="section-disclaimer">{loc(tCopy.samplePrice, locale)} · {loc(tCopy.govFeesNote, locale)}</p>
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
          <Subnav locale={locale} items={workspacesSubnav(dict, routes.servicedOffice, locale)} />
          <SectionMedia locale={locale} src={testMedia.privateOffice} alt={dict.a11y.spaceServiced} />
          <ul className="point-list">
            {t.points.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="caveat">{t.upgrade}</p>

          <h2 style={{ marginTop: 48 }}>{loc(tCopy.meetingTitle, locale)}</h2>
          <p className="page-hero-lead">{loc(tCopy.meetingBody, locale)}</p>
          <TestPriceFor locale={locale} id="meeting" />
          <SectionMedia locale={locale} src={testMedia.meetingRoom} alt={loc(tCopy.meetingTitle, locale)} />
          <div className="space-page-art">
            <SpaceArt kind="serviced" label={dict.a11y.spaceServiced} badge={dict.common.demoBadge} />
          </div>
        </div>
      </section>
      <CentreTeaser locale={locale} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <FaqList locale={locale} topics={["workspaces", "general"]} />
        </div>
      </section>
    </main>
  );
}
