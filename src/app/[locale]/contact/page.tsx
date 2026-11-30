import { ContactChannels } from "@/components/ContactChannels";
import { LeadForm } from "@/components/LeadForm";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { parseLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";
import { testMedia } from "@/lib/test-media";
import { SectionMedia } from "@/components/SectionMedia";
import { FaqList } from "@/components/FaqList";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = parseLocale((await params).locale);
  return buildMetadata(locale, await getPublicDictionary(locale), "contact");
}

export default async function ContactPage({ params }: Props) {
  const locale = parseLocale((await params).locale);
  const dict = await getPublicDictionary(locale);
  const t = dict.contactPage;
  // Query-string prefill (plan, service) runs in the browser. Static export cannot vary HTML by search params.

  return (
    <main id="main">
      <section className="section" style={{ paddingTop: 72 }}>
        <div className="wrap contact-grid">
          <div className="contact-copy">
            <p className="section-label">{t.label}</p>
            <h2>{t.title}</h2>
            <p>{t.intro}</p>
            <SectionMedia locale={locale} src={testMedia.mailDesk} alt={t.title} />
            <ContactChannels dict={dict} locale={locale} />
          </div>
          <LeadForm
            dict={dict}
            variant="contact"
            locale={locale}
            sourcePage={locale === "zh-HK" ? "/contact" : `/${locale}/contact`}
            initialServices={[]}
            initialInterest=""
          />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <FaqList locale={locale} topics={["general"]} />
        </div>
      </section>
    </main>
  );
}
