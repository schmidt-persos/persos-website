// Aufnahme des Ratgebers /blog/pflegereform-pflegekraefte: Hero, S02 und jeder Takt der Buehne
// "Weg des Geldes", Computer (Chromium) und Handy 375x553 (WebKit = Safari-Motor).
// Aufruf: node scripts/sicht-ratgeber.mjs <ausgabeordner> [port]
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium, webkit } = require(process.env.HOME + '/.claude/skills/playwright-skill/node_modules/playwright');
const OUT = process.argv[2];
const URL = `http://localhost:${process.argv[3] || 4480}/blog/pflegereform-pflegekraefte`;
const geraete = [
  { name: 'computer', b: chromium, opt: { channel: 'chrome' }, vp: { width: 1440, height: 900 } },
  { name: 'handy', b: webkit, vp: { width: 375, height: 553 }, mobil: true },
];
for (const g of geraete) {
  const browser = await g.b.launch(g.opt || {});
  const page = await browser.newPage({ viewport: g.vp, deviceScaleFactor: 2, isMobile: g.mobil && g.b === chromium });
  await page.goto(URL, { waitUntil: 'networkidle' });
  // Cookie-Hinweis schliessen, sonst verdeckt er den Satz der Buehne
  const nur = page.getByRole('button', { name: 'Nur notwendige' });
  if (await nur.count()) { await nur.first().click(); await page.waitForTimeout(300); }
  const kopf = await page.evaluate(() => {
    const h = document.querySelector('header'); return h ? Math.round(h.getBoundingClientRect().bottom) : null;
  });
  console.log(g.name, 'Kopf-Unterkante', kopf);
  await page.screenshot({ path: `${OUT}/${g.name}-hero.png` });
  // S02
  await page.evaluate(() => document.querySelector('.rg-wichtig').scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/${g.name}-wichtig.png` });
  const takte = await page.evaluate(() => document.querySelectorAll('.rg-gw__satz').length); // Saetze + Merksatz
  for (let t = -1; t < takte; t++) {
    await page.evaluate(({ t, takte }) => {
      const lauf = document.querySelector('.rg-gw__lauf');
      const rahmen = document.querySelector('.rg-gw__rahmen');
      const weg = lauf.offsetHeight - rahmen.offsetHeight;
      const top = lauf.getBoundingClientRect().top + scrollY;
      const p = (t + 1 + 0.25) / (takte + 1);
      scrollTo(0, top + p * weg);
    }, { t, takte });
    await page.waitForTimeout(700);
    const ist = await page.evaluate(() => document.querySelector('.rg-gw').dataset.takt);
    console.log(g.name, 'soll', t, 'ist', ist);
    await page.screenshot({ path: `${OUT}/${g.name}-geldweg-takt${t}.png` });
  }
  await browser.close();
}
