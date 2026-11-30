import Link from "next/link";
import { headers } from "next/headers";
import { SiteChrome } from "@/components/SiteChrome";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { getPublicSettings } from "@/lib/cms/public";
import { defaultLocale, isLocale, localizeHref, routes, type Locale } from "@/lib/i18n";

export default async function RootNotFound() {
  const headerList = await headers();
  const raw = headerList.get("x-locale") ?? defaultLocale;
  const locale: Locale = isLocale(raw) ? raw : defaultLocale;
  const dict = await getPublicDictionary(locale);
  const settings = await getPublicSettings();
  const href = (path: string) => localizeHref(locale, path);

  return (
    <SiteChrome locale={locale} dict={dict} isTestData={settings.testMode}>
      <main id="main" className="not-found">
        <div className="wrap">
          <h1>{dict.notFoundPage.title}</h1>
          <p>{dict.notFoundPage.body}</p>
          <div className="not-found-cta">
            <Link className="btn btn-solid btn-lg" href={href(routes.home)}>
              {dict.common.backHome}
            </Link>
            <Link className="btn btn-ghost btn-lg" href={href(routes.services)}>
              {dict.common.viewServices}
            </Link>
            <Link className="btn btn-ghost btn-lg" href={href(routes.workspaces)}>
              {dict.common.viewWorkspaces}
            </Link>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
