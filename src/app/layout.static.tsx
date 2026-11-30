import type { ReactNode } from "react";
import localFont from "next/font/local";
import { withBasePath } from "@/lib/base-path";
import { getDictionary } from "@/lib/dictionaries";
import "./globals.css";

/**
 * Root layout used only while `pnpm export:pages` builds the GitHub Pages preview.
 * It does not call headers(), which static export cannot prerender.
 * scripts/export-pages.mjs copies this file over layout.tsx for the duration of the build.
 */

const notoHk = localFont({
  src: [
    { path: "../fonts/NotoSansHK-Regular-subset.woff", weight: "400", style: "normal" },
    { path: "../fonts/NotoSansHK-Bold-subset.woff", weight: "700", style: "normal" },
  ],
  variable: "--font-noto-hk",
  display: "swap",
  adjustFontFallback: false,
});

const notoSc = localFont({
  src: [
    { path: "../fonts/NotoSansSC-Regular-subset.woff", weight: "400", style: "normal" },
    { path: "../fonts/NotoSansSC-Bold-subset.woff", weight: "700", style: "normal" },
  ],
  variable: "--font-noto-sc",
  display: "swap",
  adjustFontFallback: false,
});

const dict = getDictionary("zh-HK");

export const metadata = {
  title: {
    default: dict.meta.home.title,
    template: dict.meta.titleTemplate,
  },
  description: dict.meta.home.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="zh-HK"
      data-locale="zh-HK"
      className={`${notoHk.variable} ${notoSc.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light" />
        <link rel="icon" href={withBasePath("/favicon-32.png")} type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href={withBasePath("/apple-touch-icon.png")} />
      </head>
      <body>{children}</body>
    </html>
  );
}
