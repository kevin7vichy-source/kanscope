import type { Locale } from "@/lib/i18n";
import { loc, tCopy } from "@/lib/test-copy";

export function TestBanner({ locale, visible }: { locale: Locale; visible: boolean }) {
  if (!visible) return null;
  return (
    <div className="test-banner" role="note">
      <div className="wrap">{loc(tCopy.banner, locale)}</div>
    </div>
  );
}
