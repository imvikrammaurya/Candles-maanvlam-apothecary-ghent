// usage: node make-images.mjs <map.json> <outDir> <sharpModuleDir>
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const [, , mapFile, outDir, sharpDir] = process.argv;
const require = createRequire(path.join(path.resolve(sharpDir), "x.js"));
const sharp = require("sharp");
const map = JSON.parse(fs.readFileSync(mapFile, "utf8"));
fs.mkdirSync(outDir, { recursive: true });
const widths = [480, 768, 1200, 1600];
const meta = {};
for (const [name, id] of Object.entries(map)) {
  const url = `https://images.unsplash.com/photo-${id}?w=2000&q=85&fm=jpg`;
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) { console.log("FAIL", name, res.status); continue; }
  const buf = Buffer.from(await res.arrayBuffer());
  const base = sharp(buf).rotate();
  const m = await base.metadata();
  meta[name] = { w: m.width, h: m.height, id };
  const q = name === "hero" ? { avif: 45, webp: 62 } : { avif: 50, webp: 68 };
  for (const w of widths) {
    const r = sharp(buf).rotate().resize({ width: Math.min(w, m.width) });
    await r.clone().avif({ quality: q.avif, effort: 4 }).toFile(path.join(outDir, `${name}-${w}.avif`));
    await r.clone().webp({ quality: q.webp }).toFile(path.join(outDir, `${name}-${w}.webp`));
  }
  console.log("ok", name, m.width, m.height);
}
fs.writeFileSync(path.join(outDir, "_meta.json"), JSON.stringify(meta, null, 1));
