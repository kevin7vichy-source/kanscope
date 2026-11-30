import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n";

type Props = {
  locale: Locale;
  path: string;
  label: string;
  className?: string;
};

const OPTIONS: { locale: Locale; label: string; lang: string }[] = [
  { locale: "zh-HK", label: "繁", lang: "zh-HK" },
  { locale: "sc", label: "简", lang: "zh-CN" },
  { locale: "en", label: "EN", lang: "en" },
];

export function LanguageSwitcher({ locale, path, label, className }: Props) {
  return (
    <div className={className ? `lang-switch ${className}` : "lang-switch"} role="group" aria-label={label}>
      {OPTIONS.map((option) => {
        const active = option.locale === locale;
        return (
          <Link
            key={option.locale}
            href={localizeHref(option.locale, path)}
            hrefLang={option.lang}
            lang={option.lang}
            className={active ? "is-active" : undefined}
            aria-current={active ? "true" : undefined}
          >
            {option.label}
          </Link>
        );
      })}
    </div>
  );
}
