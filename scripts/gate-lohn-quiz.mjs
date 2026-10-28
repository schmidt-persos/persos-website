// Lohn in Quiz und Danke-Seite — die zwei Bildschirme, die erst im Browser entstehen (Inseln, nicht im HTML von dist/).
//
// WARUM (Konzept 19.10.2026, Garantie 4): gate-lohn-alle-seiten.mjs liest das ausgelieferte HTML. Quiz-Ergebnis und
// Danke-Seite rendert React erst im Browser; ohne diesen Pruefer waeren sie die einzigen Lohn-Bildschirme ohne Messung.
// Geprueft wird am fertigen Bildschirm: Profil Krankenpflege (30 € und Pflegefachmann/-frau 28 €, Sheet 28.10.2026) und Altenpflege (28 €)
// — Rechnung = Sheet, Sternchen am Begriff „Bruttovergleichswert“, keine Woerter VMA/Verpflegungsmehraufwand,
// Sternchentext „Wie berechnet sich …?“ im Aufklapper, nie offen daneben (Owner 20.10.2026).
//
//   node scripts/gate-lohn-quiz.mjs [--dist <ordner>] [--chrome <pfad>]
// Exit: 0 sauber · 1 konnte nicht laufen · 2 gefallen (Vorflug-Konvention).

