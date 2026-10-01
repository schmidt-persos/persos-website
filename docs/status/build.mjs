// Projekt-Statusseite bauen — docs/STATUS.html
//
// GRUNDGEDANKE: Messwerte kommen aus JSON und werden automatisch eingesetzt.
// Urteil, Entscheidungen und Verlauf stehen in Markdown und werden von Hand gepflegt.
// Eine Statusseite, die man komplett von Hand schreibt, ist nach einer Woche gelogen.
// Eine, die nur Zahlen zeigt, sagt einem nicht, was sie bedeuten. Deshalb beides.
//
// Aufruf: node docs/status/build.mjs
// Ausgabe: docs/STATUS.html  (immer derselbe Pfad — der Link darf sich nie ändern)

import { readFile, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HIER = dirname(fileURLToPath(import.meta.url));
const REPO = join(HIER, '..', '..');

const CONFIG = {
  projekt: 'PERSOS Personal — Website',
  untertitel: 'www.persos-personal.de · Pflege-Zeitarbeit Berlin · Astro statisch auf Vercel, Push auf main = live',
  ziel: join(REPO, 'docs', 'STATUS.html'),
  lage: join(HIER, 'lage.md'),
  verlauf: join(HIER, 'verlauf.md'),
  messwerte: join(REPO, 'research', 'healthcheck', 'data'),
};

// ---------- Eingaben lesen ----------
const lies = async (p, fallback = '') => (existsSync(p) ? readFile(p, 'utf8') : fallback);

/** Markdown nach `## Überschrift` in Abschnitte zerlegen. */
function abschnitte(md) {
  const teile = {};
  let key = null, buf = [];
  for (const zeile of md.split('\n')) {
    const m = zeile.match(/^##\s+(.+?)\s*$/);
    if (m) { if (key) teile[key] = buf.join('\n').trim(); key = m[1]; buf = []; }
    else if (key) buf.push(zeile);
  }
  if (key) teile[key] = buf.join('\n').trim();
  return teile;
}

const messwerte = {};
if (existsSync(CONFIG.messwerte)) {
  for (const f of await readdir(CONFIG.messwerte)) {
    if (f.endsWith('.json')) {
      try { messwerte[f.replace('.json', '')] = JSON.parse(await readFile(join(CONFIG.messwerte, f), 'utf8')); }
      catch { /* kaputte Datei überspringen, nicht den ganzen Bau abbrechen */ }
    }
  }
}

// Zahlen stehen in lage.md/verlauf.md nur als Platzhalter {{datei.feld}} — eingesetzt
// wird der gemessene Wert. Fehlt er, bricht der Bau ab (Exit 2): eine Statusseite mit
// Luecke ist schlimmer als keine.
const fehlend = [];
function einsetzen(text) {
  return text.replace(/\{\{([\w-]+)\.([\w.]+)\}\}/g, (_, datei, feld) => {
    const wert = feld.split('.').reduce((o, k) => (o == null ? o : o[k]), messwerte[datei]);
    if (wert == null) { fehlend.push(`${datei}.${feld}`); return '⚠FEHLT'; }
    return Array.isArray(wert) ? String(wert.length) : typeof wert === 'number' ? wert.toLocaleString('de-DE') : String(wert);
  });
}
const lage = abschnitte(einsetzen(await lies(CONFIG.lage)));
const verlauf = einsetzen(await lies(CONFIG.verlauf));

// ---------- Winziger Markdown-Renderer (bewusst klein: keine Abhängigkeiten) ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function md2html(md) {
  if (!md) return '';
  const zeilen = md.split('\n');
  const out = [];
  let inTabelle = false, inListe = false, inZitat = false, zitat = [];
  const zuTabelle = (z) => z.trim().startsWith('|') && z.trim().endsWith('|');

  const inline = (s) => esc(s)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/^(🟢|🟡|🔴|⚪)/, '<span class="ampel">$1</span>');

  const zelle = (z) => z.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

  // Absatzpuffer: aufeinanderfolgende Fließtextzeilen gehören zu EINEM Absatz.
  // Sonst zerfällt jeder Absatz in Einzelzeilen und **Fettschrift über einen
  // Zeilenumbruch hinweg** bleibt als Sternchen stehen.
  let absatz = [];
  const absatzSpuelen = () => {
    if (absatz.length) { out.push(`<p>${inline(absatz.join(' '))}</p>`); absatz = []; }
  };

  for (let i = 0; i < zeilen.length; i++) {
    const z = zeilen[i];
    if (zuTabelle(z) || /^\s*[-*]\s+/.test(z) || /^>\s?/.test(z) || /^###\s+/.test(z) || z.trim() === '') absatzSpuelen();
    if (zuTabelle(z)) {
      if (!inTabelle) {
        // Kopfzeile plus Trennzeile
        const kopf = zelle(z);
        out.push('<div class="tabellenrahmen"><table><thead><tr>' + kopf.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>');
        inTabelle = true;
        if (zuTabelle(zeilen[i + 1] || '') && /^[\s|:-]+$/.test(zeilen[i + 1])) i++;
        continue;
      }
      out.push('<tr>' + zelle(z).map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>');
      continue;
    }
    if (inTabelle) { out.push('</tbody></table></div>'); inTabelle = false; }

    if (/^\s*[-*]\s+/.test(z)) {
      if (!inListe) { out.push('<ul>'); inListe = true; }
      out.push(`<li>${inline(z.replace(/^\s*[-*]\s+/, ''))}</li>`);
      continue;
    }
    if (inListe) { out.push('</ul>'); inListe = false; }

    if (/^>\s?/.test(z)) {
      if (!inZitat) { out.push('<blockquote>'); inZitat = true; zitat = []; }
      zitat.push(z.replace(/^>\s?/, '').trim());
      continue;
    }
    if (inZitat) { out.push(`<p>${inline(zitat.join(' '))}</p></blockquote>`); inZitat = false; }

    if (/^###\s+/.test(z)) { out.push(`<h4>${inline(z.replace(/^###\s+/, ''))}</h4>`); continue; }
    if (z.trim() === '') continue;
    absatz.push(z.trim());
  }
  absatzSpuelen();
  if (inTabelle) out.push('</tbody></table></div>');
  if (inListe) out.push('</ul>');
  if (inZitat) out.push(`<p>${inline(zitat.join(' '))}</p></blockquote>`);
  return out.join('\n');
}

// ---------- Messwerte zu Tabellen ----------
function seoTabelle() {
  const spalten = [['seo-lokal-vorher', 'vorher (Build 01.10.)'], ['seo-lokal', 'jetzt lokal'], ['seo-live', 'live']]
    .filter(([k]) => messwerte[k]);
  if (!spalten.length) return '<p class="leer">⚪ Noch keine SEO-Messung — <code>node scripts/gate-seo.mjs</code>.</p>';
  const reihen = [
    ['Stellenlinks im HTML der Startseite', 'startseiteStellen'],
    ['eingehende Links je Stelle (Median)', 'eingehendMedian'],
    ['Stellen ohne jeden internen Link', (d) => (d.stellenOhneLinks ?? []).length],
    ['Seiten mit JobPosting', 'jobPostingSeiten'],
    ['JobPosting abgelaufen', 'jobPostingAbgelaufen'],
    ['Brotkrumen ohne Schrägstrich', 'brotkrumenOhneSchraegstrich'],
    ['Seiten mit unsichtbarem FAQ-Schema', 'faqUnsichtbarSeiten'],
    ['Befunde des Prüfers', 'befunde'],
    ['gemessen am', (d) => (d.erhoben ?? '').slice(0, 16).replace('T', ' ') + ' UTC'],
  ];
  const kopf = spalten.map(([, t]) => `<th>${esc(t)}</th>`).join('');
  const zeilen = reihen.map(([t, f]) => `<tr><td>${esc(t)}</td>${spalten.map(([k]) => {
    const d = messwerte[k]; const v = typeof f === 'function' ? f(d) : d[f];
    return `<td class="num">${v == null ? '⚪ –' : esc(v)}</td>`; }).join('')}</tr>`).join('');
  return `<div class="tabellenrahmen"><table class="kompakt"><thead><tr><th>Messgröße</th>${kopf}</tr></thead><tbody>${zeilen}</tbody></table></div>`;
}

/** Kennzahlen aus lage.md, Abschnitt "Kennzahlen": jede Zeile `Wert | Beschriftung` */
function kennzahlen() {
  const roh = lage['Kennzahlen'] || '';
  const karten = roh.split('\n').filter((z) => z.includes('|')).map((z) => {
    const [wert, ...rest] = z.split('|').map((s) => s.trim());
    return `<div class="kz"><b>${esc(wert)}</b><span>${esc(rest.join(' | '))}</span></div>`;
  }).join('');
  return karten ? `<div class="kzband">${karten}</div>` : '';
}

const jetzt = new Date().toISOString();
const stand = new Date(jetzt).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', dateStyle: 'medium', timeStyle: 'short' }) + ' Uhr';

const ABSCHNITTE = [
  ['lage', 'Wie es gerade steht', lage['Lage']],
  ['nutzerwege', 'Kann ein Nutzer …?', lage['Nutzerwege']],
  ['features', 'Feature-Matrix', lage['Features']],
  ['defekte', 'Defekte', lage['Defekte']],
  ['entscheidungen', 'Offene Entscheidungen', lage['Entscheidungen']],
  ['naechstes', 'Was als Nächstes zählt', lage['Naechstes']],
];

const html = `<title>${esc(CONFIG.projekt)} — Status</title>
<style>
  :root{--bg:#fff;--fg:#14161a;--fg2:#5c6470;--linie:#e3e6ea;--flaeche:#f7f8fa;
        --akzent:#1d4ed8;--gruen:#0f7b3d;--gelb:#9a6700;--rot:#b42318;}
  @media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
        --bg:#0e1013;--fg:#eef1f5;--fg2:#9aa3b0;--linie:#242a32;--flaeche:#161a20;
        --akzent:#7ea2ff;--gruen:#4ade80;--gelb:#fbbf24;--rot:#f87171;}}
  :root[data-theme="dark"]{--bg:#0e1013;--fg:#eef1f5;--fg2:#9aa3b0;--linie:#242a32;
        --flaeche:#161a20;--akzent:#7ea2ff;--gruen:#4ade80;--gelb:#fbbf24;--rot:#f87171;}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--fg);
       font:400 17px/1.65 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
  .wrap{max-width:1180px;margin:0 auto;padding:44px 22px 100px}
  header.kopf{border-bottom:2px solid var(--linie);padding-bottom:26px;margin-bottom:34px}
  h1{font-size:2.5rem;line-height:1.1;margin:0 0 8px;letter-spacing:-.025em}
  .unter{color:var(--fg2);margin:0}
  .stand{color:var(--fg2);font-size:.85rem;margin-top:14px}
  h2{font-size:1.45rem;margin:52px 0 16px;padding-bottom:9px;border-bottom:1px solid var(--linie)}
  h4{font-size:1.02rem;margin:26px 0 8px}
  p{margin:0 0 12px}
  p,li,td,th,blockquote{overflow-wrap:anywhere}
  code{overflow-wrap:anywhere;word-break:break-word}
  a{color:var(--akzent)}
  code{font:500 .87em ui-monospace,SFMono-Regular,Menlo,monospace;
       background:var(--flaeche);padding:1px 5px;border-radius:4px}
  ul{margin:0 0 14px;padding-left:22px} li{margin:4px 0}
  blockquote{margin:16px 0;padding:12px 18px;background:var(--flaeche);
             border-left:3px solid var(--akzent);border-radius:0 8px 8px 0}
  blockquote p{margin:0}
  .kzband{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:28px 0}
  .kz{background:var(--flaeche);border:1px solid var(--linie);border-radius:12px;padding:16px}
  .kz b{display:block;font-size:clamp(1.3rem,2.4vw,1.75rem);line-height:1.15;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
  .kz span{color:var(--fg2);font-size:.83rem}
  .tabellenrahmen{overflow-x:auto;margin:0 0 18px;border:1px solid var(--linie);border-radius:10px}
  table{border-collapse:collapse;width:100%;font-size:.93rem}
  table.kompakt{font-size:.85rem}
  th{text-align:left;background:var(--flaeche);font-weight:600;white-space:nowrap}
  th,td{padding:8px 12px;border-bottom:1px solid var(--linie);vertical-align:top}
  tr:last-child td{border-bottom:0}
  td.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
  .ampel{font-size:1.05em}
  .leer{color:var(--fg2);font-style:italic}
  nav.sprung{display:flex;flex-wrap:wrap;gap:8px;margin:26px 0 0}
  nav.sprung a{display:inline-block;padding:6px 13px;background:var(--flaeche);
    border:1px solid var(--linie);border-radius:99px;text-decoration:none;
    font-size:.85rem;color:var(--fg)}
  footer{margin-top:64px;padding-top:22px;border-top:1px solid var(--linie);
         color:var(--fg2);font-size:.85rem}
</style>
<div class="wrap">
  <header class="kopf">
    <h1>${esc(CONFIG.projekt)}</h1>
    <p class="unter">${esc(CONFIG.untertitel)}</p>
    <p class="stand">Stand: <strong>${esc(stand)}</strong> · erzeugt aus gemessenen Daten,
      nicht aus Erinnerung · <code>node docs/status/build.mjs</code></p>
    <nav class="sprung">
      ${ABSCHNITTE.filter(([, , inhalt]) => inhalt).map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join('')}
      <a href="#seo">SEO-Messung</a><a href="#routen">Routen</a><a href="#verlauf">Verlauf</a>
    </nav>
  </header>

  ${kennzahlen()}

  ${ABSCHNITTE.filter(([, , inhalt]) => inhalt)
    .map(([id, titel, inhalt]) => `<section id="${id}"><h2>${esc(titel)}</h2>${md2html(inhalt)}</section>`)
    .join('\n')}

  <section id="seo">
    <h2>SEO-Messung — automatisch</h2>
    <p class="unter">Aus <code>scripts/gate-seo.mjs</code>: gezählt wird nur, was im ausgelieferten HTML steht —
      genau das, was Google ohne Klick sieht. ⚪ = in dieser Umgebung noch nicht gemessen.</p>
    ${seoTabelle()}
  </section>

  <section id="routen">
    <h2>Routen</h2>
    <p class="leer">⚪ Ungeprüft: Eine automatische Routenmessung (Status, Zeichen, Konsolenfehler, lokal gegen live)
      gibt es in diesem Repo noch nicht. Die Sitemap-Adressen prüft <code>gate-seo --live</code> auf HTTP 200 und noindex.</p>
  </section>

  <section id="verlauf">
    <h2>Verlauf</h2>
    ${md2html(verlauf) || '<p class="leer">Noch kein Verlauf erfasst.</p>'}
  </section>

  <footer>
    Diese Seite wird bei jeder Änderung am Projekt neu gebaut und liegt immer unter
    <code>docs/STATUS.html</code>. Urteil und Entscheidungen stehen in
    <code>docs/status/lage.md</code>, der Verlauf in <code>docs/status/verlauf.md</code>,
    die Messwerte in <code>research/healthcheck/data/</code> (<code>seo-*.json</code> aus
    <code>scripts/gate-seo.mjs</code>, <code>zeilen.json</code> aus <code>docs/status/zeilen.mjs</code>).
  </footer>
</div>`;

if (fehlend.length) { console.error(`Statusseite NICHT gebaut — Messwerte fehlen: ${fehlend.join(', ')}`); process.exit(2); }
await writeFile(CONFIG.ziel, '<!doctype html>\n<html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' + html);
const kb = (html.length / 1024).toFixed(0);
console.log(`Statusseite gebaut: ${CONFIG.ziel} (${kb} KB)`);
console.log(`  Messwertdateien eingelesen: ${Object.keys(messwerte).length}`);
console.log(`  Abschnitte aus lage.md: ${Object.keys(lage).length}`);
