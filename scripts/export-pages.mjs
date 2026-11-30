import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, sep } from "node:path";

const root = process.cwd();
const stashRoot = join(root, ".static-stash");
const originals = new Map();

const adminStub = `import Link from "next/link";

export const dynamic = "force-static";

export default function AdminUnavailable() {
  return (
    <main style={{ maxWidth: 720, margin: "4rem auto", padding: "0 1.5rem", fontFamily: "sans-serif", lineHeight: 1.6 }}>
      <h1>管理后台不在这个预览里</h1>
      <p>
        这是 GitHub Pages 上的静态测试预览，只包含公众页面。管理后台、收件箱和表单提交都不可用，这里也没有登录。
      </p>
      <p>This static test preview does not include the admin, the inbox, or form submission.</p>
      <p>
        <Link href="/">返回公众首页</Link>
      </p>
    </main>
  );
}
`;

const submitStub = `export type FormState = {
  ok: boolean;
  message?: string;
  errors?: {
    services?: string;
    name?: string;
    email?: string;
    phone?: string;
  };
};

export async function submitPublicForm(): Promise<FormState> {
  return {
    ok: false,
    message: "Forms are not available on this static preview.",
  };
}
`;

function keep(rel) {
  if (originals.has(rel)) return;
  const dest = join(stashRoot, "files", rel);
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(join(root, rel), dest, { recursive: true });
  originals.set(rel, dest);
}

function restore() {
  for (const [rel, src] of originals) {
    const dest = join(root, rel);
    rmSync(dest, { recursive: true, force: true });
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(src, dest, { recursive: true });
  }
  rmSync(stashRoot, { recursive: true, force: true });
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".next" || name === ".git" || name === ".static-stash" || name === "out") {
      continue;
    }
    const abs = join(dir, name);
    if (statSync(abs).isDirectory()) walk(abs, out);
    else out.push(abs);
  }
  return out;
}

function localeFor(relPosix) {
  if (relPosix === "admin" || relPosix.startsWith("admin/")) return { locale: "sc", lang: "zh-CN" };
  if (relPosix === "sc" || relPosix.startsWith("sc/")) return { locale: "sc", lang: "zh-CN" };
  if (relPosix === "en" || relPosix.startsWith("en/")) return { locale: "en", lang: "en" };
  return { locale: "zh-HK", lang: "zh-HK" };
}

function patchHtmlTree(dir) {
  for (const name of readdirSync(dir)) {
    const abs = join(dir, name);
    if (statSync(abs).isDirectory()) {
      patchHtmlTree(abs);
      continue;
    }
    if (!name.endsWith(".html")) continue;
    const relPosix = relative(join(root, "out"), abs).split(sep).join("/");
    const { locale, lang } = localeFor(relPosix);
    const html = readFileSync(abs, "utf8").replace(/<html\b([^>]*)>/, (_match, attrs) => {
      const cleaned = String(attrs)
        .replace(/\s+lang="[^"]*"/g, "")
        .replace(/\s+data-locale="[^"]*"/g, "");
      return `<html lang="${lang}" data-locale="${locale}"${cleaned}>`;
    });
    writeFileSync(abs, html);
  }
}

function prepareTree() {
  rmSync(stashRoot, { recursive: true, force: true });
  mkdirSync(stashRoot, { recursive: true });

  for (const rel of ["src/app/admin", "src/app/media", "src/middleware.ts"]) {
    if (!existsSync(join(root, rel))) continue;
    keep(rel);
    rmSync(join(root, rel), { recursive: true, force: true });
  }

  const swaps = [
    ["src/app/layout.static.tsx", "src/app/layout.tsx"],
    ["src/app/not-found.static.tsx", "src/app/not-found.tsx"],
    ["src/app/[locale]/not-found.static.tsx", "src/app/[locale]/not-found.tsx"],
  ];
  for (const [from, to] of swaps) {
    keep(to);
    cpSync(join(root, from), join(root, to));
    keep(from);
    rmSync(join(root, from));
  }

  mkdirSync(join(root, "src/app/admin"), { recursive: true });
  writeFileSync(join(root, "src/app/admin/page.tsx"), adminStub);

  keep("src/lib/forms/submit.ts");
  writeFileSync(join(root, "src/lib/forms/submit.ts"), submitStub);

  for (const abs of walk(join(root, "src"))) {
    const rel = relative(root, abs);
    if (rel.startsWith(`src${sep}app${sep}admin`)) continue;
    if (!abs.endsWith(".ts") && !abs.endsWith(".tsx")) continue;
    const original = readFileSync(abs, "utf8");
    let text = original.replaceAll(
      'export const dynamic = "force-dynamic";',
      'export const dynamic = "force-static";',
    );
    text = text.replaceAll("noStore();", "void 0;");
    if (!text.includes("noStore(")) {
      text = text.replace(/import \{ unstable_noStore as noStore \} from "next\/cache";\r?\n/, "");
    }
    if (rel.includes("[slug]") && rel.endsWith("page.tsx") && !text.includes("export const dynamicParams")) {
      text = text.replace(
        'export const dynamic = "force-static";',
        'export const dynamic = "force-static";\nexport const dynamicParams = false;\n',
      );
    }
    if (text === original) continue;
    keep(rel);
    writeFileSync(abs, text);
  }
}

let exitCode = 0;
try {
  prepareTree();
  const result = spawnSync("pnpm", ["exec", "next", "build"], {
    cwd: root,
    stdio: "inherit",
    env: {
      ...process.env,
      KAN_STATIC: "1",
      NEXT_PUBLIC_STATIC_PREVIEW: "1",
      NEXT_PUBLIC_BASE_PATH: "/kanscope",
      NEXT_PUBLIC_SITE_ORIGIN: "https://kevin7vichy-source.github.io",
    },
  });
  exitCode = result.status ?? 1;
  if (exitCode === 0) {
    const outDir = join(root, "out");
    writeFileSync(join(outDir, ".nojekyll"), "");
    if (existsSync(join(outDir, "CNAME"))) rmSync(join(outDir, "CNAME"));
    patchHtmlTree(outDir);
    console.log("static export written to out/");
  }
} finally {
  restore();
}

process.exit(exitCode);
