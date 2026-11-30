import { withBasePath } from "@/lib/base-path";
import type { Locale } from "@/lib/i18n";
import { loc, tCopy } from "@/lib/test-copy";

type Props = {
  locale: Locale;
  src: string;
  alt: string;
  caption?: string;
  className?: string;
};

export function SectionMedia({ locale, src, alt, caption, className }: Props) {
  return (
    <figure className={className ? `section-media ${className}` : "section-media"}>
      <div className="section-media-frame">
        <span className="badge-demo">{loc(tCopy.testBadge, locale)}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={withBasePath(src)} alt={alt} width={1920} height={1080} />
      </div>
      <figcaption>{caption ?? loc(tCopy.imageCaption, locale)}</figcaption>
    </figure>
  );
}

export function MediaGallery({
  locale,
  items,
}: {
  locale: Locale;
  items: { src: string; alt: string }[];
}) {
  return (
    <div className="media-gallery">
      {items.map((item) => (
        <SectionMedia key={item.src + item.alt} locale={locale} src={item.src} alt={item.alt} />
      ))}
    </div>
  );
}
