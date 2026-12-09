import { chromium } from "playwright";

const BASE = "http://localhost:6006";
const index = await (await fetch(`${BASE}/index.json`)).json();
const primary = Object.values(index.entries).find((e) => e.type === "story" && /Tabs/.test(e.title) && e.name === "Line");
const matrix = Object.values(index.entries).find((e) => e.type === "story" && /Tabs/.test(e.title) && /Matrix/i.test(e.name));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 500 } });
const measure = () => page.evaluate(() => ({
  tiles: document.querySelectorAll(".ds-tabs__tile").length,
  icons: document.querySelectorAll("svg.ds-tabs__icon").length,
}));
const out = {};
await page.goto(`${BASE}/iframe.html?id=${primary.id}&viewMode=story&args=variant:tile`, { waitUntil: "networkidle" });
await page.waitForSelector('[data-testid="ds-tabs"]');
out.primaryWithVariantControlTile = await measure();
if (matrix) {
  await page.goto(`${BASE}/iframe.html?id=${matrix.id}&viewMode=story`, { waitUntil: "networkidle" });
  await page.waitForSelector('[data-testid="ds-tabs"]');
  out.matrix = await measure();
}
console.log(JSON.stringify(out, null, 2));
await browser.close();
