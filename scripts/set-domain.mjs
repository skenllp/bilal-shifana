// Usage: node scripts/set-domain.mjs https://your-domain.com
import { readFileSync, writeFileSync } from "node:fs";
const next = (process.argv[2] || "").replace(/\/$/, "");
if (!/^https:\/\//.test(next)) { console.error("Pass an https URL, e.g. https://bilal-shifana.com"); process.exit(1); }
const old = "https://bilal-shifana.vercel.app";
for (const f of ["index.html", "js/config.js"]) writeFileSync(f, readFileSync(f, "utf8").replaceAll(old, next));
console.log("Updated canonical, og:url, og:image and config to", next);
