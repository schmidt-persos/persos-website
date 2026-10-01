// Layout-Fingerabdruck + Bauteil-Aufnahmen eines dist-Ordners.
//   node fingerabdruck.mjs <dist> <zielordner>
// Fingerabdruck: jedes SICHTBARE Element (display/visibility, nicht Deckkraft) mit Lage,
// Groesse und eigenem Text — bei abgeschalteten Transformationen und Animationen. Was im
// Build per display:none verborgen ist (zugeklapptes Menue, inaktive Reiter), zaehlt nicht.
// Genau die Frage „sieht ein Besucher etwas anderes?", ohne Animations-Rauschen.
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, extname } from 'node:path';

const [DIST, ZIEL] = process.argv.slice(2);
mkdirSync(ZIEL, { recursive: true });
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json' };
const server = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = join(DIST, p);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  else if (!existsSync(f) && existsSync(f + '.html')) f += '.html';
  if (!existsSync(f)) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'content-type': TYP[extname(f)] ?? 'application/octet-stream' });
  res.end(readFileSync(f));
}).listen(0);
const BASE = `http://127.0.0.1:${server.address().port}`;
const STARR = `*,*::before,*::after{transform:none!important;animation:none!important;transition:none!important}`;

function abdruck() {
  const zeilen = [];
  const y0 = window.scrollY;
  (function lauf(el, tiefe) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const r = el.getBoundingClientRect();
    const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').trim();
    if (r.width > 0 && r.height > 0) {
      const href = el.getAttribute && el.getAttribute('href');
      zeilen.push(`${'.'.repeat(Math.min(tiefe, 40))}${el.tagName} ${Math.round(r.x)},${Math.round(r.y + y0)} ${Math.round(r.width)}x${Math.round(r.height)}${href ? ' href=' + href : ''}${text ? ' «' + text.slice(0, 80) + '»' : ''}`);
    }
    for (const k of el.children) lauf(k, tiefe + 1);
  })(document.body, 0);
  return zeilen;
}

const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
async function oeffne(breite, pfad) {
  const ctx = await browser.newContext({ viewport: { width: breite, height: breite > 500 ? 900 : 844 },
    deviceScaleFactor: 1, reducedMotion: 'reduce', isMobile: breite < 500, hasTouch: breite < 500 });
  const page = await ctx.newPage();
  await page.goto(BASE + pfad, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const hoehe = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < hoehe; y += 500) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(60); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.evaluate(() => Promise.all([...document.images].map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); })));
  await page.waitForLoadState('networkidle');
  await page.addStyleTag({ content: STARR });
  await page.waitForTimeout(300);
  return { ctx, page };
}
const schreib = (n, z) => writeFileSync(join(ZIEL, n + '.txt'), z.join('\n') + '\n');

const SEITEN = ['/', '/pflegekraefte/', '/berlin/pflege-zeitarbeit/', '/jobs/job-als-einzelbetreuer-in-sitzwache/',
  '/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp/', '/jobs/job-als-ota-op-schwester/', '/einrichtungen/',
  '/einrichtungen/arbeitnehmerueberlassung/', '/quiz/', '/blog/', '/blog/gkp-gehalt-berlin-2025/'];
const name = (p) => (p.replace(/\//g, '_').replace(/^_|_$/g, '') || 'start');

for (const b of [1440, 390]) for (const p of SEITEN) {
  const { ctx, page } = await oeffne(b, p);
  schreib(`seite-${name(p)}-${b}`, await page.evaluate(abdruck));
  await ctx.close();
}

// Menue: zu (Ruhe), dann je Gruppe offen — Abdruck des Headers + Aufnahme NUR des Panels.
{
  const { ctx, page } = await oeffne(1440, '/');
  schreib('menue-zu', await page.evaluate(abdruck));
  await page.locator('nav a', { hasText: 'Pflegekräfte' }).first().hover(); await page.waitForTimeout(250);
  const gruppen = ['Pflegefachkräfte', 'Fachweiterbildung', 'Hilfskräfte', 'Rettungsdienst'];
  for (const [i, g] of gruppen.entries()) {
    await page.locator('header button', { hasText: g }).first().hover(); await page.waitForTimeout(250);
    schreib(`menue-gruppe-${i}`, await page.evaluate(abdruck));
    const panel = page.locator('header nav div.rounded-2xl').filter({ hasText: 'Qualifikation wählen' }).first();
    await panel.screenshot({ path: join(ZIEL, `menue-gruppe-${i}.png`) });
  }
  await page.mouse.move(700, 880); await page.waitForTimeout(500);
  schreib('menue-wieder-zu', await page.evaluate(abdruck));
  await ctx.close();
}

// Reiter auf /pflegekraefte: je Kategorie Abdruck + Aufnahme der Stellenliste.
for (const b of [1440, 390]) {
  const { ctx, page } = await oeffne(b, '/pflegekraefte/');
  const abschnitt = page.locator('section', { hasText: 'Egal in welchem Bereich' }).first();
  const knoepfe = abschnitt.locator('button').filter({ hasNotText: 'Jetzt bewerben' });
  const n = await knoepfe.count();
  for (let i = 0; i < n; i++) {
    await knoepfe.nth(i).click();
    await page.evaluate(() => Promise.all([...document.images].map((im) => { im.loading = 'eager'; return im.decode().catch(() => {}); })));
    await page.waitForTimeout(300);
    schreib(`reiter-${i}-${b}`, await page.evaluate(abdruck));
    await abschnitt.locator('a[href^="/jobs/"]:visible').first().locator('xpath=../..').screenshot({ path: join(ZIEL, `reiter-${i}-${b}.png`) });
  }
  await ctx.close();
}

await browser.close(); server.close();
console.log('fertig', ZIEL);
