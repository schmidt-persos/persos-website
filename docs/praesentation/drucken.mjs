// Druckt docs/praesentation/entwicklungsumgebung.html als A4-PDF.
//
//   node docs/praesentation/drucken.mjs
//   node docs/praesentation/drucken.mjs <vorlage.html> <ziel.pdf relativ zum Repo> "<Fusszeile>"
//
// Ohne Argumente druckt es wie bisher die Entwicklungsumgebung.
//
// WARUM DIESES SKRIPT HIER LIEGT UND NICHT IN scripts/:
// scripts/ ist die Pruef- und Bau-Sammlung der WEBSITE. Dieses Skript hat mit der
// Website nichts zu tun — es druckt eine Unterlage. Es bekommt deshalb auch keinen
// Eintrag in package.json. Aufruf direkt mit node.
//
// ZWEI FALLEN, DIE HIER SCHON BEHOBEN SIND:
//
// 1. SCHRIFTEN UEBER MUSTER SUCHEN, NICHT UEBER PRUEFSUMMEN.
//    scripts/build-status-report.mjs traegt die Dateinamen der Schriften mit ihren
//    Hashes fest im Code (…-800-normal.CusIZhrK.woff2). Nach jedem Neubau vergibt
//    Astro neue Hashes — das Skript bricht dann. Hier wird per Praefix gesucht.
//
// 2. FREIER PORT STATT FESTEM.
//    Die vorhandenen Browser-Skripte belegen acht feste Ports (9451, 9461, 9471 …).
//    Zwei parallele Laeufe blockieren sich. Hier fragt das Betriebssystem einen
//    freien Port an — das Skript kann beliebig oft gleichzeitig laufen.
//
// Drei Zustaende, wie im Haus ueblich:
//   0 gedruckt · 1 KONNTE NICHT LAUFEN · 2 gedruckt, aber verdaechtig
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { readFileSync, writeFileSync, readdirSync, existsSync, unlinkSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:net';

const HIER = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HIER, '..', '..');
const [ARG_VORLAGE, ARG_ZIEL, ARG_FUSS] = process.argv.slice(2);
const VORLAGE = join(HIER, ARG_VORLAGE || 'entwicklungsumgebung.html');
const TEMP = join(HIER, '.druck-zwischenstand.html');
const ZIEL_REL = ARG_ZIEL || 'docs/PERSOS-Entwicklungsumgebung-2026-09-08.pdf';
const ZIEL = join(ROOT, ZIEL_REL);
const FUSS_TEXT = ARG_FUSS || 'Persos Personal Services · Entwicklungsumgebung · Stand 8. September 2026';
const SCHRIFTEN_DIR = process.env.PERSOS_SCHRIFTEN || join(ROOT, 'dist/_astro');

const CHROME = process.env.PERSOS_CHROME
  || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const raus = (code, text) => { console.log(`\n  ${text}\n`); process.exit(code); };

// ── 1. Schriften einbetten ──────────────────────────────────────────────────
// Gesucht wird ueber das Praefix, nicht ueber den Hash. Gewicht steht im Namen.
const GEWUENSCHT = [
  ['Plus Jakarta Sans', 800, 'plus-jakarta-sans-latin-800-normal.'],
  ['Plus Jakarta Sans', 700, 'plus-jakarta-sans-latin-700-normal.'],
  ['DM Sans',           500, 'dm-sans-latin-500-normal.'],
  ['DM Sans',           400, 'dm-sans-latin-400-normal.'],
];

if (!existsSync(VORLAGE)) raus(1, `KONNTE NICHT LAUFEN: ${VORLAGE} fehlt.`);
if (!existsSync(SCHRIFTEN_DIR)) raus(1, 'KONNTE NICHT LAUFEN: dist/_astro fehlt — erst `npm run build`.');

const vorhanden = readdirSync(SCHRIFTEN_DIR).filter((f) => f.endsWith('.woff2'));
const faces = [];
for (const [familie, gewicht, praefix] of GEWUENSCHT) {
  const treffer = vorhanden.find((f) => f.startsWith(praefix));
  if (!treffer) raus(1, `KONNTE NICHT LAUFEN: keine Schrift zu "${praefix}*" in dist/_astro.`);
  const b64 = readFileSync(join(SCHRIFTEN_DIR, treffer)).toString('base64');
  faces.push(`@font-face{font-family:"${familie}";font-style:normal;font-weight:${gewicht};`
    + `font-display:block;src:url(data:font/woff2;base64,${b64}) format("woff2")}`);
}

