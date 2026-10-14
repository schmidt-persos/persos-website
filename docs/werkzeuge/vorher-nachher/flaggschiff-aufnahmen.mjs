// Vorher/Nachher-Aufnahmen der Flaggschiff-Seite Pflegefachkraft Berlin (Auftrag 2026-10-08).
//   node docs/werkzeuge/vorher-nachher/flaggschiff-aufnahmen.mjs <dist-seite> <dist-rest> <zielordner>
//   <dist-seite> = Build, aus dem die Seite /pflegekraefte/pflegefachkraft/berlin/ kommt
//   <dist-rest>  = Build fuer /pflegekraefte/ und die GKP-Stelle (vorher: Bens Paket)
// Je Abschnitt ein Ausschnitt (ganze Seiten rauschen), Computer 1440 px und Handy 390 x 844.
// Ausgabe: <ziel>/<abschnitt>-<computer|handy>.webp. Exit 0 alle Bilder · 1 konnte nicht laufen.
// Playwright aus ~/.claude/skills/playwright-skill (Chromium; WebKit ab 1.62 haengt auf macOS 14).
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';

const req = createRequire(join(homedir(), '.claude/skills/playwright-skill/package.json'));
const { chromium } = req('playwright');
const sharp = createRequire(import.meta.url)('sharp');

const [SEITE_DIST, REST_DIST, ZIEL] = process.argv.slice(2);
if (!SEITE_DIST || !REST_DIST || !ZIEL) { console.error('Aufruf: node flaggschiff-aufnahmen.mjs <dist-seite> <dist-rest> <ziel>'); process.exit(1); }
mkdirSync(ZIEL, { recursive: true });

const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.avif': 'image/avif',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json' };
function server(wurzel) {
  return new Promise((ok) => {
    const s = createServer((rq, rs) => {
      let f = join(wurzel, decodeURIComponent(new URL(rq.url, 'http://x').pathname));
      if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
      if (!existsSync(f)) { rs.writeHead(404); return rs.end('404'); }
      rs.writeHead(200, { 'content-type': TYP[extname(f)] ?? 'application/octet-stream' });
      rs.end(readFileSync(f));
    }).listen(0, () => ok(s));
  });
}

const SEITE = '/pflegekraefte/pflegefachkraft/berlin/';
const GKP = '/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp/';
const GERAETE = {
  computer: { viewport: { width: 1440, height: 900 } },
  handy: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};
const sek = (id) => `section[aria-labelledby="${id}"]`;

// Abschnitt -> wie er gefunden und aufgenommen wird.
const AUFNAHMEN = [
  { name: 'hero', quelle: 'seite', pfad: SEITE, el: sek('pfk-h1'), handyViewport: true },
  { name: 'start', quelle: 'seite', pfad: SEITE, el: sek('pfk-start-h2') },
  { name: 'vorteile', quelle: 'seite', pfad: SEITE, el: sek('pfk-bento-h2') },
  { name: 'finale', quelle: 'seite', pfad: SEITE, el: '.pfk-vb__finale' },
  { name: 'verguetung-details', quelle: 'seite', pfad: SEITE, el: sek('pfk-vd-h2'), oeffnen: '#verguetung-details summary', optional: true },
  { name: 'aufgaben', quelle: 'seite', pfad: SEITE, el: sek('pfk-aufg-h2') },
  { name: 'faq', quelle: 'seite', pfad: SEITE, el: sek('pfk-faq-h2'), faqOeffnen: ['Kostet mich', 'fest angestellt'] },
  { name: 'schluss', quelle: 'seite', pfad: SEITE, el: sek('pfk-schluss-h2') },
  { name: 'reiter-pflegekraefte', quelle: 'rest', pfad: '/pflegekraefte/', text: 'Berlin · Zeitarbeit' },
  { name: 'stelle-gkp', quelle: 'rest', pfad: GKP, clipNachHero: true },
];

