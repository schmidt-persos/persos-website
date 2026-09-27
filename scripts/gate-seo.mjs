// Prueft die drei SEO-Fehler, die ein halbes Jahr unbemerkt live standen.
//
//   node scripts/gate-seo.mjs          lokal: vercel.json + dist/ (nach dem Build)
//   node scripts/gate-seo.mjs --live   gegen www.persos-personal.de (echte Antworten)
//
// WARUM ES DIESES GATE GIBT: Bei der Umstellung von WordPress auf Astro wurden
// die Weiterleitungen ohne Schraegstrich geschrieben (`/jobs`). WordPress fuehrt
// jede Adresse MIT Schraegstrich (`/jobs/`) — genau diese Variante kennt Google,
// und genau sie lief auf 404. Dazu stand das Impressum mit noindex in der
// Sitemap und der Apex leitete nur voruebergehend (307) auf www. Keiner der 10
// Vorflug-Pruefer sah SEO. Befund: docs/SEO-FORENSIK-2026-09-20.md, B1/B2/B4.
//
// Die Liste der alten Adressen kommt NICHT aus vercel.json (dann pruefte das
// Gate die Datei gegen sich selbst), sondern aus Googles eigenem 404-Bericht
// und dem Leistungsexport der Search Console vom 20.09.2026.
//
// Zwei Wege, weil sie Verschiedenes beweisen:
//   lokal  — stellt nach, was Vercel ausliefern wuerde (Regel greift exakt,
//            Ziel existiert im Build). Laeuft vor jedem Deploy, ohne Netz.
//   --live — misst die Wirkung: echte Statuscodes, echter Apex, echtes Robots-Meta.
//
// Drei Zustaende: 0 sauber · 1 konnte nicht laufen · 2 Befund.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const WWW = 'https://www.persos-personal.de';
const APEX = 'https://persos-personal.de';
const LIVE = process.argv.includes('--live');

// Alte Adressen der WordPress-Seite, die Google kennt. Jede muss auf einer
// echten Seite enden (200) — direkt oder ueber eine dauerhafte Weiterleitung.
const ALTE_ADRESSEN = [
  // GSC „Nicht gefunden (404)", Export 20.09.2026 (9 von 9)
  '/kontakt/impressum/', '/jobs/vermittlung-pflegekraft/',
  '/jobs/disposition-personalmanagent/', '/haftungsausschluss/', '/coachings/',
  '/jobs/', '/jobs/bewerbung/', '/entleiher-kunden/',
  // GSC Leistung → Seiten, Export 20.09.2026 (mit Impressionen)
  '/datenschutzerklaerung/',
  // WordPress-Menue, Forensik B2 (Gegenstuecke der bestehenden Regeln)
  '/karriere/', '/fuer-fachkraefte/', '/fuer-kliniken-einrichtungen/',
  '/coachings-weiterbildung/', '/jobs/fachkraefte-und-hilfskraefte/',
  '/jobs/jobs-in-der-pflege/',
];
// Jede alte Adresse auch ohne Schraegstrich — Links von aussen kommen in beiden Formen.
const ALLE_ALTEN = ALTE_ADRESSEN.flatMap((p) => [p, p.replace(/\/$/, '')]);

// Bewusst 404: leere WordPress-Reste ohne Gegenstueck auf der neuen Seite.
// Nicht pruefen, aber benennen, damit niemand sie fuer vergessen haelt.
const BEWUSST_404 = ['/author/benjamin-haas/', '/category/uncategorized/', '/hello-world/', '/2017/10/08/'];

const SITEMAP_ERWARTET_MIN = 45; // live 52 am 20.09.; weniger heisst: der Filter frisst Seiten

const befunde = [];
const hinweise = [];
const zeile = (ok, text) => console.log(`  ${ok ? '✅' : '❌'} ${text}`);

