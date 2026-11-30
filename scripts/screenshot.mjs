import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "previews");
const base = process.env.SHOT_BASE || "http://127.0.0.1:3000";
const chrome =
  process.env.CHROME_PATH ||
  "/usr/bin/google-chrome";

const VIEW = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 2 },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2 },
};

/** @type {{ name: string; path: string; view: "desktop" | "mobile"; mode: "hero" | "full" }[]} */
const shots = [
  { name: "home-desktop-hero", path: "/", view: "desktop", mode: "hero" },
  { name: "home-desktop-full", path: "/", view: "desktop", mode: "full" },
  { name: "home-mobile-hero", path: "/", view: "mobile", mode: "hero" },
  { name: "home-mobile-full", path: "/", view: "mobile", mode: "full" },
  { name: "services-desktop", path: "/services", view: "desktop", mode: "full" },
  { name: "services-mobile", path: "/services", view: "mobile", mode: "full" },
  { name: "pricing-desktop", path: "/pricing", view: "desktop", mode: "full" },
  { name: "pricing-mobile", path: "/pricing", view: "mobile", mode: "full" },
  { name: "workspaces-desktop", path: "/workspaces", view: "desktop", mode: "full" },
  { name: "workspaces-mobile", path: "/workspaces", view: "mobile", mode: "full" },
  { name: "about-desktop", path: "/about", view: "desktop", mode: "full" },
  { name: "about-mobile", path: "/about", view: "mobile", mode: "full" },
  { name: "contact-desktop", path: "/contact", view: "desktop", mode: "full" },
  { name: "contact-mobile", path: "/contact", view: "mobile", mode: "full" },
  { name: "visit-desktop", path: "/visit", view: "desktop", mode: "full" },
  { name: "visit-mobile", path: "/visit", view: "mobile", mode: "full" },
  { name: "home-sc-desktop-hero", path: "/sc", view: "desktop", mode: "hero" },
  { name: "home-en-desktop-hero", path: "/en", view: "desktop", mode: "hero" },
  { name: "company-formation-desktop", path: "/company-formation", view: "desktop", mode: "full" },
  { name: "company-secretary-desktop", path: "/company-secretary", view: "desktop", mode: "full" },
  { name: "virtual-office-desktop", path: "/virtual-office", view: "desktop", mode: "full" },
  { name: "coworking-desktop", path: "/coworking", view: "desktop", mode: "full" },
  { name: "serviced-office-desktop", path: "/serviced-office", view: "desktop", mode: "full" },
  { name: "locations-desktop", path: "/locations", view: "desktop", mode: "full" },
  { name: "locations-mobile", path: "/locations", view: "mobile", mode: "full" },
  { name: "location-island-desktop", path: "/locations/island-demo", view: "desktop", mode: "full" },
  { name: "insights-desktop", path: "/insights", view: "desktop", mode: "full" },
  { name: "insight-article-desktop", path: "/insights/start-with-compliance", view: "desktop", mode: "full" },
  { name: "faq-desktop", path: "/faq", view: "desktop", mode: "full" },
  { name: "privacy-desktop", path: "/privacy", view: "desktop", mode: "full" },
  { name: "terms-desktop", path: "/terms", view: "desktop", mode: "full" },
];

await mkdir(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: "new",
  args: [
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--hide-scrollbars",
    "--font-render-hinting=none",
  ],
});

try {
  const page = await browser.newPage();
  for (const shot of shots) {
    await page.setViewport(VIEW[shot.view]);
    const url = new URL(shot.path, base).toString();
    const response = await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
    if (!response || !response.ok()) {
      throw new Error(`${url} returned ${response?.status()}`);
    }
    // Fonts and sticky header settle
    await page.evaluate(() => document.fonts.ready);
    await new Promise((r) => setTimeout(r, 250));

    const dest = join(outDir, `${shot.name}.png`);
    if (shot.mode === "hero") {
      const viewport = VIEW[shot.view];
      await page.screenshot({
        path: dest,
        type: "png",
        clip: { x: 0, y: 0, width: viewport.width, height: viewport.height },
      });
    } else {
      await page.screenshot({ path: dest, type: "png", fullPage: true });
    }
    console.log("wrote", dest);
  }
} finally {
  await browser.close();
}
