// Aufnahmen des Ratgebers /blog/pflegereform-pflegekraefte/ an den Ankern der Sektionen:
// Computer 1440 (Chrome), Handy 375x553 (WebKit = Safari-Motor), dazu Computer OHNE JavaScript.
// Prueft nebenbei, was der statische Pruefer nicht sieht: Text im <article>, der per CSS unsichtbar ist.
// Aufruf: node scripts/sicht-ratgeber.mjs <ausgabeordner> [port]
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium, webkit } = require(process.env.HOME + '/.claude/skills/playwright-skill/node_modules/playwright');

const OUT = process.argv[2];
const URL = `http://localhost:${process.argv[3] || 4480}/blog/pflegereform-pflegekraefte/`;
const STELLEN = ['top', 'wichtig', 'streit', 'tarifregeln', 'gehalt', 'arbeitsalltag', 'angebotscheck', 'persos', 'fragen', 'quellen', 'kontakt', 'bewerbung'];
const laeufe = [
  { name: 'computer', b: chromium, opt: { channel: 'chrome' }, ctx: { viewport: { width: 1440, height: 900 } } },
  { name: 'handy', b: webkit, ctx: { viewport: { width: 375, height: 553 } } },
  { name: 'ohne-js', b: chromium, opt: { channel: 'chrome' }, ctx: { viewport: { width: 1440, height: 900 }, javaScriptEnabled: false } },
];
let unsichtbar = 0;
for (const l of laeufe) {
  const browser = await l.b.launch(l.opt || {});
  const page = await browser.newPage({ ...l.ctx, deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: 'networkidle' });
  const nur = page.getByRole('button', { name: 'Nur notwendige' });
  if (await nur.count()) { await nur.first().click(); await page.waitForTimeout(300); }
  for (const s of STELLEN) {
    await page.evaluate((id) => {
      if (id === 'top') return scrollTo(0, 0);
      const el = document.getElementById(id);
      if (el) scrollTo(0, el.getBoundingClientRect().top + scrollY - 80);
    }, s);
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${OUT}/${l.name}-${s}.jpg`, quality: 70 });
  }
  // Text im Artikel, der per CSS unsichtbar ist (opacity 0, visibility hidden, display none)
  const r = await page.evaluate(() => {
    const els = [...document.querySelectorAll('article p, article h2, article h3, article li, article td')];
    const weg = els.filter((e) => {
      if (e.closest('[hidden], template')) return false;
      let n = e; while (n && n !== document.body) { const c = getComputedStyle(n); if (c.opacity === '0' || c.visibility === 'hidden' || c.display === 'none') return true; n = n.parentElement; }
      return false;
    });
    return { gesamt: els.length, unsichtbar: weg.map((e) => e.textContent.trim().slice(0, 60)) };
  });
  unsichtbar += r.unsichtbar.length;
  console.log(`${l.name}: ${r.gesamt} Textelemente im <article>, ${r.unsichtbar.length} per CSS unsichtbar${r.unsichtbar.length ? ': ' + r.unsichtbar.slice(0, 3).join(' | ') : ''}`);
  await browser.close();
}
process.exit(unsichtbar ? 1 : 0);
