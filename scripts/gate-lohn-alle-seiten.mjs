// Goldene Regel Verguetung (Owner 19.10.2026): Wo ein Hoechstwert mit Sternchen steht, steht auf derselben Seite
// die genaue Zusammensetzung — jede Seite, 100 % akkurat.
//
// WARUM: Bis 3bc93fa hatte nur die Seite Pflegefachkraft die Lohnbausteine. Die Stellenseiten rechneten mit 3,59 €
// statt 3,50 € (GKP: 27,75 € + 3,59 € = 31,34 € bei beworbenen 30 €), Startseite, Berlin, /links und Blog zeigten
// Hoechstwerte ohne Zusammensetzung, und /links hatte Sternchen ohne Funktion.
//
// Die Werte unten sind das Owner-Sheet „Lohnbausteine – Detailansicht (fuer die Homepage)“ (Bildschirmfoto 18.10.2026),
// bewusst NICHT aus src/data/lohnbausteine.ts importiert: der Pruefer ist die unabhaengige Gegenprobe zur Datei.
// Tarif = GVP-Entgelttabelle ab 01.09.2026 (EG 2a 15,67 · EG 2b 16,08 · EG 5 20,27).
//
// Gelesen wird das ausgelieferte HTML (dist/), nie die Quelle. Mit --live die echte Adresse.
//   node scripts/gate-lohn-alle-seiten.mjs [--dist <ordner>] [--live]
// Exit: 0 sauber · 1 konnte nicht laufen · 2 gefallen (Vorflug-Konvention).

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const i = process.argv.indexOf('--dist');
const DIST = i > -1 ? process.argv[i + 1] : join(ROOT, 'dist');
const LIVE = process.argv.includes('--live');
const BASIS = 'https://www.persos-personal.de';

// Sheet-Zeilen. art "zulage": Tarif + Qualifikation; art "gesamt": Qualifikation ist die regulaere Gesamtverguetung,
// dazu der interne VMA-Vergleichswert.
const SHEET = {
  ph: { tarif: 15.67, eg: '2a', qualifikation: 2.13, art: 'zulage', vma: 0, summe: 17.8 },
  aph: { tarif: 16.08, eg: '2b', qualifikation: 4.12, art: 'zulage', vma: 0, summe: 20.2 },
  pfm: { tarif: 20.27, eg: '5', qualifikation: 23.5, art: 'gesamt', vma: 3.5, summe: 27 },
  gkp: { tarif: 20.27, eg: '5', qualifikation: 26.5, art: 'gesamt', vma: 3.5, summe: 30 },
  ap: { tarif: 20.27, eg: '5', qualifikation: 24.5, art: 'gesamt', vma: 3.5, summe: 28 },
  ks: { tarif: 20.27, eg: '5', qualifikation: 28.5, art: 'gesamt', vma: 3.5, summe: 32 },
  mfa: { tarif: 20.27, eg: '5', qualifikation: 26.5, art: 'gesamt', vma: 3.5, summe: 30 },
  ota: { tarif: 20.27, eg: '5', qualifikation: 31.5, art: 'gesamt', vma: 3.5, summe: 35 },
};
/** Hoechstwerte mit Sternchen laut Sheet (alle ausser Pflegehelfer 17,80 €) — fuer diese muss die Zusammensetzung auf der Seite stehen. */
const MIT_STERN = new Set(Object.entries(SHEET).filter(([k]) => k !== 'ph').map(([, z]) => cent(z.summe)));
const VERBOTEN = ['3,59 €', '1,79 €', '36,66', '33,05'];

