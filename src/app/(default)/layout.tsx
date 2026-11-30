import type { ReactNode } from "react";
import { PublicShell } from "@/components/PublicShell";

export const dynamic = "force-dynamic";

/**
 * Traditional Chinese pages at the unprefixed public URLs (`/`, `/services`, …).
 * Locally, middleware rewrites those URLs to `/zh-HK/…` before this tree is reached.
 * The static GitHub Pages export has no middleware, so this tree is what gets written
 * to the site root. Simplified Chinese and English stay under `/sc` and `/en`.
 */
export default function DefaultLocaleLayout({ children }: { children: ReactNode }) {
  return <PublicShell locale="zh-HK">{children}</PublicShell>;
}
