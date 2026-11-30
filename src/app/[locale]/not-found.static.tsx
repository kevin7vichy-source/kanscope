import Link from "next/link";
import { getPublicDictionary } from "@/lib/cms/overlay";
import { defaultLocale, localizeHref, routes } from "@/lib/i18n";

/** Swapped over [locale]/not-found.tsx for the static export. No request headers. */
export default async function LocaleNotFound() {
  const locale = defaultLocale;
  const dict = await getPublicDictionary(locale);
  const href = (path: string) => localizeHref(locale, path);

  return (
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
  );
}
