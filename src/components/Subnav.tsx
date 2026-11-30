import Link from "next/link";
import { localizeHref, type Locale } from "@/lib/i18n";

export type SubnavItem = { href: string; label: string; current?: boolean };

export function Subnav({ locale, items }: { locale: Locale; items: SubnavItem[] }) {
  return (
    <ul className="subnav">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={localizeHref(locale, item.href)}
            className={item.current ? "is-current" : undefined}
            aria-current={item.current ? "page" : undefined}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
