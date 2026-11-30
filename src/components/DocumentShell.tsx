import type { ReactNode } from "react";
import localFont from "next/font/local";
import { htmlLang, type Locale } from "@/lib/i18n";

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

export function DocumentShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const font = locale === "sc" ? notoSc : notoHk;
  return (
    <html lang={htmlLang(locale)} className={font.variable}>
      <body className={font.className}>{children}</body>
    </html>
  );
}
