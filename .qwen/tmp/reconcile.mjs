import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readPagePlan, pageCss } from "../../scripts/lib/page-plan.mjs";
import { pageMarkup } from "../../scripts/lib/page-flow.mjs";

const root = process.cwd();
const plan = readPagePlan(root, "docs/plans/pages/AirbnbRedesign.md");
mkdirSync(".qwen/tmp/expected", { recursive: true });

for (const page of plan.spec.pages) {
  const current = readFileSync(join(root, "my-website/pages", `${page.name}Page.tsx`), "utf8");
  const importsBlock = current.slice(current.indexOf("\n") + 1, current.indexOf(`import "./${page.name}Page.css";`) + `import "./${page.name}Page.css";`.length);
  const header = `// ds-page-plan: docs/plans/pages/AirbnbRedesign.md ${plan.digest}`;
  const source = `${header}\n${importsBlock}\n\nexport default function ${page.name}Page() {\n\n  return (${pageMarkup(page)});\n}\n`;
  writeFileSync(`.qwen/tmp/expected/${page.name}Page.tsx`, source);
  writeFileSync(`.qwen/tmp/expected/${page.name}Page.css`, pageCss(root, page));
  console.log(`${page.name}: expected tsx ${source.length} bytes, css ${pageCss(root, page).length} bytes`);
}
