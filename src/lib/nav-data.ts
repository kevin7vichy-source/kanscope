import type { Dictionary } from "@/lib/dictionaries";
import { routes } from "@/lib/i18n";
import type { SubnavItem } from "@/components/Subnav";
import { loc, tCopy } from "@/lib/test-copy";
import type { Locale } from "@/lib/i18n";

export function servicesSubnav(dict: Dictionary, current: string): SubnavItem[] {
  return [
    { href: routes.services, label: dict.subnav.servicesOverview, current: current === routes.services },
    { href: routes.companyFormation, label: dict.formationPage.label, current: current === routes.companyFormation },
    { href: routes.companySecretary, label: dict.secretaryPage.label, current: current === routes.companySecretary },
    { href: routes.pricing, label: dict.pricingPage.label, current: current === routes.pricing },
  ];
}

export function workspacesSubnav(dict: Dictionary, current: string, locale: Locale = "zh-HK"): SubnavItem[] {
  return [
    { href: routes.workspaces, label: dict.subnav.workspacesOverview, current: current === routes.workspaces },
    { href: routes.virtualOffice, label: dict.virtualPage.label, current: current === routes.virtualOffice },
    { href: routes.coworking, label: dict.coworkPage.label, current: current === routes.coworking },
    { href: routes.servicedOffice, label: dict.servicedPage.label, current: current === routes.servicedOffice },
    { href: routes.locations, label: loc(tCopy.locationsNav, locale), current: current === routes.locations || current.startsWith(routes.locations + "/") },
  ];
}
