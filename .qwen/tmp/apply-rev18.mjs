import { readFileSync, writeFileSync } from "node:fs";

const ROOT = "/Users/mawingki/Desktop/DS-Starter";
const PLAN = `${ROOT}/docs/plans/pages/AirbnbRedesign.md`;
const src = readFileSync(PLAN, "utf8");
const fence = /(^```page-spec\r?\n)([\s\S]*?)(^```\s*$)/m;
const m = src.match(fence);
const spec = JSON.parse(m[2]);
const page = (n) => spec.pages.find((p) => p.name === n);
const home = page("Home"), listing = page("Listing"), booking = page("Booking");
const clone = (v) => JSON.parse(JSON.stringify(v));
const inspHead = clone(home.sections.find((s) => s.id === "inspiration-head"));
const inspList = clone(home.sections.find((s) => s.id === "inspiration-list"));
const st = (t, props = {}) => ({ id: t, component: "Text", props, children: [], states: ["default"] });

const sleepHead = { id: "sleep-head", items: [{ id: "sleep-title", component: "Text", props: { as: "h2", variant: "title" }, children: ["Where you'll sleep"], states: ["default"] }] };
const sleep = {
  id: "sleep",
  items: [
    { id: "sleep-bed-1", image: "11", alt: "Bedroom 1 of the Gangneung-si home" },
    { id: "sleep-bed-2", image: "12", alt: "Bedroom 2 of the Gangneung-si home" },
    { ...st("sleep-bed-1-name"), children: ["Bedroom 1"] },
    { ...st("sleep-bed-2-name"), children: ["Bedroom 2"] },
    { ...st("sleep-bed-1-info", { tone: "secondary" }), children: ["1 queen bed"] },
    { ...st("sleep-bed-2-info", { tone: "secondary" }), children: ["1 queen bed"] },
  ],
};

const insertAfter = (pg, anchor, sections) => {
  const i = pg.sections.findIndex((s) => s.id === anchor);
  pg.sections.splice(i + 1, 0, ...sections);
};
insertAfter(listing, "booking", [clone(sleepHead), clone(sleep), clone(inspHead), clone(inspList)]);
insertAfter(booking, "summary", [clone(inspHead), clone(inspList)]);

const sp = (n) => `calc(var(--spacing) * ${n})`;
listing.layout["sleep-head"] = { display: "flex", "flex-direction": "column", gap: sp(4) };
listing.layout["sleep"] = { display: "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "column-gap": sp(6), "row-gap": sp(4) };
listing.layout["sleep-bed-1"] = { width: sp(80), height: sp(53) };
listing.layout["sleep-bed-2"] = { width: sp(80), height: sp(53) };
for (const pg of [listing, booking]) {
  pg.layout["inspiration-head"] = clone(home.layout["inspiration-head"]);
  pg.layout["inspiration-list"] = clone(home.layout["inspiration-list"]);
}

writeFileSync(PLAN, src.replace(fence, (all, a, body, c) => a + JSON.stringify(spec, null, 2) + "\n" + c.trimEnd() + "\n"));

const json = (v) => JSON.stringify(v);
const itemJsx = (name, use) => {
  if (Object.hasOwn(use, "image")) return `<img key=${json(use.id)} className=${json(`page-${name}__${use.id}`)} src={imageUrl(${json(use.image)})} alt={${json(use.alt)}} />`;
  const attrs = [`key=${json(use.id)}`, ...Object.entries(use.props).map(([k, v]) => `${k}={${json(v)}}`)];
  const children = (use.children ?? []).map((c) => (typeof c === "string" ? `{${json(c)}}` : itemJsx(name, c))).join("");
  return `<${use.component} ${attrs.join(" ")}>${children}</${use.component}>`;
};
const sectionJsx = (name, s) => `<section className=${json(`page-${name}__${s.id}`)} data-section=${json(s.id)}>${s.items.map((i) => itemJsx(name, i)).join("")}</section>`;
const cssFor = (name, pg, ids) => ids.map((id) => {
  const decl = pg.layout[id];
  if (!decl) return "";
  return `.page-${name}__${id} {\n${Object.entries(decl).map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}`;
}).filter(Boolean).join("\n");

for (const [name, pg, newIds, anchor] of [
  ["Listing", listing, ["sleep-head", "sleep", "sleep-bed-1", "sleep-bed-2", "inspiration-head", "inspiration-list"], "footer"],
  ["Booking", booking, ["inspiration-head", "inspiration-list"], "footer"],
]) {
  const file = `${ROOT}/my-website/pages/${name}Page.tsx`;
  let tsx = readFileSync(file, "utf8");
  const sections = pg.sections.filter((s) => newIds.includes(s.id));
  const block = sections.map((s) => sectionJsx(name, s)).join("");
  tsx = tsx.replace(`<section className=${json(`page-${name}__${anchor}`)}`, block + `<section className=${json(`page-${name}__${anchor}`)}`);
  if (!tsx.includes(`import { Tabs } from "@/components/Tabs";`)) {
    tsx = tsx.replace(/import \{ Text \} from "@\/components\/Text";/, `import { Tabs } from "@/components/Tabs";\nimport { Text } from "@/components/Text";`);
  }
  writeFileSync(file, tsx);
  const cssFile = `${ROOT}/my-website/pages/${name}Page.css`;
  writeFileSync(cssFile, readFileSync(cssFile, "utf8") + "\n" + cssFor(name, pg, newIds) + "\n");
}
console.log("revision 18 spec + pages written");
