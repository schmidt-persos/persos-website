// End-to-End-Verifikation des Conversion-Pfads gegen eine LIVE-Umgebung.
//
//   node scripts/verify-production.mjs                      # gegen www.persos-personal.de
//   node scripts/verify-production.mjs --base https://…     # gegen eine andere Umgebung
//   node scripts/verify-production.mjs --json out.json      # Ergebnis fuer vorher/nachher-Vergleich
//
// WARUM DAS OHNE TAG ASSISTANT UND OHNE HUBSPOT-ZUGANG FUNKTIONIERT:
// Alle ausgehenden Requests an Google (Conversion-Beacon) und HubSpot (Formular)
// werden per CDP-Interception ABGEFANGEN und abgebrochen. Wir sehen also, DASS
// das Ads-Tag feuert, mit welchem Conversion-Label und WIE OFT — und wir sehen den
// vollstaendigen HubSpot-Payload inklusive hs_google_click_id. Nach draussen geht
// dabei nichts: kein Fake-Lead in HubSpot, keine Fake-Conversion im Ads-Konto.
//
// GRENZE DIESER METHODE, ehrlich benannt: Geprueft wird die Client-Seite — feuert
// das richtige Tag, genau einmal, mit den richtigen Daten. NICHT geprueft wird, ob
// Google und HubSpot die Anfrage anschliessend akzeptieren. Dieser zweite Teil wird
// von einem Deploy dieses Repos aber auch nicht beruehrt: der GTM-Container und die
// HubSpot-Formular-IDs sind unveraendert.
//
// Faehrt Chrome headless ueber das DevTools-Protokoll — keine Zusatz-Dependency.
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { writeFileSync } from 'node:fs';

const argv = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};
const BASE = arg('--base', 'https://www.persos-personal.de').replace(/\/$/, '');
const JSON_OUT = arg('--json', null);
const GCLID = 'PERSOSVERIFY' + (arg('--tag', 'run'));

// Die Conversion-Aktion, an der der Ads-Trigger haengt.
const ADS_ID = 'AW-10840367167';
const ADS_LABEL = '8_3MCKbPjJEDEL_Ai7Eo';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9337;

