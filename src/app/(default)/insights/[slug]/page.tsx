import Page, { generateMetadata as buildMetadata } from "../../../[locale]/insights/[slug]/page";
import { insights } from "@/lib/test-copy";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return buildMetadata({
    params: params.then((value) => ({ locale: "zh-HK", slug: value.slug })),
  });
}

export default async function DefaultLocalePage({ params }: Props) {
  return Page({
    params: params.then((value) => ({ locale: "zh-HK", slug: value.slug })),
  });
}
