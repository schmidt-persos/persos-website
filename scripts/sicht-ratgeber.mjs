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

  // Owner-Beanstandungen 28.09.2026 (Runde 3): unlesbarer Knopf, Striche an Kaesten, zufaellige Abstaende.
  if (l.name !== 'ohne-js') {
    const g = await page.evaluate((handy) => {
      const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number);
      const lum = ([r, g, b]) => [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; })
        .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
      // Hintergrund bestimmen. NICHT berechenbar (und deshalb gezaehlt statt geraten): Verlauf oder Bild
      // als Hintergrund, Text ueber einem Foto (<img> hinter dem Text, z. B. Hero mobil).
      const grund = (el) => {
        if (el.closest('.pe-ueber-foto')) return null;
        for (let n = el; n; n = n.parentElement) {
          const c = getComputedStyle(n);
          if (c.backgroundImage !== 'none') return null;
          const f = rgb(c.backgroundColor); if (f.length >= 3 && (f[3] ?? 1) > 0.5) return f;
        }
        return [255, 255, 255];
      };
      let nichtBerechenbar = 0;
      const kontrast = [...document.querySelectorAll('.pe-artikel a, .pe-artikel button')].filter((e) => e.offsetParent && e.textContent.trim())
        .map((e) => { const bg = grund(e); if (!bg) { nichtBerechenbar++; return null; } const fg = rgb(getComputedStyle(e).color);
          const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x); return { t: e.textContent.trim().slice(0, 30), k: (a + 0.05) / (b + 0.05) }; })
        .filter((x) => x && x.k < 4.5);
      const striche = [...document.querySelectorAll('.pe-artikel *')].filter((e) => {
        const c = getComputedStyle(e);
        const inset = /inset/.test(c.boxShadow) && /(^|\s)[2-9]px 0px 0px/.test(c.boxShadow.replace(/rgba?\([^)]*\)/g, ''));
        const links = parseFloat(c.borderLeftWidth) > 2 && parseFloat(c.borderLeftWidth) !== parseFloat(c.borderRightWidth);
        return inset || links;
      }).map((e) => e.className || e.tagName);
      const soll = handy ? 72 : 112;
      const abs = [...document.querySelectorAll('[data-abschnitt]')];
      const luecken = abs.slice(1).map((e, i) => Math.round(e.getBoundingClientRect().top - abs[i].getBoundingClientRect().bottom));
      const falsch = luecken.filter((x) => Math.abs(x - soll) > 4);
      return { kontrast, nichtBerechenbar, striche: [...new Set(striche)], abschnitte: abs.length, luecken, falsch, soll };
    }, l.name === 'handy');
    const probleme = g.kontrast.length + g.striche.length + g.falsch.length + (g.abschnitte < 8 ? 1 : 0);
    unsichtbar += probleme;
    console.log(`${l.name}: Kontrast < 4,5 : ${g.kontrast.length}${g.kontrast.length ? ' (' + g.kontrast.map((k) => `${k.t} ${k.k.toFixed(2)}`).join('; ') + ')' : ''} · nicht berechenbar (Verlauf/Foto, per Augenschein): ${g.nichtBerechenbar}`);
    console.log(`${l.name}: Striche an Kaesten: ${g.striche.length}${g.striche.length ? ' (' + g.striche.slice(0, 6).join(', ') + ')' : ''}`);
    console.log(`${l.name}: Abschnitte ${g.abschnitte} (mind. 8), Abstaende ${g.luecken.join('/') || '-'} px, Soll ${g.soll} ±4, falsch ${g.falsch.length}`);
  }
  await browser.close();
}
process.exit(unsichtbar ? 1 : 0);
