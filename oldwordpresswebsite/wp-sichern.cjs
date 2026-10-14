// Sichert die WordPress-Fassung von persos-personal.de aus dem Internet-Archiv:
// je Seite neueste Aufnahme vor 01.05.2026 → ganzseitiges Bild (1440 breit) + Original-HTML (id_).
// Aufruf: node wp-sichern.cjs <wp-neueste.json> <zielordner>
const { chromium } = require('/Users/shawn/.claude/skills/playwright-skill/node_modules/playwright');
const fs = require('fs');
const path = require('path');
const [liste, ziel] = process.argv.slice(2);
const seiten = JSON.parse(fs.readFileSync(liste, 'utf8'));
fs.mkdirSync(path.join(ziel, 'bilder'), { recursive: true });
fs.mkdirSync(path.join(ziel, 'html'), { recursive: true });
const name = (u) => (u.split('persos-personal.de')[1].replace(/^\/|\/$/g, '').replace(/[\/.]/g, '_') || 'startseite');
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

async function hole(url, versuche = 3) {
  for (let i = 0; i < versuche; i++) {
    try { const r = await fetch(url, { headers: { 'user-agent': 'persos-archiv-sicherung' } }); if (r.ok) return await r.text(); } catch {}
    await pause(4000);
  }
  return null;
}

(async () => {
  const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const ergebnis = [];
  for (const [t, u] of seiten) {
    const n = name(u);
    const eintrag = { name: n, adresse: u.replace('http://', 'https://'), aufnahme: t, archiv: `https://web.archive.org/web/${t}/${u}` };
    const roh = await hole(`https://web.archive.org/web/${t}id_/${u}`);
    if (roh) { fs.writeFileSync(path.join(ziel, 'html', n + '.html'), roh); eintrag.html = true; }
    eintrag.titel = roh ? ((roh.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '').replace(/\s+/g, ' ').replace(/&#8211;/g, '–').replace(/&amp;/g, '&').trim() : '';
    for (let i = 0; i < 3 && !eintrag.bild; i++) {
      const page = await ctx.newPage();
      try {
        await page.goto(`https://web.archive.org/web/${t}if_/${u}`, { waitUntil: 'load', timeout: 90000 });
        await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
        await pause(1500);
        await page.screenshot({ path: path.join(ziel, 'bilder', n + '.jpg'), fullPage: true, type: 'jpeg', quality: 70 });
        eintrag.bild = true;
      } catch (e) { eintrag.fehler = e.message.slice(0, 120); await pause(5000); }
      await page.close();
    }
    ergebnis.push(eintrag);
    console.log(`${eintrag.bild ? 'Bild' : 'KEIN BILD'} · ${eintrag.html ? 'HTML' : 'KEIN HTML'} · ${t.slice(0, 8)} · ${eintrag.adresse}`);
    await pause(1500);
  }
  fs.writeFileSync(path.join(ziel, 'verzeichnis.json'), JSON.stringify(ergebnis, null, 2));
  await browser.close();
})();
