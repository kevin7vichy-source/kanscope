import Page, { generateMetadata as buildMetadata } from "../../[locale]/company-formation/page";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildMetadata({ params: Promise.resolve({ locale: "zh-HK" }) });
}

export default async function DefaultLocalePage() {
  return Page({ params: Promise.resolve({ locale: "zh-HK" }) });
}
