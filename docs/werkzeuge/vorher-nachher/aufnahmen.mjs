// Vorher/Nachher-Aufnahmen fuer die Freigabe beim Auftraggeber.
//   node aufnahmen.mjs <quelle> <zielordner> <vorher|nachher>
//   <quelle> = https://www.persos-personal.de (live = vorher) ODER ein dist-Ordner (nachher)
// Dieselben Schritte gegen beide Staende, damit die Bilder vergleichbar sind.
// Jede Aufnahme zeigt nur den betroffenen Ausschnitt (ganze Seiten rauschen, siehe
// docs/werkzeuge/unsichtbar-beweis/README.md). Computer 1440 px, Handy 390 x 844.
// playwright-core 1.61.1 pinnen (neuere haengen auf macOS 14), Chrome des Systems.
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const [QUELLE, ZIEL, STAND] = process.argv.slice(2);
if (!QUELLE || !ZIEL || !STAND) { console.error('Aufruf: node aufnahmen.mjs <quelle> <ziel> <vorher|nachher>'); process.exit(1); }
mkdirSync(ZIEL, { recursive: true });

let BASE = QUELLE, server;
if (!/^https?:/.test(QUELLE)) {
  const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.avif': 'image/avif',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json' };
  server = createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let f = join(QUELLE, p);
    if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
    else if (!existsSync(f) && existsSync(f + '.html')) f += '.html';
    if (!existsSync(f)) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'content-type': TYP[extname(f)] ?? 'application/octet-stream' });
    res.end(readFileSync(f));
  }).listen(0);
  BASE = `http://127.0.0.1:${server.address().port}`;
}

const GERAETE = { computer: { width: 1440, height: 900 }, handy: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } };
const OTA = '/jobs/job-als-ota-op-schwester/';
const GKP = '/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp/';
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

// Cookie-Banner o. ae. wegklicken, damit es keinen Ausschnitt verdeckt.
async function vorbereiten(page) {
  for (const t of ['Alle akzeptieren', 'Akzeptieren', 'Nur notwendige']) {
    const b = page.getByRole('button', { name: t }).first();
    if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); break; }
  }
  await page.addStyleTag({ content: '*,*::before,*::after{animation-duration:0s!important;transition-duration:0s!important}' }).catch(() => {});
}

// Ausschnitt um ein Element: von dessen Oberkante, hoechstens `hoehe` px.
async function ausschnitt(page, loc, datei, hoehe = 900) {
  await loc.scrollIntoViewIfNeeded();
  await pause(400);
  const b = await loc.boundingBox();
  if (!b) throw new Error(`nicht sichtbar: ${datei}`);
  const vp = page.viewportSize();
  const y = Math.max(0, b.y - 16);
  await page.screenshot({ path: join(ZIEL, datei), clip: { x: 0, y, width: vp.width, height: Math.min(hoehe, Math.max(200, b.height + 32)) } });
}

const AUFNAHMEN = {
  // C1: Klick auf „Unsere Services" — vorher passiert nichts, nachher springt die Seite.
  async knopf(page, g) {
    await page.goto(BASE + '/einrichtungen/', { waitUntil: 'networkidle' }); await vorbereiten(page);
    await page.screenshot({ path: join(ZIEL, `c1-${g}-vor-klick.png`) });
    await page.getByRole('button', { name: 'Unsere Services' }).first().click();
    await pause(1500);
    await page.screenshot({ path: join(ZIEL, `c1-${g}-nach-klick.png`) });
  },
  // C2: Menue „Pflegekraefte" → Gruppe, in der OTA stehen soll.
  async menue(page, g) {
    await page.goto(BASE + '/', { waitUntil: 'networkidle' }); await vorbereiten(page);
    if (g === 'computer') {
      await page.locator('header nav').getByText('Pflegekräfte', { exact: false }).first().hover();
      await pause(400);
      const gruppe = page.locator('header button', { hasText: process.env.OTA_GRUPPE ?? 'Fachweiterbildung' }).first();
      await gruppe.hover(); await gruppe.click(); await pause(400);
      const panel = page.locator('header div.w-\\[600px\\]').first();
      await panel.screenshot({ path: join(ZIEL, `c2-${g}.png`) });
    } else {
      await page.getByRole('button', { name: 'Menü öffnen' }).click(); await pause(500);
      const karte = page.locator('button', { hasText: process.env.OTA_GRUPPE ?? 'Fachweiterbildung' }).last();
      await karte.click(); await pause(400);
      // Karte nach oben, damit die Stellenliste darunter im Bild ist.
      await karte.evaluate((el) => el.scrollIntoView({ block: 'start' })); await pause(400);
      await page.screenshot({ path: join(ZIEL, `c2-${g}.png`) });
    }
  },
  // C6: OTA-Stelle, der Bereich direkt unter dem Hero; nachher zusaetzlich Aufklapper offen.
  async ota(page, g) {
    await page.goto(BASE + OTA, { waitUntil: 'networkidle' }); await vorbereiten(page);
    const hero = page.locator('main section, section').first();
    const b = await hero.boundingBox();
    await page.evaluate((y) => window.scrollTo(0, y), Math.max(0, (b?.y ?? 0) + (b?.height ?? 0) - 80));
    await pause(800);
    await page.screenshot({ path: join(ZIEL, `c6-${g}-unter-hero.png`) });
    const auf = page.locator('details', { hasText: 'Wie setzt sich unsere Vergütung zusammen' }).first();
    if (await auf.count()) {
      await auf.locator('summary').click(); await pause(400);
      await ausschnitt(page, auf, `c6-${g}-aufgeklappt.png`, 1600);
    }
  },
  // C7: sichtbare FAQ auf einer Stellenseite (GKP).
  async faq(page, g) {
    await page.goto(BASE + GKP, { waitUntil: 'networkidle' }); await vorbereiten(page);
    const faq = page.locator('section', { hasText: 'Häufige Fragen zur Stelle' }).last();
    if (await faq.count()) {
      const erste = faq.locator('details').first();
      if (await erste.count()) { await erste.locator('summary').click(); await pause(300); }
      await ausschnitt(page, faq, `c7-${g}.png`, 1400);
    } else {
      // vorher: Ende des Inhalts vor den aehnlichen Stellen zeigen, dass dort keine FAQ steht
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.62));
      await pause(800);
      await page.screenshot({ path: join(ZIEL, `c7-${g}.png`) });
    }
  },
};

const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', timeout: 30000 });
const nur = process.env.NUR ? process.env.NUR.split(',') : Object.keys(AUFNAHMEN);
let fehler = 0;
for (const [g, opt] of Object.entries(GERAETE)) {
  const ctx = await browser.newContext({ viewport: { width: opt.width, height: opt.height }, isMobile: opt.isMobile, hasTouch: opt.hasTouch, deviceScaleFactor: opt.deviceScaleFactor ?? 1 });
  for (const name of nur) {
    const page = await ctx.newPage();
    page.setDefaultTimeout(20000);
    try { await AUFNAHMEN[name](page, g); console.log(`ok   ${STAND} ${g} ${name}`); }
    catch (e) { fehler++; console.log(`FEHL ${STAND} ${g} ${name}: ${e.message.split('\n')[0]}`); }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
server?.close();
process.exit(fehler ? 1 : 0);
