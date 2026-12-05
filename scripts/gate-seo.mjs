// Prueft die drei SEO-Fehler, die ein halbes Jahr unbemerkt live standen.
//
//   node scripts/gate-seo.mjs          lokal: vercel.json + dist/ (nach dem Build)
//   node scripts/gate-seo.mjs --live   gegen www.persos-personal.de (echte Antworten)
//   node scripts/gate-seo.mjs --dist <ordner> --label vorher   anderen Build messen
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
import { readFileSync, existsSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null; };
// --dist <ordner>: einen anderen Build messen (z. B. den gesicherten Vorher-Stand).
// --label <name>: Messdatei seo-<modus>-<name>.json statt seo-<modus>.json.
const DIST = arg('--dist') ?? join(ROOT, 'dist');
const LABEL = arg('--label');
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

const SITEMAP_ERWARTET_MIN = 35; // 39 seit 14.10.2026 (12 Seiten entfernt, siehe entfernteSeiten.ts); weniger heisst: der Filter frisst Seiten

const befunde = [];
// Messwerte fuer docs/STATUS.html (research/healthcheck/data/seo-<lokal|live>.json) —
// die Statusseite setzt nur ein, was hier gemessen wurde, nie eine getippte Zahl.
const messung = {};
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

  const sitemapSeiten = locs.filter((p) => seiteImBuild(p)).map((p) => ({ pfad: p, html: readFileSync(seiteImBuild(p), 'utf8') }));
  stellenUndSchema(sitemapSeiten);
  const fsDatei = seiteImBuild(FLAGGSCHIFF);
  flaggschiff(fsDatei ? readFileSync(fsDatei, 'utf8') : null, { sitemapPfade: locs, seiten: sitemapSeiten });
  // Lohnangaben auf ALLEN gebauten Seiten (auch noindex-Anzeigenseiten): die Anzeige zeigt dorthin.
  const alle = [];
  const lauf = (d) => { for (const n of readdirSync(d)) { const f = join(d, n); if (statSync(f).isDirectory()) lauf(f); else if (n.endsWith('.html')) alle.push({ pfad: '/' + f.slice(DIST.length + 1).replace(/index\.html$/, ''), html: readFileSync(f, 'utf8') }); } };
  lauf(DIST);
  lohnangaben(alle);
  eineAdresseJeStelle(alle, vercel);
  eineAdresseJeSeite(alle, vercel);
  stellenDaten(alle);
  vorschauUndMarke(alle);
  entfernteSeiten(alle, vercel, locs);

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
  const seiten = [];
  for (const loc of locs) {
    const r = await hole(loc); pruefe403(r, loc);
    if (r.status !== 200) { befunde.push(`Sitemap ${loc}: HTTP ${r.status}`); zeile(false, `${loc}: HTTP ${r.status}`); continue; }
    gelesen++;
    const html = await r.text();
    seiten.push({ pfad: new URL(loc).pathname, html });
    const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '';
    if (/noindex/i.test(robots)) { befunde.push(`Sitemap ${new URL(loc).pathname}: ${robots}`); zeile(false, `${new URL(loc).pathname}: ${robots}`); }
  }
  console.log(`  ${locs.length} Adressen in der Sitemap, ${gelesen} mit HTTP 200 gelesen.`);

  stellenUndSchema(seiten);
  await entfernteSeitenLive();
  const fs = await hole(WWW + FLAGGSCHIFF); pruefe403(fs, FLAGGSCHIFF);
  flaggschiff(fs.status === 200 ? await fs.text() : null, { sitemapPfade: locs.map((l) => new URL(l).pathname), seiten });

  console.log('\n3) Apex dauerhaft auf www');
  const a = await hole(`${APEX}/`); pruefe403(a, APEX);
  const zielApex = a.headers.get('location') ?? '';
  const apexOk = a.status === 308 && zielApex.startsWith(WWW);
  if (!apexOk) befunde.push(`Apex: ${a.status} → ${zielApex} (erwartet 308 → ${WWW})`);
  zeile(apexOk, `${APEX}/ → ${a.status} ${zielApex}`);
}

// ---------------------------------------------------------------- Stellen + Schema
//
// WARUM (Konzept docs/KONZEPT-2026-10-01-sichtbarkeit.md, Teil 1.4 + 5):
// Google klickt nicht und faehrt nicht ueber Menues — „Google Search does not
// interact with your page" (Search Central, Lazy loading). Am 01.10.2026 stand
// im ausgelieferten HTML der Startseite KEIN einziger Stellenlink, obwohl das
// Menue ~30 zeigt: es entsteht erst beim Darueberfahren. 13 von 33 Stellen hatten
// null eingehende Links. Gezaehlt wird deshalb nur, was im HTML steht — genau
// das, was ein Crawler ohne Klick sieht. Beide Wege (lokal/live) lesen dieselben
// Sitemap-Seiten, damit lokal gruen auch live gruen bedeutet.

const MIN_EINGEHEND = 3;       // jede Stelle: Uebersicht/Menue + 2 Geschwister
const MIN_STELLEN_START = 24;  // Startseite: seit 14.10.2026 alle 24 Stellen (9 entfernt, siehe entfernteSeiten.ts)
// Seit 14.10.2026 leer: die zwei Bueroberufe stehen in der Fusszeile („Jobs bei Persos").
// Jede Stelle mit zu wenig eingehenden Links ist wieder ein Befund.
const BEKANNT_OHNE_LINKS = [];
const ohneEnde = (h) => h.replace(/[#?].*$/, '').replace(/\/$/, '');

function jsonLd(html) {
  const bloecke = [];
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const d = JSON.parse(m[1]);
      for (const x of [d].flat()) bloecke.push(...(x['@graph'] ?? [x]));
    } catch { bloecke.push({ '@type': 'UNLESBAR' }); }
  }
  return bloecke;
}

// Was ein Mensch auf der Seite lesen kann: ohne Skripte, Styles und Tags.
function sichtbarerText(html) {
  return html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
}

