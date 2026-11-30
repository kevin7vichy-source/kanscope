import type { Locale } from "@/lib/i18n";
import { loc, tCopy } from "@/lib/test-copy";
import { getPublishedFaqsByTopics } from "@/lib/cms/public";
import { getHero } from "@/lib/cms/overlay";

export async function FaqList({
  locale,
  topics,
}: {
  locale: Locale;
  topics: string[];
}) {
  const items = await getPublishedFaqsByTopics(topics);
  if (items.length === 0) return null;
  const hero = await getHero(locale, "faq");
  return (
    <section className="faq-block" aria-labelledby="faq-title">
      <h2 id="faq-title">{hero.title}</h2>
      <p className="faq-intro">{hero.lead || loc(tCopy.faqIntro, locale)}</p>
      <div className="faq-list">
        {items.map((item) => (
          <details key={`${item.id}-${loc(item.q, locale)}`}>
            <summary>{loc(item.q, locale)}</summary>
            <p>{loc(item.a, locale)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