import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name, std) => { const i = process.argv.indexOf(name); return i > -1 ? process.argv[i + 1] : std; };
const DIST = arg('--dist', join(ROOT, 'dist'));
const CHROME = arg('--chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const HTTP = 4573, CDP = 9573;

// Sheet 18.10.2026 (unabhaengig von src/data/lohnbausteine.ts): Summe und Teilbetraege je Gruppe.
const SHEET = {
  gkp: { tarif: '20,27', ausser: '6,23', qualifikation: '26,50', netto: '1,75', vergleich: '3,50', summe: '30,00' },
  pfm: { tarif: '20,27', ausser: '4,23', qualifikation: '24,50', netto: '1,75', vergleich: '3,50', summe: '28,00' },
  ap: { tarif: '20,27', ausser: '4,23', qualifikation: '24,50', netto: '1,75', vergleich: '3,50', summe: '28,00' },
};
const FAELLE = [
  { name: 'Quiz Krankenpflege', weg: 'quiz', beruf: 'GKP / Pflegefachmann/-frau', gruppen: ['gkp', 'pfm'] },
  { name: 'Quiz Altenpflege', weg: 'quiz', beruf: 'Altenpfleger', gruppen: ['ap'] },
  { name: 'Danke Krankenpflege', weg: 'danke', antwort: 'gkp', gruppen: ['gkp', 'pfm'] },
  { name: 'Danke Altenpflege', weg: 'danke', antwort: 'ap', gruppen: ['ap'] },
];

if (!existsSync(join(DIST, 'quiz', 'index.html'))) { console.log(`KONNTE NICHT LAUFEN: ${DIST}/quiz fehlt — vorher \`npm run build\`.`); process.exit(1); }
if (!existsSync(CHROME)) { console.log(`KONNTE NICHT LAUFEN: Chrome fehlt (${CHROME}).`); process.exit(1); }

const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json', '.avif': 'image/avif' };
const server = createServer((q, s) => {
  let f = join(DIST, decodeURIComponent(q.url.split('?')[0]));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) { s.writeHead(404); s.end(); return; }
  s.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' });
  s.end(readFileSync(f));
});
await new Promise((r) => server.listen(HTTP, '127.0.0.1', r));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${CDP}`, `--user-data-dir=/tmp/cdp-lohn-quiz-${Date.now()}`, 'about:blank'], { stdio: 'ignore' });
const ende = (code) => { try { chrome.kill(); } catch {} server.close(); process.exit(code); };

let ziele;
for (let i = 0; i < 60 && !ziele; i++) { await sleep(300); try { const j = await (await fetch(`http://127.0.0.1:${CDP}/json/list`)).json(); if (j.some((x) => x.type === 'page')) ziele = j; } catch {} }
if (!ziele) { console.log('KONNTE NICHT LAUFEN: Chrome antwortet nicht.'); ende(1); }
const ws = new WebSocket(ziele.find((x) => x.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0; const warte = new Map();
ws.onmessage = (m) => { const x = JSON.parse(m.data); if (x.id && warte.has(x.id)) { warte.get(x.id)(x); warte.delete(x.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; warte.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
const basis = `http://127.0.0.1:${HTTP}`;
const laden = async (pfad) => { await send('Page.navigate', { url: basis + pfad }); for (let i = 0; i < 40; i++) { await sleep(250); if ((await ev('document.readyState')) === 'complete') break; } await sleep(800); };

// Klickt im Quiz bis zum Ergebnis: beim Beruf die gesuchte Option, sonst die erste Antwort bzw. „Weiter“.
const KLICK = (beruf) => `(() => {
  const t = document.body.innerText;
  if (/Dein Profil|Dein persönliches Ergebnis/i.test(t) && document.querySelector('[data-lb-gruppe]')) return 'fertig';
  const knoepfe = [...document.querySelectorAll('main button, main [role="button"]')].filter((b) => b.offsetParent && !b.disabled && !b.dataset.payStern);
  // „Weiter“ ist erst nach einer Auswahl aktiv: dann weiter, sonst die Antwort waehlen (beim Beruf die gesuchte).
  const weiter = knoepfe.find((k) => /^\\s*Weiter/.test(k.innerText));
  if (weiter) { weiter.click(); return 'weiter'; }
  if (/Was bist du von Beruf\\?/.test(t)) { const b = knoepfe.find((k) => k.innerText.includes(${JSON.stringify(beruf)})); if (b) { b.click(); return 'beruf'; } return 'beruf fehlt'; }
  const option = knoepfe.find((k) => !/Zurück|Weiter/.test(k.innerText) && k.innerText.trim().length > 1);
  if (option) { option.click(); return 'option'; }
  return 'nichts';
})()`;

// Messung am fertigen Bildschirm.
const MESSEN = `(() => {
  const text = document.body.innerText.replace(/\\s+/g, ' ');
  // Auch zugeklappte Aufklapper zaehlen (innerText laesst sie aus): ganzer Inhalt ohne Skripte.
  const kopie = document.body.cloneNode(true); kopie.querySelectorAll('script, style, noscript, template').forEach((e) => e.remove());
  const alt = kopie.textContent.match(new RegExp('Verpflegung|VMA|Mehraufwand', 'g')) || [];
  const tabellen = [...document.querySelectorAll('table[data-lb-gruppe]')].map((t) => ({ gruppe: t.dataset.lbGruppe, d: { ...t.dataset }, text: t.textContent.replace(/\\s+/g, ' ') }));
  const sterne = [...document.querySelectorAll('[data-pay-stern="vergleichswert-pfk"]')].map((b) => {
    const r = document.createRange(); r.setStart(document.body, 0); r.setEndBefore(b);
    return r.toString().replace(/\\s+/g, ' ').trimEnd().slice(-40);
  });
  // Owner 20.10.2026: der Sternchentext steht im Lohn-Aufklapper (erst nach dem Klick), nie offen daneben.
  const aufText = [...document.querySelectorAll('details')].filter((d) => d.querySelector('[data-lb-summe]')).map((d) => d.textContent).join(' ').replace(/\\s+/g, ' ');
  const ohneAufklapper = document.body.cloneNode(true); ohneAufklapper.querySelectorAll('details, script, style, noscript, template').forEach((e) => e.remove());
  const STERN = /Wie berechnet sich der rechnerische Bruttovergleichswert\\?/, BEISPIEL = /Ein zusätzlicher Netto-Vorteil von 1,75 € pro Stunde entspricht/;
  return { alt, tabellen, sterne, sternText: STERN.test(aufText) && BEISPIEL.test(aufText), sternOffen: STERN.test(ohneAufklapper.textContent) || BEISPIEL.test(ohneAufklapper.textContent) };
})()`;

const fehler = [];
console.log('Lohn in Quiz und Danke-Seite (Browser)');
for (const fall of FAELLE) {
  if (fall.weg === 'quiz') {
    await laden('/quiz/');
    let schritt = '';
    for (let i = 0; i < 12 && schritt !== 'fertig'; i++) { schritt = await ev(KLICK(fall.beruf)); await sleep(700); if (process.env.DEBUG) console.log("   ", schritt, (await ev("document.querySelector('main')?.innerText.replace(/\\s+/g,' ').slice(0,160)")) ); }
    if (schritt !== 'fertig') { fehler.push(`${fall.name}: Ergebnis nicht erreicht (letzter Schritt „${schritt}“)`); continue; }
  } else {
    await laden('/');
    await ev(`sessionStorage.setItem('persosQuizResult', JSON.stringify({ quiz: 'pflegekraft', answers: { beruf: '${fall.antwort}' }, vorname: 'Prüfer' }))`);
    await laden('/bewerbung_gesendet/');
  }
  const m = await ev(MESSEN);
  if (!m) { fehler.push(`${fall.name}: Messung lief nicht`); continue; }
  const befund = (s) => fehler.push(`${fall.name}: ${s}`);
  const gruppen = [...new Set(m.tabellen.map((t) => t.gruppe))].sort();
  if (gruppen.join() !== [...fall.gruppen].sort().join()) befund(`Rechnungen ${gruppen.join(', ') || '–'} ≠ Soll ${fall.gruppen.join(', ')}`);
  for (const t of m.tabellen) {
    const s = SHEET[t.gruppe];
    if (!s) continue;
    for (const [k, v] of Object.entries(s)) {
      const attr = { tarif: 'lbTarif', ausser: 'lbAusser', qualifikation: 'lbQualifikation', netto: 'lbNetto', vergleich: 'lbVergleich', summe: 'lbSumme' }[k];
      if (t.d[attr] !== v) befund(`${t.gruppe}: ${k} ${t.d[attr] ?? '—'} ≠ Sheet ${v}`);
      if (!t.text.includes(v)) befund(`${t.gruppe}: ${v} nicht sichtbar in der Rechnung`);
    }
  }
  if (m.alt.length) befund(`${m.alt.length}× alte Wörter („${m.alt[0]}“)`);
  const falsch = m.sterne.filter((v) => !/Bruttovergleichswert$/.test(v));
  if (!m.sterne.length) befund('kein Fachkraft-Sternchen');
  if (falsch.length) befund(`${falsch.length} Sternchen nicht am Begriff („…${falsch[0]}*“)`);
  if (!m.sternText) befund('Sternchentext „Wie berechnet sich …?“ mit Beispiel fehlt im Aufklapper');
  if (m.sternOffen) befund('Sternchentext steht offen außerhalb des Aufklappers (doppelt)');
  console.log(`  ${fehler.some((f) => f.startsWith(fall.name)) ? '✗' : '✓'}  ${fall.name}: Rechnungen ${gruppen.join(' + ')}, ${m.sterne.length} Sternchen am Begriff`);
}
ws.close();
if (fehler.length) { for (const f of fehler) console.log(`  ✗  ${f}`); console.log(`\nGEFALLEN: ${fehler.length} Befund(e).`); ende(2); }
console.log('\nsauber');
ende(0);
