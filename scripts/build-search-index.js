#!/usr/bin/env node
// Builds /search-index.json from sitemap.xml: [{u,t,d}] for the site search. Runs after eleventy in `npm run build`.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const urls = [...fs.readFileSync(path.join(root, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const out = [];
for (const url of urls) {
  const p = new URL(url).pathname.replace(/\/$/, "");
  const file = [path.join(root, p, "index.html"), path.join(root, p + ".html")].find(f => fs.existsSync(f));
  if (!file) continue;
  const html = fs.readFileSync(file, "utf8");
  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html) || /http-equiv=["']refresh["']/i.test(html)) continue;
  const t = (html.match(/<title>([^<]*)<\/title>/i) || [])[1];
  const d = (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) || [])[1] || "";
  if (t) out.push({ u: (p || "/") + (p ? "/" : ""), t: t.replace(/&amp;/g, "&").replace(/&#39;/g, "'").trim(), d: d.replace(/&amp;/g, "&").replace(/&#39;/g, "'").trim() });
}
fs.writeFileSync(path.join(root, "search-index.json"), JSON.stringify(out));
console.log(`search-index.json: ${out.length} pages`);