function nichtGelaufen(grund) {
  console.error(`\n⚠  SEO-Gate KONNTE NICHT LAUFEN: ${grund}`);
  console.error('   Das ist nicht gruen — niemand weiss, was das Gate gesagt haette.\n');
  process.exit(1);
}

// ---------------------------------------------------------------- lokal

// Die Datei, die Vercel fuer einen Pfad ausliefern wuerde, oder null (= 404).
function seiteImBuild(pfad) {
  const p = pfad.replace(/\/$/, '');
  const kandidaten = p === '' ? ['index.html'] : [`${p.slice(1)}/index.html`, `${p.slice(1)}.html`];
  return kandidaten.map((k) => join(DIST, k)).find((f) => existsSync(f)) ?? null;
}

function lokal() {
  if (!existsSync(join(DIST, 'index.html'))) nichtGelaufen('dist/ fehlt — vorher `npm run build`.');
  const vercel = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));
  // Vercel vergleicht den Pfad exakt: eine Regel fuer `/jobs` greift NICHT fuer
  // `/jobs/` (live gemessen 20.09. und 27.09.). Platzhalter-Regeln (`:path*`)
  // betreffen hier nur die Sperrliste und werden nicht nachgebildet.
  const regeln = new Map((vercel.redirects ?? []).filter((r) => !r.source.includes(':')).map((r) => [r.source, r]));

  console.log('\n1) Alte Adressen (nachgestellt aus vercel.json + dist/)');
  for (const pfad of ALLE_ALTEN) {
    const regel = regeln.get(pfad);
    if (regel) {
      const ziel = seiteImBuild(regel.destination);
      if (!regel.permanent) befunde.push(`${pfad}: Weiterleitung ist voruebergehend`);
      else if (!ziel) befunde.push(`${pfad}: Ziel ${regel.destination} existiert nicht`);
      zeile(regel.permanent && !!ziel, `${pfad} → ${regel.destination}`);
    } else if (seiteImBuild(pfad)) {
      zeile(true, `${pfad} (Seite existiert)`);
    } else {
      befunde.push(`${pfad}: 404 (keine Regel, keine Seite)`);
      zeile(false, `${pfad} → 404`);
    }
  }

  console.log('\n2) Sitemap ohne noindex (dist/sitemap-0.xml)');
  const smPfad = join(DIST, 'sitemap-0.xml');
  if (!existsSync(smPfad)) nichtGelaufen('dist/sitemap-0.xml fehlt.');
  const locs = [...readFileSync(smPfad, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  if (locs.length < SITEMAP_ERWARTET_MIN) nichtGelaufen(`Sitemap hat nur ${locs.length} Adressen (erwartet ≥ ${SITEMAP_ERWARTET_MIN}).`);
  let geprueft = 0;
  for (const pfad of locs) {
    const datei = seiteImBuild(pfad);
    if (!datei) { befunde.push(`Sitemap ${pfad}: keine Seite im Build`); zeile(false, `${pfad} fehlt im Build`); continue; }
    geprueft++;
    const robots = readFileSync(datei, 'utf8').match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '';
    if (/noindex/i.test(robots)) { befunde.push(`Sitemap ${pfad}: ${robots}`); zeile(false, `${pfad}: ${robots}`); }
  }
  if (geprueft !== locs.length) hinweise.push(`${locs.length - geprueft} Sitemap-Adressen ohne Datei`);
  console.log(`  ${locs.length} Adressen in der Sitemap, ${geprueft} Seiten gelesen.`);

  console.log('\n3) Apex 308');
  hinweise.push('Apex (307/308) ist eine Vercel-Domain-Einstellung — nur mit --live pruefbar, hier UEBERSPRUNGEN.');
  console.log('  ⊘  nur live pruefbar (--live)');
}

// ---------------------------------------------------------------- live

const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function hole(url) {
  // Gedrosselt: Vercels Bot-Schutz sperrt bei Anfragen im Sekundentakt (HTTP 403).
  await pause(1200);
  try {
    return await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000),
      headers: { 'user-agent': 'persos-gate-seo/1.0' } });
  } catch (e) {
    nichtGelaufen(`${url}: ${e.name === 'TimeoutError' ? 'Zeitueberschreitung' : e.message}`);
  }
}
function pruefe403(res, url) {
  if (res.status === 403 || res.status === 429) nichtGelaufen(`${url} → ${res.status} (Bot-Schutz?). 10 Min warten.`);
}