const html = readFileSync(VORLAGE, 'utf8');
if (!html.includes('/*SCHRIFTEN*/')) raus(1, 'KONNTE NICHT LAUFEN: Platzhalter /*SCHRIFTEN*/ fehlt in der Vorlage.');
writeFileSync(TEMP, html.replace('/*SCHRIFTEN*/', faces.join('\n')));
console.log(`\n  ${faces.length} Schriftschnitte eingebettet.`);

// ── 2. Freien Port holen ────────────────────────────────────────────────────
const freierPort = await new Promise((ok, fehl) => {
  const s = createServer();
  s.on('error', fehl);
  s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => ok(p)); });
});

// ── 3. Chrome starten ───────────────────────────────────────────────────────
const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--no-first-run',
  '--allow-file-access-from-files', '--force-color-profile=srgb',
  `--remote-debugging-port=${freierPort}`,
  `--user-data-dir=/tmp/cdp-druck-${Date.now()}`, 'about:blank',
], { stdio: 'ignore' });

const aufraeumen = () => { try { chrome.kill(); } catch {} try { unlinkSync(TEMP); } catch {} };

let ziele = null;
for (let i = 0; i < 50; i++) {
  await sleep(300);
  try { ziele = await (await fetch(`http://127.0.0.1:${freierPort}/json/list`)).json(); break; } catch {}
}
if (!ziele) { aufraeumen(); raus(1, 'KONNTE NICHT LAUFEN: Chrome kam nicht hoch.'); }

const seite = ziele.find((t) => t.type === 'page');
if (!seite) { aufraeumen(); raus(1, 'KONNTE NICHT LAUFEN: keine Chrome-Seite gefunden.'); }

const ws = new WebSocket(seite.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0; const offen = new Map();
ws.onmessage = (m) => {
  const x = JSON.parse(m.data);
  if (x.id && offen.has(x.id)) { offen.get(x.id)(x); offen.delete(x.id); }
};
const send = (methode, params = {}) => new Promise((r) => {
  const i = ++id; offen.set(i, r);
  ws.send(JSON.stringify({ id: i, method: methode, params }));
});

// ── 4. Laden und drucken ────────────────────────────────────────────────────
await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setEmulatedMedia', { media: 'print' });
await send('Page.navigate', { url: 'file://' + TEMP });
await sleep(2500);

// Erst drucken, wenn die eingebetteten Schriften wirklich fertig sind — sonst
// bricht das PDF mit Ersatzschrift um und alle Seitenumbrueche sind andere.
const bereit = await send('Runtime.evaluate', {
  expression: 'document.fonts.ready.then(() => document.fonts.status)',
  awaitPromise: true, returnByValue: true,
});
console.log(`  Schriftstatus: ${bereit?.result?.result?.value ?? 'unbekannt'}`);

const fuss = `
<div style="width:100%;font-size:7pt;font-family:Helvetica,Arial,sans-serif;color:#6b819b;
            padding:0 15mm;display:flex;justify-content:space-between;">
  <span>${FUSS_TEXT}</span>
  <span>Seite <span class="pageNumber"></span> von <span class="totalPages"></span></span>
</div>`;

const pdf = await send('Page.printToPDF', {
  printBackground: true,
  preferCSSPageSize: true,
  displayHeaderFooter: true,
  headerTemplate: '<div></div>',
  footerTemplate: fuss,
});

if (!pdf?.result?.data) { ws.close(); aufraeumen(); raus(1, 'KONNTE NICHT LAUFEN: Chrome lieferte kein PDF.'); }

const buf = Buffer.from(pdf.result.data, 'base64');
writeFileSync(ZIEL, buf);
ws.close();
aufraeumen();

// ── 5. Selbstpruefung ───────────────────────────────────────────────────────
// Ein Drucker, der eine 3-KB-Datei schreibt, hat nicht gedruckt — er hat eine
// leere Seite geschrieben. Das darf nicht als Erfolg durchgehen.
const kb = Math.round(statSync(ZIEL).size / 1024);
const seiten = (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;

console.log(`  → ${ZIEL_REL} (${kb} KB, ${seiten} Seiten)`);

if (kb < 60) raus(2, `VERDAECHTIG: nur ${kb} KB — die Schriften sind vermutlich nicht eingebettet.`);
if (seiten < 4) raus(2, `VERDAECHTIG: nur ${seiten} Seiten — erwartet werden mindestens 4.`);
raus(0, `Gedruckt: ${seiten} Seiten, ${kb} KB.`);
