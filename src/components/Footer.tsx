import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Dictionary } from "@/lib/dictionaries";
import { withBasePath } from "@/lib/base-path";
import { localizeHref, routes, type Locale } from "@/lib/i18n";
import { loc, tCopy } from "@/lib/test-copy";

type Props = {
  locale: Locale;
  path: string;
  dict: Dictionary;
};

export function Footer({ locale, path, dict }: Props) {
  const href = (p: string) => localizeHref(locale, p);
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link className="footer-logo" href={href(routes.home)}>
              {/* Brand mark is a delivered SVG; next/image is not used so the file is served unchanged. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBasePath("/brand/KanScope-logo.svg")} width={375} height={293} alt="KanScope" />
            </Link>
            <div className="footer-legal">
              <p>
                {dict.legal.entityEn}
                <br />
                {dict.legal.entityLocal}
              </p>
              <p className="license">
                {dict.footer.license}
                <br />
                {dict.footer.licenseNumberLabel} {dict.legal.licenseNumber}
              </p>
              <p className="also">
                {dict.legal.alsoEn}
                <br />
                {dict.legal.alsoLocal}
              </p>
            </div>
          </div>
          <nav className="footer-nav" aria-label={dict.a11y.footerNav}>
            <Link href={href(routes.services)}>{dict.nav.services}</Link>
            <Link href={href(routes.workspaces)}>{dict.nav.workspaces}</Link>
            <Link href={href(routes.about)}>{dict.nav.about}</Link>
            <Link href={href(routes.contact)}>{dict.nav.contact}</Link>
            <Link href={href(routes.locations)}>{loc(tCopy.locationsNav, locale)}</Link>
            <Link href={href(routes.insights)}>{loc(tCopy.insightsNav, locale)}</Link>
            <Link href={href(routes.faq)}>{loc(tCopy.faqNav, locale)}</Link>
            <Link href={href(routes.privacy)}>{dict.footer.privacy}</Link>
            <Link href={href(routes.terms)}>{dict.footer.terms}</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>{dict.footer.copyright}</p>
          <LanguageSwitcher locale={locale} path={path} label={dict.a11y.lang} />
        </div>
      </div>
    </footer>
  );
}
