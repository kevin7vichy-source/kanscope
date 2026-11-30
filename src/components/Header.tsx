"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Dictionary } from "@/lib/dictionaries";
import { withBasePath } from "@/lib/base-path";
import { localizeHref, routes, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  path: string;
  dict: Dictionary;
};

function sectionOf(path: string): "services" | "workspaces" | "about" | "contact" | null {
  if (
    path.startsWith("/services") ||
    path.startsWith("/company-formation") ||
    path.startsWith("/company-secretary") ||
    path.startsWith("/pricing")
  ) {
    return "services";
  }
  if (
    path.startsWith("/workspaces") ||
    path.startsWith("/virtual-office") ||
    path.startsWith("/coworking") ||
    path.startsWith("/serviced-office") ||
    path.startsWith("/locations")
  ) {
    return "workspaces";
  }
  if (path.startsWith("/about")) return "about";
  if (path.startsWith("/contact") || path.startsWith("/visit")) return "contact";
  return null;
}

export function Header({ locale, path, dict }: Props) {
  const [open, setOpen] = useState(false);
  const navId = useId();
  const current = sectionOf(path);
  const href = (p: string) => localizeHref(locale, p);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const links = [
    { href: href(routes.services), label: dict.nav.services, key: "services" as const },
    { href: href(routes.workspaces), label: dict.nav.workspaces, key: "workspaces" as const },
    { href: href(routes.about), label: dict.nav.about, key: "about" as const },
    { href: href(routes.contact), label: dict.nav.contact, key: "contact" as const },
  ];

  return (
    <header className={open ? "site-header is-open" : "site-header"}>
      <div className="wrap header-inner">
        <Link className="logo" href={href(routes.home)}>
          {/* Brand mark is a delivered SVG; next/image is not used so the file is served unchanged. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBasePath("/brand/KanScope-logo.svg")} width={375} height={293} alt="KanScope" />
        </Link>

        <nav className="nav-main" id={navId} aria-label={dict.a11y.mainNav}>
          <ul>
            {links.map((link) => (
              <li key={link.key}>
                <Link href={link.href} className={current === link.key ? "is-current" : undefined}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="nav-panel-cta">
            <Link className="btn btn-ghost" href={href(routes.visit)}>
              {dict.nav.visit}
            </Link>
            <Link className="btn btn-solid" href={href(routes.contact)}>
              {dict.nav.quote}
            </Link>
          </div>
          <LanguageSwitcher
            locale={locale}
            path={path}
            label={dict.a11y.lang}
            className="nav-panel-lang"
          />
        </nav>

        <div className="header-tools">
          <LanguageSwitcher locale={locale} path={path} label={dict.a11y.lang} />
          <div className="header-cta">
            <Link className="btn btn-ghost" href={href(routes.visit)}>
              {dict.nav.visit}
            </Link>
            <Link className="btn btn-solid" href={href(routes.contact)}>
              {dict.nav.quote}
            </Link>
          </div>
        </div>

        <button
          type="button"
          className="nav-toggle-btn"
          aria-label={open ? dict.a11y.closeMenu : dict.a11y.openMenu}
          aria-expanded={open}
          aria-controls={navId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="icon" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
