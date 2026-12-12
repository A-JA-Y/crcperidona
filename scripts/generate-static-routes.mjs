// Finds every hand-built, indexable page under app/(site) and writes the list to
// data/staticRoutes.generated.json, which app/sitemap.ts reads.
//
// Why a script: the site runs as a Cloudflare Worker with no filesystem at runtime, so the
// sitemap cannot scan app/ itself. Running this before every build means a new page.tsx is
// in the sitemap on the next deploy without anyone editing a list.
//
// Skipped on purpose:
//   - dynamic routes ([slug], [...path]): blogs, news and CMS pages are listed from their data
//   - any route whose page/layout sets `index: false` (noindex)
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve("app/(site)");
const OUT = path.resolve("data/staticRoutes.generated.json");
const PAGE_FILE = /^page\.(tsx|ts|jsx|js|mdx|md)$/;
const LAYOUT_FILE = /^layout\.(tsx|ts|jsx|js)$/;
const NOINDEX = /index\s*:\s*false/;

async function walk(dir, segments, found) {
  const entries = await readdir(dir, { withFileTypes: true });
  const names = entries.filter((e) => e.isFile()).map((e) => e.name);
  const page = names.find((n) => PAGE_FILE.test(n));

  if (page && segments.length > 0) {
    const sources = await Promise.all(
      names
        .filter((n) => n === page || LAYOUT_FILE.test(n))
        .map((n) => readFile(path.join(dir, n), "utf8"))
    );
    if (sources.some((s) => NOINDEX.test(s))) {
      console.log(`[static-routes] Skipped noindex route /${segments.join("/")}`);
    } else {
      found.push("/" + segments.join("/"));
    }
  }

  for (const e of entries) {
    if (!e.isDirectory()) continue;
    if (e.name.includes("[")) continue; // dynamic segment
    if (e.name.startsWith("_") || e.name.startsWith("@")) continue; // private / parallel
    const isGroup = e.name.startsWith("(") && e.name.endsWith(")");
    await walk(path.join(dir, e.name), isGroup ? segments : [...segments, e.name], found);
  }
}

const routes = [];
await walk(ROOT, [], routes);
routes.sort();

const next = JSON.stringify(routes, null, 2) + "\n";
let prev = "";
try {
  prev = await readFile(OUT, "utf8");
} catch {}
if (prev !== next) {
  await writeFile(OUT, next, "utf8");
  console.log(`[static-routes] Wrote ${routes.length} routes to data/staticRoutes.generated.json`);
} else {
  console.log(`[static-routes] ${routes.length} routes, no change`);
}
