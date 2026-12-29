// Re-renders screenshots, postcard PNGs and the PDF proof.
// Usage (repo root): node marketing/30-days-of-prayer/render.mjs
// Needs the repo's Playwright Chromium, pdftoppm and Ghostscript.
import { execFileSync } from "node:child_process";
import { rmSync } from "node:fs";
import { chromium } from "@playwright/test";

const dir = new URL("./", import.meta.url);
const path = (p) => new URL(p, dir).pathname;
const browser = await chromium.launch();

async function open(file, viewport, query = "") {
  const page = await browser.newPage({ viewport });
  page.on("requestfailed", (r) => console.error("FAILED", r.url()));
  await page.goto(new URL(file, dir).href + query, { waitUntil: "networkidle" });
  // Lazy images must load before a full-page screenshot.
  await page.evaluate(async () => {
    for (const img of document.images) {
      img.loading = "eager";
      await img.decode();
    }
    await document.fonts.ready;
  });
  console.log(file, "Roboto Condensed loaded:", await page.evaluate(() =>
    [...document.fonts].some((f) => f.family.includes("Roboto Condensed") && f.status === "loaded")));
  return page;
}

for (const [name, width, height] of [["desktop", 1440, 900], ["phone", 390, 844]]) {
  const page = await open("landing/index.html", { width, height });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(name, "horizontal overflow px:", overflow);
  await page.screenshot({ path: path(`screenshots/landing-${name}.png`), fullPage: true });
  await page.close();
}

const card = await open("postcard/postcard.html", { width: 888, height: 600 });
const raw = path("postcard/.raw.pdf");
const pdf = path("postcard/30-days-of-prayer-mailer-proof.pdf");
await card.pdf({ path: raw, preferCSSPageSize: true, printBackground: true });
// Outline all text (Chromium embeds web fonts as Type 3, which printers reject)
// and set TrimBox/BleedBox (points; 9x6in trim inside a 9.25x6.25in page).
execFileSync("gs", ["-q", "-dBATCH", "-dNOPAUSE", "-sDEVICE=pdfwrite", "-dPDFSETTINGS=/prepress",
  "-dNoOutputFonts", "-dAutoRotatePages=/None", `-sOutputFile=${pdf}`,
  "-c", "<< /EndPage { exch pop 2 ne dup { [/TrimBox [9 9 657 441] /BleedBox [0 0 666 450] /PAGE pdfmark } if } >> setpagedevice",
  "-f", raw]);
rmSync(raw);
execFileSync("pdftoppm", ["-png", "-r", "150", pdf, path("screenshots/postcard")]);

const guides = await open("postcard/postcard.html", { width: 888, height: 1200 }, "?guides");
await guides.screenshot({ path: path("screenshots/postcard-guides.png"), fullPage: true });
await browser.close();
