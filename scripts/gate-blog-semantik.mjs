#!/usr/bin/env node
/**
 * gate-blog-semantik — prueft jeden Blogbeitrag im Build (dist/) gegen die SEO/AEO-Regeln des Projekts
 * (docs/ratgeber/SEO-CHECKLISTE-ratgeber.md). Ohne Abhaengigkeiten.
 *
 * Entstanden am 28.09.2026: Der Ratgeber /blog/pflegereform-pflegekraefte war als eigene Landingpage gebaut,
 * am Blog-System vorbei (keine Collection, kein <article>, keine Breadcrumb, noindex, nicht in /blog/).
 * Der Owner: "Das ist doch kein Blogbeitrag." Dieser Pruefer muss genau das finden.
 *
 * Streng geprueft werden: Artikel mit `presentation: editorial` UND jede /blog/<slug>-Seite, die NICHT aus der
 * Collection kommt (isolierte Route). Die alten Standard-Artikel werden als "Altlast" gezaehlt und benannt.
 *
 * Exit: 0 gruen (Altlast wird ausgewiesen) · 1 mindestens ein Verstoss · 2 konnte nicht laufen (kein dist/).
 * Nicht statisch pruefbar (braucht Browser): per CSS versteckter Text -> scripts/sicht-ratgeber.mjs.
 *
 * Aufruf: node scripts/gate-blog-semantik.mjs
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const CONTENT = join(ROOT, 'src/content/blog');
const SITE = 'https://www.persos-personal.de';
const STANDARD_OG = '/og-persos.png';

// Begriffe, die je Artikel in Title, H1 und den ersten 100 Woertern stehen muessen (Konzept 28.09.2026, Keyword-Karte)
const PFLICHTBEGRIFFE = { 'pflegereform-pflegekraefte': ['PNOG', 'Tariftreue'] };
// Aussagen, die nie in einem Ratgeber stehen duerfen (Dossier Claim-Matrix, Research 28.09.2026 §4)
const VERBOTEN = [/\b60\s?%/, /5\.200/, /24\s?Stunden/, /24\/7/, /48\s?Stunden/, /§\s?3\s?Nr\.\s?31/, /Persos Personal GmbH/, /100\s?% vertraulich/];

if (!existsSync(join(DIST, 'blog'))) {
  console.error('gate-blog-semantik: KONNTE NICHT LAUFEN — dist/blog fehlt. Erst `npx astro build`.');
  process.exit(2);
}

const frontmatter = (datei) => {
  const t = readFileSync(datei, 'utf8');
  const m = t.match(/^---\n([\s\S]*?)\n---/);
  return m ? m[1] : '';
};
const collection = Object.fromEntries(
  readdirSync(CONTENT).filter((f) => f.endsWith('.md')).map((f) => {
    const fm = frontmatter(join(CONTENT, f));
    return [f.replace(/\.md$/, ''), /presentation:\s*["']?editorial/.test(fm) ? 'editorial' : 'standard'];
  }),
);

const slugs = readdirSync(join(DIST, 'blog'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const uebersicht = readFileSync(join(DIST, 'blog/index.html'), 'utf8');
const sitemap = readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(join(DIST, f), 'utf8')).join('\n');

const text = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<template[\s\S]*?<\/template>/g, ' ')
  .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const attr = (html, re) => (html.match(re) || [])[1];

let verstoesse = 0;
let altlast = 0;
const zeilen = [];

for (const slug of slugs) {
  const html = readFileSync(join(DIST, 'blog', slug, 'index.html'), 'utf8');
  const art = collection[slug] ?? 'isoliert';
  const streng = art !== 'standard';
  const fehler = [];
  const pruef = (ok, was) => { if (!ok) fehler.push(was); };

  pruef(art !== 'isoliert', 'nicht in src/content/blog (isolierte Route am Blog-System vorbei)');
  pruef(new RegExp(`href="/blog/${slug}/?"`).test(uebersicht), 'fehlt in der Blog-Übersicht /blog/');
  pruef((html.match(/<h1[\s>]/g) || []).length === 1, `H1-Anzahl ${(html.match(/<h1[\s>]/g) || []).length} statt 1`);
  pruef(/<article[\s>]/.test(html), 'kein <article>');
  pruef(/<nav[^>]*aria-label="(Breadcrumb|Brotkrumen)"/i.test(html), 'keine sichtbare Breadcrumb (<nav aria-label="Breadcrumb">)');
  pruef(/<time[^>]*datetime=/.test(html), 'kein <time datetime>');

  const ebenen = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  const sprung = ebenen.findIndex((e, i) => i > 0 && e > ebenen[i - 1] + 1);
  pruef(sprung === -1, `Überschriftensprung h${ebenen[sprung - 1]} → h${ebenen[sprung]}`);

  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const tot = [...new Set([...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]))].filter((a) => !ids.has(a));
  pruef(tot.length === 0, `${tot.length} tote Anker: ${tot.slice(0, 6).join(', ')}${tot.length > 6 ? ' …' : ''}`);

  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => {
    try { const j = JSON.parse(m[1]); return Array.isArray(j) ? j : [j]; } catch { return []; }
  });
  const artikel = ld.find((j) => ['BlogPosting', 'Article'].includes(j['@type']));
  pruef(!!artikel, 'kein BlogPosting/Article-Schema');
  if (artikel) for (const f of ['image', 'author', 'datePublished', 'dateModified']) pruef(!!artikel[f], `Schema ohne ${f}`);
  pruef(ld.some((j) => j['@type'] === 'BreadcrumbList'), 'kein BreadcrumbList-Schema');

  pruef(attr(html, /<link rel="canonical" href="([^"]+)"/) === `${SITE}/blog/${slug}/`, 'Canonical nicht www mit /');
  const og = attr(html, /<meta property="og:image" content="([^"]+)"/) || '';
  pruef(og && !og.endsWith(STANDARD_OG), 'og:image ist das Standardbild');
  pruef(attr(html, /<meta property="og:type" content="([^"]+)"/) === 'article', 'og:type ist nicht article');
  const robots = attr(html, /<meta name="robots" content="([^"]+)"/) || '';
  pruef(!/noindex/.test(robots), `robots: ${robots}`);
  pruef(sitemap.includes(`${SITE}/blog/${slug}/`), 'nicht in der Sitemap');

  const title = (attr(html, /<title>([^<]*)<\/title>/) || '').replace(/&amp;/g, '&');
  pruef(title.length <= 60 && /\| PERSOS$/.test(title), `Title „${title}“ (${title.length} Zeichen, Marke am Ende?)`);
  const desc = (attr(html, /<meta name="description" content="([^"]*)"/) || '').replace(/&amp;/g, '&');
  pruef(desc.length >= 150 && desc.length <= 160, `Meta-Description ${desc.length} Zeichen (150–160)`);

  const artikelHtml = (html.match(/<article[\s\S]*<\/article>/) || [''])[0];
  const lauftext = text(artikelHtml);
  for (const re of VERBOTEN) pruef(!re.test(lauftext), `verbotene Aussage ${re}`);
  pruef(!/—/.test(lauftext), 'Em-Dash im Artikeltext');

  const pflicht = PFLICHTBEGRIFFE[slug] || [];
  const h1 = text((html.match(/<h1[\s\S]*?<\/h1>/) || [''])[0]);
  const erste100 = text(html.slice(html.search(/<h1[\s>]/))).split(' ').slice(0, 130).join(' ');
  for (const b of pflicht) {
    pruef(title.includes(b), `„${b}“ fehlt im Title`);
    pruef(h1.includes(b), `„${b}“ fehlt in der H1`);
    pruef(erste100.includes(b), `„${b}“ fehlt in den ersten 100 Wörtern`);
  }

  const woerter = lauftext ? lauftext.split(' ').length : 0;
  if (fehler.length === 0) zeilen.push(`  GRÜN   ${slug} (${art}, ${woerter} Wörter im <article>)`);
  else if (streng) { verstoesse += fehler.length; zeilen.push(`  ROT    ${slug} (${art})\n${fehler.map((f) => `         - ${f}`).join('\n')}`); }
  else { altlast += 1; zeilen.push(`  ALTLAST ${slug} (standard, ${fehler.length} Punkte, nicht blockierend)\n${fehler.map((f) => `         · ${f}`).join('\n')}`); }
}

console.log(`gate-blog-semantik: ${slugs.length} Beiträge in dist/blog\n${zeilen.join('\n')}`);
console.log('  NICHT GEPRÜFT: per CSS versteckter Text (braucht Browser) -> node scripts/sicht-ratgeber.mjs');
console.log(verstoesse ? `ROT: ${verstoesse} Verstöße in streng geprüften Beiträgen.` : `GRÜN${altlast ? ` (${altlast} Altlast-Beiträge ausgewiesen)` : ''}.`);
process.exit(verstoesse ? 1 : 0);
