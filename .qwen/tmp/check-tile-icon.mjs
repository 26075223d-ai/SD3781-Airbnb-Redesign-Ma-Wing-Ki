import { chromium } from "playwright";

const BASE = "http://localhost:6006";
const index = await (await fetch(`${BASE}/index.json`)).json();
const tiles = Object.values(index.entries).filter((e) => e.type === "story" && /Tabs/.test(e.title) && /^Tile/.test(e.name));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 500 } });
const out = {};
for (const story of tiles) {
  await page.goto(`${BASE}/iframe.html?id=${story.id}&viewMode=story`, { waitUntil: "networkidle" });
  await page.waitForSelector('[data-testid="ds-tabs"]');
  out[story.name] = await page.evaluate(() => {
    const icons = [...document.querySelectorAll("svg.ds-tabs__icon")];
    const tiles = [...document.querySelectorAll(".ds-tabs__tile")];
    const first = icons[0];
    const r = first?.getBoundingClientRect();
    return {
      tileCount: tiles.length,
      iconCount: icons.length,
      iconBox: r ? { w: Number(r.width.toFixed(1)), h: Number(r.height.toFixed(1)) } : null,
      iconColor: first ? getComputedStyle(first).color : null,
      iconPaths: first ? first.querySelectorAll("path").length : 0,
      tileBg: tiles[0] ? getComputedStyle(tiles[0]).backgroundColor : null,
    };
  });
}
await page.goto(`${BASE}/iframe.html?id=${tiles[0].id}&viewMode=story`, { waitUntil: "networkidle" });
await page.waitForSelector('[data-testid="ds-tabs"]');
await page.locator('[data-testid="ds-tabs"]').screenshot({ path: ".qwen/tmp/tabs-tile.png" });
console.log(JSON.stringify(out, null, 2));
await browser.close();
