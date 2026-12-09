import { readFileSync, writeFileSync } from "node:fs";

const ROOT = "/Users/mawingki/Desktop/DS-Starter";
const PLAN = `${ROOT}/docs/plans/pages/AirbnbRedesign.md`;
const src = readFileSync(PLAN, "utf8");
const fence = /(^```page-spec\r?\n)([\s\S]*?)(^```\s*$)/m;
const spec = JSON.parse(src.match(fence)[2]);
const sp = (n) => `calc(var(--spacing) * ${n})`;
const T = (id, children, props = {}) => ({ id, component: "Text", props, children, states: ["default"] });

for (const pg of spec.pages) {
  const list = pg.sections.find((s) => s.id === "inspiration-list");
  if (list) {
    const cards = list.items.filter((i) => i.component === "Card");
    const rows = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const card = cards[c * 3 + r]; if (card) rows.push(card); }
    const flat = [];
    for (const card of rows) for (const child of card.children) flat.push({ id: child.id, component: "Text", props: child.props, children: child.children, states: ["default"] });
    list.items = flat;
    pg.layout["inspiration-list"] = {
      display: "grid",
      "grid-template-columns": "repeat(6, minmax(0, 1fr))",
      "grid-template-rows": "repeat(6, auto)",
      "grid-auto-flow": "column",
      "column-gap": sp(6),
      "row-gap": sp(2),
    };
    const more = pg.sections.find((s) => s.id === "inspiration-more");
    const showMore = pg.sections.findIndex((s) => s.id === "inspiration-list");
    if (!more) pg.sections.splice(showMore + 1, 0, { id: "inspiration-more", items: [T("dest-show-more", ["Show more"], { tone: "secondary" })] });
    pg.layout["inspiration-more"] = { display: "flex", "justify-content": "flex-end" };
  }
  const footer = pg.sections.find((s) => s.id === "footer");
  if (footer) {
    const cols = footer.items.filter((i) => i.component === "Card");
    const names = ["footer-support", "footer-hosting", "footer-airbnb"];
    const idx = pg.sections.findIndex((s) => s.id === "footer");
    const made = cols.map((card, i) => ({ id: names[i], items: card.children }));
    pg.sections.splice(idx, 1, ...made);
    for (const n of names) pg.layout[n] = { display: "flex", "flex-direction": "column", gap: sp(2) };
    delete pg.layout.footer;
    if (pg.name === "Booking") {
      pg.layout["footer-support"] = { ...pg.layout["footer-support"], "grid-column": "2" };
      pg.layout["footer-hosting"] = { ...pg.layout["footer-hosting"], "grid-column": "3" };
      pg.layout["footer-airbnb"] = { ...pg.layout["footer-airbnb"], "grid-column": "4" };
    } else {
      const root = { ...pg.layout.root, display: "grid", "grid-template-columns": "repeat(3, minmax(0, 1fr))", "column-gap": sp(6), "row-gap": pg.layout.root.gap ?? sp(8) };
      delete root["flex-direction"];
      delete root.gap;
      pg.layout.root = root;
      for (const s of pg.sections) if (!names.includes(s.id)) pg.layout[s.id] = { ...pg.layout[s.id], "grid-column": "1 / -1" };
      pg.layout["footer-support"] = { ...pg.layout["footer-support"], "grid-column": "1" };
      pg.layout["footer-hosting"] = { ...pg.layout["footer-hosting"], "grid-column": "2" };
      pg.layout["footer-airbnb"] = { ...pg.layout["footer-airbnb"], "grid-column": "3" };
    }
  }
}

writeFileSync(PLAN, src.replace(fence, (all, a, body, c) => a + JSON.stringify(spec, null, 2) + "\n" + c.trimEnd() + "\n"));
for (const pg of spec.pages) console.log(pg.name, ":", pg.sections.map((s) => s.id).join(", "));
