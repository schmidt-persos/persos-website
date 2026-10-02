#!/usr/bin/env node
// Listet Title + Meta-Description aller Stellenseiten und der Pflegeleasing-Seite als JSON.
// Nutzung:
//   node scripts/seo-texte-liste.mjs                       # liest ./dist (nach einem Build)
//   node scripts/seo-texte-liste.mjs --quelle ./dist       # anderer dist-Ordner
//   node scripts/seo-texte-liste.mjs --quelle https://www.persos-personal.de   # live
// Ausgabe: JSON-Array auf stdout: {pfad, title, description, laengeTitle, laengeDescription}
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const qi = args.indexOf("--quelle");
const quelle = qi >= 0 ? args[qi + 1] : "dist";
if (!quelle) {
  console.error("--quelle braucht einen Wert (URL oder Ordner)");
  process.exit(1);
}
const istUrl = /^https?:\/\//i.test(quelle);

const unescapeHtml = (t) =>
  t
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, "&");

function extrahiere(html) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
  let description = "";
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    if (/\bname=["']description["']/i.test(tag)) {
      description = tag.match(/\bcontent=("([^"]*)"|'([^']*)')/i)?.slice(2).find((x) => x !== undefined) ?? "";
      break;
    }
  }
  return { title: unescapeHtml(title.trim()), description: unescapeHtml(description.trim()) };
}

async function lade(pfad) {
  if (istUrl) {
    const url = quelle.replace(/\/$/, "") + pfad;
    const res = await fetch(url, { redirect: "follow" });
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    return res.text();
  }
  return fs.readFileSync(path.join(quelle, pfad, "index.html"), "utf8");
}

async function slugs() {
  if (!istUrl) {
    const dir = path.join(quelle, "jobs");
    return fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, "index.html")))
      .map((d) => d.name)
      .sort();
  }
  // live: Slugs aus der lokalen Quelle, da /jobs/ nicht alle verlinkt
  const src = fs.readFileSync(new URL("../src/data/jobsData.ts", import.meta.url), "utf8");
  const teil = src.slice(src.indexOf("export const jobsData"));
  return [...teil.matchAll(/\n    slug: "([^"]+)"/g)].map((m) => m[1]).sort();
}

const pfade = [...(await slugs()).map((s) => `/jobs/${s}/`), "/einrichtungen/arbeitnehmerueberlassung/"];
const out = [];
for (const pfad of pfade) {
  try {
    const { title, description } = extrahiere(await lade(pfad));
    out.push({ pfad, title, description, laengeTitle: title.length, laengeDescription: description.length });
  } catch (e) {
    out.push({ pfad, fehler: String(e.message ?? e) });
  }
}
process.stdout.write(JSON.stringify(out, null, 2) + "\n");
