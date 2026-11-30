import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { copyFile, mkdir, readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const hold = path.join("/tmp", `kanscope-pages-hold-${process.pid}`);
const dynamicMarker = 'export const dynamic = "force-dynamic";';
const dynamicStatic = 'export const dynamic = "force-static";';

const moves = [
  ["src/middleware.ts", "middleware.ts"],
  ["src/app/(admin)", "admin-group"],
  ["src/app/media", "media"],
];

const originals = new Map();
let restored = false;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) files.push(full);
  }
  return files;
}

async function moveAside() {
  await mkdir(hold, { recursive: true });
  for (const [from, to] of moves) {
    const src = path.join(root, from);
    if (!existsSync(src)) continue;
    await rename(src, path.join(hold, to));
  }
}

async function forceStaticSegments() {
  const files = await walk(path.join(root, "src/app"));
  for (const file of files) {
    const text = await readFile(file, "utf8");
    if (!text.includes(dynamicMarker)) continue;
    originals.set(file, text);
    await writeFile(file, text.replaceAll(dynamicMarker, dynamicStatic));
  }
}

async function swapFormAction() {
  const target = path.join(root, "src/lib/forms/submit.ts");
  originals.set(target, await readFile(target, "utf8"));
  await copyFile(path.join(root, "src/lib/forms/submit-static.ts"), target);
}

async function restore() {
  if (restored) return;
  restored = true;
  for (const [file, text] of originals) {
    await writeFile(file, text);
  }
  for (const [from, to] of [...moves].reverse()) {
    const held = path.join(hold, to);
    const dest = path.join(root, from);
    if (!existsSync(held)) continue;
    await mkdir(path.dirname(dest), { recursive: true });
    if (existsSync(dest)) await rm(dest, { recursive: true, force: true });
    await rename(held, dest);
  }
  await rm(hold, { recursive: true, force: true });
}

function runNextBuild() {
  return new Promise((resolve, reject) => {
    const child = spawn("pnpm", ["exec", "next", "build"], {
      cwd: root,
      stdio: "inherit",
      env: {
        ...process.env,
        PAGES_EXPORT: "1",
        NEXT_PUBLIC_BASE_PATH: "/kanscope",
        NEXT_PUBLIC_STATIC_EXPORT: "1",
        NEXT_PUBLIC_SITE_URL: "https://kevin7vichy-source.github.io/kanscope",
      },
    });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`next build exited with ${code}`));
    });
  });
}

process.on("SIGINT", () => {
  restore().finally(() => process.exit(1));
});
process.on("SIGTERM", () => {
  restore().finally(() => process.exit(1));
});

try {
  await moveAside();
  await forceStaticSegments();
  await swapFormAction();
  await runNextBuild();
} finally {
  await restore();
}
