/**
 * Review capture. Run with:  node shot.mjs
 * Requires the dev server on http://localhost:3210.
 *
 * Writes one file per viewport into .impeccable/review/.
 */

import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const BASE = process.env.BASE || "http://localhost:3210";
const OUT = ".impeccable/review";

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900, dsf: 1 },
  { name: "mobile", width: 390, height: 844, dsf: 2, mobile: true },
];

const ROUTES = [
  { path: "/", slug: "home" },
  { path: "/investments/", slug: "investments" },
  { path: "/insurance/", slug: "insurance" },
  { path: "/about/", slug: "about" },
  { path: "/contact/", slug: "contact" },
];

// Only the home page is captured on every route; the rest get desktop + mobile
// of the first viewport-worth plus a full-page pass.
const FULL_PAGE_ROUTES = new Set(["home", "investments", "about", "contact"]);

async function main() {
  await mkdir(OUT, { recursive: true });

  const browser = await chromium.launch();
  const problems = [];

  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.dsf,
      isMobile: !!vp.mobile,
      hasTouch: !!vp.mobile,
      userAgent: vp.mobile
        ? "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36"
        : undefined,
    });

    const page = await ctx.newPage();

    page.on("console", (m) => {
      if (m.type() === "error") problems.push(`[${vp.name}] console: ${m.text()}`);
    });
    page.on("pageerror", (e) => problems.push(`[${vp.name}] pageerror: ${e.message}`));

    for (const route of ROUTES) {
      await page.goto(BASE + route.path, { waitUntil: "networkidle" });

      // Let the boot sequence finish and reveals settle.
      await page.waitForTimeout(2600);

      // Walk the page so every scroll-triggered reveal has fired before the
      // full-page capture, otherwise half the site photographs as blank.
      await page.evaluate(async () => {
        // The site sets scroll-behavior: smooth, which makes scrollTo animate and
        // the walk never actually reach the bottom. Force instant for the capture.
        const prev = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = "auto";
        const step = window.innerHeight * 0.6;
        for (let y = 0; y < document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 220));
        }
        window.scrollTo(0, 0);
        document.documentElement.style.scrollBehavior = prev;
      });
      await page.waitForTimeout(1600);

      await page.screenshot({
        path: `${OUT}/${route.slug}-${vp.name}.png`,
        fullPage: false,
      });

      if (FULL_PAGE_ROUTES.has(route.slug)) {
        await page.screenshot({
          path: `${OUT}/${route.slug}-${vp.name}-full.png`,
          fullPage: true,
        });
      }

      // Horizontal overflow is the defect a screenshot hides.
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      if (overflow > 1) {
        problems.push(
          `[${vp.name}] ${route.path} overflows horizontally by ${overflow}px`
        );
      }
    }

    await ctx.close();
  }

  await browser.close();

  if (problems.length) {
    console.log("PROBLEMS:");
    problems.forEach((p) => console.log("  " + p));
  } else {
    console.log("No console errors and no horizontal overflow.");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
