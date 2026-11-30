import LocalePage, { generateMetadata as generateLocaleMetadata } from "@/app/(locale)/[locale]/company-formation/page";

const params = Promise.resolve({ locale: "zh-HK" });

export function generateMetadata() {
  return generateLocaleMetadata({ params });
}

export default function Page() {
  return <LocalePage params={params} />;
}