function cent(n) { return Math.round(n * 100); }
const zahl = (s) => (s == null ? NaN : Number(String(s).replace(/\./g, '').replace(',', '.')));
const sichtbar = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<template[\s\S]*?<\/template>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;|&#160;| /g, ' ')
    .replace(/&#x2F;|&#47;/g, '/')
    .replace(/\s+/g, ' ');

function seitenAusDist() {
  const liste = [];
  const lauf = (ordner) => {
    for (const name of readdirSync(ordner)) {
      const pfad = join(ordner, name);
      if (statSync(pfad).isDirectory()) lauf(pfad);
      else if (name === 'index.html') liste.push(pfad);
    }
  };
  lauf(DIST);
  return liste.map((datei) => {
    const rel = relative(DIST, dirname(datei)).split(sep).join('/');
    return { route: rel ? `/${rel}/` : '/', datei };
  });
}

if (!existsSync(DIST)) {
  console.log(`KONNTE NICHT LAUFEN: ${DIST} fehlt — vorher \`npm run build\`.`);
  process.exit(1);
}

const seiten = seitenAusDist().filter((s) => !s.route.startsWith('/vorschau/'));
const fehler = [];
const befund = (route, satz) => fehler.push(`${route}  ${satz}`);

console.log(`Lohn auf allen Seiten (${LIVE ? 'live ' + BASIS : 'dist'}, ${seiten.length} Seiten)`);

for (const { route, datei } of seiten) {
  let html;
  if (LIVE) {
    try {
      const r = await fetch(BASIS + route, { redirect: 'follow' });
      if (!r.ok) { befund(route, `live HTTP ${r.status}`); continue; }
      html = await r.text();
    } catch (e) {
      console.log(`KONNTE NICHT LAUFEN: ${BASIS + route} — ${e.message}`);
      process.exit(1);
    }
  } else {
    html = readFileSync(datei, 'utf8');
  }
  const text = sichtbar(html);

  // (1) Jeder Hoechstwert „bis zu X €“ mit Sternchen hat auf derselben Seite eine Rechnung mit Summe X.
  const summen = new Set([...html.matchAll(/data-lb-summe="([\d.,]+)"/g)].map((m) => cent(zahl(m[1]))));
  const hoechst = new Set(
    [...text.matchAll(/bis zu (\d{1,2}(?:,\d{2})?) ?€/gi)]
      .map((m) => cent(zahl(m[1])))
      .filter((c) => MIT_STERN.has(c)),
  );
  for (const c of hoechst) {
    if (!summen.has(c)) befund(route, `„bis zu ${(c / 100).toLocaleString('de-DE', { minimumFractionDigits: 2 })} €“ ohne Zusammensetzung (kein data-lb-summe)`);
  }

  // (2) Jede Rechnung eines Gruppen-Aufklappers geht auf und stimmt mit dem Sheet.
  for (const m of html.matchAll(/<table[^>]*data-lb-gruppe="([a-z]+)"[^>]*>([\s\S]*?)<\/table>/g)) {
    const tag = m[0].slice(0, m[0].indexOf('>') + 1);
    const wert = (name) => zahl(tag.match(new RegExp(`data-lb-${name}="([\\d.,]+)"`))?.[1]);
    const g = SHEET[m[1]];
    if (!g) { befund(route, `unbekannte Gruppe „${m[1]}“`); continue; }
    const tarif = wert('tarif'), q = wert('qualifikation'), vma = wert('vma'), summe = wert('summe');
    const gerechnet = g.art === 'zulage' ? tarif + q : q + (Number.isFinite(vma) ? vma : 0);
    if (cent(tarif) !== cent(g.tarif)) befund(route, `${m[1]}: Tarif ${tarif} ≠ Sheet ${g.tarif}`);
    if (cent(q) !== cent(g.qualifikation)) befund(route, `${m[1]}: Qualifikation ${q} ≠ Sheet ${g.qualifikation}`);
    if (cent(Number.isFinite(vma) ? vma : 0) !== cent(g.vma)) befund(route, `${m[1]}: VMA ${vma} ≠ Sheet ${g.vma}`);
    if (cent(summe) !== cent(g.summe)) befund(route, `${m[1]}: Summe ${summe} ≠ Sheet ${g.summe}`);
    if (cent(gerechnet) !== cent(summe)) befund(route, `${m[1]}: Rechnung geht nicht auf (${gerechnet.toFixed(2)} ≠ ${summe})`);
    const tabText = sichtbar(m[2]);
    const fmt = (n) => n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const zeigen = [g.art === 'zulage' ? g.tarif : null, g.qualifikation, g.vma || null, g.summe].filter((n) => n != null);
    const fehlt = zeigen.filter((n) => !tabText.includes(fmt(n)));
    if (fehlt.length) befund(route, `${m[1]}: sichtbar fehlt ${fehlt.map(fmt).join(' · ')} in der Rechnung`);
  }

  // (3) Kein Sternchen nach einer €-Zahl ohne Funktion (Owner 14.10.: Sternchen = immer das Hinweis-Fenster).
  const ohneKnoepfe = html.replace(/<button[^>]*data-(?:pay|pfk)-stern[^>]*>\s*\*\s*<\/button>/g, ' ');
  const tot = [...sichtbar(ohneKnoepfe).matchAll(/\d ?€(?:\/h|\/Std\.)? ?\*/g)];
  if (tot.length) befund(route, `${tot.length} Sternchen ohne Hinweis-Fenster (z. B. „${tot[0][0]}“)`);

  // (4) Alte, falsche Zahlen.
  for (const v of VERBOTEN) if (text.includes(v)) befund(route, `veraltete Zahl „${v}“`);
}

const proSeite = new Map();
for (const f of fehler) {
  const r = f.split('  ')[0];
  proSeite.set(r, (proSeite.get(r) ?? 0) + 1);
}
if (fehler.length) {
  for (const f of fehler) console.log(`  ✗  ${f}`);
  console.log(`\nGEFALLEN: ${fehler.length} Befund(e) auf ${proSeite.size} Seite(n).`);
  process.exit(2);
}
console.log('  ✓  jede Seite: Hoechstwert mit Zusammensetzung, Rechnung = Sheet, Sternchen mit Fenster');
console.log('\nsauber');
