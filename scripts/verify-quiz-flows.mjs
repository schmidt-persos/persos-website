// Faehrt JEDEN Pfad durch beide Quizze und belegt, was dabei wirklich passiert.
//
//   node scripts/verify-quiz-flows.mjs
//   node scripts/verify-quiz-flows.mjs --path pk-fgkp-its -v
//   node scripts/verify-quiz-flows.mjs --only einrichtung
//
// WAS DAS PRUEFT, das die vier bestehenden Skripte NICHT abdecken:
// verify-ads-funnel.mjs faehrt nur die fuenf Ads-Landingpages und deren
// Bewerbungsformular. Das Quiz fasst kein einziges Skript an. Genau deshalb war
// der Funnel monatelang gruen, waehrend aus beiden Quizzen nie ein Lead ankam.
//
// ES ENTSTEHT NICHTS NACH AUSSEN:
// HubSpot-Requests werden abgefangen und durch eine erfundene 200-Antwort
// ersetzt, Google-Beacons abgebrochen. Was NICHT auf der Allowlist steht und
// trotzdem rausgeht, macht den ganzen Lauf ungueltig (Exit 1).
//
// ───────────────────────────────────────────────────────────────────────────
// FUENF FALLEN, die beim Bauen Anlaeufe gekostet haben — bitte stehen lassen:
//
//  1. DER SUBMIT-THROTTLE IST DIE GEFAEHRLICHSTE. src/lib/submitGuard.ts sperrt
//     30 Sekunden pro formId ueber sessionStorage["persos_submit_<id>"].
//     QuizPflegekraft.handleLeadSubmit ruft canSubmit() als ERSTES und kehrt bei
//     Sperre WORTLOS zurueck — kein Request, keine Weiterleitung. Das Symptom ist
//     identisch mit dem echten Defekt. Ohne Loeschung vor jedem Pfad misst der
//     Lauf ab Pfad 2 den falschen Grund und wirkt trotzdem plausibel.
//
//  2. Fetch.getRequestPostData liefert bei fetch()-Bodies null. Die Nutzlast ist
//     nur lesbar, wenn window.fetch in der Seite ueberschrieben wird.
//
//  3. Der Wrapper MUSS ueber Page.addScriptToEvaluateOnNewDocument gesetzt
//     werden, nicht per Runtime.evaluate nach dem Laden. Bei 28 Navigationen
//     plus der Weiterleitung auf /bewerbung_gesendet ist Nachruesten pro Seite
//     ein Wettlauf, den man irgendwann verliert. Ablage in sessionStorage, weil
//     window-Variablen die Weiterleitung nicht ueberleben.
//
//  4. Der ReferenceError erzeugt KEINE Konsolenspur. Er fliegt im try, und
//     catch (_) {} schluckt ihn restlos; Chrome meldet gefangene Ausnahmen nicht
//     ueber Runtime.exceptionThrown. Wer auf console.error wartet, bleibt gruen.
//     Deshalb Debugger.setPauseOnExceptions:'all'.
//
//  5. React-kontrollierte Inputs nehmen el.value = x nicht an. Es braucht den
//     nativen Setter vom Prototyp plus ein gebubbeltes input-Event.
// ───────────────────────────────────────────────────────────────────────────
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// Die gueltigen Auswahlwerte kommen aus der Quelle, nicht aus einer Kopie hier.
// Neun der sechzehn dokumentierten Defekte waren ein Wert, den HubSpot nicht
// kennt und still verwirft — deshalb wird die Nutzlast gegen diese Liste
// geprueft, nicht nur auf ihre Laenge.
const BERUFSGRUPPEN = (() => {
  const src = readFileSync(join(ROOT, 'src/lib/berufsgruppen.ts'), 'utf8');
  const block = src.slice(src.indexOf('export const BERUFSGRUPPEN'), src.indexOf('] as const'));
  return [...block.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
})();
const ERLAUBTE_FELDER = new Set([
  // Vereinigung der Felder, die die vier HubSpot-Formulare wirklich definieren
  // — ausgelesen ueber GET /marketing/v3/forms, nicht aus dem Gedaechtnis.
  // Wer hier etwas ergaenzt, ohne dass es im Formular existiert, baut einen
  // stillen Verlust ein: HubSpot antwortet 200 und verwirft den Wert.
  // Der Abgleich laeuft in scripts/gate-hubspot-felder.mjs.
  'firstname', 'lastname', 'phone', 'email',
  'name', 'jobtitle',                                   // Form B + D: Haus und Position
  'berufsgruppe', 'message',                            // nur Form C und D
  'quiz_schmerz', 'quiz_beruf', 'quiz_fgkp', 'quiz_gkkp', 'quiz_erfahrung', 'quiz_status',
  'quiz_einrichtungstyp', 'quiz_bedarf', 'quiz_schicht', 'quiz_start',
  'hs_google_click_id',                                 // fehlt in allen vier — offene Portal-Luecke
]);
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const VERBOSE = argv.includes('-v');
const ONLY = arg('--only', null);
const ONE_PATH = arg('--path', null);
const CDP_PORT = Number(arg('--cdp-port', '9461'));
const HTTP_PORT = Number(arg('--preview-port', '4499'));
const JSON_OUT = arg('--json', join(ROOT, 'research/healthcheck/data/quiz-flows.json'));
// --echt: die Aufrufe gehen WIRKLICH an HubSpot. Es entstehen echte Kontakte.
// Google-Beacons bleiben auch dann abgebrochen — sonst zaehlt das Ads-Konto
// Conversions fuer Bewerbungen, die keine sind, und die Gebotsstrategie lernt
// auf ein falsches Signal.
const ECHT = argv.includes('--echt');
// --base: gegen eine ausgelieferte Seite statt gegen den eigenen Build fahren.
// Lokal gruen beweist nichts ueber live — Umgebungsvariablen, Header und CSP
// machen die ausgelieferte Seite zu einem eigenen Messgegenstand.
const EXTERN = arg('--base', null);
const CHROME = arg('--chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const DIST = join(ROOT, 'dist');
const GCLID = 'FLOWTEST';

const GUIDS = {
  '18fdbec0-c6b6-49b8-9ba4-2ce0c3de6506': 'Form A — Quiz Pflegekraft',
  '089ecfce-67be-4ecd-9008-287cb4c5ac28': 'Form B — Quiz Einrichtung',
  'd071da07-8431-47a8-a70a-176478604cd4': 'Form C — Fachkraft Bewerbung',
  'fad830ff-ff58-476b-a8e1-d1ea87babf3d': 'Form D — Einrichtung Anfrage',
};

// ── Drei Zustaende, nicht zwei ────────────────────────────────────────────────
// gemessen(pass/fail) · ausdruecklich uebersprungen(neutral) · konnte nicht laufen(Exit 1)
let passed = 0, failed = 0, skipped = 0;
const allChecks = [];
let curPath = '-';
const t = (id, name, cond, detail = '') => {
  cond ? passed++ : failed++;
  allChecks.push({ path: curPath, id, name, state: cond ? 'pass' : 'fail', detail });
  if (VERBOSE || !cond) console.log(`    ${cond ? '✅' : '❌'} ${name}${detail ? '  → ' + detail : ''}`);
};
const skip = (id, name, reason) => {
  skipped++;
  allChecks.push({ path: curPath, id, name, state: 'skip', detail: reason });
  if (VERBOSE) console.log(`    ⊘ ${name}  → uebersprungen: ${reason}`);
};
const info = (id, name, detail) => {
  allChecks.push({ path: curPath, id, name, state: 'info', detail });
  if (VERBOSE) console.log(`    ◦ ${name}  → ${detail}`);
};

let server = null, chrome = null;
const abort = (reason) => {
  console.log(`\n  ⚠ KONNTE NICHT LAUFEN: ${reason}\n`);
  try { mkdirSync(dirname(JSON_OUT), { recursive: true }); } catch (_) {}
  try {
    writeFileSync(JSON_OUT, JSON.stringify({
      schemaVersion: 1, generatedAt: new Date().toISOString(),
      runnable: false, abortReason: reason, paths: [], checks: [],
    }, null, 2));
  } catch (_) {}
  try { server && server.close(); } catch (_) {}
  try { chrome && chrome.kill(); } catch (_) {}
  process.exit(1);
};

// ── Vorflug ───────────────────────────────────────────────────────────────────
if (!existsSync(CHROME)) abort(`Chrome nicht gefunden unter ${CHROME}`);
if (!EXTERN && !existsSync(join(DIST, 'quiz/index.html'))) abort('dist/quiz/index.html fehlt — erst `npm run build`.');

// dist darf nicht aelter sein als src — sonst misst der Lauf einen alten Stand.
const neuesteMs = (dir, acc = { v: 0 }) => {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name.startsWith('.')) continue;
    const p = join(dir, name), s = statSync(p);
    if (s.isDirectory()) neuesteMs(p, acc); else acc.v = Math.max(acc.v, s.mtimeMs);
  }
  return acc.v;
};
// Nur beim Lauf gegen den eigenen Build: dist/ existiert sonst gar nicht.
if (!EXTERN) {
  const srcMs = neuesteMs(join(ROOT, 'src'));
  const distMs = neuesteMs(DIST);
  if (distMs < srcMs) abort('dist/ ist aelter als src/ — erst `npm run build`.');
}