const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--no-sandbox',
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=/tmp/cdp-prod-${Date.now()}`,
  'about:blank',
], { stdio: 'ignore' });

await sleep(2500);
const targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });

let msgId = 0;
const pending = new Map();
const handlers = new Map();
ws.onmessage = (m) => {
  const x = JSON.parse(m.data);
  if (x.id && pending.has(x.id)) { pending.get(x.id)(x); pending.delete(x.id); return; }
  if (x.method && handlers.has(x.method)) handlers.get(x.method)(x.params);
};
const send = (method, params = {}) => new Promise((r) => {
  const i = ++msgId; pending.set(i, r);
  ws.send(JSON.stringify({ id: i, method, params }));
});
const on = (method, fn) => handlers.set(method, fn);
const ev = async (expr) =>
  (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }))
    .result?.result?.value;

// --- Netzwerk-Mitschnitt + Abbruch der nach aussen gehenden Treffer -----------
const seen = { conversions: [], hubspot: [], gaCollect: [] };

// Nur echte Conversion-Beacons. Bewusst NICHT mitgezaehlt:
//   /wcm            = Anruf-Conversion (Nummern-Swap), eigenes Label
//   viewthroughconversion = Remarketing-Pixel, keine Conversion
//   set_partitioned_cookie, /ccm/collect = Cookie- und Sammel-Requests
const isConversionBeacon = (url) =>
  (/googleadservices\.com\/pagead\/conversion\/\d+\//.test(url) ||
   /googlesyndication\.com\/pagead\/conversion\/\d+\//.test(url) ||
   /google\.(com|de)\/pagead\/1p-conversion\/\d+\//.test(url)) &&
  !/\/wcm(\?|$)/.test(url) &&
  !/viewthroughconversion/.test(url);

// Google sendet DIESELBE Conversion ueber mehrere Transportwege (3p-Endpunkt,
// 1p-Endpunkt, googlesyndication). Das ist EIN Ereignis, nicht drei. Doppelt
// gezaehlt waere es erst, wenn derselbe Pfad zweimal mit demselben Label kommt.
const conversionKey = (url) => {
  try {
    const u = new URL(url);
    return `${u.host}${u.pathname}|${u.searchParams.get('label') || ''}`;
  } catch { return url; }
};
const leadConversions = (urls) => urls.filter((u) => u.includes(ADS_LABEL));
const doubleFired = (urls) => {
  const counts = new Map();
  for (const u of leadConversions(urls)) counts.set(conversionKey(u), (counts.get(conversionKey(u)) || 0) + 1);
  return [...counts.entries()].filter(([, n]) => n > 1);
};
const isHubspot = (url) => /api\.hsforms\.com\/submissions/.test(url) || /hsforms\.com\/uploads\/form/.test(url);
const isGaCollect = (url) => /google-analytics\.com\/g\/collect/.test(url) || /analytics\.google\.com\/g\/collect/.test(url);

on('Fetch.requestPaused', async ({ requestId, request }) => {
  const url = request.url;
  if (isConversionBeacon(url)) {
    seen.conversions.push(url);
    // Abbrechen: das Ads-Konto darf von diesem Testlauf nichts mitbekommen.
    await send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' });
    return;
  }
  if (isHubspot(url)) {
    seen.hubspot.push({ url, body: request.postData ?? null });
    await send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' });
    return;
  }
  if (isGaCollect(url)) {
    seen.gaCollect.push(url);
    await send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' });
    return;
  }
  await send('Fetch.continueRequest', { requestId });
});

await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');
await send('Fetch.enable', {
  patterns: [
    { urlPattern: '*googleadservices.com/pagead/conversion*' },
    { urlPattern: '*google.com/pagead/*' },
    { urlPattern: '*google.de/pagead/*' },
    { urlPattern: '*google.com/ccm/*' },
    { urlPattern: '*google.de/ccm/*' },
    { urlPattern: '*hsforms.com/*' },
    { urlPattern: '*google-analytics.com/g/collect*' },
    { urlPattern: '*analytics.google.com/g/collect*' },
  ],
});

const goto = async (url) => {
  await send('Page.navigate', { url });
  for (let i = 0; i < 60; i++) {
    await sleep(250);
    if (await ev('document.readyState') === 'complete') break;
  }
  await sleep(2500); // GTM, gtag und die Tags brauchen ihren Moment
};
const dataLayer = async () => JSON.parse(await ev(
  `JSON.stringify((window.dataLayer||[]).map(e=>(e&&typeof e.length==='number'&&!Array.isArray(e))?[].slice.call(e):e))`,
) || '[]');

let fails = 0;
const results = [];
const t = (name, cond, detail = '') => {
  if (!cond) fails++;
  results.push({ name, pass: !!cond, detail: String(detail) });
  console.log(`  ${cond ? '✅' : '❌'} ${name}${detail ? '  → ' + detail : ''}`);
};

console.log(`\n╔══ Conversion-Pfad gegen ${BASE}`);
console.log(`╚══ Ausgehende Google-/HubSpot-Requests werden abgefangen — nichts erreicht die Konten.\n`);

// === A) Landingpage: laedt, Consent, gclid ===================================
console.log('=== A) Ads-Landingpage, Consent und gclid ===');
await goto(`${BASE}/pflege-jobs-berlin?gclid=${GCLID}`);
t('Seite geladen', !!(await ev('document.title')), await ev('document.title'));
t('Bewerbungsformular gerendert', await ev(`!!document.querySelector('form')`));

const consentBefore = await ev(`localStorage.getItem('persos_cookie_consent')`);
t('Consent-Banner sichtbar (noch keine Zustimmung)', consentBefore === null, `Wert: ${consentBefore}`);

await ev(`[...document.querySelectorAll('button')].find(b=>/Alle akzeptieren/i.test(b.textContent||''))?.click(); true`);
await sleep(3000);
t('Consent auf "all" gesetzt', await ev(`localStorage.getItem('persos_cookie_consent')`) === 'all');

// Auf den Kommandonamen pruefen, NICHT per Textsuche nach "update" — der
// Default-Block enthaelt wait_for_update und erzeugt sonst ein falsches Gruen.
const consentCmds = JSON.parse(await ev(
  `JSON.stringify((window.dataLayer||[]).map(e=>(e&&typeof e.length==='number'&&!Array.isArray(e))?[].slice.call(e):e).filter(e=>Array.isArray(e)&&e[0]==='consent'))`,
) || '[]');
const update = consentCmds.find((c) => c[1] === 'update');
t('consent:update erreicht den dataLayer im selben Seitenaufruf',
  !!update, consentCmds.map((c) => c[1]).join(' → ') || '(keins)');
t('alle vier Consent-Signale granted',
  !!update && ['analytics_storage', 'ad_storage', 'ad_user_data', 'ad_personalization']
    .every((k) => update[2]?.[k] === 'granted'), JSON.stringify(update?.[2] || null));
// gcs ist Googles eigene Rueckmeldung: G100 = abgelehnt, G111 = erteilt.
const gcsSeen = [...new Set([...seen.conversions, ...seen.gaCollect]
  .map((u) => { try { return new URL(u).searchParams.get('gcs'); } catch { return null; } })
  .filter(Boolean))];
t('Google sieht die Zustimmung (gcs=G111)', gcsSeen.some((g) => g.startsWith('G11')), gcsSeen.join(', ') || '(kein gcs)');

const gclidStored = await ev(`(function(){
  var raw = sessionStorage.getItem('persos_tracking') || localStorage.getItem('persos_tracking');
  if (raw) return raw;
  for (var i=0;i<sessionStorage.length;i++){var k=sessionStorage.key(i);var v=sessionStorage.getItem(k);if(v&&v.indexOf('${GCLID}')>-1)return k+'='+v;}
  for (var j=0;j<localStorage.length;j++){var k2=localStorage.key(j);var v2=localStorage.getItem(k2);if(v2&&v2.indexOf('${GCLID}')>-1)return k2+'='+v2;}
  return null;
})()`);
t('gclid persistiert', !!gclidStored && String(gclidStored).includes(GCLID), gclidStored);

// GTM-Container wirklich da?
const gtmLoaded = await ev(`!!(window.google_tag_manager && window.google_tag_manager['GTM-M9DJNV4'])`);
t('GTM-Container GTM-M9DJNV4 aktiv', gtmLoaded);

// Unsere Events (Welle 3) — feuern sie ueberhaupt?
//
// WICHTIG: erst scrollen, dann klicken. Der Floating-CTA steht bis 500 px
// Scroll auf pointer-events-none, und die React-Insel haengt ihren onClick erst
// nach der Hydration an. Ein sofortiger .click() trifft zwar den Button im DOM,
// laeuft aber ins Leere — gegen localhost war die Hydration schnell genug, ueber
// echtes Netz nicht. Das hat einmal einen Fehlalarm erzeugt.
await ev(`window.scrollTo(0, 1200); true`);
await sleep(2500);
const ctaReady = await ev(`(function(){
  var b=[...document.querySelectorAll('button')].find(x=>(x.getAttribute('aria-label')||'')==='Jetzt bewerben');
  if(!b) return 'kein Button';
  var c=b.closest('div');
  return c ? getComputedStyle(c).pointerEvents+' / opacity '+getComputedStyle(c).opacity : '?';
})()`);
t('Floating-CTA sichtbar und klickbar', /auto/.test(ctaReady || ''), ctaReady);
const nBefore = (await dataLayer()).length;
await ev(`[...document.querySelectorAll('button')].find(x=>(x.getAttribute('aria-label')||'')==='Jetzt bewerben')?.click(); true`);
await sleep(2500);
const dlA = await dataLayer();
const ctaEvents = dlA.slice(nBefore).filter((e) => Array.isArray(e) && e[1] === 'cta_click');
t('cta_click landet im dataLayer', ctaEvents.length > 0, JSON.stringify(ctaEvents[0] || null));
t('cta_click ist per send_to auf GA4 begrenzt',
  ctaEvents.length === 0 || ctaEvents.every((e) => e[2]?.send_to === 'G-6MFS8PWBLZ'),
  JSON.stringify(ctaEvents[0]?.[2] || null));

const convOnLp = seen.conversions.length;
t('KEINE Ads-Conversion auf der Landingpage', convOnLp === 0, `${convOnLp} Beacon(s)`);

// === B) Danke-Seite: feuert die Conversion, genau einmal? ====================
console.log('\n=== B) Danke-Seite: Ads-Conversion und Kontext ===');
seen.conversions.length = 0;

// Kontext setzen wie es das Formular tut — ohne einen echten Lead zu erzeugen.
await ev(`sessionStorage.setItem('persos_conversion_context', JSON.stringify({
  form_id:'karriere_bewerbung', lp_path:'/pflege-jobs-berlin',
  berufsgruppe:'Pflegefachkraft (3-jährig)', form_type:'karriere_bewerbung'
})); true`);
await goto(`${BASE}/bewerbung_gesendet`);

const dlB = await dataLayer();
const ctx = dlB.find((e) => e && !Array.isArray(e) && e.form_id);
t('Conversion-Kontext im dataLayer', !!ctx, JSON.stringify(ctx || null));
t('lp_path erhalten', ctx?.lp_path === '/pflege-jobs-berlin');
t('berufsgruppe erhalten', !!ctx?.berufsgruppe);
t('KEIN doppeltes form_submit_success',
  dlB.filter((e) => e && !Array.isArray(e) && e.event === 'form_submit_success').length === 0,
  `${dlB.filter((e) => e && !Array.isArray(e) && e.event === 'form_submit_success').length} Push(es)`);
t('sessionStorage aufgeraeumt', await ev(`sessionStorage.getItem('persos_conversion_context')===null`));

const leads = leadConversions(seen.conversions);
const dupes = doubleFired(seen.conversions);
t(`Ads-Conversion feuert (${ADS_ID})`, leads.length > 0,
  `${leads.length} Transportweg(e): ${[...new Set(leads.map(conversionKey))].map((k) => k.split('|')[0]).join(', ')}`);
t('Conversion traegt das erwartete Label', leads.length > 0, ADS_LABEL);
t('Conversion feuert GENAU EINMAL (kein Pfad doppelt)', dupes.length === 0,
  dupes.length ? dupes.map(([k, n]) => `${k} ${n}×`).join(' | ') : 'keine Dublette');

// === C) Quiz-Invariante =====================================================
console.log('\n=== C) Quiz-Trigger-Invariante ===');
seen.conversions.length = 0;
await ev(`sessionStorage.setItem('persos_conversion_context', JSON.stringify({
  form_id:'quiz_pflegekraft', lp_path:'/quiz',
  berufsgruppe:'Pflegefachkraft (3-jährig)', form_type:'quiz_pflegekraft'
})); true`);
await goto(`${BASE}/bewerbung_gesendet`);
const dlC = await dataLayer();
const ctxQ = dlC.find((e) => e && !Array.isArray(e) && e.form_id);
t('form_type enthaelt weiterhin "quiz"', String(ctxQ?.form_type || '').includes('quiz'), ctxQ?.form_type);
t('Quiz-Conversion feuert weiterhin', leadConversions(seen.conversions).length > 0,
  `${leadConversions(seen.conversions).length} Transportweg(e)`);
t('Quiz-Conversion nicht doppelt', doubleFired(seen.conversions).length === 0);

// === D) Was nach draussen gegangen waere ====================================
console.log('\n=== D) Abgefangene Requests (Beleg, dass nichts rausging) ===');
console.log(`  Ads-Conversion-Beacons abgefangen: ${seen.conversions.length}`);
console.log(`  GA4-Collect-Requests abgefangen:   ${seen.gaCollect.length}`);
console.log(`  HubSpot-Submits abgefangen:        ${seen.hubspot.length}`);

const summary = {
  base: BASE,
  pass: fails === 0,
  fails,
  checks: results,
  interceptedGaCollect: seen.gaCollect.length,
};
if (JSON_OUT) { writeFileSync(JSON_OUT, JSON.stringify(summary, null, 2)); console.log(`\n  → ${JSON_OUT}`); }

console.log(fails === 0 ? '\n  ALLE CHECKS BESTANDEN\n' : `\n  ${fails} CHECK(S) FEHLGESCHLAGEN\n`);
ws.close(); chrome.kill();
process.exit(fails === 0 ? 0 : 1);
