#!/usr/bin/env node
// Keeps sitemap.xml in sync with published blog posts at build time.
// Merge only: existing entries (homepage, property pages, hand-tuned
// lastmods) are preserved. A post is added when it is missing, its
// lastmod moves forward to the frontmatter date if that is newer, and
// redirect stubs plus .eleventyignore drafts are removed if present.
// Backlog posts live in content/backlog/, so they never appear here
// until publish-backlog.js moves them into content/blog/.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const smPath = path.join(root, "sitemap.xml");
const blogDir = path.join(root, "content", "blog");

const ignored = new Set(
  fs.existsSync(path.join(root, ".eleventyignore"))
    ? fs.readFileSync(path.join(root, ".eleventyignore"), "utf8")
        .split("\n").map((l) => l.trim())
        .filter((l) => l && !l.startsWith("#"))
        .map((l) => path.basename(l, ".md"))
    : []
);

const posts = new Map();
for (const file of fs.readdirSync(blogDir)) {
  if (!file.endsWith(".md")) continue;
  const slug = file.replace(/\.md$/, "");
  const src = fs.readFileSync(path.join(blogDir, file), "utf8");
  if (/^redirectTo:/m.test(src) || /^layout:\s*redirect\.njk/m.test(src)) continue;
  if (ignored.has(slug)) continue;
  const date = (src.match(/^date:\s*"?(\d{4}-\d{2}-\d{2})/m) || [])[1] || "";
  posts.set(slug, date);
}

let sm = fs.readFileSync(smPath, "utf8");
let changed = 0;

// Drop blog entries that should not be listed.
sm = sm.replace(/  <url>\n    <loc>https:\/\/indigopalm\.co\/blog\/([^/]+)\/<\/loc>[\s\S]*?  <\/url>\n/g,
  (block, slug) => {
    if (posts.has(slug)) return block;
    changed++;
    console.log(`sitemap: removed /blog/${slug}/ (redirect stub or draft)`);
    return "";
  });

// Move lastmod forward when the frontmatter date is newer.
for (const [slug, date] of posts) {
  if (!date) continue;
  const re = new RegExp(`(<loc>https://indigopalm\\.co/blog/${slug}/</loc>\\s*<lastmod>)(\\d{4}-\\d{2}-\\d{2})(</lastmod>)`);
  sm = sm.replace(re, (m, a, old, b) => {
    if (date <= old) return m;
    changed++;
    return a + date + b;
  });
}

// Add any published post that is missing.
for (const [slug, date] of [...posts].sort((a, b) => a[1].localeCompare(b[1]))) {
  if (sm.includes(`/blog/${slug}/</loc>`)) continue;
  const entry = `  <url>\n    <loc>https://indigopalm.co/blog/${slug}/</loc>\n` +
    (date ? `    <lastmod>${date}</lastmod>\n` : "") +
    `    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
  sm = sm.replace("</urlset>", entry + "</urlset>");
  changed++;
  console.log(`sitemap: added /blog/${slug}/`);
}

if (changed) fs.writeFileSync(smPath, sm);
const count = (sm.match(/<loc>/g) || []).length;
console.log(`sitemap.xml: ${count} urls, ${changed} change(s)`);
