import type { Locale } from "@/lib/i18n";
import { SectionMedia } from "@/components/SectionMedia";
import { loc, tCopy, whyItems } from "@/lib/test-copy";
import { testMedia } from "@/lib/test-media";

export function WhyUs({ locale }: { locale: Locale }) {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="wrap">
        <div className="section-head">
          <p className="section-label">{loc(tCopy.testBadge, locale)}</p>
          <h2 id="why-title">{loc(tCopy.whyTitle, locale)}</h2>
          <p>{loc(tCopy.whyIntro, locale)}</p>
        </div>
        <div className="why-grid">
          <SectionMedia
            locale={locale}
            src={testMedia.reception}
            alt={loc(tCopy.imageCaption, locale)}
          />
          <ul className="why-list">
            {whyItems.map((item) => (
              <li key={loc(item.title, locale)}>
                <h3>{loc(item.title, locale)}</h3>
                <p>{loc(item.body, locale)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
