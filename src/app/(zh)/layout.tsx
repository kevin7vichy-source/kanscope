import type { ReactNode } from "react";
import { DocumentShell } from "@/components/DocumentShell";
import { PublicShell } from "@/components/PublicShell";
import { rootMetadata } from "@/lib/root-metadata";
import "../globals.css";

export const metadata = rootMetadata("zh-HK");

export const dynamic = "force-dynamic";

export default function ZhLayout({ children }: { children: ReactNode }) {
  return (
    <DocumentShell locale="zh-HK">
      <PublicShell locale="zh-HK">{children}</PublicShell>
    </DocumentShell>
  );
}
