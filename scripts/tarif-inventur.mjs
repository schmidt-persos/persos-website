// Inventur: Wo nennt die LIVE-Seite eine Prozentzahl im Zusammenhang mit Tarif/Gehalt?
//
//   node scripts/tarif-inventur.mjs [basis-url]
//
// Liest alle URLs aus der Sitemap PLUS alle statischen Routen aus src/pages (Landingpages
// mit noindex fehlen in der Sitemap). Je Seite werden vier Schichten getrennt durchsucht:
//   sichtbar  – gerenderter Text im HTML
//   meta      – <title>, description, og:/twitter:-Texte (Google-Snippet, Teilen-Vorschau)
//   json-ld   – strukturierte Daten (Google-FAQ usw.), für Besucher unsichtbar
//   insel     – Props von React-Inseln: Inhalte, die erst nach Klick erscheinen (Tabs, Quiz)
//
// Ausgabe: research/healthcheck/data/tarif-inventur.json
// Exit: 0 gemessen · 1 konnte nicht laufen (z. B. Sitemap nicht erreichbar, < 10 Seiten)
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASIS = (process.argv[2] || 'https://www.persos-personal.de').replace(/\/$/, '');
const ZIEL = join(ROOT, 'research/healthcheck/data/tarif-inventur.json');

const raus = (code, text) => { console.error(`\n  ${text}\n`); process.exit(code); };

// ── URLs sammeln ────────────────────────────────────────────────────────────
const holen = async (url) => {
  const r = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'persos-tarif-inventur/1' } });
  return { status: r.status, finalUrl: r.url, text: await r.text() };
};

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const idx = await holen(`${BASIS}/sitemap-index.xml`).catch(() => null);
if (!idx || idx.status !== 200) raus(1, 'KONNTE NICHT LAUFEN: sitemap-index.xml nicht erreichbar.');
const urls = new Set();
for (const sm of locs(idx.text)) for (const u of locs((await holen(sm)).text)) urls.add(new URL(u).pathname);
const ausSitemap = urls.size;

// Statische Routen aus src/pages (ohne [param], ohne _-Dateien, ohne Endpunkte)
const routen = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = join(dir, e.name);
  if (e.isDirectory()) return routen(p);
  if (!/\.(astro|md)$/.test(e.name) || e.name.includes('[') || e.name.startsWith('_')) return [];
  let r = '/' + relative(join(ROOT, 'src/pages'), p).replace(/\.(astro|md)$/, '').replace(/(^|\/)index$/, '');
  r = r.replace(/\/$/, '') || '/';
  return [r];
});
const nurQuelle = [];
for (const r of routen(join(ROOT, 'src/pages'))) {
  const mitSlash = r === '/' ? '/' : r + '/';
  if (!urls.has(r) && !urls.has(mitSlash)) { urls.add(r); nurQuelle.push(r); }
}

