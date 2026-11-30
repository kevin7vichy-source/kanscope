import { mkdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import puppeteer from "puppeteer-core";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "previews/admin");
const base = process.env.SHOT_BASE || "http://127.0.0.1:3000";
const chrome = process.env.CHROME_PATH || "/usr/bin/google-chrome";

function loadPassword() {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  const file = process.env.ADMIN_PASSWORD_FILE || join(root, ".secrets/admin-password");
  if (existsSync(file)) return readFile(file, "utf8").then((value) => value.trim());
  throw new Error("Admin password is not available for screenshots.");
}

await mkdir(outDir, { recursive: true });
const password = await loadPassword();
const username = process.env.ADMIN_USERNAME || "admin";

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars", "--font-render-hinting=none"],
});

async function shot(page, name, options = {}) {
  const dest = join(outDir, `${name}.png`);
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 250));
  if (options.full) {
    await page.screenshot({ path: dest, type: "png", fullPage: true });
  } else {
    await page.screenshot({ path: dest, type: "png" });
  }
  console.log("wrote", dest);
}

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });

  const loginRes = await page.goto(new URL("/admin/login", base).toString(), {
    waitUntil: "networkidle0",
    timeout: 60000,
  });
  if (!loginRes || !loginRes.ok()) throw new Error(`login page ${loginRes?.status()}`);
  await shot(page, "login");

  await page.$eval(
    "#username",
    (el, value) => {
      el.value = value;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    },
    username,
  );
  await page.$eval(
    "#password",
    (el, value) => {
      el.value = value;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    },
    password,
  );
  await page.click("button[type=submit]");
  await page.waitForFunction(
    () => window.location.pathname === "/admin" || document.querySelector(".admin-error"),
    { timeout: 30000 },
  );
  const loginError = await page.$eval(".admin-error", (el) => el.textContent).catch(() => null);
  if (loginError) throw new Error(`login failed: ${loginError}`);
  await page.waitForSelector(".admin-shell", { timeout: 30000 });

  await shot(page, "dashboard", { full: true });

  await page.goto(new URL("/admin/inbox", base).toString(), { waitUntil: "networkidle0", timeout: 60000 });
  await shot(page, "inbox", { full: true });

  await page.goto(new URL("/admin/copy?set=test", base).toString(), { waitUntil: "networkidle0", timeout: 60000 });
  await shot(page, "copy-editor", { full: false });

  await page.goto(new URL("/admin/media", base).toString(), { waitUntil: "networkidle0", timeout: 60000 });
  await shot(page, "media", { full: true });

  await page.goto(new URL("/admin/settings", base).toString(), { waitUntil: "networkidle0", timeout: 60000 });
  await page.waitForSelector("#test-toggle");
  const toggle = await page.$("#test-toggle");
  if (toggle) {
    await toggle.screenshot({ path: join(outDir, "test-toggle-locked.png"), type: "png" });
    console.log("wrote", join(outDir, "test-toggle-locked.png"));
  }
  await shot(page, "settings", { full: false });

  await page.goto(new URL("/contact", base).toString(), { waitUntil: "networkidle0", timeout: 60000 });
  await shot(page, "public-contact-test-banner", { full: true });

  await page.click('input[name="service"][value="secretary"]');
  await page.type("#contact-name", "测试联络人");
  await page.type("#contact-email", "visitor@kanscope.test");
  await page.type("#contact-phone", "0000 0000");
  await page.type("#contact-message", "用于检查表单成功路径的测试提交。");
  await page.click('form.contact-form button[type="submit"]');
  await page.waitForSelector(".form-success", { timeout: 20000 });
  const success = await page.$(".form-success");
  if (success) {
    await success.screenshot({ path: join(outDir, "public-form-success.png"), type: "png" });
    console.log("wrote", join(outDir, "public-form-success.png"));
  }
} finally {
  await browser.close();
}