for (const port of (EXTERN ? [CDP_PORT] : [CDP_PORT, HTTP_PORT])) {
  try {
    const c = await fetch(`http://127.0.0.1:${port}/`, { signal: AbortSignal.timeout(700) });
    if (c) abort(`Port ${port} ist belegt (fremder Prozess). PID ermitteln: lsof -ti tcp:${port}`);
  } catch (_) { /* frei, gut */ }
}

// ── Eigener Statik-Server ueber dist/ ─────────────────────────────────────────
// Bewusst KEIN `astro preview`: das laeuft als Daemon, ein kill trifft nur den
// Starter, und ein bereits laufender antwortet mit "already running" — dann misst
// der Lauf einen fremden, womoeglich alten Build und wird gruen aus falschem Grund.
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain' };
server = createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  let file = join(DIST, p);
  try { if (statSync(file).isDirectory()) file = join(file, 'index.html'); }
  catch (_) { if (!extname(p)) file = join(DIST, p + '/index.html'); }
  try {
    const body = readFileSync(file);
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch (_) { res.writeHead(404, { 'Content-Type': 'text/html' }); res.end('404'); }
});
if (!EXTERN) await new Promise((r) => server.listen(HTTP_PORT, '127.0.0.1', r));
const BASE = EXTERN ? EXTERN.replace(/\/$/, '') : `http://127.0.0.1:${HTTP_PORT}`;

// ── Browser ───────────────────────────────────────────────────────────────────
chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--window-size=430,932',
  // In einem Container ist /dev/shm standardmaessig 64 MB. Chrome legt seine
  // Renderer dort ab und stirbt beim Start, sobald es eng wird — sichtbar nur
  // als "CDP antwortet nicht", und sporadisch, was die Suche teuer macht.
  '--disable-dev-shm-usage', '--disable-extensions', '--mute-audio',
  `--remote-debugging-port=${CDP_PORT}`, `--user-data-dir=/tmp/cdp-quiz-${Date.now()}`, 'about:blank',
], { stdio: 'ignore' });

// Was dieses Skript startet, beendet es auch — auch bei Abbruch mitten im Lauf.
// Sonst haelt ein verwaister Browser den Port besetzt, und der naechste Lauf
// endet mit "konnte nicht laufen", obwohl gar nichts kaputt ist.
const aufraeumen = () => {
  try { chrome && chrome.kill(); } catch (_) {}
  try { server && server.close(); } catch (_) {}
};
process.on('exit', aufraeumen);
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(sig, () => { aufraeumen(); process.exit(1); });
process.on('uncaughtException', (e) => { console.log('\n  ⚠ KONNTE NICHT LAUFEN: ' + e.message + '\n'); aufraeumen(); process.exit(1); });

let targets = null;
let letzterFehler = '';
for (let i = 0; i < 90; i++) {   // bis 27 s — auf geteilten Runnern startet Chrome langsamer
  await sleep(300);
  try { targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json(); break; }
  catch (e) { letzterFehler = String(e && e.message || e); }
}
if (!targets) abort(`Chrome ist nicht hochgekommen (CDP antwortet nicht: ${letzterFehler}). Binary: ${CHROME}`);

