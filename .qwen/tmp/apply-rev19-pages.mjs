import { readFileSync, writeFileSync } from "node:fs";

const ROOT = "/Users/mawingki/Desktop/DS-Starter";
const PLAN = `${ROOT}/docs/plans/pages/AirbnbRedesign.md`;
const src = readFileSync(PLAN, "utf8");
const spec = JSON.parse(src.match(/(^```page-spec\r?\n)([\s\S]*?)(^```\s*$)/m)[2]);
const json = (v) => JSON.stringify(v);

const itemJsx = (name, use) => {
  if (Object.hasOwn(use, "image"))
    return `<img key=${json(use.id)} className=${json(`page-${name}__${use.id}`)} src={imageUrl(${json(use.image)})} alt={${json(use.alt)}} />`;
  const attrs = [`key=${json(use.id)}`, ...Object.entries(use.props).map(([k, v]) => `${k}={${json(v)}}`), ...Object.entries(use.bindings ?? {}).map(([k, b]) => `${k}={${b.name}}`)];
  const children = (use.children ?? []).map((c) => (typeof c === "string" ? `{${json(c)}}` : itemJsx(name, c))).join("");
  return `<${use.component} ${attrs.join(" ")}>${children}</${use.component}>`;
};

for (const pg of spec.pages) {
  const file = `${ROOT}/my-website/pages/${pg.name}Page.tsx`;
  const old = readFileSync(file, "utf8");
  const header = old.split("\n")[0];
  const names = new Set();
  let hasImage = false;
  const walk = (u) => { if (Object.hasOwn(u, "image")) hasImage = true; else { names.add(u.component); (u.children ?? []).forEach((c) => typeof c !== "string" && walk(c)); } };
  pg.sections.forEach((s) => s.items.forEach(walk));
  const imports = [...names].sort().map((n) => `import { ${n} } from "@/components/${n}";`);
  if (hasImage) imports.push('import { imageUrl } from "@/assets/images";');
  const slots = pg.name === "Booking" ? old.slice(old.indexOf("export default function"), old.indexOf("  return (")) : "";
  const reactImport = pg.name === "Booking" ? 'import { useState } from "react";\n' : "";
  const body = `<main className="page-${pg.name}">${pg.sections.map((s) => `<section className=${json(`page-${pg.name}__${s.id}`)} data-section=${json(s.id)}>${s.items.map((i) => itemJsx(pg.name, i)).join("")}</section>`).join("")}</main>`;
  writeFileSync(file, `${header}\n${reactImport}${imports.join("\n")}\nimport "./${pg.name}Page.css";\n\n${slots || `export default function ${pg.name}Page() {\n`}${slots ? "" : "\n"}  return (${body});\n}\n`);
  const css = Object.entries(pg.layout).map(([key, decl]) => `.page-${pg.name}${key === "root" ? "" : `__${key}`} {\n${Object.entries(decl).map(([p, v]) => `  ${p}: ${v};`).join("\n")}\n}`).join("\n");
  writeFileSync(`${ROOT}/my-website/pages/${pg.name}Page.css`, css + "\n");
  console.log(pg.name, "regenerated:", pg.sections.length, "sections");
}
