// Zweite Messung zur Tarif-Inventur: Was sieht ein Besucher NACH dem Laden der React-Inseln?
//
//   PLAYWRIGHT=/pfad/zu/node_modules/playwright node scripts/tarif-gerendert.mjs
//
// Liest die Seitenliste aus research/healthcheck/data/tarif-inventur.json (erste Messung,
// reines HTML), öffnet jede Seite in Chromium, scrollt bis unten, liest innerText und zählt
// jede Prozentzahl mit Gehaltsbezug. Auf /berlin/pflege-zeitarbeit werden zusätzlich alle
// Berufs-Tabs durchgeklickt. Screenshots der Kernstellen landen in docs/tarif-inventur/.
//
// Ausgabe: research/healthcheck/data/tarif-gerendert.json
// Exit: 0 gemessen · 1 konnte nicht laufen
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const raus = (code, text) => { console.error(`\n  ${text}\n`); process.exit(code); };
if (!process.env.PLAYWRIGHT) raus(1, 'KONNTE NICHT LAUFEN: PLAYWRIGHT=<pfad zu node_modules/playwright> fehlt.');
const { chromium } = await import(join(process.env.PLAYWRIGHT, 'index.mjs'));

const inventur = JSON.parse(readFileSync(join(ROOT, 'research/healthcheck/data/tarif-inventur.json'), 'utf8'));
const BASIS = inventur.basis;
const BILDER = join(ROOT, 'docs/tarif-inventur');
mkdirSync(BILDER, { recursive: true });

const PROZENT = /[+~]?\d{1,3}(?:\s?[–-]\s?\d{1,3})?\s?%/g;
const BEZUG = /tarif|TV\s?GVP|Festanstellung|Durchschnitt|mehr verdien/i;
const zeilenMitZahl = (text) => text.split('\n').map((z) => z.trim()).filter(Boolean)
  .flatMap((z, i, alle) => {
    const umfeld = [alle[i - 1] || '', z, alle[i + 1] || ''].join(' ');
    return [...z.matchAll(PROZENT)].filter((m) => BEZUG.test(umfeld) && !/^100\s?%$/.test(m[0]))
      .map((m) => ({ zahl: m[0].replace(/\s/g, ''), zeile: z.slice(0, 200), umfeld: umfeld.slice(0, 260) }));
  });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'de-DE' });
// Cookie-Banner wegklicken, falls vorhanden (verdeckt sonst die Screenshots)
const bannerWeg = async (page) => {
  for (const t of ['Alle akzeptieren', 'Akzeptieren', 'Nur notwendige', 'Ablehnen']) {
    const b = page.getByRole('button', { name: t }).first();
    if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); return; }
  }
};
const durchscrollen = async (page) => {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);
};

const seiten = [];
for (const s of inventur.seiten.filter((x) => x.status === 200)) {
  const page = await ctx.newPage();
  try {
    await page.goto(BASIS + s.pfad, { waitUntil: 'networkidle', timeout: 45000 });
    await bannerWeg(page);
    await durchscrollen(page);
    const text = await page.evaluate(() => document.body.innerText);
    const eintrag = { pfad: s.pfad, fundstellen: zeilenMitZahl(text) };

    if (s.pfad.startsWith('/berlin/pflege-zeitarbeit')) {
      // Alle Berufs-Tabs durchklicken: +38 % ist nur der erste
      const tabs = [];
      for (const name of ['GKP', 'AP', 'FGKP', 'OTA', 'Rettung', 'Hilfskräfte', 'Hilfskraft', 'FGKP ITS']) {
        const knoepfe = page.getByRole('button', { name, exact: true });
        const n = await knoepfe.count();
        for (let i = 0; i < n; i++) {
          await knoepfe.nth(i).scrollIntoViewIfNeeded().catch(() => {});
          await knoepfe.nth(i).click().catch(() => {});
          await page.waitForTimeout(400);
          const t = await page.evaluate(() => document.body.innerText);
          for (const f of zeilenMitZahl(t)) tabs.push({ tab: name, ...f });
        }
      }
      const gesehen = new Set();
      eintrag.tabs = tabs.filter((f) => { const k = f.tab + f.zeile; if (gesehen.has(k)) return false; gesehen.add(k); return true; });
      // Screenshots: Tabs-Sektion und Gehaltsvergleich
      await page.getByRole('button', { name: 'GKP', exact: true }).first().click().catch(() => {});
      const tabSek = page.locator('section', { hasText: 'über Tarif' }).first();
      await tabSek.scrollIntoViewIfNeeded().catch(() => {}); await page.waitForTimeout(800);
      await tabSek.screenshot({ path: join(BILDER, 'berlin-berufe-tabs-38-ueber-tarif.png') }).catch((e) => console.error('Bild Tabs:', e.message));
      const split = page.locator('section', { hasText: 'Festanstellung (Berlin Ø)' }).first();
      await split.scrollIntoViewIfNeeded().catch(() => {}); await page.waitForTimeout(800);
      await split.screenshot({ path: join(BILDER, 'berlin-gehaltsvergleich-festanstellung.png') }).catch((e) => console.error('Bild Split:', e.message));
    }
    if (s.pfad === '/') {
      await page.screenshot({ path: join(BILDER, 'startseite-hero-60-ueber-tarif.png') });
      const badge = page.locator('section', { hasText: '60% über Tarif' }).nth(1);
      await badge.scrollIntoViewIfNeeded().catch(() => {}); await page.waitForTimeout(800);
      await badge.screenshot({ path: join(BILDER, 'startseite-badges-60-ueber-tarif.png') }).catch((e) => console.error('Bild Badge:', e.message));
    }
    if (s.pfad.startsWith('/pflegeleasing-berlin')) {
      const stat = page.getByText('Über Tariflohn möglich').first();
      if (await stat.count()) {
        const sek = page.locator('section', { has: stat }).first();
        await sek.scrollIntoViewIfNeeded().catch(() => {}); await page.waitForTimeout(800);
        await sek.screenshot({ path: join(BILDER, 'pflegeleasing-60-ueber-tariflohn.png') }).catch((e) => console.error('Bild Leasing:', e.message));
      }
    }
    if (s.pfad.startsWith('/jobs/fgkp-its')) {
      const li = page.getByText('bis zu 60% über Tarif').first();
      await li.scrollIntoViewIfNeeded().catch(() => {}); await page.waitForTimeout(600);
      const box = await li.boundingBox();
      if (box) await page.screenshot({ path: join(BILDER, 'job-fgkp-its-60-ueber-tarif.png'), clip: { x: 0, y: Math.max(0, box.y - 250), width: 1440, height: 520 } });
    }
    seiten.push(eintrag);
  } catch (e) {
    seiten.push({ pfad: s.pfad, fehler: e.message.slice(0, 200) });
  } finally { await page.close(); }
  process.stdout.write('.');
}
await browser.close();

const fehler = seiten.filter((s) => s.fehler).length;
writeFileSync(join(ROOT, 'research/healthcheck/data/tarif-gerendert.json'), JSON.stringify({ gemessen: new Date().toISOString(), basis: BASIS, seiten }, null, 2));
console.log(`\n  ${seiten.length} Seiten gerendert, ${fehler} Fehler, ${seiten.filter((s) => s.fundstellen?.length).length} mit Fundstelle`);
if (fehler > seiten.length / 10) raus(1, `KONNTE NICHT LAUFEN: ${fehler} Ladefehler.`);
