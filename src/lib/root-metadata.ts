import type { Metadata } from "next";
import { publicAsset } from "@/lib/base-path";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

export function rootMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  return {
    title: {
      default: dict.meta.home.title,
      template: dict.meta.titleTemplate,
    },
    description: dict.meta.home.description,
    icons: {
      icon: [{ url: publicAsset("/favicon-32.png"), type: "image/png", sizes: "32x32" }],
      apple: [{ url: publicAsset("/apple-touch-icon.png") }],
    },
  };
}