async function vorbereiten(page) {
  await page.addStyleTag({ content: '*,*::before,*::after{animation-duration:0s!important;transition-duration:0s!important;animation-delay:0s!important;transition-delay:0s!important}' });
  for (const t of ['Nur notwendige', 'Alle akzeptieren']) {
    const b = page.getByRole('button', { name: t }).first();
    if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); break; }
  }
  // Einblendungen beim Scrollen ausloesen, dann sofort sichtbar stellen.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
    document.querySelectorAll('[data-pfk-reveal]').forEach((e) => e.classList.add('is-sichtbar'));
    document.querySelectorAll('.persos-reveal-line').forEach((e) => { e.style.opacity = '1'; e.style.transform = 'none'; });
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(300);
}

// Feste und klebende Leisten (Seitenkopf, schwebende Knoepfe) verdecken sonst den Ausschnitt.
// Nur fuer Ausschnitte; der Hero am Handy zeigt den echten ersten Bildschirm mit Kopf.
async function festeAus(page) {
  await page.evaluate(() => {
    for (const e of document.querySelectorAll('body *')) {
      const p = getComputedStyle(e).position;
      if (p === 'fixed' || p === 'sticky') e.style.visibility = 'hidden';
    }
  });
}

async function speichern(png, datei) {
  await sharp(png).webp({ quality: 78 }).toFile(datei);
}

let fehler = 0;
const seiteSrv = await server(SEITE_DIST);
const restSrv = await server(REST_DIST);
const basis = { seite: `http://127.0.0.1:${seiteSrv.address().port}`, rest: `http://127.0.0.1:${restSrv.address().port}` };
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
try {
  for (const [geraet, opt] of Object.entries(GERAETE)) {
    const ctx = await browser.newContext(opt);
    for (const a of AUFNAHMEN) {
      const page = await ctx.newPage();
      await page.goto(basis[a.quelle] + a.pfad, { waitUntil: 'load' });
      await vorbereiten(page);
      const datei = join(ZIEL, `${a.name}-${geraet}.webp`);
      try {
        if (a.handyViewport && geraet === 'handy') {
          await speichern(await page.screenshot(), datei);
        } else if (a.clipNachHero) {
          // Stellenseite: Bereich direkt unter dem Hero (Verguetungsblock + neuer Link).
          // Der Link sitzt direkt unter dem Hero (VerguetungBlock rendert fuer GKP nichts).
          const box = await page.evaluate(() => {
            const hero = document.querySelector('section');
            const unten = hero.getBoundingClientRect().bottom + scrollY;
            return { y: Math.max(0, unten - 140), h: 420 };
          });
          await festeAus(page);
          await page.evaluate((y) => window.scrollTo(0, y), box.y);
          await speichern(await page.screenshot({ fullPage: true, clip: { x: 0, y: box.y, width: opt.viewport.width, height: box.h } }), datei);
        } else {
          const loc = a.text ? page.locator('section').filter({ hasText: a.text }).first() : page.locator(a.el).first();
          if (!(await loc.count())) {
            if (a.optional) { console.log(`  ⊘ ${a.name} (${geraet}): gibt es auf diesem Stand nicht`); await page.close(); continue; }
            throw new Error('nicht gefunden');
          }
          if (a.oeffnen) await page.locator(a.oeffnen).first().click();
          for (const f of a.faqOeffnen ?? []) {
            const d = page.locator('details').filter({ hasText: f }).first();
            if (await d.count()) await d.evaluate((e) => { e.open = true; });
          }
          await festeAus(page);
          await loc.scrollIntoViewIfNeeded();
          await page.waitForTimeout(150);
          await speichern(await loc.screenshot(), datei);
        }
        console.log(`  ✅ ${a.name}-${geraet}`);
      } catch (e) {
        fehler++; console.log(`  ❌ ${a.name}-${geraet}: ${e.message.split('\n')[0]}`);
      }
      await page.close();
    }
    await ctx.close();
  }
} finally {
  await browser.close(); seiteSrv.close(); restSrv.close();
}
process.exit(fehler ? 1 : 0);