// ── Text-Schichten ──────────────────────────────────────────────────────────
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'", '#x27': "'" };
const entities = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&([a-z#0-9]+);/gi, (m, n) => ENT[n] ?? m);

const sichtbar = (html) => entities(html
  .replace(/<(script|style|noscript|template|svg)[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<\/?(p|div|li|h[1-6]|section|article|tr|td|th|br|dt|dd|summary|details|button|a|span|strong|em|b|i)\b[^>]*>/gi, (m) => (/^<\/?(span|strong|em|b|i|a)\b/i.test(m) ? ' ' : '\n'))
  .replace(/<[^>]+>/g, ' '))
  .split('\n').map((z) => z.replace(/\s+/g, ' ').trim()).filter(Boolean);

const meta = (html) => {
  const out = [];
  const t = html.match(/<title>([\s\S]*?)<\/title>/i); if (t) out.push(['title', entities(t[1])]);
  for (const m of html.matchAll(/<meta\s+[^>]*(?:name|property)="(description|og:title|og:description|twitter:title|twitter:description)"[^>]*content="([^"]*)"/gi)) out.push([m[1], entities(m[2])]);
  for (const m of html.matchAll(/<meta\s+[^>]*content="([^"]*)"[^>]*(?:name|property)="(description|og:title|og:description|twitter:title|twitter:description)"/gi)) out.push([m[2], entities(m[1])]);
  return out;
};

const jsonld = (html) => [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)]
  .flatMap((m) => { const texte = []; const lauf = (x) => { if (typeof x === 'string') texte.push(x); else if (x && typeof x === 'object') Object.values(x).forEach(lauf); }; try { lauf(JSON.parse(m[1])); } catch { texte.push(m[1]); } return texte; });

const insel = (html) => [...html.matchAll(/<astro-island[^>]*?\sprops="([^"]*)"/gi)]
  .flatMap((m) => { const texte = []; const lauf = (x) => { if (typeof x === 'string') texte.push(x); else if (x && typeof x === 'object') Object.values(x).forEach(lauf); }; try { lauf(JSON.parse(entities(m[1]))); } catch {} return texte; });

// ── Treffer ─────────────────────────────────────────────────────────────────
// Eine Prozentzahl, die innerhalb von 80 Zeichen an einem Gehaltsbezug steht.
const PROZENT = /[+~]?\d{1,3}(?:\s?[–-]\s?\d{1,3})?\s?(?:%|Prozent)/g;
const BEZUG = /tarif|TV\s?GVP|TVöD|Festanstellung|Durchschnitt|mehr verdien|brutto|Gehalt|Vergütung|Bezahlung|Lohn/i;
const KONTEXT = 80;

const treffer = (text) => {
  const out = [];
  for (const m of text.matchAll(PROZENT)) {
    const von = Math.max(0, m.index - KONTEXT), bis = Math.min(text.length, m.index + m[0].length + KONTEXT);
    const umfeld = text.slice(von, bis);
    if (!BEZUG.test(umfeld)) continue;
    if (/^100\s?%$/.test(m[0].trim())) continue; // „100 % diskret“ usw.
    const zahl = m[0].replace(/\s/g, '').replace('Prozent', '%');
    const bezug = /Festanstellung|Durchschnitt/i.test(umfeld) ? 'Festanstellung/Durchschnitt'
      : /tarif|TV\s?GVP|TVöD/i.test(umfeld) ? 'Tarif' : 'ohne Bezugsgröße';
    out.push({ zahl, bezug, kontext: (von > 0 ? '…' : '') + umfeld.trim() + (bis < text.length ? '…' : '') });
  }
  return out;
};

// ── Lauf ────────────────────────────────────────────────────────────────────
const liste = [...urls].sort();
if (liste.length < 10) raus(1, `KONNTE NICHT LAUFEN: nur ${liste.length} URLs gefunden.`);
const seiten = [];
let fehler = 0;
for (let i = 0; i < liste.length; i += 8) {
  await Promise.all(liste.slice(i, i + 8).map(async (pfad) => {
    let r;
    try { r = await holen(BASIS + pfad); } catch (e) { fehler++; seiten.push({ pfad, status: 'fetch-fehler' }); return; }
    const eintrag = { pfad, status: r.status, weiterleitung: new URL(r.finalUrl).pathname !== pfad ? new URL(r.finalUrl).pathname : null, inSitemap: !nurQuelle.includes(pfad), fundstellen: [] };
    if (r.status === 200) {
      const schichten = [
        ['sichtbar', sichtbar(r.text)],
        ['meta', meta(r.text).map(([k, v]) => `[${k}] ${v}`)],
        ['json-ld', jsonld(r.text)],
        ['insel', insel(r.text)],
      ];
      const gesehen = new Set();
      for (const [schicht, texte] of schichten) for (const t of texte) for (const f of treffer(t)) {
        const key = schicht === 'insel' ? f.zahl + '|' + f.kontext.slice(0, 60) : null;
        if (key && gesehen.has(key)) continue; if (key) gesehen.add(key);
        eintrag.fundstellen.push({ schicht, ...f });
      }
      // Insel-Treffer, die auch sichtbar sind, sind keine „nach Klick“-Inhalte
      const sichtbarText = sichtbar(r.text).join(' ');
      eintrag.fundstellen = eintrag.fundstellen.filter((f) => f.schicht !== 'insel' || !sichtbarText.includes(f.kontext.replace(/^…|…$/g, '').slice(0, 40)));
    }
    seiten.push(eintrag);
  }));
}
seiten.sort((a, b) => a.pfad.localeCompare(b.pfad));

const mit = (z) => seiten.filter((s) => (s.fundstellen || []).some((f) => f.zahl.replace('+', '') === z)).map((s) => s.pfad);
const ergebnis = {
  gemessen: new Date().toISOString(),
  basis: BASIS,
  seitenGesamt: seiten.length,
  ausSitemap,
  nurAusQuelle: nurQuelle,
  fetchFehler: fehler,
  seitenMitFundstelle: seiten.filter((s) => s.fundstellen?.length).length,
  seitenMit60: mit('60%'),
  seitenMit38: mit('38%'),
  seiten,
};
mkdirSync(dirname(ZIEL), { recursive: true });
writeFileSync(ZIEL, JSON.stringify(ergebnis, null, 2));
console.log(`\n  ${seiten.length} Seiten (${ausSitemap} Sitemap + ${nurQuelle.length} nur Quelle), ${fehler} Fehler`);
console.log(`  ${ergebnis.seitenMitFundstelle} Seiten mit Fundstelle · 60 %: ${ergebnis.seitenMit60.length} · 38 %: ${ergebnis.seitenMit38.length}`);
console.log(`  → ${relative(ROOT, ZIEL)}\n`);
if (fehler > seiten.length / 10) raus(1, `KONNTE NICHT LAUFEN: ${fehler} Abruffehler.`);