const ws = new WebSocket(targets.find((x) => x.type === 'page').webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let msgId = 0; const pending = new Map(), handlers = new Map();
ws.onmessage = (m) => {
  const x = JSON.parse(m.data);
  if (x.id && pending.has(x.id)) { pending.get(x.id)(x); pending.delete(x.id); return; }
  if (x.method && handlers.has(x.method)) handlers.get(x.method)(x.params);
};
const send = (m, p = {}) => new Promise((r) => { const i = ++msgId; pending.set(i, r); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
const ev = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;

// ── Interception: nichts verlaesst die Maschine ───────────────────────────────
const ALLOW_HOSTS = new Set(['127.0.0.1', 'localhost']);
if (EXTERN) { try { ALLOW_HOSTS.add(new URL(EXTERN).hostname); } catch (_) {} }
let hubspotSeen = [], googleBlocked = 0, escaped = [];
let hubspotAntwort = 200;   // per Gegenprobe auf 400 umschaltbar
const fremdbilder = new Set();
handlers.set('Fetch.requestPaused', async ({ requestId, request }) => {
  const url = request.url;
  if (url.includes('api.hsforms.com')) {
    // FALLE: Ein POST mit Content-Type application/json loest einen
    // CORS-Vorabcheck (OPTIONS) aus. Wer den unvollstaendig beantwortet,
    // blockiert den eigentlichen Request — fetch() wirft dann, und ein
    // Formular, das den Antwortstatus prueft, meldet zu Recht einen Fehler.
    // Das waere ein Defekt des Pruefstands, nicht der Seite: HubSpot selbst
    // beantwortet Vorabchecks korrekt. Deshalb hier vollstaendig nachbilden.
    const cors = [
      { name: 'Access-Control-Allow-Origin', value: '*' },
      { name: 'Access-Control-Allow-Methods', value: 'POST, OPTIONS' },
      { name: 'Access-Control-Allow-Headers', value: '*' },
      { name: 'Access-Control-Max-Age', value: '600' },
    ];
    if (request.method === 'OPTIONS') {
      await send('Fetch.fulfillRequest', { requestId, responseCode: 204, responseHeaders: cors });
      return;
    }
    hubspotSeen.push(url);
    if (ECHT) { await send('Fetch.continueRequest', { requestId }); return; }
    await send('Fetch.fulfillRequest', {
      requestId, responseCode: hubspotAntwort, responseHeaders: [{ name: 'Content-Type', value: 'application/json' }, ...cors],
      body: Buffer.from(JSON.stringify({ inlineMessage: 'abgefangen' })).toString('base64'),
    });
    return;
  }
  let host = '?'; try { host = new URL(url).hostname; } catch (_) {}
  if (ALLOW_HOSTS.has(host)) { await send('Fetch.continueRequest', { requestId }); return; }
  googleBlocked++;
  // Bilder von Fremd-Hosts sind kein Datenabfluss aus einem Formular, aber ein
  // eigener Befund fuer die Landkarte — deshalb getrennt gezaehlt statt in
  // einen Topf mit "etwas ist entwischt".
  if (/images\.unsplash\.com/.test(host)) { fremdbilder.add(url.split('?')[0]); return void await send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' }); }
  if (!/googletagmanager|google-analytics|doubleclick|googleads|googleadservices|gstatic|google\.(com|de)/.test(host)) escaped.push(url);
  await send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' });
});

let caughtExceptions = [];
// Im Echt-Lauf ist der Antwortstatus von HubSpot der eigentliche Messwert.
const echteAntworten = [];
handlers.set('Network.responseReceived', (p) => {
  if (p?.response?.url && String(p.response.url).includes('api.hsforms.com') && p.response.status !== 204) {
    echteAntworten.push({ status: p.response.status, url: p.response.url });
  }
});
handlers.set('Debugger.paused', async (p) => {
  const d = p?.data?.description || p?.data?.className || '';
  if (d) caughtExceptions.push(String(d).split('\n')[0]);
  await send('Debugger.resume');
});
let consoleErrors = [], pageErrors = [];
handlers.set('Runtime.exceptionThrown', (p) => pageErrors.push(String(p?.exceptionDetails?.exception?.description || '').split('\n')[0]));
handlers.set('Runtime.consoleAPICalled', (p) => { if (p.type === 'error') consoleErrors.push(p.args?.map((a) => a.value ?? a.description).join(' ')); });

await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
await send('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
await send('Emulation.setDeviceMetricsOverride', { width: 430, height: 932, deviceScaleFactor: 2, mobile: true });

// Falle 3: der Wrapper wird VOR jedem Dokument gesetzt, nicht danach nachgeruestet.
await send('Page.addScriptToEvaluateOnNewDocument', {
  source: `
    (() => {
      const orig = window.fetch;
      window.fetch = function (url, opts) {
        try {
          const u = String(url);
          if (u.indexOf('hsforms.com') > -1) {
            const box = JSON.parse(sessionStorage.getItem('__flowtest') || '[]');
            box.push({ url: u, body: opts && opts.body ? String(opts.body) : null, at: Date.now() });
            sessionStorage.setItem('__flowtest', JSON.stringify(box));
          }
        } catch (_) {}
        return orig.apply(this, arguments);
      };
      // Consent vorwegnehmen, damit kein Banner die Klicks abfaengt.
      try { localStorage.setItem('persos_cookie_consent', JSON.stringify({ analytics: true, marketing: true, ts: Date.now() })); } catch (_) {}
    })();`,
});

const goto = async (url) => {
  await send('Page.navigate', { url });
  for (let i = 0; i < 80; i++) { await sleep(150); if (await ev('document.readyState') === "complete") break; }
  await sleep(900);
};

// ── DOM-Helfer ────────────────────────────────────────────────────────────────
// Optionen werden ueber ihre POSITION geklickt, nicht ueber den Text: Labels
// enthalten Umlaute, Gedankenstriche und Emoji und aendern sich beim Texten.
// Die Reihenfolge dagegen steht im Quelltext und ist die eigentliche Struktur.
const OPTS = `[...document.querySelectorAll('button')].filter(b => (b.className||'').includes('text-left') && (b.className||'').includes('rounded-xl'))`;
const optionCount = () => ev(`${OPTS}.length`);
const clickOption = (i) => ev(`(() => { const o = ${OPTS}; if (!o[${i}]) return false; o[${i}].click(); return true; })()`);
const questionText = () => ev(`document.querySelector('h2')?.textContent || ''`);
const weiterEnabled = () => ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /^\\s*Weiter/.test(x.textContent||'')); return !!b && !b.disabled; })()`);
const clickWeiter = () => ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /^\\s*Weiter/.test(x.textContent||'')); if (!b || b.disabled) return false; b.click(); return true; })()`);
const leadInputs = () => ev(`document.querySelectorAll('input:not([type=hidden])').length`);

// Falle 5: React-kontrollierte Inputs brauchen den nativen Setter.
const fillInputs = (values) => ev(`(() => {
  const set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  const els = [...document.querySelectorAll('input:not([type=hidden])')].filter(e => (e.name||'') !== 'website_url');
  const v = ${JSON.stringify(values)};
  els.forEach((el, i) => { if (i < v.length) { set.call(el, v[i]); el.dispatchEvent(new Event('input', { bubbles: true })); } });
  return els.length;
})()`);
const clickSubmit = () => ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /Angebot anzeigen|Angebot anfordern|Anfrage|absenden|senden/i.test(x.textContent||'') && !x.disabled); if (!b) return false; b.click(); return true; })()`);

// Falle 1: der Throttle wird vor JEDEM Pfad geloescht.
const clearThrottle = () => ev(`(() => { let n = 0; for (const k of Object.keys(sessionStorage)) { if (k.indexOf('persos_submit') === 0 || k === '__flowtest' || k === 'persosQuizResult') { sessionStorage.removeItem(k); n++; } } return n; })()`);
const throttleActive = () => ev(`Object.keys(sessionStorage).some(k => k.indexOf('persos_submit') === 0)`);

// ── Helfer fuer die uebrigen acht Formulare ──────────────────────────────────
// Diese Formulare sind anders gebaut als die Quizze. Vier Fallen, die je einen
// Anlauf gekostet haben, stehen als Kommentar an der Stelle, die sie betrifft.

// Werte ueber [name=...] setzen, nicht ueber die Position: Die Radix-Checkbox
// rendert ein verstecktes input OHNE name-Attribut. Ein positionsbasierter
// Filler zaehlt es als Feld mit und verschiebt alles danach.
const fillByName = (werte, scope = 'document') => ev(`(() => {
  const set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  const setA = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
  const root = ${scope};
  if (!root) return -1;
  const v = ${JSON.stringify(werte)};
  let n = 0;
  for (const name in v) {
    const el = root.querySelector('[name="' + name + '"]');
    if (!el) continue;
    (el.tagName === 'TEXTAREA' ? setA : set).call(el, v[name]);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    n++;
  }
  return n;
})()`);

// Radix-Select: Trigger ueber sein aria-label oeffnen, dann die n-te Option.
// Die Optionen haengen in einem Portal an document.body, NICHT im Formular —
// deshalb wird global gesucht und immer nur ein Select gleichzeitig geoeffnet.
// FALLE: Auf /pflegekraefte traegt sowohl das Modal als auch das Formular
// dahinter ein aria-label="Berufsgruppe". Eine globale Suche klickt den
// falschen Trigger, das Modal bleibt leer und meldet "Bitte Berufsgruppe
// waehlen". Deshalb ist scope hier Pflicht, sobald ein Dialog offen ist.
const waehleSelect = async (ariaLabel, index = 0, scope = 'document') => {
  const auf = await ev(`(() => { const r = ${scope}; if (!r) return false; const b = [...r.querySelectorAll('button')].find(x => x.getAttribute('aria-label') === ${JSON.stringify(ariaLabel)}); if (!b) return false; b.click(); return true; })()`);
  if (!auf) return false;
  await sleep(700);
  const gewaehlt = await ev(`(() => { const o = document.querySelectorAll('[role=option]'); if (!o[${index}]) return false; o[${index}].click(); return true; })()`);
  await sleep(500);
  return gewaehlt;
};

// Radix-Checkbox: IMMER das button[role=checkbox] klicken. Ein Klick auf das
// danebenliegende versteckte input aendert den React-Zustand nicht — die
// Validierung schlaegt dann still fehl und das Formular sendet nicht.
const setzeCheckbox = async (scope = 'document') => {
  await ev(`(() => { const r = ${scope}; const c = r && r.querySelector('[role=checkbox]'); if (c) c.click(); return true; })()`);
  await sleep(400);
  return (await ev(`(() => { const r = ${scope}; const c = r && r.querySelector('[role=checkbox]'); return c ? c.dataset.state : null; })()`)) === 'checked';
};

// Absenden: In vier der acht Formulare ist der Knopf KEIN type=submit, sondern
// ein GradientButton mit onClick. Und ein blosser Textvergleich trifft auf
// /einrichtungen zuerst einen Scroll-CTA ("Jetzt Personal anfragen"), der weit
// vor dem Formular im DOM steht. Deshalb: exakter Text, von hinten gesucht.
const klickeKnopfExakt = (text) => ev(`(() => {
  const b = [...document.querySelectorAll('button')].reverse()
    .find(x => (x.textContent || '').trim() === ${JSON.stringify(text)} && !x.disabled);
  if (!b) return false; b.click(); return true;
})()`);

const klickeKnopfEnthaelt = (text) => ev(`(() => {
  const b = [...document.querySelectorAll('button')]
    .find(x => (x.textContent || '').indexOf(${JSON.stringify(text)}) > -1 && !x.disabled);
  if (!b) return false; b.click(); return true;
})()`);

// Sichtbare Validierungsmeldungen einsammeln. Ohne das sieht ein blockiertes
// Formular genauso aus wie ein defektes.
const validierungsfehler = () => ev(`[...document.querySelectorAll('.text-red-500, .text-red-400, [role=alert]')].map(e => (e.textContent||'').trim()).filter(Boolean).slice(0, 6)`);

const scrolleZu = (sel) => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return false; e.scrollIntoView(); return true; })()`);

