// Prueft live, dass jede Seite als HTML ausgeliefert wird und nie als Datei zum Herunterladen.
//
//   node scripts/pruefe-dateitypen-live.mjs              alle Seiten der Live-Sitemap + Zusatzseiten
//   node scripts/pruefe-dateitypen-live.mjs --gegenprobe eine .txt-Adresse mitpruefen (muss rot werden)
//
// WARUM (14.10.2026): Nach dem Hochladen speicherten iPhone (Chrome) und Mac Seiten als
// pflegekraefte.txt / quiz.txt / document.txt, statt sie anzuzeigen. Der Inhalt war die richtige
// Seite, nur mit falschem Dateityp. Jede Seite wird dreimal abgefragt: normal, als Revalidierung
// mit ETag (so fragt ein Browser beim zweiten Besuch) und mit iPhone-Kennung.
//
// Drei Zustaende: 0 alles HTML · 1 konnte nicht laufen · 2 Befund.
const WWW = 'https://www.persos-personal.de';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/130.0 Mobile/15E148 Safari/604.1';
const ZUSATZ = ['/', '/quiz', '/quiz/', '/quiz/einrichtung', '/bewerbung_gesendet', '/links', '/pflegekraefte', '/einrichtungen', '/kontakt', '/ueber-uns', '/blog'];
const GEGENPROBE = process.argv.includes('--gegenprobe');
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

const abbruch = (g) => { console.log(`\n  ⚠ KONNTE NICHT LAUFEN: ${g}\n`); process.exit(1); };
async function hole(url, kopf = {}) {
  await pause(300);
  try { return await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'persos-dateityp-pruefer/1.0', accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', ...kopf }, signal: AbortSignal.timeout(15000) }); }
  catch (e) { abbruch(`${url}: ${e.message}`); }
}

const sm = await hole(`${WWW}/sitemap-0.xml`);
if (sm.status !== 200) abbruch(`sitemap-0.xml → ${sm.status}`);
const pfade = [...new Set([...[...(await sm.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname), ...ZUSATZ])];
if (GEGENPROBE) pfade.push('/robots.txt');
if (pfade.length < 30) abbruch(`nur ${pfade.length} Adressen gelesen`);

let befunde = 0;
console.log(`Dateitypen live — ${pfade.length} Adressen × 3 Abrufe`);
for (const pfad of pfade) {
  const url = WWW + pfad;
  const a = await hole(url);
  const etag = a.headers.get('etag');
  await a.arrayBuffer();
  const b = etag ? await hole(url, { 'if-none-match': etag }) : null;
  const c = await hole(url, { 'user-agent': IPHONE });
  const probleme = [];
  for (const [name, r] of [['normal', a], ['iPhone', c]]) {
    const typ = r.headers.get('content-type') || '(keiner)';
    const disp = r.headers.get('content-disposition') || '';
    if (r.status !== 200) probleme.push(`${name}: HTTP ${r.status}`);
    if (!/^text\/html/i.test(typ)) probleme.push(`${name}: ${typ}`);
    if (/attachment/i.test(disp)) probleme.push(`${name}: content-disposition ${disp}`);
  }
  if (b) {
    const typB = b.headers.get('content-type');
    // 304 ohne Dateityp ist richtig (der Browser behaelt den gespeicherten). Ein 304/200 MIT falschem Typ waere ein Befund.
    if (![200, 304].includes(b.status)) probleme.push(`Revalidierung: HTTP ${b.status}`);
    if (typB && !/^text\/html/i.test(typB)) probleme.push(`Revalidierung: ${typB}`);
  }
  if (probleme.length) befunde++;
  console.log(`  ${probleme.length ? '❌' : '✅'} ${pfad}${probleme.length ? ' — ' + probleme.join('; ') : ''}`);
}
console.log(befunde ? `\n❌ ${befunde} Adresse(n) nicht als HTML.` : `\n✅ Alle ${pfade.length} Adressen kommen als HTML (normal, Revalidierung, iPhone).`);
process.exit(befunde ? 2 : 0);
