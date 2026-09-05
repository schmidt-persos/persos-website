// Ende-zu-Ende-Test des bezahlten Funnels gegen eine LIVE-Umgebung.
//
//   node scripts/verify-ads-funnel.mjs
//   node scripts/verify-ads-funnel.mjs --base https://…
//   node scripts/verify-ads-funnel.mjs --only-lps        # nur der Rundgang ueber die 5 LPs
//
// WAS DAS PRUEFT, das verify-production.mjs NICHT abdeckt:
// Hier wird das Formular tatsaechlich ueber die gerenderte Oberflaeche ausgefuellt
// und abgeschickt — mit Radix-Select, Radix-Checkbox und React-kontrollierten
// Feldern. Damit ist belegt, dass die Kette Anzeigenklick -> gclid -> HubSpot
// -> Danke-Seite -> Ads-Conversion wirklich durchlaeuft und nicht nur die
// einzelnen Teile fuer sich funktionieren.
//
// ES ENTSTEHT DABEI NICHTS NACH AUSSEN:
// Der HubSpot-Aufruf wird abgefangen und durch eine erfundene 200-Antwort
// ersetzt, die Conversion-Beacons werden per CDP abgebrochen. Kein Testlead,
// keine Testconversion in den Konten.
//
// GRENZE, ehrlich benannt: geprueft wird die Client-Seite. Ob HubSpot und Google
// die Anfragen anschliessend annehmen, sagt dieser Test nicht — dieser Teil wird
// von einem Deploy dieses Repos aber auch nicht beruehrt.
//
// ───────────────────────────────────────────────────────────────────────────
// ZWEI FALLEN, die beim Bauen Anlaeufe gekostet haben — bitte stehen lassen:
//
//  1. Die Datenschutz-Checkbox ist eine RADIX-Komponente. Sie rendert ein
//     button[role=checkbox] PLUS ein verstecktes input[type=checkbox]. Ein
//     Klick auf das Input aendert den React-Zustand NICHT, die Validierung
//     schlaegt dann still fehl und das Formular sendet nicht. Immer das
//     [role=checkbox] klicken.
//
//  2. Fetch.getRequestPostData liefert bei fetch()-Bodies null. Die Nutzlast
//     ist nur lesbar, wenn window.fetch in der Seite ueberschrieben wird. Und
//     weil onSubmit danach per window.location.href weiterleitet, muss sie in
//     sessionStorage abgelegt werden — eine Variable auf window ueberlebt den
//     Seitenwechsel nicht.
// ───────────────────────────────────────────────────────────────────────────
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const BASE = arg('--base', 'https://www.persos-personal.de').replace(/\/$/, '');
const ONLY_LPS = argv.includes('--only-lps');

const ADS_ID = '10840367167';
const ADS_LABEL = '8_3MCKbPjJEDEL_Ai7Eo';
const GCLID = 'FUNNELTEST';
const LPS = [
  '/pflege-jobs-berlin', '/zeitarbeit-pflege-berlin', '/pflegeleasing-berlin',
  '/krankenschwester-berlin', '/krankenpfleger-berlin',
];

// DREI ZUSTAENDE, nie zwei: gemessen (0) · konnte nicht laufen (1) · gefallen (2).
// Frueher endete dieses Skript bei BEIDEN letzteren mit 1 — ein Pruefstand, der
// gar nicht hochkam, sah aus wie ein gefundener Defekt und umgekehrt.
const abbruch = (grund) => {
  console.log(`\n  ⚠ KONNTE NICHT LAUFEN: ${grund}\n`);
  try { chrome && chrome.kill(); } catch (_) {}
  process.exit(1);
};

