#!/usr/bin/env node
// Builds /search-index.json from sitemap.xml: [{u,t,d}] for the site search. Runs after eleventy in `npm run build`.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const urls = [...fs.readFileSync(path.join(root, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const ent = { amp: "&", quot: '"', apos: "'", mdash: "-", ndash: "-", nbsp: " " };
const dec = s => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&([a-z]+);/gi, (m, n) => ent[n] !== undefined ? ent[n] : m);
const out = [];
for (const url of urls) {
  const p = new URL(url).pathname.replace(/\/$/, "");
  const file = [path.join(root, p, "index.html"), path.join(root, p + ".html")].find(f => fs.existsSync(f));
  if (!file) continue;
  const html = fs.readFileSync(file, "utf8");
  if (/http-equiv=["']refresh["']/i.test(html)) continue;
  const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map(m => m[0]);
  const attr = (tag, n) => (tag.match(new RegExp(n + "=([\"'])(.*?)\\1", "i")) || [])[2];
  if (metas.some(m => /^robots$/i.test(attr(m, "name") || "") && /noindex/i.test(attr(m, "content") || ""))) continue;
  const dm = metas.find(m => /^description$/i.test(attr(m, "name") || ""));
  const t = (html.match(/<title>([^<]*)<\/title>/i) || [])[1];
  const d = dm ? attr(dm, "content") || "" : "";
  if (t) out.push({ u: (p || "/") + (p ? "/" : ""), t: dec(t).trim(), d: dec(d).trim() });
}
fs.writeFileSync(path.join(root, "search-index.json"), JSON.stringify(out));
console.log(`search-index.json: ${out.length} pages`);
