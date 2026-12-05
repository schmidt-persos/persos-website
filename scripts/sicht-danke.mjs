// Zeigt die Danke-Seite in ALLEN drei Zustaenden und prueft die Pruefstands-Anker.
//
//   node scripts/sicht-danke.mjs [--bilder] [--chrome <pfad>]
//
// WARUM: /bewerbung_gesendet hat drei voellig verschiedene Gesichter — nach dem
// Pflegekraft-Quiz, nach dem Einrichtungs-Quiz und nach allen uebrigen 14
// Formularen. Man sieht immer nur eines davon, und zwar genau einmal (das Quiz-
// Ergebnis wird beim Lesen geloescht). Ohne dieses Skript prueft man beim
// Entwickeln zwangslaeufig nur einen Zustand und behauptet die anderen zwei.
//
// Zusaetzlich der harte Teil: verify-quiz-flows.mjs sucht im sichtbaren Text
// nach "Dein persoenliches Ergebnis" bzw. "Ihre Anfrage". Wer die Ueberschriften
// umformuliert, macht den Pruefer blind. Hier faellt das sofort auf.
//
// Drei Zustaende: 0 gemessen und sauber · 1 konnte nicht laufen · 2 gefallen.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const CHROME = arg('--chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const PORT = Number(arg('--port', '9473'));
const HTTP = Number(arg('--http', '4502'));
const BILDER = argv.includes('--bilder');
const OUT = join(ROOT, 'docs/screenshots');

let chrome = null, server = null;
const abbruch = (grund) => {
  console.log(`\n  ⚠ KONNTE NICHT LAUFEN: ${grund}\n`);
  try { chrome && chrome.kill(); } catch (_) {}
  try { server && server.close(); } catch (_) {}
  process.exit(1);
};

if (!existsSync(CHROME)) abbruch(`Chrome nicht gefunden: ${CHROME}`);
if (!existsSync(join(ROOT, 'dist/bewerbung_gesendet/index.html'))) abbruch('dist/ fehlt — erst `npm run build`');

const TYPEN = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
server = createServer((req, res) => {
  let f = join(ROOT, 'dist', decodeURIComponent(req.url.split('?')[0]));
  if (!extname(f)) f = join(f, 'index.html');
  if (!existsSync(f)) { res.writeHead(404); res.end('nicht da'); return; }
  res.writeHead(200, { 'Content-Type': TYPEN[extname(f)] || 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r, j) => { server.on('error', j); server.listen(HTTP, '127.0.0.1', r); })
  .catch((e) => abbruch(`Port ${HTTP} belegt (${e.code})`));

chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=/tmp/cdp-danke-${Date.now()}`, 'about:blank'], { stdio: 'ignore' });
chrome.on('error', (e) => abbruch(`Chrome startete nicht: ${e.message}`));

let targets = null;
for (let i = 0; i < 90; i++) {
  await sleep(300);
  try { const r = await fetch(`http://127.0.0.1:${PORT}/json/list`); if (r.ok) { const j = await r.json(); if (j.some((t) => t.type === 'page')) { targets = j; break; } } } catch (_) {}
}
if (!targets) abbruch(`Chrome kam auf Port ${PORT} nicht hoch`);

const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0; const warten = new Map();
ws.onmessage = (m) => { const x = JSON.parse(m.data); if (x.id && warten.has(x.id)) { warten.get(x.id)(x); warten.delete(x.id); } };
const send = (m, p = {}) => new Promise((r) => { const i = ++id; warten.set(i, r); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
const ev = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;

await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 430, height: 932, deviceScaleFactor: 2, mobile: true });

const goto = async (pfad) => {
  await send('Page.navigate', { url: `http://127.0.0.1:${HTTP}${pfad}` });
  for (let i = 0; i < 90; i++) { await sleep(100); if (await ev('document.readyState') === 'complete') break; }
  await sleep(700);            // React-Island: Hydration + der eine useEffect
};

// Die drei Gesichter. `vorher` legt genau das ab, was die Quizze ablegen —
// abgeschrieben aus QuizPflegekraft.tsx:695 bzw. QuizEinrichtung.tsx:386.
const ZUSTAENDE = [
  {
    id: 'quiz-pflegekraft', name: 'nach dem Pflegekraft-Quiz',
    erwartet: /Dein persönliches Ergebnis/i,
    ergebnis: { quiz: 'pflegekraft', vorname: 'Sandra',
      answers: { pain: 'dienstplan,einspringen,gehalt', beruf: 'fgkp', fgkp_typ: 'fgkp-imc', erfahrung: '6-10', status: 'klinik' } },
  },
  {
    id: 'quiz-einrichtung', name: 'nach dem Einrichtungs-Quiz',
    erwartet: /Ihre Anfrage/i,
    ergebnis: { quiz: 'einrichtung', vorname: 'Björn', nachname: 'Meyer',
      answers: { typ: 'krankenhaus', bereiche: 'gkp,its', dringlichkeit: 'sofort', erfahrung: 'negativ' } },
  },
  { id: 'allgemein', name: 'nach allen uebrigen Formularen', erwartet: /Vielen Dank/i, ergebnis: null },
];

let fails = 0;
if (BILDER) mkdirSync(OUT, { recursive: true });
console.log(`\n╔══ Danke-Seite in allen drei Zustaenden`);
console.log(`╚══ gegen den gebauten Stand, mobil 430x932\n`);

for (const z of ZUSTAENDE) {
  await goto('/');
  await ev(`try{sessionStorage.clear()}catch(e){} true`);
  if (z.ergebnis) {
    await ev(`try{sessionStorage.setItem('persosQuizResult', ${JSON.stringify(JSON.stringify(z.ergebnis))})}catch(e){} true`);
  }
  await goto('/bewerbung_gesendet');

  const text = await ev(`document.body.innerText || ''`);
  const ankerDa = z.erwartet.test(text || '');
  // Der Loader darf hier nie laufen (Conversion-Seite) und der Floating-CTA ist
  // eine Sackgasse — beides gehoert geprueft, nicht angenommen.
  const loader = await ev(`!!document.getElementById('site-loader')`);
  const floating = await ev(`!![...document.querySelectorAll('a,button')].find(function(x){
    var r=x.getBoundingClientRect(); return /bewerben/i.test(x.textContent||'') && getComputedStyle(x).position==='fixed' && r.width>0; })`);
  const leer = (text || '').trim().length < 120;

  const ok = ankerDa && !loader && !floating && !leer;
  if (!ok) fails++;
  console.log(`  ${ok ? '✅' : '❌'} ${z.name.padEnd(34)} Anker ${ankerDa ? 'da' : 'FEHLT'} · Loader ${loader ? 'DA' : 'weg'} · Floating-CTA ${floating ? 'DA' : 'weg'} · ${(text || '').trim().length} Zeichen`);
  if (!ankerDa) console.log(`       erwartet im sichtbaren Text: ${z.erwartet}`);

  if (BILDER) {
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
    writeFileSync(join(OUT, `danke-${z.id}.png`), Buffer.from(shot.result.data, 'base64'));
  }
}

// Und der KI-Hinweis dort, wo er hingehoert: auf einem KI-Job-Hero.
//
// FALLE, die hier einen Anlauf gekostet hat: `querySelectorAll('.ki-hinweis')`
// zaehlt Knoten im DOM — auf den Job-Seiten laeuft aber noch der Intro-Loader
// und legt sich 1,5 s als weisser Vollbild-Overlay darueber. Die Messung war
// gruen und der Screenshot zeigte das Logo. Geprueft wird deshalb, ob der
// Hinweis an seiner eigenen Stelle auch WIRKLICH obenauf liegt.
await goto('/jobs/fgkp-its');
await sleep(1800);                                   // Intro-Loader ausblenden lassen
const hinweise = await ev(`document.querySelectorAll('.ki-hinweis').length`);
const hinweisText = await ev(`(document.querySelector('.ki-hinweis')||{}).textContent||''`);
const sichtbar = await ev(`(function(){
  var e=document.querySelector('.ki-hinweis'); if(!e) return 'kein Hinweis im DOM';
  var r=e.getBoundingClientRect();
  if(r.width===0||r.bottom<=0||r.top>=innerHeight) return 'nicht im Blickfeld';
  // pointer-events:none am Hinweis -> elementFromPoint liefert das, was DARUNTER
  // liegt. Verdeckt ist er, wenn dort etwas steht, das nicht sein Bildcontainer ist.
  var t=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2);
  if(t && (t.id==='site-loader' || t.closest('#site-loader'))) return 'vom Intro-Loader verdeckt';
  return 'sichtbar';
})()`);
const okKi = hinweise >= 1 && /KI/i.test(hinweisText) && sichtbar === 'sichtbar';
if (!okKi) fails++;
console.log(`  ${okKi ? '✅' : '❌'} KI-Hinweis auf /jobs/fgkp-its       ${hinweise}x im DOM, Text "${hinweisText}", ${sichtbar}`);
if (BILDER) {
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(OUT, 'ki-hinweis-jobseite.png'), Buffer.from(shot.result.data, 'base64'));
}