async function live() {
  console.log(`\n1) Alte Adressen (live, ${WWW})`);
  for (const pfad of ALLE_ALTEN) {
    const url = WWW + pfad;
    const r1 = await hole(url); pruefe403(r1, url);
    let text = `${pfad} → ${r1.status}`;
    let ok = r1.status === 200;
    if ([301, 308].includes(r1.status)) {
      const ziel = new URL(r1.headers.get('location'), url).href;
      const r2 = await hole(ziel); pruefe403(r2, ziel);
      // Ein zweiter dauerhafter Hop (z. B. auf die Schraegstrich-Variante) ist erlaubt.
      let endStatus = r2.status;
      if ([301, 308].includes(r2.status)) endStatus = (await hole(new URL(r2.headers.get('location'), ziel).href)).status;
      ok = endStatus === 200;
      text += ` → ${new URL(ziel).pathname} ${endStatus}`;
    }
    if (!ok) befunde.push(`${pfad}: ${text}`);
    zeile(ok, text);
  }

  console.log('\n2) Sitemap ohne noindex (live)');
  const sm = await hole(`${WWW}/sitemap-0.xml`); pruefe403(sm, 'sitemap-0.xml');
  if (sm.status !== 200) nichtGelaufen(`sitemap-0.xml → ${sm.status}`);
  const locs = [...(await sm.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.length < SITEMAP_ERWARTET_MIN) nichtGelaufen(`Sitemap hat nur ${locs.length} Adressen (erwartet ≥ ${SITEMAP_ERWARTET_MIN}).`);
  let gelesen = 0;
  for (const loc of locs) {
    const r = await hole(loc); pruefe403(r, loc);
    if (r.status !== 200) { befunde.push(`Sitemap ${loc}: HTTP ${r.status}`); zeile(false, `${loc}: HTTP ${r.status}`); continue; }
    gelesen++;
    const robots = (await r.text()).match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '';
    if (/noindex/i.test(robots)) { befunde.push(`Sitemap ${new URL(loc).pathname}: ${robots}`); zeile(false, `${new URL(loc).pathname}: ${robots}`); }
  }
  console.log(`  ${locs.length} Adressen in der Sitemap, ${gelesen} mit HTTP 200 gelesen.`);

  console.log('\n3) Apex dauerhaft auf www');
  const a = await hole(`${APEX}/`); pruefe403(a, APEX);
  const zielApex = a.headers.get('location') ?? '';
  const apexOk = a.status === 308 && zielApex.startsWith(WWW);
  if (!apexOk) befunde.push(`Apex: ${a.status} → ${zielApex} (erwartet 308 → ${WWW})`);
  zeile(apexOk, `${APEX}/ → ${a.status} ${zielApex}`);
}

// ---------------------------------------------------------------- Ausgabe

console.log(`SEO-Gate — ${LIVE ? 'LIVE gegen ' + WWW : 'lokal (vercel.json + dist/)'}`);
if (LIVE) await live(); else lokal();

console.log(`\n  Bewusst 404, nicht geprueft: ${BEWUSST_404.join(' · ')}`);
for (const h of hinweise) console.log(`  ⊘  ${h}`);
if (befunde.length) {
  console.log(`\n❌ ${befunde.length} Befund(e):`);
  for (const b of befunde) console.log(`   · ${b}`);
  process.exit(2);
}
console.log('\n✅ SEO-Gate sauber.');
process.exit(0);