function stellenUndSchema(seiten) {
  console.log('\n4) Wege zu den Stellen (Links im ausgelieferten HTML, ohne Klick)');
  const stellen = seiten.map((s) => ohneEnde(s.pfad)).filter((p) => /^\/jobs\/[^/]+$/.test(p));
  const eingehend = new Map(stellen.map((p) => [p, new Set()]));
  const jeSeite = new Map();
  for (const s of seiten) {
    const quelle = ohneEnde(s.pfad);
    const ziele = new Set();
    for (const m of s.html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
      const z = ohneEnde(m[1].startsWith(WWW) ? m[1].slice(WWW.length) : m[1]);
      if (eingehend.has(z) && z !== quelle) { eingehend.get(z).add(quelle); ziele.add(z); }
    }
    jeSeite.set(quelle, ziele.size);
  }
  const start = jeSeite.get('') ?? 0;
  const startOk = start >= MIN_STELLEN_START;
  if (!startOk) befunde.push(`Startseite verlinkt im HTML ${start} Stellen (erwartet ≥ ${MIN_STELLEN_START})`);
  zeile(startOk, `Startseite: ${start} Stellen im HTML verlinkt`);
  Object.assign(messung, { stellen: stellen.length, startseiteStellen: start,
    seitenGelesen: seiten.length });
  const alleSchwach = [...eingehend].filter(([, q]) => q.size < MIN_EINGEHEND).sort((a, b) => a[1].size - b[1].size);
  const schwach = alleSchwach.filter(([p]) => !BEKANNT_OHNE_LINKS.includes(p));
  const bekannt = alleSchwach.filter(([p]) => BEKANNT_OHNE_LINKS.includes(p));
  if (bekannt.length) hinweise.push(`${bekannt.length} Bueroberufe ohne interne Links — BEKANNT, nur sichtbar loesbar: ${bekannt.map(([p]) => p).join(' · ')}`);
  const zahlen = [...eingehend].map(([, q]) => q.size).sort((a, b) => a - b);
  console.log(`  eingehende Links je Stelle: min ${zahlen[0]} · Median ${zahlen[Math.floor(zahlen.length / 2)]} · max ${zahlen.at(-1)}`);
  Object.assign(messung, { eingehendMin: zahlen[0], eingehendMedian: zahlen[Math.floor(zahlen.length / 2)],
    stellenOhneLinks: alleSchwach.filter(([, q]) => q.size === 0).map(([p]) => p),
    stellenUnterMinimum: alleSchwach.map(([p]) => p) });
  for (const [p, q] of schwach) befunde.push(`${p}: ${q.size} eingehende Links im HTML (erwartet ≥ ${MIN_EINGEHEND})`);
  zeile(!schwach.length, `${stellen.length} Stellen, davon ${schwach.length} mit < ${MIN_EINGEHEND} eingehenden Links` +
    (schwach.length ? ` (${schwach.filter(([, q]) => q.size === 0).length} mit 0)` : ''));

  console.log('\n5) Strukturierte Daten (JobPosting · FAQ · Brotkrume)');
  const heute = new Date().toISOString().slice(0, 10);
  let ohneAblauf = 0, faqUnsichtbar = 0, faqBekannt = 0, krumeOhneEnde = 0, gehaltFehler = 0;
  // Google: baseSalary = „The actual base salary for the job, as provided by the employer
  // (not an estimate)". Bis 02.10.2026 trugen alle 33 Stellen dieselbe Schaetzspanne
  // 2.800–6.200 €/Monat. Eine Spanne, die fuer die Mehrheit der Stellen identisch ist,
  // ist keine Angabe je Stelle, sondern eine Schaetzung. Fehlt das Feld, ist das erlaubt.
  const gehaelter = new Map();
  for (const s of seiten) {
    const ld = jsonLd(s.html);
    const text = ld.some((x) => x['@type'] === 'FAQPage') ? sichtbarerText(s.html) : '';
    for (const x of ld) {
      if (x['@type'] === 'UNLESBAR') befunde.push(`${s.pfad}: JSON-LD nicht lesbar`);
      // Google: validThrough nur, wenn die Stelle ein Ablaufdatum hat („If a job posting
      // never expires … do not include this property"). Ein Datum in der Vergangenheit
      // heisst aber: Stelle abgelaufen und trotzdem ausgezeichnet — das darf nie live gehen.
      if (x['@type'] === 'JobPosting' && x.validThrough && x.validThrough.slice(0, 10) <= heute) {
        ohneAblauf++; befunde.push(`${s.pfad}: JobPosting abgelaufen (validThrough ${x.validThrough})`);
      }
      if (x['@type'] === 'JobPosting' && x.baseSalary) {
        const v = x.baseSalary.value ?? {};
        const zahlen = [v.value, v.minValue, v.maxValue].filter((z) => z !== undefined).map(Number);
        const fehler = [];
        if (!zahlen.length || zahlen.some((z) => !(z > 0))) fehler.push('kein Betrag > 0');
        if (v.minValue !== undefined && v.maxValue !== undefined && Number(v.minValue) > Number(v.maxValue)) fehler.push(`min ${v.minValue} > max ${v.maxValue}`);
        if (!['HOUR', 'MONTH'].includes(v.unitText)) fehler.push(`Einheit ${v.unitText}`);
        if (x.baseSalary.currency !== 'EUR') fehler.push(`Waehrung ${x.baseSalary.currency}`);
        // Google: „all information in the markup must be visible on the job page" — jeder
        // Betrag aus baseSalary steht im lesbaren Text der Seite (deutsch, zwei Nachkommastellen).
        const lesbar = sichtbarerText(s.html);
        for (const z of zahlen) {
          const de = z.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          if (!lesbar.includes(de)) fehler.push(`${de} € nicht sichtbar auf der Seite`);
        }
        for (const f of fehler) { gehaltFehler++; befunde.push(`${s.pfad}: baseSalary ${f}`); }
        const sig = JSON.stringify([v.value, v.minValue, v.maxValue, v.unitText]);
        gehaelter.set(sig, [...(gehaelter.get(sig) ?? []), s.pfad]);
      }
      // Hoechstwert mit Sternchen (rechnerischer Bruttovergleichswert) nie in strukturierten Daten (SEO S-026).
      // Der BEGRIFF darf erklaert werden (FAQ der Seite Pflegefachkraft: „Was bedeutet …?"), ein WERT nie:
      // rot bei Zahl mit Sternchen oder beim Begriff mit einer Zahl in der Naehe.
      if (/\d(?:,\d\d)?(?:\s|\\u00a0|&nbsp;)?€\*|Bruttovergleichswert[^"]{0,60}\d|\d[^"]{0,60}Bruttovergleichswert/.test(JSON.stringify(x))) befunde.push(`${s.pfad}: Vergleichswert im Schema (${x['@type']})`);
      // Schema-Inhalt muss auf der Seite stehen; FAQ-Rich-Results gibt es fuer PERSOS ohnehin nicht.
      if (x['@type'] === 'FAQPage') {
        const fehlt = (x.mainEntity ?? []).filter((q) => !text.includes(String(q.name).replace(/\s+/g, ' ').trim()));
        if (fehlt.length) {
          faqUnsichtbar++;
          // Stellenseiten: bekannt und bewusst offen (Arbeitsvertrags-Satz, Owner 19.09.) —
          // benannt statt verschwiegen, aber kein Befund, solange der Owner nicht entschieden hat.
          if (/^\/jobs\//.test(s.pfad)) faqBekannt++;
          else befunde.push(`${s.pfad}: FAQ-Schema mit ${fehlt.length} Frage(n), die nicht auf der Seite stehen`);
        }
      }
      // Brotkrume in derselben Schreibweise wie die Canonical (mit Schraegstrich).
      if (x['@type'] === 'BreadcrumbList') {
        for (const e of x.itemListElement ?? []) {
          const u = typeof e.item === 'string' ? e.item : e.item?.['@id'];
          if (u && u.startsWith(WWW) && !new URL(u).pathname.endsWith('/')) {
            krumeOhneEnde++; befunde.push(`${s.pfad}: Brotkrume ${new URL(u).pathname} ohne Schraegstrich`);
          }
        }
      }
    }
  }
  const jobPostings = seiten.filter((x) => jsonLd(x.html).some((y) => y['@type'] === 'JobPosting')).length;
  const groessteGruppe = Math.max(0, ...[...gehaelter.values()].map((g) => g.length));
  const einheitsGehalt = jobPostings > 2 && groessteGruppe > jobPostings / 2;
  if (einheitsGehalt) befunde.push(`baseSalary bei ${groessteGruppe} von ${jobPostings} Stellen identisch — Schaetzung statt tatsaechliches Gehalt`);
  Object.assign(messung, { gehaltStellen: [...gehaelter.values()].flat().length, gehaltGroessteGruppe: groessteGruppe });
  Object.assign(messung, { jobPostingAbgelaufen: ohneAblauf, faqUnsichtbarSeiten: faqUnsichtbar,
    brotkrumenOhneSchraegstrich: krumeOhneEnde,
    jobPostingSeiten: seiten.filter((x) => jsonLd(x.html).some((y) => y['@type'] === 'JobPosting')).length });
  zeile(!ohneAblauf, `Kein JobPosting mit abgelaufenem validThrough (${ohneAblauf} abgelaufen)`);
  zeile(faqUnsichtbar === faqBekannt, `FAQ-Schema nur mit sichtbaren Fragen (${faqUnsichtbar - faqBekannt} unbekannte Abweichungen)`);
  if (faqBekannt) hinweise.push(`${faqBekannt} Stellenseiten mit unsichtbarem FAQ-Schema — BEKANNT, Owner-Entscheidung offen (Arbeitsvertrags-Satz, Konzept 2026-10-01).`);
  zeile(!krumeOhneEnde, `Brotkrumen in Canonical-Schreibweise (${krumeOhneEnde} Abweichungen)`);
  // Titel mit Auslassungszeichen: Google zeigt den Beruf abgeschnitten (bis 02.10.2026 vier
  // Stellen, z. B. „Krankenschwester/-pfleger… Jobs Berlin"). Je Stelle ein eigenes seoBeruf.
  const abgeschnitten = seiten.filter((x) => /<title>[^<]*…[^<]*<\/title>/.test(x.html)).map((x) => x.pfad);
  for (const p of abgeschnitten) befunde.push(`${p}: Seitentitel mit Auslassungszeichen (abgeschnitten)`);
  Object.assign(messung, { titelAbgeschnitten: abgeschnitten.length });
  zeile(!abgeschnitten.length, `Seitentitel ohne Auslassungszeichen (${abgeschnitten.length} abgeschnitten)`);
  zeile(!einheitsGehalt && !gehaltFehler, `baseSalary je Stelle echt: ${[...gehaelter.values()].flat().length} Stellen mit Gehalt, groesste gleiche Gruppe ${groessteGruppe}, ${gehaltFehler} Formfehler`);
}

// ---------------------------------------------------------------- Eine Adresse je Stelle + Stellendaten (lokal)
//
// WARUM (Forensik 14.10.2026): /jobs/<slug> und /jobs/<slug>/ lieferten beide 200; 3.398 interne
// Links zeigten auf die Form ohne Schraegstrich, die Canonical auf die mit. Google rät zu EINER
// Adresse plus dauerhafter Weiterleitung (Search Central, „Consolidate duplicate URLs").
// Vercel vergleicht Quellen strikt (@vercel/routing-utils sourceToRegex: strict: true) —
// „/jobs/:slug" trifft deshalb nie „/jobs/x/", eine Schleife ist ausgeschlossen.
const STELLEN_REGEL = '/jobs/:slug([a-z0-9-]+)';

function eineAdresseJeStelle(alle, vercel) {
  console.log('\n7) Eine Adresse je Stelle (Weiterleitung + interne Links mit Schraegstrich)');
  const stellen = alle.map((s) => s.pfad).filter((p) => /^\/jobs\/[a-z0-9-]+\/$/.test(p));
  const regeln = vercel.redirects ?? [];
  let fehltWeiter = 0;
  for (const p of stellen) {
    const ohne = p.slice(0, -1);
    // Erste passende Regel gewinnt (Reihenfolge in vercel.json): exakte Quelle oder die Stellen-Regel.
    const regel = regeln.find((r) => r.source === ohne || (r.source === STELLEN_REGEL && /^\/jobs\/[a-z0-9-]+$/.test(ohne)));
    const ziel = regel?.source === STELLEN_REGEL ? regel.destination.replace(':slug', ohne.split('/')[2]) : regel?.destination;
    if (!regel || !regel.permanent || ziel !== p || !seiteImBuild(p)) { fehltWeiter++; befunde.push(`${ohne}: keine dauerhafte Weiterleitung auf ${p}`); }
  }
  zeile(!fehltWeiter, `${stellen.length} Stellen: ${stellen.length - fehltWeiter} leiten ohne Schraegstrich dauerhaft auf die Canonical`);
  let linksOhne = 0;
  const beispiele = new Set();
  for (const s of alle) for (const m of s.html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
    const pfad = (m[1].startsWith(WWW) ? m[1].slice(WWW.length) : m[1]).replace(/[#?].*$/, '');
    if (/^\/jobs\/[a-z0-9-]+$/.test(pfad) && stellen.includes(pfad + '/')) { linksOhne++; if (beispiele.size < 3) beispiele.add(`${s.pfad} → ${pfad}`); }
  }
  if (linksOhne) befunde.push(`${linksOhne} interne Links auf Stellen ohne Schraegstrich, z. B. ${[...beispiele].join(' · ')}`);
  Object.assign(messung, { stellenOhneWeiterleitung: fehltWeiter, stellenLinksOhneSchraegstrich: linksOhne });
  zeile(!linksOhne, `Interne Links auf Stellen in Canonical-Schreibweise (${linksOhne} ohne Schraegstrich)`);
}

// ---------------------------------------------------------------- Eine Adresse je Seite (alle Seiten, lokal)
//
// WARUM (Search-Console-Export 14.10.2026, Stand 09.10.): /blog, /einrichtungen, /pflegekraefte …
// lieferten mit UND ohne Schraegstrich 200; Kopf/Fuss verlinkten die Form ohne, Canonical und
// Sitemap die mit. Genau diese Seiten standen unter „Gefunden – zurzeit nicht indexiert".
// Punkt 7 deckte nur /jobs/* ab. Die allgemeine Regel steht als LETZTE in vercel.json
// (erste passende Regel gewinnt), damit alle Spezialregeln davor greifen.
const SEITEN_REGEL = '/:path((?!_astro|_vercel|404$)[a-z0-9_-]+(?:/[a-z0-9_-]+)*)';

function eineAdresseJeSeite(alle, vercel) {
  console.log('\n7b) Eine Adresse je Seite (alle Seiten: Weiterleitung, Ziele und Links mit Schraegstrich)');
  const regeln = vercel.redirects ?? [];
  const allgemein = regeln.findIndex((r) => r.source === SEITEN_REGEL);
  const regelOk = allgemein === regeln.length - 1 && regeln[allgemein].destination === '/:path/' && regeln[allgemein].permanent;
  if (!regelOk) befunde.push(`vercel.json: allgemeine Schraegstrich-Regel fehlt oder steht nicht zuletzt (${SEITEN_REGEL} → /:path/)`);
  zeile(regelOk, 'Allgemeine Regel „ohne / → mit /" steht als letzte Weiterleitung');

  const seiten = new Set(alle.map((s) => s.pfad).filter((p) => p !== '/' && p.endsWith('/') && !/^\/404/.test(p)));
  // Exakte Regeln fuer die Form ohne / duerfen nur auf die eigene Form mit / zeigen (sonst greift die allgemeine nie).
  let fremd = 0;
  for (const p of seiten) {
    const r = regeln.find((x) => x.source === p.slice(0, -1));
    if (r && r.destination !== p) { fremd++; befunde.push(`${r.source}: exakte Regel zeigt auf ${r.destination}, nicht auf ${p}`); }
  }
  zeile(!fremd, `${seiten.size} Seiten: ${fremd} mit abweichender Regel fuer die Form ohne Schraegstrich`);

  // Ziele von Weiterleitungen in Canonical-Form, sonst entsteht eine Kette (Regel → ohne / → mit /).
  const kette = regeln.filter((r) => !r.source.includes(':') && seiten.has(r.destination.replace(/[#?].*$/, '') + '/'));
  for (const r of kette) befunde.push(`${r.source} → ${r.destination}: Ziel ohne Schraegstrich (Kette)`);
  zeile(!kette.length, `Weiterleitungsziele in Canonical-Form (${kette.length} ohne Schraegstrich)`);

  let linksOhne = 0;
  const beispiele = new Set();
  for (const s of alle) for (const m of s.html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
    const pfad = (m[1].startsWith(WWW) ? m[1].slice(WWW.length) : m[1]).replace(/[#?].*$/, '');
    if (pfad.startsWith('/') && !pfad.endsWith('/') && seiten.has(pfad + '/')) { linksOhne++; if (beispiele.size < 4) beispiele.add(`${s.pfad} → ${m[1]}`); }
  }
  if (linksOhne) befunde.push(`${linksOhne} interne Links ohne Schraegstrich, z. B. ${[...beispiele].join(' · ')}`);
  Object.assign(messung, { seitenLinksOhneSchraegstrich: linksOhne, weiterleitungsKetten: kette.length });
  zeile(!linksOhne, `Interne Links auf Seiten in Canonical-Schreibweise (${linksOhne} ohne Schraegstrich)`);
}

function stellenDaten(alle) {
  console.log('\n8) Stellendaten (Anschrift, Datum, Sitemap-lastmod)');
  const heute = new Date().toISOString().slice(0, 10);
  let adresse = 0, datum = 0;
  for (const s of alle) for (const x of jsonLd(s.html)) {
    if (x['@type'] !== 'JobPosting') continue;
    const a = x.jobLocation?.address ?? {};
    for (const f of ['streetAddress', 'postalCode', 'addressLocality', 'addressCountry']) if (!a[f]) { adresse++; befunde.push(`${s.pfad}: JobPosting ohne ${f}`); }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(x.datePosted ?? '') || x.datePosted > heute) { datum++; befunde.push(`${s.pfad}: datePosted ${x.datePosted} fehlt oder liegt in der Zukunft`); }
  }
  zeile(!adresse, `JobPosting mit vollstaendiger Anschrift (${adresse} fehlende Angaben)`);
  zeile(!datum, `datePosted gesetzt und nicht in der Zukunft (${datum} Abweichungen)`);
  // lastmod: Google nutzt es nur, wenn es durchgehend stimmt — je Stelle gepflegt (src/data/stellenStand.ts).
  const sm = join(DIST, 'sitemap-0.xml');
  const eintraege = existsSync(sm) ? [...readFileSync(sm, 'utf8').matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]) : [];
  const jobs = eintraege.filter((e) => /<loc>[^<]*\/jobs\/[a-z0-9-]+\/<\/loc>/.test(e));
  const ohne = jobs.filter((e) => { const d = (e.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1]; return !d || d.slice(0, 10) > heute; });
  for (const e of ohne) befunde.push(`Sitemap ${(e.match(/<loc>([^<]+)/) || [])[1]}: lastmod fehlt oder liegt in der Zukunft`);
  Object.assign(messung, { jobPostingAdresseFehlt: adresse, datePostedFehler: datum, sitemapStellen: jobs.length, sitemapStellenOhneLastmod: ohne.length });
  zeile(jobs.length > 0 && !ohne.length, `Sitemap: ${jobs.length} Stellen, ${jobs.length - ohne.length} mit gueltigem lastmod`);
}

// ---------------------------------------------------------------- Vorschau, Titelbreite, Marke (lokal)
//
// WARUM (Owner 14.10.2026: „Ist der Titel korrekt und nicht abgeschnitten?" · „überall das blaue
// Schriftlogo"): Google kuerzt Titel am Computer ab ~580 px (Arial 20 px), WhatsApp/Instagram
// kuerzen Vorschau-Titel nach ~65 Zeichen, die Google-Jobs-Karte am Handy nach ~60 Zeichen.
// Breiten: Arial/Helvetica-Metrik (AFM, 1/1000 em) — gleiche Werte wie Canvas measureText im Browser (±2 px).
const ARIAL = { ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, "'": 191, '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556, '@': 1015, '[': 278, '\\': 278, ']': 278, '^': 469, '_': 556, '`': 333, '{': 334, '|': 260, '}': 334, '~': 584,
  A: 667, B: 667, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278, J: 500, K: 667, L: 556, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667, T: 611, U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611,
  a: 556, b: 556, c: 500, d: 556, e: 556, f: 278, g: 556, h: 556, i: 222, j: 222, k: 500, l: 222, m: 833, n: 556, o: 556, p: 556, q: 556, r: 333, s: 500, t: 278, u: 556, v: 500, w: 722, x: 500, y: 500, z: 500,
  'Ä': 667, 'Ö': 778, 'Ü': 722, 'ä': 556, 'ö': 556, 'ü': 556, 'ß': 611, '–': 556, '—': 1000, '€': 556, '·': 278, '„': 333, '“': 333, '…': 1000, 'é': 556 };
const breitePx = (text, px = 20) => Math.round([...text].reduce((s, z) => s + (/[0-9]/.test(z) ? 556 : ARIAL[z] ?? 556), 0) * px / 1000);
const TITEL_MAX_PX = 580, OG_TITEL_MAX = 65, JOBS_TITEL_MAX = 60;
const entity = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'");

function vorschauUndMarke(alle) {
  console.log('\n9) Vorschau, Titelbreite, Marke');
  let breit = 0, og = 0, jobs = 0, drei = 0, ogBekannt = 0;
  for (const s of alle) {
    const robots = (s.html.match(/<meta name="robots" content="([^"]*)"/) || [, ''])[1];
    const titel = entity((s.html.match(/<title>([^<]*)<\/title>/) || [, ''])[1]);
    if (titel && !/noindex/i.test(robots) && breitePx(titel) > TITEL_MAX_PX) { breit++; befunde.push(`${s.pfad}: Seitentitel ${breitePx(titel)} px > ${TITEL_MAX_PX} px („${titel}")`); }
    const ogt = entity((s.html.match(/property="og:title" content="([^"]*)"/) || [, ''])[1]);
    if (ogt.length > OG_TITEL_MAX) {
      // Ratgeber-Titel sind Redaktion (60–84 Zeichen) — benannt statt verschwiegen.
      if (s.pfad.startsWith('/blog/')) ogBekannt++;
      else { og++; befunde.push(`${s.pfad}: og:title ${ogt.length} Zeichen > ${OG_TITEL_MAX}`); }
    }
    for (const x of jsonLd(s.html)) if (x['@type'] === 'JobPosting' && String(x.title).length > JOBS_TITEL_MAX) { jobs++; befunde.push(`${s.pfad}: JobPosting-Titel ${String(x.title).length} Zeichen > ${JOBS_TITEL_MAX}`); }
    // 3D-Logo (logo-persos.png / og-Bild alt) darf in keinem ausgelieferten Bild-Verweis mehr stehen.
    if (/(src|href|content)="[^"]*logo-persos\.png"|"(url|logo)":\s*"[^"]*logo-persos\.png"/.test(s.html)) { drei++; befunde.push(`${s.pfad}: verweist auf das 3D-Logo logo-persos.png`); }
  }
  if (ogBekannt) hinweise.push(`${ogBekannt} Ratgeber mit Vorschau-Titel > ${OG_TITEL_MAX} Zeichen — BEKANNT (Artikeltitel ist Redaktion)`);
  Object.assign(messung, { titelZuBreit: breit, ogTitelZuLang: og, jobsTitelZuLang: jobs, dreiDLogoVerweise: drei });
  zeile(!breit, `Seitentitel ≤ ${TITEL_MAX_PX} px (${breit} zu breit)`);
  zeile(!og, `Vorschau-Titel ≤ ${OG_TITEL_MAX} Zeichen (${og} zu lang)`);
  zeile(!jobs, `Google-Jobs-Titel ≤ ${JOBS_TITEL_MAX} Zeichen (${jobs} zu lang)`);
  zeile(!drei, `Kein Verweis auf das 3D-Logo (${drei} Seiten)`);
}

// ---------------------------------------------------------------- Lohnangaben
// Vorgabe der Geschaeftsfuehrung 14.10.2026: Hoechstwert mit Sternchen, keine Prozent-/Monatswerte.
// „60 % ueber Tarif", Persos-Monatswerte (3.600–6.200 €) und „+38 %"-Vergleiche duerfen nirgends mehr
// stehen; ein Hoechstwert mit Sternchen nie in Titel, Beschreibung oder JSON-LD (SEO S-026).
const TARIF_TABELLE = ['/blog/gkp-gehalt-berlin-2025/'];
function lohnangaben(seiten) {
  console.log('\n6) Lohnangaben (alle gebauten Seiten)');
  const ALT = [/60\s?%\s?(ueber|über)\s?Tarif/i, /(3\.600|4\.200|4\.500|4\.800|5\.200|5\.400|5\.800|6\.000|6\.200)\s?€?\s?(brutto|\/Monat)/i, /\+\d{2}\s?%\s?(ueber|über)/i];
  let alt = 0, kopf = 0;
  for (const s of seiten) {
    const text = sichtbarerText(s.html);
    for (const r of ALT) if (r.test(text)) {
      // Tarif-Tabelle (TV GVP 2025, mit Quellenhinweis im Artikel) ist keine Persos-Zahl — benannt statt verschwiegen.
      if (TARIF_TABELLE.includes(s.pfad) && r === ALT[1]) { hinweise.push(`${s.pfad}: Monatswerte der TV-GVP-Tarif-Tabelle — BEKANNT (Quelle im Artikel, Primärquelle offen, U-033)`); continue; }
      alt++; befunde.push(`${s.pfad}: alte Lohnangabe sichtbar (${text.match(r)[0]})`);
    }
    const titel = (s.html.match(/<title>([^<]*)<\/title>/) || [, ''])[1];
    const beschr = (s.html.match(/<meta name="description" content="([^"]*)"/) || [, ''])[1];
    if (/\d(?:,\d\d)?(?:\s|&nbsp;)?€|60\s?%/.test(titel + ' ' + beschr)) { kopf++; befunde.push(`${s.pfad}: Lohnzahl in Titel/Beschreibung`); }
  }
  zeile(!alt, `Keine alten Lohnangaben (60 %, Monatswerte) auf ${seiten.length} Seiten (${alt} Funde)`);
  zeile(!kopf, `Keine Lohnzahl in Titel/Beschreibung (${kopf} Funde)`);
}

// ---------------------------------------------------------------- Entfernte Seiten
// Am 14.10.2026 auf Wunsch der Geschaeftsfuehrung entfernt (alter Stand: Zweig old-pages/alte-seiten).
// Eine entfernte Seite darf nicht mehr gebaut, verlinkt oder in der Sitemap stehen, und ihre alte
// Adresse muss dauerhaft auf ein echtes Ziel leiten — sonst landen Google, Anzeigen und Lesezeichen im 404.
// Die Liste kommt aus src/data/entfernteSeiten.ts (per Textsuche, das Gate laeuft ohne TS-Lader).
function entfernteListe() {
  const datei = join(ROOT, 'src/data/entfernteSeiten.ts');
  if (!existsSync(datei)) nichtGelaufen('src/data/entfernteSeiten.ts fehlt.');
  const paare = [...readFileSync(datei, 'utf8').matchAll(/^\s+"(\/[^"]+)":\s*"(\/[^"]*)",?$/gm)].map((m) => [m[1], m[2]]);
  if (!paare.length) nichtGelaufen('src/data/entfernteSeiten.ts: keine Eintraege gelesen.');
  return paare;
}
function entfernteSeiten(alle, vercel, locs) {
  console.log('\n10) Entfernte Seiten (gebaut? verlinkt? Sitemap? Weiterleitung?)');
  const regeln = new Map((vercel.redirects ?? []).filter((r) => !r.source.includes(':')).map((r) => [r.source, r]));
  let fehler = 0;
  for (const [pfad, ziel] of entfernteListe()) {
    const probleme = [];
    if (seiteImBuild(pfad)) probleme.push('noch gebaut');
    if (locs.some((l) => ohneEnde(l) === pfad)) probleme.push('in der Sitemap');
    const linkRe = new RegExp(`href="(?:https://www\\.persos-personal\\.de)?${pfad.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/?(?:[#?][^"]*)?"`);
    const verlinkt = alle.filter((x) => linkRe.test(x.html)).map((x) => x.pfad);
    if (verlinkt.length) probleme.push(`verlinkt von ${verlinkt.slice(0, 3).join(', ')}${verlinkt.length > 3 ? ' …' : ''}`);
    for (const v of [pfad, pfad + '/']) {
      const r = regeln.get(v);
      if (!r) probleme.push(`keine Regel fuer ${v}`);
      else if (!r.permanent) probleme.push(`${v} nur voruebergehend`);
      else if (r.destination !== ziel) probleme.push(`${v} → ${r.destination} statt ${ziel}`);
      else if (!seiteImBuild(r.destination)) probleme.push(`Ziel ${r.destination} fehlt im Build`);
    }
    if (probleme.length) { fehler++; befunde.push(`Entfernt ${pfad}: ${probleme.join('; ')}`); }
    zeile(!probleme.length, `${pfad} → ${ziel}${probleme.length ? ' — ' + probleme.join('; ') : ''}`);
  }
  messung.entfernteSeitenFehler = fehler;
}
async function entfernteSeitenLive() {
  console.log('\n10) Entfernte Seiten (live: 308 → Ziel 200)');
  let fehler = 0;
  for (const [pfad, ziel] of entfernteListe()) for (const v of [pfad, pfad + '/']) {
    const url = WWW + v;
    const r1 = await hole(url); pruefe403(r1, url);
    let ok = false, text = `${v} → ${r1.status}`;
    if ([301, 308].includes(r1.status)) {
      const z = new URL(r1.headers.get('location'), url);
      const r2 = await hole(z.href); pruefe403(r2, z.href);
      ok = z.pathname === ziel && r2.status === 200;
      text += ` → ${z.pathname} ${r2.status}`;
    }
    if (!ok) { fehler++; befunde.push(`Entfernt live ${text} (erwartet 308 → ${ziel} 200)`); }
    zeile(ok, text);
  }
  messung.entfernteSeitenFehler = fehler;
}

// ---------------------------------------------------------------- Flaggschiff
//
// WARUM (Auftrag docs/AUFTRAG-2026-10-08-flaggschiff-pflegefachkraft.md, Abschnitt 4 + 6):
// Die Seite Pflegefachkraft Berlin ist die Flaggschiff-Seite. Platz 1 kann niemand
// garantieren; garantiert wird, dass jeder Punkt, den wir steuern, erfuellt ist und es
// bleibt. Jede Regel unten ist ein Punkt aus dem Pruefkatalog (Nummer in Klammern).
// Gelesen wird das ausgelieferte HTML, nie die Quelle.

const FLAGGSCHIFF = '/pflegekraefte/pflegefachkraft/berlin/';
// "Mehr als nur ein Job" / "Ein Arbeitsumfeld, das zu dir passt" stehen NICHT hier: Ben hat die
// Ersatz-Ueberschrift am 09.10.2026 abgelehnt (Punkt 3), die alte gilt. Dafuer neu: Bens Notiz
// "Deine Dienste planst du selbst ist nicht korrekt" -> Saetze, die Selbstplanung behaupten.
const FLOSKELN = ['was zählt', 'macht den Unterschied', 'Arbeiten, wo Berlin lebt',
  'Baustein für Baustein', 'die mit dir unterschreiben', 'starke Pflege', 'so viel mehr', 'Dein nächster Schritt wartet',
  'planst du selbst', 'bestimmst deine Dienste'];
const HAUPTKNOPF = 'Jetzt als Pflegefachkraft bewerben';
// Ausnahmen: "Wunschbezirk angeben" ist ein Zusatzknopf mit eigenem Zweck; "Jetzt bewerben"
// nur im schmalen Landing-Kopf (64 px, Handy 375 px: Logo + Telefon + Knopf, der lange Text passt nicht).
const ZUSATZKNOEPFE = ['Wunschbezirk angeben', 'Jetzt bewerben'];
const NUR_IM_KOPF = 'Jetzt bewerben';
// Vergleichs- und Lohnwerte duerfen nie in die strukturierten Daten dieser Seite
// (Google JobPosting: „not an estimate“; Owner 08.10.: Vergleichswert nur sichtbar).
// 16.10.2026: Lohnbausteine des Owner-Modells (32,00 = 28,50 + 3,50; Tarif 20,27) dazu.
const NIE_IM_SCHEMA = [/%/, /33,05/, /36,66/, /27,75/, /Tariflohn/, /32,00/, /28,50/, /20,27/, /3,50/];

function flaggschiff(html, { sitemapPfade, seiten }) {
  console.log(`\n11) Flaggschiff ${FLAGGSCHIFF}`);
  const fehler = [];
  const punkt = (nr, ok, text) => { zeile(ok, `(${nr}) ${text}`); if (!ok) fehler.push(`Flaggschiff (${nr}): ${text}`); };
  if (!html) { punkt(1, false, 'Seite fehlt'); befunde.push(...fehler); return; }

  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '';
  punkt(2, !/noindex/i.test(robots), `indexierbar (robots: ${robots || 'keine Angabe'})`);
  punkt(9, !/nosnippet|max-snippet:\s*0/i.test(robots), 'Snippets erlaubt');
  punkt(4, sitemapPfade.some((p) => ohneEnde(p) === ohneEnde(FLAGGSCHIFF)), 'steht in der Sitemap');

  const ld = jsonLd(html);
  const urls = [html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], html.match(/<meta property="og:url" content="([^"]+)"/)?.[1],
    ...JSON.stringify(ld).match(/https:\/\/www\.persos-personal\.de[^"\\]*/g) ?? []]
    .filter((u) => u && u.includes('/pflegekraefte') && !/\.(png|webp|jpe?g|svg)$/.test(u));
  const ohneSchraeg = urls.filter((u) => !new URL(u).pathname.endsWith('/'));
  punkt(6, !ohneSchraeg.length, `eine URL-Schreibweise mit / (${ohneSchraeg.length} ohne)`);

  const ohneSkripte = html.replace(/<script[\s\S]*?<\/script>/g, ' ');
  const h1 = (ohneSkripte.match(/<h1\b/g) ?? []).length;
  punkt(13, h1 === 1, `genau eine H1 (${h1})`);

  const text = sichtbarerText(html);
  const abH1 = sichtbarerText(ohneSkripte.slice(ohneSkripte.search(/<h1\b/))).split(' ').filter(Boolean);
  const entitaet = abH1.join(' ').indexOf('Persos Personal ist');
  const wortPos = entitaet < 0 ? -1 : abH1.join(' ').slice(0, entitaet).split(' ').length;
  // Owner 16.10.2026: Reihenfolge Hero · Hier kannst du arbeiten · Vergütung · So arbeitest du · Vorteile.
  // Der Satz steht in „So arbeitest du“ und damit hinter der Vergütung; früher galt „Wort ≤ 160 ab H1“.
  // Jetzt: Er steht vor dem Abschnitt „Vorteile“ (aria-labelledby="pfk-bento-h2").
  const satzStelle = ohneSkripte.indexOf('Persos Personal ist');
  const vorteileStelle = ohneSkripte.indexOf('aria-labelledby="pfk-bento-h2"');
  punkt(48, satzStelle >= 0 && vorteileStelle > satzStelle, `Wer-ist-Persos-Satz vor den Vorteilen (Wort ${wortPos < 0 ? 'fehlt' : wortPos} ab H1)`);
  const lebenslauf = (text.match(/ohne Lebenslauf/gi) ?? []).length;
  punkt(17, lebenslauf <= 3, `„Ohne Lebenslauf“ höchstens 3× (${lebenslauf})`);
  // Die Formular-Auswahl „Leasing (Zeitarbeit)“ zaehlt nicht: sie benennt nichts, sie fragt etwas ab.
  const ohneFormularWahl = text.replace(/Leasing \(Zeitarbeit\)/g, ' ');
  punkt(20, /Zeitarbeit|Arbeitnehmerüberlassung/.test(ohneFormularWahl), 'Zeitarbeit offen benannt (Formular-Auswahl zählt nicht)');
  const floskeln = FLOSKELN.filter((f) => text.includes(f));
  punkt(16, !floskeln.length, `keine Floskeln (${floskeln.join(' · ') || '0'})`);
  // Owner 16.10.2026 (ersetzt „Bis zu ca. 33,05 €“ vom 08.10.): Zahl mit Einordnung direkt dahinter.
  // Runde 2/3 (16.10.): ein Satz unter dem Titel, die Einordnung direkt an der Zahl, in Klammern (Owner-Wahl).
  const heroText = sichtbarerText(ohneSkripte.match(/<section class="pfk-hero"[\s\S]*?<\/section>/)?.[0] ?? '');
  // Text 19.10.2026: das Sternchen steht am Begriff „Bruttovergleichswert“, nicht an der Zahl.
  punkt(18, /Bis zu 32,00 € ?pro Stunde \(rechnerischer Bruttovergleichswert ?\* ?\)/.test(heroText), 'Lohn-Satz im Hero „Bis zu 32,00 € pro Stunde (rechnerischer Bruttovergleichswert*)“');

  // Owner 16.10.2026 (ersetzt Bens Nein vom 09.10.): die Lohnbausteine stehen im Aufklapper, der alte
  // tatsaechliche Lohn 27,75 € nicht mehr. Die Werte selbst prueft scripts/gate-pfk-lohn.mjs.
  const lohnAlt = (text.match(/27,75/g) ?? []).length;
  const aufklapper = /<details[^>]*id="lohnbausteine"/.test(html);
  punkt(56, lohnAlt === 0 && aufklapper, `Aufklapper „Lohnbausteine“ da, 27,75 € nicht auf der Seite (gefunden ${lohnAlt}×${aufklapper ? '' : ', Aufklapper fehlt'})`);
  // Ben 09.10.2026 (Punkt 7): § 4 PflBG wird genannt.
  punkt(50, /§\s*4 Pflegeberufegesetz/.test(text), '§ 4 Pflegeberufegesetz genannt (Ben 09.10.)');

  const knoepfeRoh = [...ohneSkripte.matchAll(/<a\b([^>]*)href="#bewerbung"([^>]*)>([\s\S]*?)<\/a>/g)]
    .map((m) => ({ klasse: m[1] + m[2], text: sichtbarerText(m[3]).trim() })).filter((k) => k.text);
  // Die Kurzform ist nur im Kopf erlaubt; irgendwo sonst zaehlt sie als Abweichung.
  const knoepfe = knoepfeRoh.map((k) => (k.text === NUR_IM_KOPF && !/pfk-lkopf__cta/.test(k.klasse) ? `${k.text} (außerhalb des Kopfs)` : k.text));
  const fremd = [...new Set(knoepfe.filter((k) => k !== HAUPTKNOPF && !ZUSATZKNOEPFE.includes(k)))];
  punkt(57, knoepfe.length > 0 && !fremd.length, `ein Knopf-Text „${HAUPTKNOPF}“ (${knoepfe.length} Knöpfe, abweichend: ${fremd.join(' · ') || '0'})`);

  const typen = ld.map((x) => x['@type']);
  punkt(32, !typen.includes('JobPosting'), 'kein JobPosting (das gehört auf die Stellenseite)');
  punkt(29, !typen.includes('BreadcrumbList'), 'kein BreadcrumbList ohne sichtbare Brotkrumen');
  const ldText = JSON.stringify(ld);
  const verboten = NIE_IM_SCHEMA.filter((r) => r.test(ldText)).map(String);
  punkt(33, !verboten.length, `keine Lohn-/Vergleichswerte im Schema (${verboten.join(' ') || '0'})`);

  const preload = html.match(/<link[^>]*rel="preload"[^>]*as="image"[^>]*>/)?.[0] ?? '';
  punkt(36, /imagesrcset=/.test(preload), 'Hero vorgeladen mit imagesrcset');

  const ziel = ohneEnde(FLAGGSCHIFF);
  const quellen = new Set(seiten.filter((s) => ohneEnde(s.pfad) !== ziel && [...s.html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)]
    .some((m) => ohneEnde(m[1].startsWith(WWW) ? m[1].slice(WWW.length) : m[1]) === ziel)).map((s) => ohneEnde(s.pfad) || '/'));
  punkt(27, quellen.size >= 2, `eingehende Links ≥ 2 (${quellen.size}: ${[...quellen].join(' · ') || 'keine'})`);

  Object.assign(messung, { flaggschiffBefunde: fehler.length, flaggschiffEingehend: quellen.size, flaggschiffLebenslauf: lebenslauf });
  befunde.push(...fehler);
}

// ---------------------------------------------------------------- Ausgabe

console.log(`SEO-Gate — ${LIVE ? 'LIVE gegen ' + WWW : 'lokal (vercel.json + dist/)'}`);
if (LIVE) await live(); else lokal();

console.log(`\n  Bewusst 404, nicht geprueft: ${BEWUSST_404.join(' · ')}`);
for (const h of hinweise) console.log(`  ⊘  ${h}`);
messung.erhoben = new Date().toISOString();
messung.modus = LIVE ? 'live' : 'lokal';
messung.befunde = befunde.length;
messung.befundListe = befunde;
messung.hinweise = hinweise;
{
  const ordner = join(ROOT, 'research', 'healthcheck', 'data');
  mkdirSync(ordner, { recursive: true });
  writeFileSync(join(ordner, `seo-${messung.modus}${LABEL ? '-' + LABEL : ''}.json`), JSON.stringify(messung, null, 2) + '\n');
}
if (befunde.length) {
  console.log(`\n❌ ${befunde.length} Befund(e):`);
  for (const b of befunde) console.log(`   · ${b}`);
  process.exit(2);
}
console.log('\n✅ SEO-Gate sauber.');
process.exit(0);
