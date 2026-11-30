import type { ReactNode } from "react";
import type { Metadata } from "next";
import { publicAsset } from "@/lib/base-path";
import { DocumentShell } from "@/components/DocumentShell";
import "../globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  icons: {
    icon: [{ url: publicAsset("/favicon-32.png"), type: "image/png", sizes: "32x32" }],
    apple: [{ url: publicAsset("/apple-touch-icon.png") }],
  },
};

export default function AdminDocumentLayout({ children }: { children: ReactNode }) {
  return <DocumentShell locale="sc">{children}</DocumentShell>;
}
