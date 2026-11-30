import LocalePage, { generateMetadata as generateLocaleMetadata } from "@/app/(locale)/[locale]/insights/[slug]/page";
import { insightSlugs } from "@/lib/test-copy";

export function generateStaticParams() {
  if (process.env.PAGES_EXPORT !== "1") return [];
  return insightSlugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export function generateMetadata({ params }: Props) {
  return params.then(({ slug }) =>
    generateLocaleMetadata({ params: Promise.resolve({ locale: "zh-HK", slug }) }),
  );
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <LocalePage params={Promise.resolve({ locale: "zh-HK", slug })} />;
}
