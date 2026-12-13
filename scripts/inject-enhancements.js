#!/usr/bin/env node
// Idempotently adds the shared CSS/JS tags to hand-written pages listed in sitemap.xml (plus 404.html).
// Blog posts get them from _layouts/blog-post.njk instead.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const EARLY = '<script>try{localStorage.getItem("ip_theme")==="dark"&&document.documentElement.classList.add("ip-dark")}catch(e){}</script>';
const LINK = '<link rel="stylesheet" href="/css/site-enhancements.css">', SCRIPT = '<script src="/js/site-enhancements.js" defer></script>';
const urls = [...fs.readFileSync(path.join(root, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname.replace(/\/$/, ""));
const files = new Set(["404.html", "privacy/index.html"]);
for (const p of urls) { if (p.startsWith("/blog/")) continue; for (const f of [path.join(p, "index.html"), p + ".html"]) if (fs.existsSync(path.join(root, f))) files.add(f.replace(/^\//, "")); }
let n = 0;
for (const f of files) {
  const h = fs.readFileSync(path.join(root, f), "utf8");
  if (h.includes("site-enhancements") || !h.includes("</head>")) continue;
  fs.writeFileSync(path.join(root, f), h.replace("</head>", `${EARLY}\n${LINK}\n${SCRIPT}\n</head>`)); n++;
}
console.log(`injected into ${n} pages`);
