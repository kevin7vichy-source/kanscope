import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { hasValue } from "@/lib/site-config";
import { loc, tCopy } from "@/lib/test-copy";
import { getPublicSettings, whatsappHref } from "@/lib/cms/public";

export async function ContactChannels({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const settings = await getPublicSettings();
  const { phone, email, whatsapp, address, hours } = settings.contact;
  const testSuffix = settings.testMode ? `（${loc(tCopy.testBadge, locale)}）` : "";
  const items: { label: string; href?: string; text: string }[] = [];

  if (hasValue(phone)) {
    items.push({
      label: `${dict.contactPage.phoneLabel}${testSuffix}`,
      href: `tel:${phone.replace(/[\s()-]/g, "")}`,
      text: `${phone}${testSuffix}`,
    });
  }
  if (hasValue(email)) {
    items.push({
      label: `${dict.contactPage.emailLabel}${testSuffix}`,
      href: `mailto:${email}`,
      text: `${email}${testSuffix}`,
    });
  }
  const wa = whatsappHref(whatsapp);
  if (wa && hasValue(whatsapp)) {
    items.push({
      label: `${dict.contactPage.whatsappLabel}${testSuffix}`,
      href: wa,
      text: `${whatsapp}${testSuffix}`,
    });
  }
  if (hasValue(address[locale])) {
    const addressLabel = locale === "en" ? "Address" : "地址";
    items.push({
      label: `${addressLabel}${testSuffix}`,
      text: address[locale],
    });
  }
  if (hasValue(hours[locale])) {
    items.push({
      label: `${dict.contactPage.hoursLabel}${testSuffix}`,
      text: hours[locale],
    });
  }

  if (items.length === 0) {
    return (
      <div>
        {settings.testMode ? <p className="caveat">{loc(tCopy.banner, locale)}</p> : null}
        <p className="caveat">{dict.contactPage.noChannels}</p>
      </div>
    );
  }

  return (
    <div>
      {settings.testMode ? <p className="caveat">{loc(tCopy.banner, locale)}</p> : null}
      <ul className="channel-list">
        {items.map((item) => (
          <li key={item.label}>
            <div className="label">{item.label}</div>
            {item.href ? <a href={item.href}>{item.text}</a> : <div>{item.text}</div>}
          </li>
        ))}
      </ul>
    </div>
  );
}
