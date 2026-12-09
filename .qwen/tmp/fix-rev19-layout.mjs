import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const ROOT = "/Users/mawingki/Desktop/DS-Starter";
const PLAN = `${ROOT}/docs/plans/pages/AirbnbRedesign.md`;
const fence = /(^```page-spec\r?\n)([\s\S]*?)(^```\s*$)/m;
const cur = JSON.parse(readFileSync(PLAN, "utf8").match(fence)[2]);
const old = JSON.parse(execSync(`git show d490598:${"docs/plans/pages/AirbnbRedesign.md"}`, { cwd: ROOT, maxBuffer: 1e8 }).toString().match(fence)[2]);
const sp = (n) => `calc(var(--spacing) * ${n})`;
const colMajor = (cols, rows, colGap, rowGap) => ({ display: "grid", "grid-template-columns": `repeat(${cols}, minmax(0, 1fr))`, "grid-template-rows": `repeat(${rows}, auto)`, "grid-auto-flow": "column", "column-gap": colGap, "row-gap": rowGap });

for (const pg of cur.pages) {
  const o = old.pages.find((p) => p.name === pg.name);
  const names = ["footer-support", "footer-hosting", "footer-airbnb"];
  const three = pg.sections.filter((s) => names.includes(s.id));
  if (three.length === 3) {
    const merged = { id: "footer", items: three.flatMap((s) => s.items) };
    const i = pg.sections.findIndex((s) => s.id === "footer-support");
    pg.sections.splice(i, 3, merged);
  }
  for (const n of names) delete pg.layout[n];
  const base = JSON.parse(JSON.stringify(o.layout));
  const keep = {};
  for (const k of Object.keys(pg.layout)) if (["sleep", "sleep-head", "sleep-bed-1", "sleep-bed-2", "inspiration-head", "inspiration-list", "inspiration-more", "hero-cats"].includes(k) || k.startsWith("hero-cat-")) keep[k] = pg.layout[k];
  pg.layout = { ...base, ...keep };
  pg.layout["inspiration-list"] = { ...(pg.layout["inspiration-list"] ?? {}), ...colMajor(6, 6, sp(6), sp(2)) };
  pg.layout["inspiration-more"] = { display: "flex", "justify-content": "flex-end" };
  pg.layout["inspiration-head"] = { ...(pg.layout["inspiration-head"] ?? { display: "flex", "flex-direction": "column", gap: sp(4) }) };
  pg.layout["footer"] = colMajor(3, 14, sp(6), sp(2));
  if (pg.name !== "Booking") pg.layout["footer"] = { ...pg.layout["footer"], "grid-column": "1 / -1" };
  if (pg.name === "Listing") {
    for (const k of ["sleep-head", "sleep", "inspiration-head", "inspiration-list", "inspiration-more", "footer"]) pg.layout[k] = { ...pg.layout[k], "grid-column": "1 / -1" };
    pg.layout["sleep"] = { display: "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "column-gap": sp(6), "row-gap": sp(4), "grid-column": "1 / -1" };
    pg.layout["sleep-head"] = { display: "flex", "flex-direction": "column", gap: sp(4), "grid-column": "1 / -1" };
  }
  if (pg.name === "Booking") pg.layout["footer"] = { ...pg.layout["footer"], "grid-column": "1 / -1" };
}

const src = readFileSync(PLAN, "utf8");
writeFileSync(PLAN, src.replace(fence, (a, b, body, d) => b + JSON.stringify(cur, null, 2) + "\n" + d.trimEnd() + "\n"));
for (const pg of cur.pages) console.log(pg.name, pg.sections.map((s) => s.id).join(", "));
