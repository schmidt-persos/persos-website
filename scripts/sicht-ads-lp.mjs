// Belegt, was auf den fuenf bezahlten Landingpages im ERSTEN Moment passiert.
//
//   node scripts/sicht-ads-lp.mjs
//   node scripts/sicht-ads-lp.mjs --chrome <pfad> --port 9472 --http 4501
//
// WARUM ES DAS GIBT: Der Intro-Loader deckte den Hero 1,5 s ab und setzte
// `pointer-events:none` erst im End-Keyframe — Hero-CTA, Bewerbungsformular und
// Cookie-Banner waren so lange nicht anklickbar. Beim ERSTEN Aufruf pro Session,
// also bei genau dem Aufruf, den ein Anzeigenklick ausloest.
//
// Gemessen wird deshalb nicht "steht der Loader im HTML", sondern die Frage, die
// den Besucher betrifft: LIEGT an der Stelle des Haupt-CTA der CTA — oder etwas
// anderes? `document.elementFromPoint` beantwortet das aus Sicht des Klicks.
//
// Die Seite ist `color-scheme: light only` (global.css). Ein Dunkel-Screenshot
// waere hier ohne Aussage — deshalb nur hell, dafuer FRUEH (250 ms nach load).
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
const PORT = Number(arg('--port', '9472'));
const HTTP = Number(arg('--http', '4501'));
const OUT = join(ROOT, 'docs/screenshots');
// Bilder nur auf Zuruf. Sonst schreibt jeder Vorflug fuenf PNG neu ins Repo und
// der Verlauf fuellt sich mit Binaerrauschen, das niemand liest.
const BILDER = argv.includes('--bilder');

const LPS = ['/pflege-jobs-berlin', '/zeitarbeit-pflege-berlin', '/pflegeleasing-berlin',
             '/krankenschwester-berlin', '/krankenpfleger-berlin'];

let chrome = null, server = null;
const abbruch = (grund) => {
  console.log(`\n  ⚠ KONNTE NICHT LAUFEN: ${grund}\n`);
  try { chrome && chrome.kill(); } catch (_) {}
  try { server && server.close(); } catch (_) {}
  process.exit(1);
};

if (!existsSync(CHROME)) abbruch(`Chrome nicht gefunden: ${CHROME}`);
if (!existsSync(join(ROOT, 'dist/pflege-jobs-berlin/index.html'))) abbruch('dist/ fehlt — erst `npm run build`');

const TYPEN = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
server = createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  let f = join(ROOT, 'dist', p);
  if (!extname(f)) f = join(f, 'index.html');
  if (!existsSync(f)) { res.writeHead(404); res.end('nicht da'); return; }
  res.writeHead(200, { 'Content-Type': TYPEN[extname(f)] || 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r, j) => { server.on('error', j); server.listen(HTTP, '127.0.0.1', r); })
  .catch((e) => abbruch(`Port ${HTTP} belegt (${e.code}) — anderer Lauf aktiv?`));

chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=/tmp/cdp-adslp-${Date.now()}`, 'about:blank'], { stdio: 'ignore' });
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
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });

if (BILDER) mkdirSync(OUT, { recursive: true });
let fails = 0;
console.log(`\n╔══ Erster Moment auf den bezahlten Landingpages`);
console.log(`╚══ gegen den gebauten Stand, mobil 390x844, Aufnahme 250 ms nach load\n`);

for (const p of LPS) {
  // Jede LP als ERSTER Aufruf der Session — genau der Fall, den ein Anzeigenklick
  // erzeugt. Ohne das Leeren traegt der Loader sein sessionStorage-Merkmal und
  // die Messung waere fuer jeden Aufruf ausser dem ersten richtig.
  await send('Page.navigate', { url: `http://127.0.0.1:${HTTP}/` });
  for (let i = 0; i < 60; i++) { await sleep(100); if (await ev('document.readyState') === 'complete') break; }
  await ev(`try{sessionStorage.clear();localStorage.clear()}catch(e){} true`);

  await send('Page.navigate', { url: `http://127.0.0.1:${HTTP}${p}?gclid=SICHTTEST` });
  for (let i = 0; i < 80; i++) { await sleep(100); if (await ev('document.readyState') === 'complete') break; }
  await sleep(250);

  const loader = await ev(`!!document.getElementById('site-loader')`);
  // FALLE, die einen Anlauf gekostet hat: `find` auf alle a/button nimmt den
  // ERSTEN im DOM — und das ist ein unsichtbarer Eintrag im zugeklappten
  // Mobilmenue. Der meldet width 0 und der Pruefer sagt "nicht im Bild",
  // waehrend der echte CTA gross und sichtbar im Hero steht. Gesucht ist der
  // erste SICHTBARE Knopf im Blickfeld, nicht der erste im Dokument.
  const cta = await ev(`(function(){
    var k=[...document.querySelectorAll('a,button')].filter(function(x){
      if(!/bewerb/i.test(x.textContent||'')) return false;
      var r=x.getBoundingClientRect();
      if(r.width<40||r.height<20) return false;              // unsichtbar/zugeklappt
      if(r.bottom<=0||r.top>=innerHeight) return false;      // ausserhalb des Blickfelds
      var st=getComputedStyle(x);
      return st.visibility!=='hidden'&&st.display!=='none'&&st.opacity!=='0';
    });
    if(!k.length) return 'kein sichtbarer CTA im Blickfeld';
    var b=k[0], r=b.getBoundingClientRect();
    var t=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2);
    if(t&&(t===b||b.contains(t)||t.contains(b))) return 'klickbar ("'+(b.textContent||'').trim().slice(0,34)+'")';
    return 'VERDECKT von '+(t?(t.id||t.className||t.tagName):'?');
  })()`);

  const ok = loader === false && String(cta).startsWith('klickbar');
  if (!ok) fails++;
  console.log(`  ${ok ? '✅' : '❌'} ${p.padEnd(28)} Loader ${loader ? 'DA' : 'weg'} · CTA ${cta}`);

  if (BILDER) {
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(OUT, `ads-lp${p.replace(/\//g, '-')}-erster-aufruf.png`), Buffer.from(shot.result.data, 'base64'));
  }
}

// ── Selbsttest: kann dieser Sensor den Loader ueberhaupt sehen? ─────────────
// Ein Pruefer, der nur zeigt, dass er gruen wird, beweist nichts. Auf der
// uebrigen Website bleibt der Loader bewusst stehen — dort MUSS derselbe
// Messweg ihn finden. Findet er ihn nicht, misst er die falsche Groesse und
// sein Gruen oben ist wertlos.
await send('Page.navigate', { url: `http://127.0.0.1:${HTTP}/` });
for (let i = 0; i < 80; i++) { await sleep(100); if (await ev('document.readyState') === 'complete') break; }
await ev(`try{sessionStorage.clear();localStorage.clear()}catch(e){} true`);
await send('Page.navigate', { url: `http://127.0.0.1:${HTTP}/pflegekraefte` });
for (let i = 0; i < 80; i++) { await sleep(100); if (await ev('document.readyState') === 'complete') break; }
await sleep(250);
const gegenprobe = await ev(`!!document.getElementById('site-loader')`);
if (!gegenprobe) {
  fails++;
  console.log(`\n  ❌ SELBSTTEST: auf /pflegekraefte wurde KEIN Loader gefunden.`);
  console.log(`     Dort gibt es ihn noch — dieser Sensor misst also die falsche Groesse,`);
  console.log(`     und sein Gruen oben belegt nichts.`);
} else {
  console.log(`\n  ✅ Selbsttest: auf /pflegekraefte findet derselbe Messweg den Loader —`);
  console.log(`     der Sensor kann den Defekt sehen, er ist auf den Ads-Seiten nur weg.`);
}

console.log(BILDER ? `\n  Screenshots: docs/screenshots/ads-lp-*-erster-aufruf.png`
                   : `\n  (Screenshots mit --bilder)`);
console.log(fails === 0 ? '\n  ✅ Auf allen fuenf ist der Hero sofort da und der CTA sofort klickbar.\n'
                        : `\n  ❌ ${fails} Landingpage(s) verdecken den Einstieg.\n`);
try { ws.close(); } catch (_) {}
chrome.kill(); server.close();
process.exit(fails === 0 ? 0 : 2);
