import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const OUT = ".qwen/tmp/shots";
mkdirSync(OUT, { recursive: true });
const BASE = "http://127.0.0.1:5173";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(String(e)));

for (const [name, path] of [["Home", "/"], ["Listing", "/listing"], ["Booking", "/booking"]]) {
  const resp = await page.goto(BASE + path, { waitUntil: "networkidle" });
  const bodyLen = await page.evaluate(() => document.body.innerText.trim().length);
  const h1 = await page.evaluate(() => document.querySelector("h1")?.textContent ?? "(no h1)");
  const imgs = await page.evaluate(() => {
    const all = [...document.images];
    return { total: all.length, broken: all.filter((i) => i.complete && i.naturalWidth === 0).length };
  });
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
  console.log(`${name} ${path}: status=${resp.status()} textLen=${bodyLen} h1="${h1}" imgs=${imgs.total} broken=${imgs.broken}`);
}

// navigation flow: Home stay tile -> Listing, Listing Reserve -> Booking
await page.goto(BASE + "/", { waitUntil: "networkidle" });
const tile = page.locator('a[href="/listing"]').first();
console.log("home listing links:", await page.locator('a[href="/listing"]').count());
await tile.click();
await page.waitForLoadState("networkidle");
console.log("after stay click:", page.url());
const reserve = page.locator('a[href="/booking"]').first();
console.log("listing booking links:", await page.locator('a[href="/booking"]').count());
await reserve.click();
await page.waitForLoadState("networkidle");
console.log("after reserve click:", page.url());

// Booking radio behavior
const radios = page.locator('input[type="radio"]');
console.log("booking radios:", await radios.count());
if ((await radios.count()) >= 3) {
  await radios.nth(1).check();
  const states = [];
  for (let i = 0; i < 3; i++) states.push(await radios.nth(i).isChecked());
  console.log("radio checked states after selecting #2:", states.join(","));
}

console.log("console errors:", errors.length ? errors.join(" | ") : "none");
await browser.close();