// Gegenprobe: auf einem echten Foto (Team, eigenes-foto in bildherkunft.ts) darf KEIN Hinweis stehen.
// Gezaehlt werden nur Hinweise an echten Fotos: /ueber-uns zeigt seit 14.10.2026 auch den Abschnitt
// „Zahlen, die fuer sich sprechen“ mit dem KI-Bild persos-trust-team — dort ist der Hinweis richtig.
const ECHT = [...readFileSync(join(ROOT, 'src/data/bildherkunft.ts'), 'utf8')
  .matchAll(/"([^"]+)":\s*\{\s*herkunft:\s*"eigenes-foto"/g)].map((m) => m[1]);
await goto('/ueber-uns');
const anEchtem = await ev(`(function(){
  var echt = ${JSON.stringify(ECHT)};
  return [].slice.call(document.querySelectorAll('.ki-hinweis')).map(function(h){
    var box = h.parentElement, img = null;
    while (box && !(img = box.querySelector('img'))) box = box.parentElement;
    var datei = img ? (img.currentSrc || img.src).split('/').pop() : '';
    return echt.some(function(n){ return datei.indexOf(n + '.') === 0 || datei.indexOf(n + '-') === 0; }) ? datei : null;
  }).filter(Boolean);
})()`);
const kiGesamt = await ev(`document.querySelectorAll('.ki-hinweis').length`);
const okGegen = Array.isArray(anEchtem) && anEchtem.length === 0 && ECHT.length > 0;
if (!okGegen) fails++;
console.log(`  ${okGegen ? '✅' : '❌'} Gegenprobe /ueber-uns              ${anEchtem?.length ?? '?'} Hinweis(e) an echten Fotos (${kiGesamt} an KI-Bildern gesamt) — echte Fotos duerfen keinen tragen${anEchtem?.length ? ': ' + anEchtem.join(', ') : ''}`);

console.log(BILDER ? `\n  Screenshots: docs/screenshots/danke-*.png` : `\n  (Screenshots mit --bilder)`);
console.log(fails === 0 ? '\n  ✅ alle drei Zustaende stimmen, Anker stehen\n' : `\n  ❌ ${fails} Befund(e)\n`);
try { ws.close(); } catch (_) {}
chrome.kill(); server.close();
process.exit(fails === 0 ? 0 : 2);