// ── Die Nutzlast gegen Sollwerte pruefen ─────────────────────────────────────
// Jede Zeile hier faengt einen Defekt, den es in diesem Projekt schon gab.
function pruefeNutzlast(rec) {
  const f = rec.submit.fields;
  if (!f) { skip('werte', 'nutzlast-werte', 'keine Nutzlast mitgeschnitten'); return; }
  const wert = (n) => (f.find((x) => x.name === n) || {}).value;
  const hat = (n) => f.some((x) => x.name === n);

  // BUG-04: ein Feldname, den HubSpot nicht kennt, wird still verworfen.
  const unbekannt = f.map((x) => x.name).filter((n) => !ERLAUBTE_FELDER.has(n));
  t('felder', 'nur bekannte Feldnamen', unbekannt.length === 0,
    unbekannt.length ? `unbekannt: ${unbekannt.join(', ')}` : `${f.length} Felder, alle bekannt`);

  // BUG-05 / BUG-14: ein Auswahlwert, den die Liste nicht kennt.
  const bg = wert('berufsgruppe');
  if (bg === undefined) {
    skip('berufsgruppe', 'berufsgruppe ist ein gueltiger Auswahlwert', 'Feld wird von diesem Weg nicht gesendet');
  } else {
    const ok = bg === '' || BERUFSGRUPPEN.includes(bg);
    t('berufsgruppe', 'berufsgruppe ist ein gueltiger Auswahlwert', ok,
      ok ? (bg || '(leer, Klartext steht in message)') : `"${bg}" steht nicht in der Auswahlliste`);
  }

  // BUG-07: der Wert lag ausserhalb des fields-Arrays — HubSpot verwarf ALLES.
  t('gclid', 'gclid liegt innerhalb von fields', hat('hs_google_click_id'),
    hat('hs_google_click_id') ? String(wert('hs_google_click_id')) : 'fehlt (kein gclid im Aufruf?)');

  // BUG-13: ein Lead ohne Telefonnummer ist unbrauchbar.
  t('telefon', 'telefon ist gefuellt', !!wert('phone'), String(wert('phone') || 'LEER'));

  // BUG-08: pageName war ein Label statt der URL — man sah nicht, woher der Lead kam.
  const pn = rec.submit.context && rec.submit.context.pageName;
  if (pn === undefined) skip('herkunft', 'herkunft ist eine absolute URL', 'kein context mitgeschnitten');
  else t('herkunft', 'herkunft ist eine absolute URL', /^https?:\/\//.test(String(pn)), String(pn).slice(0, 60));
}

// ── Pfadmatrix ────────────────────────────────────────────────────────────────
// Indizes entsprechen der Reihenfolge im Quelltext.
const PAIN = [0, 1, 2, 3, 4, 5];
const pk = (id, label, berufIdx, subIdx, sub, painSel, erf, st) => ({
  id, quiz: 'pflegekraft', url: '/quiz', label,
  steps: [
    { step: 'pain', multi: true, idx: painSel },
    { step: 'beruf', multi: false, idx: [berufIdx] },
    ...(subIdx === null ? [] : [{ step: sub, multi: false, idx: [subIdx] }]),
    { step: 'erfahrung', multi: false, idx: [erf] },
    { step: 'status', multi: false, idx: [st] },
  ],
  lead: ['ZZTEST', id, '+493012345678', `zztest.${id}@funnelpruefung-persos.de`],
});
const BERUFE = ['gkp', 'ap', 'gkkp', 'fgkp', 'ota', 'rettung', 'hilfskraft', 'mfa', 'other'];
const PK_PATHS = [];
[0, 1, 4, 5, 6, 7, 8].forEach((bi, n) => PK_PATHS.push(pk(`pk-${BERUFE[bi]}`, BERUFE[bi].toUpperCase(), bi, null, null, [PAIN[n % 6]], n % 4, n % 4)));
['its', 'anaesthesie', 'imc', 'op', 'notfall', 'andere'].forEach((s, i) =>
  PK_PATHS.push(pk(`pk-fgkp-${s}`, `FGKP → ${s}`, 3, i, 'fgkp_typ', i === 5 ? PAIN : [PAIN[i % 6], PAIN[(i + 2) % 6]], i % 4, i % 4)));
['its', 'anaesthesie', 'imc', 'allgemein'].forEach((s, i) =>
  PK_PATHS.push(pk(`pk-gkkp-${s}`, `GKKP → ${s}`, 2, i, 'gkkp_typ', [PAIN[i % 6], PAIN[(i + 3) % 6]], (i + 1) % 4, (i + 2) % 4)));

const EI_PATHS = [];
let ei = 0;
for (const d of [0, 1, 2]) for (const e of [0, 1, 2]) {
  EI_PATHS.push({
    id: `ei-d${d}-e${e}`, quiz: 'einrichtung', url: '/quiz/einrichtung',
    label: `Dringlichkeit ${d} · Erfahrung ${e}`,
    steps: [
      { step: 'typ', multi: false, idx: [ei % 5] },
      { step: 'bereiche', multi: true, idx: ei % 3 === 0 ? [ei % 6] : [ei % 6, (ei + 2) % 6, (ei + 4) % 6] },
      { step: 'dringlichkeit', multi: false, idx: [d] },
      { step: 'erfahrung', multi: false, idx: [e] },
    ],
    lead: ['ZZTEST', `ei-d${d}-e${e}`, 'ZZTEST Einrichtung', 'PDL', '+493012345678', `zztest.ei-d${d}-e${e}@funnelpruefung-persos.de`],
  });
  ei++;
}
EI_PATHS.push({
  id: 'ei-max', quiz: 'einrichtung', url: '/quiz/einrichtung', label: 'Alle Bereiche · sofort · negativ',
  steps: [
    { step: 'typ', multi: false, idx: [0] },
    { step: 'bereiche', multi: true, idx: [0, 1, 2, 3, 4, 5] },
    { step: 'dringlichkeit', multi: false, idx: [0] },
    { step: 'erfahrung', multi: false, idx: [1] },
  ],
  lead: ['ZZTEST', 'ei-max', 'ZZTEST Einrichtung', 'PDL', '+493012345678', 'zztest.ei-max@funnelpruefung-persos.de'],
});

let PATHS = [...PK_PATHS, ...EI_PATHS];
if (ONLY === 'pflegekraft') { EI_PATHS.forEach((p) => { curPath = p.id; skip('only', p.id, '--only pflegekraft'); }); PATHS = PK_PATHS; }
if (ONLY === 'einrichtung') { PK_PATHS.forEach((p) => { curPath = p.id; skip('only', p.id, '--only einrichtung'); }); PATHS = EI_PATHS; }
if (ONE_PATH) PATHS = PATHS.filter((p) => p.id === ONE_PATH);
if (PATHS.length === 0) abort(`kein Pfad passt auf --path ${ONE_PATH}`);

// ── Ein Pfad ──────────────────────────────────────────────────────────────────
async function runPath(spec, opts = {}) {
  // `deckt` benennt die Komponente, die dieser Weg wirklich befaehrt. Das
  // Deckungs-Gate zaehlte frueher nur Wege je Ziel-Formular — sechs Wege auf
  // DIESELBE Komponente galten damit als vier gedeckte Sende-Stellen.
  const rec = { id: spec.id, quiz: spec.quiz, deckt: spec.quiz === 'pflegekraft' ? 'QuizPflegekraft' : 'QuizEinrichtung', label: spec.label, status: 'measured', stepsReached: [], selections: [], submit: { attempted: false, count: 0, guid: null, fields: null }, landing: null, diagnostics: {} };
  hubspotSeen = []; consoleErrors = []; pageErrors = []; caughtExceptions = [];

  await goto(`${BASE}${spec.url}?gclid=${GCLID}`);
  await clearThrottle();                                   // Falle 1
  t('throttle-frei', 'throttle-nicht-aktiv', !(await throttleActive()), 'sessionStorage sauber');

  const n0 = await optionCount();
  t('hydriert', 'hydriert', n0 > 0, `${n0} Optionen sichtbar`);
  if (!n0) { rec.status = 'error'; return rec; }

  for (const s of spec.steps) {
    const q = await questionText();
    rec.stepsReached.push({ step: s.step, frage: q });
    for (const i of s.idx) await clickOption(i);
    rec.selections.push({ step: s.step, idx: s.idx });
    if (!(await weiterEnabled())) { t(`weiter-${s.step}`, `weiter aktiv nach ${s.step}`, false, 'Weiter blieb deaktiviert'); rec.status = 'error'; return rec; }
    await clickWeiter();
    await sleep(450);
  }
  t('schritte', 'schritte-erwartet', rec.stepsReached.length === spec.steps.length, rec.stepsReached.map((x) => x.step).join(' → '));

  const nIn = await leadInputs();
  t('leadform', 'leadform-erscheint', nIn >= spec.lead.length, `${nIn} Felder`);
  await fillInputs(spec.lead);
  await sleep(250);

  if (opts.injectTracking) await ev(`window.tracking = { gclid: '${GCLID}' }; true`);
  if (opts.debugger) { await send('Debugger.enable'); await send('Debugger.setPauseOnExceptions', { state: 'all' }); }

  await clickSubmit();
  await sleep(2600);

  if (opts.debugger) { await send('Debugger.setPauseOnExceptions', { state: 'none' }); await send('Debugger.disable'); }

  rec.submit.count = hubspotSeen.length;
  rec.submit.attempted = hubspotSeen.length > 0;
  if (hubspotSeen.length) {
    const guid = (hubspotSeen[0].match(/submit\/\d+\/([0-9a-f-]+)/) || [])[1] || null;
    rec.submit.guid = guid;
    rec.submit.formName = GUIDS[guid] || 'UNBEKANNT';
  }

  const box = await ev(`sessionStorage.getItem('__flowtest')`);
  if (box) { try { const b = JSON.parse(JSON.parse(box)[0].body); rec.submit.fields = b.fields; rec.submit.context = b.context; } catch (_) {} }

  rec.landing = await ev(`location.pathname`);
  rec.quizResultStored = await ev(`sessionStorage.getItem('persosQuizResult') ? true : false`);
  // Der Bewerber sieht sein Ergebnis auf der Danke-Seite, nicht im Quiz:
  // DankePage rendert PflegekraftErgebnis/EinrichtungErgebnis ueber denselben
  // getProfil(). Ein Check, der den Text im Quiz sucht, meldet faelschlich
  // "wird nie gezeigt" — er gehoert auf die Folgeseite.
  rec.ergebnisseiteGezeigt = await ev(`/Dein persönliches Ergebnis|Ihre Anfrage/i.test(document.body.innerText||'')`);
  rec.diagnostics = { consoleErrors: [...consoleErrors], pageErrors: [...pageErrors], caughtExceptions: [...new Set(caughtExceptions)] };
  return rec;
}

// ── Die uebrigen acht Sende-Stellen ──────────────────────────────────────────
// Je ein Durchlauf pro Einbindungs-Typ, nicht 41x dasselbe Formular. Jede Stelle
// braucht ihren eigenen Ablauf — sie sind zu verschieden fuer eine Tabelle.
// Jeder Weg traegt seine eigene Kennung in Nachname und Adresse. So ist im
// Kontakt ablesbar, WELCHER Weg angekommen ist — und nicht nur, dass einer kam.
const kontaktFuer = (id) => ({ vorname: 'ZZTEST', nachname: id, telefon: '+493012345678',
  email: `zztest.${id}@funnelpruefung-persos.de` });
const b2bFuer = (id) => ({ ...kontaktFuer(id), einrichtung: 'ZZTEST Einrichtung', position: 'PDL',
  bedarf: `Pruefdurchlauf ${id}`, nachricht: `Pruefdurchlauf ${id}` });

const FORMULARE = [
  {
    deckt: 'KarriereBewerbung', id: 'karriere-pflegekraefte', name: 'Bewerbungsformular auf /pflegekraefte', url: '/pflegekraefte',
    async ablauf() {
      await scrolleZu('#bewerbung');
      await fillByName(kontaktFuer(this.id), "document.querySelector('#bewerbung form')");
      await waehleSelect('Berufsgruppe', 0);
      await setzeCheckbox("document.querySelector('#bewerbung form')");
      return klickeKnopfExakt('Bewerbung jetzt absenden');
    },
  },
  {
    deckt: 'KarriereBewerbung', id: 'karriere-jobseite', name: 'Bewerbungsformular auf einer Job-Seite', url: '/jobs/fgkp-its',
    // Diese Route rendert das Formular ZWEIMAL (Desktop + md:hidden). Alle ids
    // sind doppelt — deshalb konsequent auf das erste <form> scopen.
    async ablauf() {
      await fillByName(kontaktFuer(this.id), "document.querySelectorAll('form')[0]");
      await setzeCheckbox("document.querySelectorAll('form')[0]");
      return klickeKnopfEnthaelt('Bewerbung jetzt absenden');
    },
  },
  {
    deckt: 'KarriereBewerbung', id: 'karriere-adsseite', name: 'Bewerbungsformular auf einer Anzeigen-Seite', url: '/pflege-jobs-berlin',
    async ablauf() {
      await scrolleZu('#bewerbung');
      await fillByName(kontaktFuer(this.id), "document.querySelector('#bewerbung form')");
      await setzeCheckbox("document.querySelector('#bewerbung form')");
      return klickeKnopfExakt('Bewerbung jetzt absenden');
    },
  },
  // Die vier UEBRIGEN Anzeigen-Landingpages. Bis hierher betrat der Pruefstand
  // genau eine von fuenf; fuer die anderen vier war "laeuft" eine Folgerung aus
  // gleichen Bundles, kein Messwert. Fuer bezahlte Klicks ist das zu wenig.
  {
    deckt: 'KarriereBewerbung', id: 'ads-zeitarbeit', name: 'Bewerbung auf /zeitarbeit-pflege-berlin', url: '/zeitarbeit-pflege-berlin',
    async ablauf() {
      await scrolleZu('#bewerbung');
      await fillByName(kontaktFuer(this.id), "document.querySelector('#bewerbung form')");
      await setzeCheckbox("document.querySelector('#bewerbung form')");
      return klickeKnopfExakt('Bewerbung jetzt absenden');
    },
  },
  {
    deckt: 'KarriereBewerbung', id: 'ads-pflegeleasing', name: 'Bewerbung auf /pflegeleasing-berlin', url: '/pflegeleasing-berlin',
    async ablauf() {
      await scrolleZu('#bewerbung');
      await fillByName(kontaktFuer(this.id), "document.querySelector('#bewerbung form')");
      await setzeCheckbox("document.querySelector('#bewerbung form')");
      return klickeKnopfExakt('Bewerbung jetzt absenden');
    },
  },
  {
    deckt: 'KarriereBewerbung', id: 'ads-krankenschwester', name: 'Bewerbung auf /krankenschwester-berlin', url: '/krankenschwester-berlin',
    async ablauf() {
      await scrolleZu('#bewerbung');
      await fillByName(kontaktFuer(this.id), "document.querySelector('#bewerbung form')");
      await setzeCheckbox("document.querySelector('#bewerbung form')");
      return klickeKnopfExakt('Bewerbung jetzt absenden');
    },
  },
  {
    deckt: 'KarriereBewerbung', id: 'ads-krankenpfleger', name: 'Bewerbung auf /krankenpfleger-berlin', url: '/krankenpfleger-berlin',
    async ablauf() {
      await scrolleZu('#bewerbung');
      await fillByName(kontaktFuer(this.id), "document.querySelector('#bewerbung form')");
      await setzeCheckbox("document.querySelector('#bewerbung form')");
      return klickeKnopfExakt('Bewerbung jetzt absenden');
    },
  },
  {
    deckt: 'QuickApplyModal', id: 'schnellbewerbung', name: 'Schnellbewerbung (Modal, zweistufig)', url: '/pflegekraefte',
    async ablauf() {
      await klickeKnopfEnthaelt('Jetzt in 30 Sekunden bewerben');
      await sleep(1600);
      // Schritt 1 hat KEIN <form> — auf den Dialog scopen, nicht auf 'form'.
      const k = kontaktFuer(this.id);
      await fillByName({ vorname: k.vorname, nachname: k.nachname, telefon: k.telefon },
        "document.querySelector('[role=dialog]')");
      await clickWeiter();
      await sleep(700);
      await fillByName({ email: k.email }, "document.querySelector('[role=dialog]')");
      await waehleSelect('Berufsgruppe', 0, "document.querySelector('[role=dialog]')");
      await setzeCheckbox("document.querySelector('[role=dialog]')");
      return klickeKnopfExakt('Bewerbung absenden');
    },
  },
  {
    deckt: 'KontaktPage', id: 'kontakt-fachkraft', name: 'Kontaktseite — Pflegefachkraft', url: '/kontakt',
    // Keine Tabs, sondern eine Weiche: vor der Wahl existiert kein Feld im DOM.
    async ablauf() {
      await klickeKnopfEnthaelt('Ich bin Pflegefachkraft');
      await sleep(900);
      await fillByName({ ...kontaktFuer(this.id), nachricht: `Pruefdurchlauf ${this.id}` });
      await waehleSelect('Berufsgruppe', 0);
      await setzeCheckbox();
      return klickeKnopfExakt('Nachricht senden');
    },
  },
  {
    deckt: 'KontaktPage', id: 'kontakt-einrichtung', name: 'Kontaktseite — Einrichtung', url: '/kontakt',
    async ablauf() {
      await klickeKnopfEnthaelt('Ich vertrete eine Einrichtung');
      await sleep(900);
      await fillByName(b2bFuer(this.id));
      await waehleSelect('Ihr Anliegen', 0);
      await setzeCheckbox();
      return klickeKnopfExakt('Anfrage senden');
    },
  },
  {
    deckt: 'RecruitingApplyModal', id: 'recruiting-modal', name: 'Bewerbung auf einer Recruiting-Seite', url: '/recruiting/altenpfleger',
    async ablauf() {
      await klickeKnopfEnthaelt('Jetzt in 60 Sekunden bewerben');
      await sleep(1400);
      await fillByName(kontaktFuer(this.id), "document.querySelector('[role=dialog]')");
      await setzeCheckbox("document.querySelector('[role=dialog]')");
      return klickeKnopfEnthaelt('Bewerbung jetzt absenden');
    },
  },
  {
    // Die DRITTE Recruiting-Seite. Sie stand nie im Pruefstand, und genau dort
    // kennt BERUF_SLUG_ZU_BERUFSGRUPPE den Slug nicht — `berufsgruppe` geht leer
    // raus, obwohl HubSpot das Feld als Pflichtfeld fuehrt (gemessen:
    // research/healthcheck/data/pflichtfeld-beweis.json, HTTP 400 REQUIRED_FIELD).
    // ACHTUNG: Dieser Weg allein wird NICHT rot. Die HubSpot-Antwort ist hier
    // erfunden (siehe oben, Fetch-Abfang), also landet der Lauf auch mit leerem
    // Pflichtfeld auf der Danke-Seite. Rot wird gate-hubspot-felder.mjs, das die
    // echte Felddefinition kennt. Dieser Weg liefert dem Gate die Nutzlast.
    deckt: 'RecruitingApplyModal', id: 'recruiting-rettungssanitaeter', name: 'Bewerbung Recruiting Rettungsdienst', url: '/recruiting/rettungssanitaeter',
    async ablauf() {
      await klickeKnopfEnthaelt('Jetzt in 60 Sekunden bewerben');
      await sleep(1400);
      await fillByName(kontaktFuer(this.id), "document.querySelector('[role=dialog]')");
      await setzeCheckbox("document.querySelector('[role=dialog]')");
      return klickeKnopfEnthaelt('Bewerbung jetzt absenden');
    },
  },
  {
    deckt: 'KlinikenAnfrageForm', id: 'einrichtungen-anfrage', name: 'Anfrage auf /einrichtungen', url: '/einrichtungen',
    async ablauf() {
      await scrolleZu('#anfrage');
      await sleep(600);
      await fillByName(b2bFuer(this.id));
      await waehleSelect('Anliegen', 0);   // aria-label ist "Anliegen", das Feld heisst einrichtungstyp
      await setzeCheckbox("document.querySelector('#anfrage')");
      return klickeKnopfExakt('Anfrage absenden');
    },
  },
  {
    deckt: 'LeistungAnfrageForm', id: 'leistung-anfrage', name: 'Anfrage auf einer Leistungs-Seite', url: '/einrichtungen/team-coaching',
    async ablauf() {
      await scrolleZu('#anfrage');
      await sleep(600);
      await fillByName(b2bFuer(this.id));
      await setzeCheckbox("document.querySelector('#anfrage')");
      return klickeKnopfExakt('Anfrage senden');
    },
  },
];

async function runFormular(spec) {
  const rec = { id: spec.id, quiz: 'formular', deckt: spec.deckt || null, label: spec.name, status: 'measured',
    stepsReached: [], selections: [], submit: { attempted: false, count: 0, guid: null, fields: null },
    landing: null, diagnostics: {} };
  hubspotSeen = []; consoleErrors = []; pageErrors = []; caughtExceptions = [];

  await goto(`${BASE}${spec.url}?gclid=${GCLID}`);
  await clearThrottle();
  await sleep(700);

  const abgeschickt = await spec.ablauf();
  await sleep(2800);

  rec.submit.count = hubspotSeen.length;
  rec.submit.attempted = hubspotSeen.length > 0;
  if (hubspotSeen.length) {
    const guid = (hubspotSeen[0].match(/submit\/\d+\/([0-9a-f-]+)/) || [])[1] || null;
    rec.submit.guid = guid;
    rec.submit.formName = GUIDS[guid] || 'UNBEKANNT';
  }
  const box = await ev(`sessionStorage.getItem('__flowtest')`);
  if (box) { try { const b = JSON.parse(JSON.parse(box)[0].body); rec.submit.fields = b.fields; rec.submit.context = b.context; } catch (_) {} }

  rec.landing = await ev(`location.pathname`);
  rec.knopfGefunden = abgeschickt;
  rec.validierung = rec.submit.attempted ? [] : await validierungsfehler();
  rec.diagnostics = { consoleErrors: [...consoleErrors], pageErrors: [...pageErrors], caughtExceptions: [...new Set(caughtExceptions)] };
  return rec;
}

// ── Lauf ──────────────────────────────────────────────────────────────────────
console.log(`\n╔══ Quiz-Pfade gegen ${BASE}  (${PATHS.length} Pfade)`);
console.log(ECHT
  ? `╚══ ECHT-LAUF: die Aufrufe gehen WIRKLICH an HubSpot. Es entstehen Kontakte\n    mit Vorname ZZTEST. Google-Beacons bleiben abgebrochen.\n`
  : `╚══ HubSpot abgefangen, Beacons abgebrochen — nichts erreicht die Konten.\n`);

const results = [];
for (const spec of PATHS) {
  curPath = spec.id;
  console.log(`  ═ ${spec.id.padEnd(22)} ${spec.label}`);
  const rec = await runPath(spec);
  results.push(rec);

  t('hubspot-request', 'hubspot-request-versucht', rec.submit.attempted,
    rec.submit.attempted ? `${rec.submit.count}× → ${rec.submit.formName}` : 'kein Request an api.hsforms.com');
  if (rec.submit.attempted) {
    t('genau-einer', 'genau-ein-request', rec.submit.count === 1, `${rec.submit.count} Requests`);
    t('payload', 'payload-vollstaendig', !!rec.submit.fields && rec.submit.fields.length >= 4, `${rec.submit.fields?.length ?? 0} Felder`);
    pruefeNutzlast(rec);
  } else {
    skip('genau-einer', 'genau-ein-request', 'kein Request abgesetzt');
    skip('payload', 'payload-vollstaendig', 'kein Request abgesetzt');
  }
  t('landung', 'landung', rec.landing === '/bewerbung_gesendet', rec.landing || '?');
  t('ergebnisseite', 'ergebnis-auf-dankeseite', !!rec.ergebnisseiteGezeigt, rec.ergebnisseiteGezeigt ? 'personalisiertes Ergebnis sichtbar' : 'Danke-Seite zeigt kein personalisiertes Ergebnis');
  info('konsole', 'keine-konsolenspur', `${rec.diagnostics.consoleErrors.length} console.error, ${rec.diagnostics.pageErrors.length} pageerror`);
}

// ── Die uebrigen acht Sende-Stellen fahren ───────────────────────────────────
console.log(`\n  ═ Die uebrigen Formulare der Website`);
const formResults = [];
if (ONLY) {
  FORMULARE.forEach((f) => { curPath = f.id; skip('only', f.name, `--only ${ONLY}`); });
} else {
  for (const spec of FORMULARE) {
    curPath = spec.id;
    console.log(`  ═ ${spec.id.padEnd(24)} ${spec.name}`);
    const rec = await runFormular(spec);
    formResults.push(rec);
    t('hubspot-request', 'hubspot-request-versucht', rec.submit.attempted,
      rec.submit.attempted ? `${rec.submit.count}× → ${rec.submit.formName}`
        : `kein Request` + (rec.knopfGefunden ? '' : ' — Absende-Knopf nicht gefunden')
          + (rec.validierung && rec.validierung.length ? ` · Validierung: ${rec.validierung.join(' | ')}` : ''));
    if (rec.submit.attempted) {
      t('genau-einer', 'genau-ein-request', rec.submit.count === 1, `${rec.submit.count} Requests`);
      t('payload', 'payload-vollstaendig', !!rec.submit.fields && rec.submit.fields.length >= 4, `${rec.submit.fields?.length ?? 0} Felder`);
      pruefeNutzlast(rec);
      t('landung', 'landung', rec.landing === '/bewerbung_gesendet', rec.landing || '?');
    } else {
      skip('genau-einer', 'genau-ein-request', 'kein Request abgesetzt');
      skip('payload', 'payload-vollstaendig', 'kein Request abgesetzt');
      skip('landung', 'landung', 'kein Request abgesetzt');
    }
  }
  // Ein Formular, das auf keiner Seite steht, kann kein Automat bedienen. Das
  // wird ausdruecklich benannt statt still uebergangen — sonst faellt es aus
  // der Bilanz und wirkt wie "geprueft".
  curPath = 'job-sidebar';
}

// ── Gegenprobe: schlaegt das Gate in BEIDE Richtungen aus? ────────────────────
console.log(`\n  ═ Gegenprobe — dieselben Pfade mit window.tracking gesetzt`);
const gegenproben = [];
for (const id of (ECHT ? [] :  [PATHS[0].id, PATHS.find((p) => p.quiz === 'einrichtung')?.id].filter(Boolean))) {
  const spec = PATHS.find((p) => p.id === id);
  curPath = `${id}/gegenprobe`;
  const rec = await runPath(spec, { injectTracking: true });
  gegenproben.push({ id, attempted: rec.submit.attempted, guid: rec.submit.guid, fields: rec.submit.fields });
  const gclidOk = (rec.submit.fields || []).some((f) => f.name === 'hs_google_click_id' && f.value === GCLID);
  t('gegenprobe', `gegenprobe-request-kommt (${id})`, rec.submit.attempted,
    rec.submit.attempted ? `Request geht raus → ${rec.submit.formName}` : 'auch mit window.tracking kein Request — Gegenprobe nicht schluessig');
  if (rec.submit.attempted) t('gegenprobe-gclid', `gegenprobe-gclid-kommt-an (${id})`, gclidOk, gclidOk ? `hs_google_click_id = ${GCLID}` : 'gclid fehlt');
  else skip('gegenprobe-gclid', `gegenprobe-gclid-kommt-an (${id})`, 'kein Request');
}

// ── Den Fehler beim Namen nennen ──────────────────────────────────────────────
console.log(`\n  ═ Diagnose — gefangene Ausnahme im Submit-Fenster`);
curPath = 'diagnose';
const diagRec = await runPath(PATHS[0], { debugger: true });
// Dieser Zeuge ist bewusst dauerhaft und in der Soll-Richtung formuliert:
// Ein ReferenceError im Submit-Fenster ist genau das Muster, das einen Ausfall
// unsichtbar macht — er fliegt im try und wird vom catch verschluckt. Er darf
// hier nie wieder auftauchen.
// Bibliotheken werfen gefangene Ausnahmen als normalen Betrieb. framer-motion
// versucht optional `require("@emotion/is-prop-valid")` und faengt den Fehler
// selbst ab — im Browser gibt es kein require. Das ist kein Defekt der Seite
// und wird deshalb benannt ausgenommen, nicht stillschweigend geschluckt.
const FREMDE_AUSNAHMEN = [/require is not defined/];
const refErr = diagRec.diagnostics.caughtExceptions
  .filter((d) => !FREMDE_AUSNAHMEN.some((r) => r.test(d)))
  .find((d) => /ReferenceError/.test(d));
t('diagnose', 'kein-referenceerror-beim-absenden', !refErr,
  refErr ? `gefunden: ${refErr}` : `keiner (${diagRec.diagnostics.caughtExceptions.length} andere Ausnahmen gefangen)`);

// ── Gegenprobe 2: wird eine ABLEHNUNG als Fehler behandelt? ──────────────────
// Der teuerste Defekt dieser Sorte war nicht, dass etwas schiefging, sondern
// dass es niemand merkte. Deshalb wird hier eine Ablehnung erzwungen: HubSpot
// antwortet mit 400. Landet der Nutzer trotzdem auf der Danke-Seite, meldet die
// Seite einen Erfolg, den es nicht gab — und dieser Pruefer haette es nicht
// gesehen. Er MUSS hier also rot werden koennen.
console.log(`\n  ═ Gegenprobe — HubSpot lehnt ab (400)`);
if (ECHT) { curPath = 'gegenprobe'; skip('ablehnung', 'Ablehnung erzwingen', 'Echt-Lauf — der 400er waere nicht echt, HubSpot nimmt an'); }
hubspotAntwort = 400;
for (const id of (ECHT ? [] : [PATHS[0].id, PATHS.find((p) => p.quiz === 'einrichtung')?.id].filter(Boolean))) {
  const spec = PATHS.find((p) => p.id === id);
  curPath = `${id}/ablehnung`;
  const rec = await runPath(spec);
  t('ablehnung-erkannt', `ablehnung-wird-nicht-als-erfolg-gemeldet (${id})`,
    rec.landing !== '/bewerbung_gesendet',
    rec.landing === '/bewerbung_gesendet'
      ? 'Danke-Seite trotz Ablehnung — ein Ausfall bliebe unsichtbar'
      : `bleibt auf ${rec.landing}, Nutzer bekommt eine Meldung`);
}
hubspotAntwort = 200;

// ── Zweitzeuge im Bundle ──────────────────────────────────────────────────────
curPath = 'bundle';
const astroDir = join(DIST, '_astro');
const chunks = EXTERN ? [] : readdirSync(astroDir).filter((f) => /^Quiz(Pflegekraft|Einrichtung)\..*\.js$/.test(f));
if (EXTERN) skip('bundle', 'Zweitzeuge im Bundle', 'Lauf gegen eine ausgelieferte Seite — dist/ ist hier nicht der Messgegenstand');
for (const c of chunks) {
  const src = readFileSync(join(astroDir, c), 'utf8');
  // Zweitzeuge, browserunabhaengig: liest das ausgelieferte JavaScript eine
  // Bindung, die es nicht mitliefert? Der Minifier kuerzt lokale Namen; was
  // unveraendert stehen bleibt, war nie gebunden.
  const frei = src.includes('tracking.gclid') && !/useTrackingParams|getTrackingParams/.test(src);
  t('bundle', `keine-freie-referenz-im-bundle (${c})`, !frei,
    frei ? 'tracking.gclid ohne useTrackingParams — freie Referenz' : 'Bindung wird mitgeliefert');
}

// ── Dichtheit ─────────────────────────────────────────────────────────────────
curPath = 'dichtheit';
t('dicht', 'nichts-nach-aussen', escaped.length === 0, escaped.length ? escaped.slice(0, 3).join(', ') : `${googleBlocked} Beacons abgebrochen`);

// ── Urteil ────────────────────────────────────────────────────────────────────
const sendende = results.filter((r) => r.submit.attempted).length;
const gegenprobeOk = gegenproben.some((g) => g.attempted);
const diagnose = sendende === 0 && gegenprobeOk
  ? 'ReferenceError: tracking is not defined — kein HubSpot-Request'
  : sendende === results.length ? 'alle Pfade senden' : 'gemischt';

mkdirSync(dirname(JSON_OUT), { recursive: true });
writeFileSync(JSON_OUT, JSON.stringify({
  schemaVersion: 1, generatedAt: new Date().toISOString(), runnable: true, abortReason: null,
  base: BASE, guids: GUIDS,
  guardrails: { hubspotIntercepted: results.reduce((a, r) => a + r.submit.count, 0), googleBlocked, escaped, fremdbilder: [...fremdbilder] },
  summary: { paths: results.length, checksPassed: passed, checksFailed: failed, checksSkipped: skipped },
  echt: ECHT ? echteAntworten : null,
  verdict: {
    hubspotReached: sendende > 0, pathsSending: sendende, pathsTotal: results.length, diagnosis: diagnose,
    counterfactual: gegenproben,
    caughtException: refErr || null,
    ergebnisseiteTot: results.every((r) => !r.ergebnisseiteGezeigt),
  },
  paths: results, formulare: formResults, checks: allChecks,
}, null, 2));

console.log(`\n  ${results.length} Quiz-Pfade · ${formResults.length} Formulare · ${skipped} uebersprungen`);
console.log(`  abgefangen: HubSpot ${results.reduce((a, r) => a + r.submit.count, 0)} · Beacons ${googleBlocked} · nach aussen durchgelassen ${escaped.length}`);
if (ECHT) {
  const codes = {};
  for (const a of echteAntworten) codes[a.status] = (codes[a.status] || 0) + 1;
  console.log(`\n  ═ Antworten von HubSpot (Echt-Lauf)`);
  for (const c of Object.keys(codes).sort()) console.log(`     HTTP ${c}: ${codes[c]}×`);
  curPath = 'echt';
  t('echt-angenommen', 'HubSpot hat jede Bewerbung angenommen',
    echteAntworten.length > 0 && echteAntworten.every((a) => a.status === 200),
    `${echteAntworten.filter((a) => a.status === 200).length} von ${echteAntworten.length} mit HTTP 200`);
}
console.log(`\n  DIAGNOSE: ${diagnose}`);
console.log(`  ${sendende} von ${results.length} Pfaden senden. ${results.length - sendende} melden dem Nutzer trotzdem Erfolg.`);
console.log(`  → ${JSON_OUT}`);
console.log(failed === 0 ? `\n  ALLE CHECKS BESTANDEN\n` : `\n  ${failed} CHECK(S) FEHLGESCHLAGEN\n`);

try { ws.close(); } catch (_) {}
chrome.kill();
server.close();
process.exit(failed === 0 ? 0 : 2);
