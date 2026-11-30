import Page, { generateMetadata as buildMetadata } from "../../../[locale]/locations/[slug]/page";
import { locations } from "@/lib/test-copy";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return locations.map((centre) => ({ slug: centre.slug }));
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
