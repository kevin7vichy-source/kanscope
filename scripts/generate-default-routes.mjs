import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const root = "src/app/(default)";
const pages = [
  "",
  "about",
  "company-formation",
  "company-secretary",
  "contact",
  "coworking",
  "faq",
  "insights",
  "locations",
  "pricing",
  "privacy",
  "serviced-office",
  "services",
  "terms",
  "virtual-office",
  "visit",
  "workspaces",
];

const slugs = [
  { route: "locations/[slug]", list: "locations", item: "centre" },
  { route: "insights/[slug]", list: "insights", item: "article" },
];

function relImport(route) {
  const segments = ["(default)", ...route.split("/").filter(Boolean)];
  const ups = segments.map(() => "..").join("/");
  const target = route ? `[locale]/${route}/page` : `[locale]/page`;
  return `${ups}/${target}`;
}

function plain(route) {
  return `import Page, { generateMetadata as buildMetadata } from "${relImport(route)}";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildMetadata({ params: Promise.resolve({ locale: "zh-HK" }) });
}

export default async function DefaultLocalePage() {
  return Page({ params: Promise.resolve({ locale: "zh-HK" }) });
}
`;
}

function slug({ route, list, item }) {
  return `import Page, { generateMetadata as buildMetadata } from "${relImport(route)}";
import { ${list} } from "@/lib/test-copy";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return ${list}.map((${item}) => ({ slug: ${item}.slug }));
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
`;
}

for (const route of pages) {
  const file = join(root, route, "page.tsx");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, plain(route));
}

for (const entry of slugs) {
  const file = join(root, entry.route, "page.tsx");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, slug(entry));
}

console.log(`wrote ${pages.length + slugs.length} default-locale routes`);