// Der macOS-Pfad war fest verdrahtet — auf einem Linux-Runner lief das Skript nie.
const CHROME = arg('--chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const PORT = Number(arg('--port', '9451'));
if (!existsSync(CHROME)) abbruch(`Chrome nicht gefunden: ${CHROME}  (--chrome <pfad>)`);

const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--window-size=390,900',
  // In einem Container sind /dev/shm oft nur 64 MB — Chrome stirbt dann still.
  '--disable-dev-shm-usage',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=/tmp/cdp-funnel-${Date.now()}`, 'about:blank',
], { stdio: 'ignore' });
chrome.on('error', (e) => abbruch(`Chrome liess sich nicht starten: ${e.message}`));

// Blindes sleep(2500) ersetzt: warten, bis der Debug-Port wirklich antwortet.
let targets = null;
for (let i = 0; i < 90; i++) {
  await sleep(300);
  try {
    const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
    if (r.ok) { const j = await r.json(); if (j.some((t) => t.type === 'page')) { targets = j; break; } }
  } catch (_) { /* Port noch nicht da — weiter warten */ }
}
if (!targets) abbruch(`Chrome kam auf Port ${PORT} nicht hoch (27 s gewartet)`);

const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = () => j(new Error('WebSocket')); })
  .catch(() => abbruch('CDP-Verbindung kam nicht zustande'));
let msgId = 0; const pending = new Map(), handlers = new Map();
ws.onmessage = (m) => {
  const x = JSON.parse(m.data);
  if (x.id && pending.has(x.id)) { pending.get(x.id)(x); pending.delete(x.id); return; }
  if (x.method && handlers.has(x.method)) handlers.get(x.method)(x.params);
};
const send = (m, p = {}) => new Promise((r) => { const i = ++msgId; pending.set(i, r); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
const ev = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;

// Conversion-Beacons mitschneiden und abbrechen — das Ads-Konto bleibt sauber.
let conv = [], cspBlocked = [];
const reqUrls = new Map();
handlers.set('Fetch.requestPaused', async ({ requestId, request }) => {
  conv.push(request.url);
  await send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' });
});
handlers.set('Network.requestWillBeSent', (p) => reqUrls.set(p.requestId, p.request.url));
handlers.set('Network.loadingFailed', (p) => { if (p.blockedReason === 'csp') cspBlocked.push(String(reqUrls.get(p.requestId) || '?')); });

await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
await send('Fetch.enable', { patterns: [{ urlPattern: '*pagead/conversion/*' }, { urlPattern: '*1p-conversion*' }] });
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 900, deviceScaleFactor: 2, mobile: true });

const goto = async (url) => {
  await send('Page.navigate', { url });
  for (let i = 0; i < 60; i++) { await sleep(250); if (await ev('document.readyState') === 'complete') break; }
  await sleep(4500);
};
const acceptConsent = async () => {
  await ev(`[...document.querySelectorAll('button')].find(x=>/Alle akzeptieren/i.test(x.textContent||''))?.click(); true`);
  await sleep(2500);
};
const leadConversions = () => conv.filter((u) => u.includes(ADS_LABEL));

let fails = 0;
const t = (name, cond, detail = '') => { if (!cond) fails++; console.log(`  ${cond ? '✅' : '❌'} ${name}${detail ? '  → ' + detail : ''}`); };

console.log(`\n╔══ Bezahlter Funnel gegen ${BASE}`);
console.log(`╚══ HubSpot- und Conversion-Requests werden abgefangen — nichts erreicht die Konten.\n`);

// ═══ A) Rundgang ueber alle fuenf Anzeigen-Landingpages ════════════════════
console.log('=== A) Alle Ads-Landingpages ===');
for (const p of LPS) {
  cspBlocked = [];
  await goto(`${BASE}${p}?gclid=${GCLID}`);
  await acceptConsent();
  const form = await ev(`document.querySelectorAll('form').length`);
  const gclid = await ev(`sessionStorage.getItem('persos_gclid')`);
  const gtm = await ev(`!!(window.google_tag_manager&&window.google_tag_manager['GTM-M9DJNV4'])`);
  const robots = await ev(`(document.querySelector('meta[name=robots]')||{}).content||''`);
  const ok = form >= 1 && gclid === GCLID && gtm && /noindex/.test(robots) && cspBlocked.length === 0;
  t(p, ok, `Formular ${form} · gclid ${gclid === GCLID ? 'ok' : 'FEHLT'} · GTM ${gtm} · ${robots || 'kein robots'} · CSP-Blocks ${cspBlocked.length}${cspBlocked.length ? ' (' + cspBlocked[0].slice(0, 60) + ')' : ''}`);
}
if (ONLY_LPS) { console.log(fails === 0 ? '\n  ALLE CHECKS BESTANDEN\n' : `\n  ${fails} FEHLGESCHLAGEN\n`); ws.close(); chrome.kill(); process.exit(fails === 0 ? 0 : 2); }

// ═══ B) Echtes Absenden: gclid bis in die HubSpot-Nutzlast ═════════════════
console.log('\n=== B) Formular absenden — Kette bis HubSpot und Conversion ===');
conv = [];
await goto(`${BASE}/pflege-jobs-berlin?gclid=${GCLID}&utm_source=google&utm_medium=cpc&utm_campaign=funneltest&utm_term=pflege+job`);

// fetch ueberschreiben: HubSpot mitschneiden, unterbinden, Nutzlast in
// sessionStorage sichern — window-Variablen ueberleben die Weiterleitung nicht.
await ev(`(function(){
  var of = window.fetch.bind(window);
  window.fetch = function(u, o) {
    try {
      if (String(u).indexOf('hsforms.com') > -1) {
        sessionStorage.setItem('__funnel_hs', JSON.stringify({ u: String(u), body: (o && o.body) || null }));
        return Promise.resolve(new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } }));
      }
    } catch (e) {}
    return of(u, o);
  };
  return true;
})()`);
await acceptConsent();

const tracking = JSON.parse(await ev(`JSON.stringify(Object.keys(sessionStorage).filter(k=>/^persos_(gclid|utm_)/.test(k)).reduce((o,k)=>(o[k]=sessionStorage.getItem(k),o),{}))`) || '{}');
t('gclid und UTM in sessionStorage', tracking.persos_gclid === GCLID && !!tracking.persos_utm_source, JSON.stringify(tracking));

await ev(`(function(){
  function setVal(el, v) { var s = Object.getOwnPropertyDescriptor(el.constructor.prototype, 'value').set; s.call(el, v); el.dispatchEvent(new Event('input', {bubbles:true})); el.dispatchEvent(new Event('change', {bubbles:true})); }
  var f = document.querySelector('form');
  var m = { vorname:'Funnel', nachname:'Test', telefon:'+4915100000000', email:'funneltest@example.invalid' };
  for (var n in m) { var el = f.querySelector('[name=' + n + ']'); if (el) setVal(el, m[n]); }
  return true;
})()`);
await ev(`[...document.querySelectorAll('button')].find(b=>b.getAttribute('aria-label')==='Berufsgruppe')?.click(); true`);
await sleep(1200);
await ev(`document.querySelector('[role=option]')?.click(); true`);
await sleep(900);
// Falle 1: das [role=checkbox] klicken, nicht das versteckte Input.
await ev(`document.querySelector('form [role=checkbox]')?.click(); true`);
await sleep(900);
t('Datenschutz-Checkbox gesetzt', await ev(`(document.querySelector('form [role=checkbox]')||{}).dataset?.state`) === 'checked');

await ev(`document.querySelector('form button[type=submit]')?.click(); true`);
await sleep(8000);

t('Weiterleitung auf die Danke-Seite', await ev('location.pathname') === '/bewerbung_gesendet', await ev('location.pathname'));

const raw = await ev(`sessionStorage.getItem('__funnel_hs')`);
t('HubSpot-Request wurde abgesetzt', !!raw);
if (raw) {
  const body = JSON.parse(JSON.parse(raw).body);
  const field = (n) => (body.fields || []).find((f) => f.name === n)?.value;
  t('hs_google_click_id traegt die gclid', field('hs_google_click_id') === GCLID, field('hs_google_click_id') || '(fehlt)');
  t('Pflichtfelder in der Nutzlast', !!field('email') && !!field('phone') && !!field('berufsgruppe'),
    `${field('email')} · ${field('phone')} · ${field('berufsgruppe')}`);
  t('pageUri traegt die Kampagnen-Parameter', /utm_source=google/.test(body.context?.pageUri || ''));
}

const leads = leadConversions();
const byPath = new Map();
for (const u of leads) { try { const x = new URL(u); const k = x.host + x.pathname; byPath.set(k, (byPath.get(k) || 0) + 1); } catch {} }
t('Ads-Conversion feuert', leads.length > 0, `${byPath.size} Transportweg(e)`);
t('Conversion feuert GENAU EINMAL (kein Pfad doppelt)', [...byPath.values()].every((n) => n === 1),
  [...byPath.entries()].map(([k, n]) => `${k} ${n}×`).join(' | '));
const withGclid = leads.filter((u) => { try { const s = new URL(u).searchParams; return s.get('gclid') === GCLID || s.get('gclaw') === GCLID; } catch { return false; } });
t('Conversion traegt die gclid', withGclid.length === leads.length && leads.length > 0, `${withGclid.length}/${leads.length}`);
const gcs = [...new Set(leads.map((u) => { try { return new URL(u).searchParams.get('gcs'); } catch { return null; } }).filter(Boolean))];
t('Zustimmung erreicht Google (gcs=G111)', gcs.some((g) => g.startsWith('G11')), gcs.join(', ') || '(kein gcs)');
t('Conversion-Kontext im dataLayer', !!(await ev(`(window.dataLayer||[]).some(e=>e&&e.form_id)`)));

// ═══ C) Consent-Zustaende: keine Conversion darf verloren gehen ════════════
console.log('\n=== C) Conversion unter allen drei Consent-Zustaenden ===');
for (const [name, pattern] of [['Banner ignoriert', null], ['Nur notwendige', 'Nur notwendige'], ['Alle akzeptieren', 'Alle akzeptieren']]) {
  // Zustimmung ZURUECKSETZEN und DANN neu laden. Wird sie erst nach dem Laden
  // entfernt, ist der Banner nicht mehr gerendert (visible steht auf false) und
  // der Klick geht ins Leere — der Lauf misst dann still den falschen Zustand.
  await goto(`${BASE}/pflege-jobs-berlin?gclid=${GCLID}`);
  await ev(`try{localStorage.removeItem('persos_cookie_consent')}catch(e){} true`);
  await goto(`${BASE}/pflege-jobs-berlin?gclid=${GCLID}`);
  const bannerDa = await ev(`!![...document.querySelectorAll('button')].find(x=>/Alle akzeptieren/i.test(x.textContent||''))`);
  if (!bannerDa) { t(`${name}: Banner wird angezeigt`, false, 'Banner fehlt — Consent-Zustand nicht herstellbar'); continue; }
  if (pattern) { await ev(`[...document.querySelectorAll('button')].find(x=>x.textContent&&x.textContent.indexOf(${JSON.stringify(pattern)})>-1)?.click(); true`); await sleep(2500); }
  conv = [];
  await ev(`sessionStorage.setItem('persos_conversion_context', JSON.stringify({form_id:'karriere_bewerbung',lp_path:'/pflege-jobs-berlin',berufsgruppe:'Test',form_type:'karriere_bewerbung'})); true`);
  await goto(`${BASE}/bewerbung_gesendet`);
  const l = leadConversions();
  const g = [...new Set(l.map((u) => { try { return new URL(u).searchParams.get('gcs'); } catch { return null; } }).filter(Boolean))];
  const hasGclid = l.some((u) => { try { const s = new URL(u).searchParams; return s.get('gclid') === GCLID || s.get('gclaw') === GCLID; } catch { return false; } });
  t(`${name}: Conversion feuert und traegt die gclid`, l.length > 0 && hasGclid, `${l.length} Weg(e) · gcs ${g.join(',') || '-'}`);
}

console.log(fails === 0 ? '\n  ALLE CHECKS BESTANDEN\n' : `\n  ${fails} CHECK(S) FEHLGESCHLAGEN\n`);
ws.close(); chrome.kill();
process.exit(fails === 0 ? 0 : 2);
