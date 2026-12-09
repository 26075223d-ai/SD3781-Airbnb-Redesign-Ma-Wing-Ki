import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const ROOT = "/Users/mawingki/Desktop/DS-Starter";
const PLAN = `${ROOT}/docs/plans/pages/AirbnbRedesign.md`;
const fence = /(^```page-spec\r?\n)([\s\S]*?)(^```\s*$)/m;
const cur = JSON.parse(readFileSync(PLAN, "utf8").match(fence)[2]);
const old = JSON.parse(execSync("git show d490598:docs/plans/pages/AirbnbRedesign.md", { cwd: ROOT, maxBuffer: 1e8 }).toString().match(fence)[2]);
const sp = (n) => `calc(var(--spacing) * ${n})`;
const pad = (id) => ({ id, component: "Text", props: { tone: "secondary" }, children: [""], states: ["default"] });

for (const pg of cur.pages) {
  const o = old.pages.find((p) => p.name === pg.name);
  const names = ["footer-support", "footer-hosting", "footer-airbnb"];
  const three = pg.sections.filter((s) => names.includes(s.id));
  if (three.length === 3) {
    const items = [];
    const push = (s, total) => { items.push(...s.items); for (let i = s.items.length; i < total; i++) items.push(pad(`${s.id}-pad-${i}`)); };
    push(three[0], 14); push(three[1], 14); push(three[2], 14);
    const i = pg.sections.findIndex((s) => s.id === "footer-support");
    pg.sections.splice(i, 3, { id: "footer", items });
  }
  for (const n of names) delete pg.layout[n];
  const keep = {};
  for (const k of Object.keys(pg.layout)) if (k.startsWith("sleep") || k.startsWith("inspiration") || k.startsWith("hero-cat")) keep[k] = pg.layout[k];
  pg.layout = { ...JSON.parse(JSON.stringify(o.layout)), ...keep };
  pg.layout["footer"] = { display: "grid", "grid-template-columns": "repeat(3, minmax(0, 1fr))", "grid-template-rows": "repeat(14, auto)", "grid-auto-flow": "column", "column-gap": sp(6), "row-gap": sp(2), "grid-column": "1 / -1" };
  if (pg.name === "Listing") for (const k of ["sleep-head", "sleep", "inspiration-head", "inspiration-list", "inspiration-more"]) pg.layout[k] = { ...pg.layout[k], "grid-column": "1 / -1" };
  if (pg.name === "Booking") for (const k of ["inspiration-head", "inspiration-list", "inspiration-more"]) pg.layout[k] = { ...pg.layout[k], "grid-column": "1 / -1" };
}

const src = readFileSync(PLAN, "utf8");
writeFileSync(PLAN, src.replace(fence, (a, b, body, d) => b + JSON.stringify(cur, null, 2) + "\n" + d.trimEnd() + "\n"));
console.log("footer unified with pad cells; roots restored");
