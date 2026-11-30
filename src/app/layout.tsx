import type { ReactNode } from "react";
import { headers } from "next/headers";
import localFont from "next/font/local";
import { withBasePath } from "@/lib/base-path";
import type { Locale } from "@/lib/i18n";
import { defaultLocale, htmlLang, isLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import "./globals.css";

const notoHk = localFont({
  src: [
    { path: "../fonts/NotoSansHK-Regular-subset.woff", weight: "400", style: "normal" },
    { path: "../fonts/NotoSansHK-Bold-subset.woff", weight: "700", style: "normal" },
  ],
  variable: "--font-noto",
  display: "swap",
  adjustFontFallback: false,
});

const notoSc = localFont({
  src: [
    { path: "../fonts/NotoSansSC-Regular-subset.woff", weight: "400", style: "normal" },
    { path: "../fonts/NotoSansSC-Bold-subset.woff", weight: "700", style: "normal" },
  ],
  variable: "--font-noto",
  display: "swap",
  adjustFontFallback: false,
});

function localeFromHeader(value: string | null): Locale {
  if (value && isLocale(value)) return value;
  return defaultLocale;
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const headerList = await headers();
  const locale = localeFromHeader(headerList.get("x-locale"));
  const font = locale === "sc" ? notoSc : notoHk;

  return (
    <html lang={htmlLang(locale)} className={font.variable}>
      <head>
        <meta name="color-scheme" content="light" />
        <link rel="icon" href={withBasePath("/favicon-32.png")} type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href={withBasePath("/apple-touch-icon.png")} />
      </head>
      <body className={font.className}>{children}</body>
    </html>
  );
}

export async function generateMetadata() {
  const headerList = await headers();
  const locale = localeFromHeader(headerList.get("x-locale"));
  const dict = getDictionary(locale);
  return {
    title: {
      default: dict.meta.home.title,
      template: dict.meta.titleTemplate,
    },
    description: dict.meta.home.description,
  };
}
