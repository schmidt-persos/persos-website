// Baut den Leistungsbericht: Messwerte automatisch, Urteil von Hand.
//
//   node docs/bericht/build.mjs
//   → docs/praesentation/leistungsbericht.html  (Druckvorlage)
//   node docs/praesentation/drucken.mjs leistungsbericht.html docs/PERSOS-Leistungsbericht-2026-09.pdf "<fuss>"
//
// Die Vorlage docs/bericht/vorlage.html enthaelt den Text. Jede Zahl, die aus
// einer Messung stammt, steht dort als {{PLATZHALTER}} und kommt aus:
//   research/healthcheck/data/leads-monatlich.json   (scripts/bericht-leads.mjs, HubSpot)
//   research/healthcheck/data/arbeit-git.json        (scripts/bericht-git.mjs)
//   docs/bericht/research/gsc-gruppen.json           (Search-Console-Export 20.09.)
//   research/healthcheck/data/gsc-qualifikationen.json (scripts/bericht-gsc-qualifikationen.mjs)
//   research/healthcheck/data/ga4-danke-herkunft.json (scripts/bericht-ga4.mjs)
//   docs/bericht/eingaben.json                       (Owner-Angaben, null = liegt nicht vor)
// Ein Platzhalter ohne Wert bricht den Bau ab (Exit 2). Eine Luecke im Bericht
// ist besser sichtbar als eine stille.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const lies = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
const leads = lies('research/healthcheck/data/leads-monatlich.json');
const git = lies('research/healthcheck/data/arbeit-git.json');
const gsc = lies('docs/bericht/research/gsc-gruppen.json');
const ein = lies('docs/bericht/eingaben.json');
const tr = lies('research/healthcheck/data/ga4-traffic.json');

const zahl = (n) => (n ?? 0).toLocaleString('de-DE');
const kom = (n, d = 1) => Number(n).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const MONATSNAME = { '2026-04': 'April (ab 23.)', '2026-05': 'Mai', '2026-06': 'Juni', '2026-07': 'Juli', '2026-08': 'August', '2026-09': 'September (bis 27.)' };
const OFFEN = '<span class="offen">liegt noch nicht vor</span>';

const bew = leads.formulare.bewerbung;
const monate = Object.keys(bew.monate).sort();
const summe = (f, pfad) => Object.values(f.monate).reduce((a, m) => a + (pfad(m) ?? 0), 0);

const gesamtBew = bew.echt;
const adsBew = summe(bew, (m) => m.herkunft.ads);
const webBew = summe(bew, (m) => m.herkunft.website);
const fach = summe(bew, (m) => m.gruppen.Fachkraft);
const hilf = summe(bew, (m) => m.gruppen.Hilfskraft);
const anfragen = leads.formulare.anfrage_einrichtung.echt + leads.formulare.quiz_einrichtung.echt;

// ---------- Tabellen ----------
function tabelleMonate() {
  const ads = ein.google_ads_je_monat ?? {};
  let z = '';
  for (const m of monate) {
    const x = bew.monate[m];
    const ohne = x.gesamt - (x.herkunft.ads ?? 0) - (x.herkunft.website ?? 0);
    const adsConv = ads[m]?.conversions;
    const anf = (leads.formulare.anfrage_einrichtung.monate[m]?.gesamt ?? 0) + (leads.formulare.quiz_einrichtung.monate[m]?.gesamt ?? 0);
    const quiz = leads.formulare.quiz_pflegekraft.monate[m]?.gesamt ?? 0;
    z += `<tr><td>${MONATSNAME[m] ?? m}</td><td class="n"><b>${x.gesamt}</b></td><td class="n">${x.herkunft.ads ?? 0}</td><td class="n">${x.herkunft.website ?? 0}</td><td class="n">${ohne}</td><td class="n">${quiz}</td><td class="n">${anf}</td><td class="n">${adsConv ?? '–'}</td></tr>`;
  }
  const ohneSum = gesamtBew - adsBew - webBew;
  const adsSum = Object.values(ein.google_ads_je_monat ?? {}).reduce((a, v) => (v && typeof v === 'object' && v.conversions != null ? a + v.conversions : a), 0);
  z += `<tr class="summe"><td>Summe</td><td class="n"><b>${gesamtBew}</b></td><td class="n">${adsBew}</td><td class="n">${webBew}</td><td class="n">${ohneSum}</td><td class="n">${leads.formulare.quiz_pflegekraft.echt}</td><td class="n">${anfragen}</td><td class="n">${adsSum || '–'}</td></tr>`;
  return z;
}

function tabelleGruppen() {
  let z = '';
  for (const m of monate.filter((m) => m !== '2026-04')) {
    const g = bew.monate[m].gruppen;
    const rest = bew.monate[m].gesamt - (g.Fachkraft ?? 0) - (g.Hilfskraft ?? 0) - (g.Intern ?? 0);
    z += `<tr><td>${MONATSNAME[m]}</td><td class="n">${g.Fachkraft ?? 0}</td><td class="n">${g.Hilfskraft ?? 0}</td><td class="n">${g.Intern ?? 0}</td><td class="n">${rest}</td><td class="n">${pct(g.Fachkraft ?? 0, bew.monate[m].gesamt)} %</td></tr>`;
  }
  return z;
}

function tabelleSeiten() {
  const namen = {
    '/pflegekraefte': 'Pflegekräfte (Hauptseite)', '/zeitarbeit-pflege-berlin': 'Anzeigenseite „Zeitarbeit Pflege“',
    '/pflegeleasing-berlin': 'Anzeigenseite „Pflegeleasing“', '/krankenschwester-berlin': 'Anzeigenseite „Krankenschwester“',
    '/krankenpfleger-berlin': 'Anzeigenseite „Krankenpfleger“', '/jobs/job-als-pflegehelfer-in-ph': 'Stelle Pflegehelfer/in',
    '/jobs/job-als-einzelbetreuer-in-sitzwache': 'Stelle Sitzwache', '/': 'Startseite',
    '/jobs/job-als-examinierte-altenpfleger-in-ap': 'Stelle Altenpfleger/in', '/jobs/job-als-pflegefachassistent-in': 'Stelle Pflegefachassistent/in',
    '(keine Adresse)': 'ohne Absende-Adresse (ältere Formularfassung)',
  };
  const liste = Object.entries(bew.seiten).sort((a, b) => b[1].gesamt - a[1].gesamt).slice(0, 10);
  return liste.map(([p, s]) => {
    const art = (s.herkunft.ads ?? 0) >= s.gesamt / 2 ? 'Anzeige' : 'Website';
    return `<tr><td>${namen[p] ?? p}</td><td>${art}</td><td class="n"><b>${s.gesamt}</b></td><td class="n">${s.gruppen.Fachkraft ?? 0}</td><td class="n">${s.gruppen.Hilfskraft ?? 0}</td><td class="n">${s.gruppen.Intern ?? 0}</td></tr>`;
  }).join('');
}

function tabelleSuchgruppen() {
  const reihen = ['Fachkraft', 'Spezialisierung', 'Hilfskraft', 'Kunden/B2B', 'Marke', 'Sonstiges'];
  const erkl = { Fachkraft: 'Pflegefachkraft, Krankenschwester, GKP, Altenpfleger …', Spezialisierung: 'OP-Schwester, OTA, Intensiv, IMC …', Hilfskraft: 'Sitzwache, Pflegehelfer, Stationsassistenz …', 'Kunden/B2B': 'Pflegeleasing, Personalvermittlung, Zeitarbeitsfirma …', Marke: 'persos, persus …', Sonstiges: 'Rettungsdienst, Sozialassistenz, „jobs berlin“ …' };
  return reihen.map((r) => {
    const g = gsc.gruppen[r];
    return `<tr><td><b>${r === 'Kunden/B2B' ? 'Einrichtungen (Kunden)' : r}</b><br><span class="klein">${erkl[r]}</span></td><td class="n">${zahl(g.impressionen)}</td><td class="n">${zahl(g.klicks)}</td><td class="n">${kom(g.ctr_prozent, 2)} %</td><td class="n">${kom(g.pos_gewichtet, 1)}</td></tr>`;
  }).join('') + `<tr class="summe"><td>Summe (Kontrolle: stimmt mit der Datei überein)</td><td class="n">${zahl(gsc.kontrollsumme.impressionen)}</td><td class="n">${zahl(gsc.kontrollsumme.klicks)}</td><td class="n">${kom(gsc.gesamt_datei.ctr_prozent, 2)} %</td><td class="n">${kom(gsc.gesamt_datei.pos_gewichtet, 1)}</td></tr>`;
}

function tabelleGit() {
  return Object.entries(git.monate).map(([m, v]) => `<tr><td>${MONATSNAME[m] ?? m}</td><td class="n">${v.commits}</td><td class="n">${v.arbeitstage}</td><td class="n">${ein.stunden_owner_je_monat?.[m] ?? '–'}</td></tr>`).join('');
}

// ---------- Google Analytics (scripts/bericht-ga4.mjs) ----------
const ga = lies('research/healthcheck/data/ga4-danke-herkunft.json');
const gaG = (n) => ga.gruppen[n] ?? { aufrufe: 0, personen: 0 };
const OHNE_ANZEIGE = ['Direktaufruf', 'Google-Suche', 'Google-Stellenkasten', 'Andere Suchmaschinen und KI'];
const gaOhne = OHNE_ANZEIGE.reduce((a, n) => a + gaG(n).aufrufe, 0);
function tabelleGa4() {
  const reihe = (name, erkl, g, klasse = '') => `<tr${klasse}><td><b>${name}</b><br><span class="klein">${erkl}</span></td><td class="n">${g.aufrufe}</td><td class="n">${pct(g.aufrufe, ga.gesamt.aufrufe)} %</td><td class="n">${g.personen ?? '–'}</td></tr>`;
  const rest = { aufrufe: gaG('Test (Google Tag Assistant)').aufrufe + gaG('nicht zuordenbar').aufrufe + ga.nicht_im_export.aufrufe, personen: null };
  return [
    reihe('Google Ads', 'bezahlte Anzeigen', gaG('Google Ads')),
    reihe('Direktaufruf', 'Adresse eingegeben, Lesezeichen, Links aus Nachrichten', gaG('Direktaufruf')),
    reihe('Google-Suche', 'normale Suchergebnisse', gaG('Google-Suche')),
    reihe('Google-Stellenkasten', 'Bewerbung aus der Jobsuche von Google', gaG('Google-Stellenkasten')),
    reihe('Andere Suchmaschinen und KI', 'Bing, ChatGPT', gaG('Andere Suchmaschinen und KI')),
    reihe('Nicht zuordenbar / Test', 'ohne Quelle, Testaufrufe, nicht im Export', rest),
    `<tr class="summe"><td>Summe</td><td class="n">${ga.gesamt.aufrufe}</td><td class="n">100 %</td><td class="n">${ga.gesamt.personen}</td></tr>`,
    `<tr><td><b>davon ohne Anzeige</b></td><td class="n"><b>${gaOhne}</b></td><td class="n"><b>${pct(gaOhne, ga.gesamt.aufrufe)} %</b></td><td></td></tr>`,
  ].join('');
}

function tabelleMonate2() {
  return monate.map((m) => {
    const x = bew.monate[m]; const g = x.gruppen;
    const sonst = x.gesamt - (g.Fachkraft ?? 0) - (g.Hilfskraft ?? 0);
    const anf = (leads.formulare.anfrage_einrichtung.monate[m]?.gesamt ?? 0) + (leads.formulare.quiz_einrichtung.monate[m]?.gesamt ?? 0);
    const ohneGruppe = m === '2026-04';
    return `<tr><td>${MONATSNAME[m]}</td><td class="n"><b>${x.gesamt}</b></td><td class="n">${ohneGruppe ? '–' : g.Fachkraft ?? 0}</td><td class="n">${ohneGruppe ? '–' : g.Hilfskraft ?? 0}</td><td class="n">${ohneGruppe ? '–' : sonst}</td><td class="n">${ohneGruppe ? '–' : pct(g.Fachkraft ?? 0, x.gesamt) + ' %'}</td><td class="n">${anf}</td></tr>`;
  }).join('') + `<tr class="summe"><td>Summe</td><td class="n">${gesamtBew}</td><td class="n">${fach}</td><td class="n">${hilf}</td><td class="n">${gesamtBew - fach - hilf}</td><td class="n">${pct(fach, gesamtBew)} %</td><td class="n">${anfragen}</td></tr>`;
}

const ADS_PFADE = ['/zeitarbeit-pflege-berlin', '/pflegeleasing-berlin', '/krankenschwester-berlin', '/krankenpfleger-berlin', '/pflege-jobs-berlin'];
const adsSumme = (k) => ADS_PFADE.reduce((a, p) => a + (bew.seiten[p]?.gruppen[k] ?? 0), 0);

function tabelleSeiten2() {
  const namen = { '/pflegekraefte': 'Pflegekräfte (Hauptseite)', '/zeitarbeit-pflege-berlin': 'Anzeigenseite Zeitarbeit Pflege', '/pflegeleasing-berlin': 'Anzeigenseite Pflegeleasing', '/krankenschwester-berlin': 'Anzeigenseite Krankenschwester', '/krankenpfleger-berlin': 'Anzeigenseite Krankenpfleger', '/jobs/job-als-pflegehelfer-in-ph': 'Stelle Pflegehelfer/in', '/jobs/job-als-einzelbetreuer-in-sitzwache': 'Stelle Sitzwache', '/': 'Startseite' };
  return Object.entries(bew.seiten).filter(([p]) => namen[p]).sort((a, b) => b[1].gesamt - a[1].gesamt).slice(0, 7)
    .map(([p, s]) => `<tr><td>${namen[p]}</td><td>${ADS_PFADE.includes(p) ? 'Anzeige' : 'Website'}</td><td class="n"><b>${s.gesamt}</b></td><td class="n">${s.gruppen.Fachkraft ?? 0}</td><td class="n">${s.gruppen.Hilfskraft ?? 0}</td></tr>`).join('');
}

function tabelleSuchgruppen2() {
  const reihen = [['Fachkraft', 'Pflegefachkraft, Krankenschwester, GKP, Altenpflege'], ['Spezialisierung', 'OP-Schwester, OTA, Intensiv, IMC'], ['Hilfskraft', 'Sitzwache, Pflegehelfer'], ['Kunden/B2B', 'Pflegeleasing, Personalvermittlung, Zeitarbeitsfirma'], ['Marke', 'persos, persus']];
  return reihen.map(([r, e]) => { const g = gsc.gruppen[r]; return `<tr><td><b>${r === 'Kunden/B2B' ? 'Einrichtungen' : r}</b> <span class="klein">${e}</span></td><td class="n">${zahl(g.impressionen)}</td><td class="n">${g.klicks}</td><td class="n">${kom(g.pos_gewichtet, 1)}</td></tr>`; }).join('');
}

// ---------- Fachkraefte je Qualifikation (seit 27.09.2026) ----------
const gscQ = lies('research/healthcheck/data/gsc-qualifikationen.json').qualifikationen;
const qSumme = (n) => monate.reduce((a, m) => a + (bew.monate[m].qualifikationen?.[n] ?? 0), 0);
const Q = { pfk: qSumme('Pflegefachkraft'), ap: qSumme('Altenpflege'), fp: qSumme('Fachpflege'), ota: qSumme('OTA/ATA') };
if (Q.pfk + Q.ap + Q.fp + Q.ota !== fach) { console.error(`❌ Qualifikationen ${Q.pfk + Q.ap + Q.fp + Q.ota} ≠ Fachkraefte ${fach}`); process.exit(2); }
// Sitzwache und Stationsassistenz sind im Formular mit "Funktionsfachkraft (ATA / OTA)" vorbelegt.
const otaVorbelegt = ['/jobs/job-als-einzelbetreuer-in-sitzwache', '/jobs/job-als-stationsassistent-in-stat']
  .reduce((a, p) => a + (bew.seiten[p]?.qualifikationen?.['OTA/ATA'] ?? 0), 0);
function tabelleQualiBew() {
  const r = (name, n, fuss = '') => `<tr><td>${name}${fuss}</td><td class="n"><b>${n}</b></td><td class="n">${pct(n, fach)} %</td></tr>`;
  return r('Pflegefachkraft, Gesundheits- und Krankenpflege', Q.pfk) + r('Altenpflege', Q.ap)
    + r('OP-Pflege, OTA, ATA', Q.ota, ` <span class="klein">(davon ${otaVorbelegt} von Sitzwache und Stationsassistenz, dort vorausgewählt)</span>`)
    + r('Fachpflege: Intensiv, Anästhesie, Psychiatrie u. a.', Q.fp)
    + `<tr class="summe"><td>Fachkräfte zusammen</td><td class="n">${fach}</td><td class="n">100 %</td></tr>`;
}
const EIGENE_SEITE = {
  'Pflegefachkraft, Krankenpflege': 'fertig, wartet auf deine Freigabe',
  'Altenpflege': 'nein, nur eine Stellenanzeige',
  'Kinderkrankenpflege': 'nein, nur eine Stellenanzeige',
  'Intensiv, IMC, Anästhesie': 'nein, nur Stellenanzeigen',
  'OP-Pflege, OTA, ATA': 'nein, nur Stellenanzeigen',
  'Weitere Fachgebiete': 'nein, nur Stellenanzeigen',
};
function tabelleQualiSuche() {
  return Object.keys(EIGENE_SEITE).map((n) => { const g = gscQ[n]; return `<tr><td><b>${n}</b></td><td class="n">${zahl(g.impressionen)}</td><td class="n">${kom(g.pos_gewichtet, 0)}</td><td class="n">${g.klicks}</td><td>${EIGENE_SEITE[n]}</td></tr>`; }).join('');
}
// Stellenanzeigen je Zielgruppe: Welche Seite zieht wen an?
const FK_STELLE = /gkp|gkkp|altenpfleger|ota|imc|intensiv|fgkp|anaesthesie/;
const HK_STELLE = /pflegehelfer|sitzwache|aph-kph|pflegefachassistent|stationsassistent/;
const seitenSumme = (test) => Object.entries(bew.seiten).filter(([p]) => test(p))
  .reduce((a, [, s]) => ({ g: a.g + s.gesamt, f: a.f + (s.gruppen.Fachkraft ?? 0), h: a.h + (s.gruppen.Hilfskraft ?? 0) }), { g: 0, f: 0, h: 0 });
const jobFk = seitenSumme((p) => p.startsWith('/jobs/') && FK_STELLE.test(p));
const jobHk = seitenSumme((p) => p.startsWith('/jobs/') && HK_STELLE.test(p));
const adsSeiten = seitenSumme((p) => ADS_PFADE.includes(p));
const haupt = seitenSumme((p) => p === '/pflegekraefte');
// Welche Seite wen anzieht: Aufrufe aus GA4 (alle 99 Seiten), Bewerbungen aus HubSpot,
// beide ueber DIESELBE Seitenliste (ga4-traffic.json seiten_gruppen).
function woWer(gruppe) {
  const x = tr.seiten_gruppen[gruppe];
  const hs = x.seiten.reduce((a, p) => { const s = bew.seiten[p]; return s ? { g: a.g + s.gesamt, f: a.f + (s.gruppen.Fachkraft ?? 0) } : a; }, { g: 0, f: 0 });
  return { aufrufe: x.aufrufe, sek: x.sek_je_besucher, g: hs.g, f: hs.f, seiten: x.seiten.length };
}
const woFk = woWer('Stellen für Fachkräfte'), woHk = woWer('Stellen für Hilfskräfte'), woAds = woWer('Anzeigenseiten');
function tabelleWoWer() {
  const r = (name, erkl, x) => `<tr><td><b>${name}</b><br><span class="klein">${erkl}</span></td><td class="n">${zahl(x.aufrufe)}</td><td class="n">${x.sek} Sek.</td><td class="n">${x.g}</td><td class="n">${x.f}</td><td class="n"><b>${kom((x.g / x.aufrufe) * 100, 0)}</b></td></tr>`;
  return r('Stellen für Fachkräfte', `${woFk.seiten} Stellen: Altenpflege, Krankenpflege, Intensiv, OP u. a.`, woFk)
    + r('Stellen für Hilfskräfte', `${woHk.seiten} Stellen: Pflegehelfer, Sitzwache, Pflegefachassistenz u. a.`, woHk)
    + r('Anzeigenseiten', 'Ziel der Google-Anzeigen für Fachkräfte', woAds);
}
function tabelleGa4Kurz() {
  const g = (n) => gaG(n).aufrufe;
  const rest = ga.gesamt.aufrufe - g('Google Ads') - g('Google-Suche') - g('Google-Stellenkasten') - g('Direktaufruf') - g('Andere Suchmaschinen und KI');
  const r = (name, erkl, n, b = false) => `<tr><td><b>${name}</b><br><span class="klein">${erkl}</span></td><td class="n">${b ? '<b>' + n + '</b>' : n}</td><td class="n">${pct(n, ga.gesamt.aufrufe)} %</td></tr>`;
  return r('Bezahlte Google-Anzeigen', 'Google Ads', g('Google Ads'))
    + r('Direkt aufgerufen', 'Adresse eingegeben, Lesezeichen, Link aus einer Nachricht', g('Direktaufruf'))
    + r('Google-Suche und Google-Jobs', 'unbezahlte Suchergebnisse und die Jobsuche von Google', g('Google-Suche') + g('Google-Stellenkasten'))
    + r('Andere Suchmaschinen und ChatGPT', 'Bing, ChatGPT', g('Andere Suchmaschinen und KI'))
    + r('Nicht zuzuordnen', 'ohne erkennbare Herkunft, Testaufrufe', rest)
    + `<tr class="summe"><td>Zusammen</td><td class="n">${ga.gesamt.aufrufe}</td><td class="n">100 %</td></tr>`;
}
function tabelleMonate3() {
  return monate.filter((m) => m !== '2026-04').map((m) => {
    const x = bew.monate[m]; const g = x.gruppen;
    return `<tr><td>${MONATSNAME[m]}</td><td class="n">${x.gesamt}</td><td class="n"><b>${g.Fachkraft ?? 0}</b></td><td class="n">${g.Hilfskraft ?? 0}</td><td class="n">${x.gesamt - (g.Fachkraft ?? 0) - (g.Hilfskraft ?? 0)}</td><td class="n"><b>${pct(g.Fachkraft ?? 0, x.gesamt)} %</b></td></tr>`;
  }).join('');
}
const tage = Math.round((new Date('2026-09-27') - new Date('2026-04-01')) / 864e5) + 1;

// ---------- Besucher gesamt (scripts/bericht-ga4-traffic.mjs, GA4-Exporte 27.09.) ----------
const kanalBesuche = (...namen) => tr.kanaele.filter((k) => namen.includes(k.kanal)).reduce((a, k) => a + k.besuche, 0);
function tabelleBesuchKanal() {
  // Bewerbungen = Aufrufe der Bestaetigungsseite nach Herkunft (ga4-danke-herkunft.json).
  const reihen = [
    ['Bezahlte Google-Anzeigen', 'Google Ads', kanalBesuche('Paid Search'), gaG('Google Ads').aufrufe],
    ['Direkt aufgerufen', 'Adresse, Lesezeichen, WhatsApp, E-Mail', kanalBesuche('Direct'), gaG('Direktaufruf').aufrufe],
    ['Google-Suche und Google-Jobs', 'unbezahlte Suchergebnisse, auch Bing', kanalBesuche('Organic Search'), gaG('Google-Suche').aufrufe + gaG('Google-Stellenkasten').aufrufe],
  ];
  const rest = tr.gesamt.besuche - reihen.reduce((a, r) => a + r[2], 0);
  const restBew = ga.gesamt.aufrufe - reihen.reduce((a, r) => a + r[3], 0);
  const r = ([name, erkl, b, bew], quote = true) => `<tr><td><b>${name}</b><br><span class="klein">${erkl}</span></td><td class="n">${zahl(b)}</td><td class="n">${pct(b, tr.gesamt.besuche)} %</td><td class="n">${bew}</td><td class="n">${quote ? '<b>' + Math.round((bew / b) * 100) + '</b>' : '–'}</td></tr>`;
  return reihen.map((x) => r(x)).join('')
    + r(['Übrige', 'andere Seiten, ChatGPT, soziale Netzwerke, unklar', rest, restBew], false)
    + `<tr class="summe"><td>Zusammen</td><td class="n">${zahl(tr.gesamt.besuche)}</td><td class="n">100 %</td><td class="n">${ga.gesamt.aufrufe}</td><td class="n">${Math.round((ga.gesamt.aufrufe / tr.gesamt.besuche) * 100)}</td></tr>`;
}
const SEITENNAME = { '/': 'Startseite', '/pflegekraefte': 'Pflegekräfte (Hauptseite für Bewerber)', '/zeitarbeit-pflege-berlin': 'Anzeigenseite Zeitarbeit Pflege', '/pflegeleasing-berlin': 'Anzeigenseite Pflegeleasing', '/krankenschwester-berlin': 'Anzeigenseite Krankenschwester', '/krankenpfleger-berlin': 'Anzeigenseite Krankenpfleger', '/ueber-uns': 'Über uns', '/jobs/fachkraefte-und-hilfskraefte': 'Alte Adresse der früheren Website <span class="klein">(führte bis 27.09. auf keine Seite, seitdem umgeleitet)</span>' };
function tabelleEinstieg() {
  const echt = tr.einstiegsseiten.top.filter((e) => SEITENNAME[e.seite]);
  // Die vier haeufigsten, dazu die alte Adresse (Befund der Weiterleitungs-Reparatur).
  return [...echt.slice(0, 4), ...echt.slice(4).filter((e) => e.seite === '/jobs/fachkraefte-und-hilfskraefte')]
    .map((e) => `<tr><td>${SEITENNAME[e.seite]}</td><td class="n">${zahl(e.besuche)}</td><td class="n">${pct(e.besuche, tr.gesamt.besuche)} %</td></tr>`).join('');
}

// ---------- Search-Console-Export (Rohdateien, research/healthcheck/data/gsc-export-2026-09-20) ----------
function csv(datei) {
  const text = readFileSync(join(ROOT, 'research/healthcheck/data/gsc-export-2026-09-20', datei), 'utf8');
  const zeilen = []; let feld = '', zeile = [], inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) { if (c === '"' && text[i + 1] === '"') { feld += '"'; i++; } else if (c === '"') inQ = false; else feld += c; }
    else if (c === '"') inQ = true;
    else if (c === ',') { zeile.push(feld); feld = ''; }
    else if (c === '\n') { zeile.push(feld); zeilen.push(zeile); zeile = []; feld = ''; }
    else if (c !== '\r') feld += c;
  }
  if (feld || zeile.length) { zeile.push(feld); zeilen.push(zeile); }
  return zeilen.slice(1);
}
const gscSeiten = csv('Seiten.csv');
const sitzwacheGsc = gscSeiten.filter((z) => /sitzwache/.test(z[0]))
  .reduce((a, z) => ({ klicks: a.klicks + Number(z[1]), impr: a.impr + Number(z[2]), pos: Number(z[4]) }), { klicks: 0, impr: 0, pos: 0 });
const sitzwacheHs = Object.entries(bew.seiten).filter(([p]) => /sitzwache/.test(p))
  .reduce((a, [, s]) => ({ gesamt: a.gesamt + s.gesamt, ads: a.ads + (s.herkunft.ads ?? 0) }), { gesamt: 0, ads: 0 });
const stellenkasten = csv('Darstellung in der Suche.csv').find((z) => z[0] === 'Stellenangebot');
const gscKlicksGesamt = csv('Diagramm.csv').reduce((a, z) => a + (Number(z[1]) || 0), 0);

// ---------- Leistungsnachweis (Owner-Angabe) ----------
const bisher = ein.leistung_bisher ?? [];
const stundenBisher = bisher.reduce((a, z) => a + (z.stunden ?? 0), 0);
function tabelleNachweis() {
  return bisher.map((z) => `<tr><td>${z.zeitraum}</td><td>${z.leistung}</td></tr>`).join('');
}
const cpa = ein.ads_kosten_je_conversion_eur;

const stundenSumme =Object.values(ein.stunden_owner_je_monat ?? {}).reduce((a, v) => (typeof v === 'number' ? a + v : a), 0);

const WERTE = {
  STAND: '27.09.2026',
  BEWERBUNGEN: zahl(gesamtBew),
  BEW_ADS: zahl(adsBew),
  BEW_WEB: zahl(webBew),
  BEW_WEB_PCT: pct(webBew, gesamtBew),
  BEW_ADS_PCT: pct(adsBew, gesamtBew),
  FACH: zahl(fach), HILF: zahl(hilf),
  FACH_PCT: pct(fach, gesamtBew), HILF_PCT: pct(hilf, gesamtBew),
  ANFRAGEN: zahl(anfragen),
  QUIZ_PK: zahl(leads.formulare.quiz_pflegekraft.echt),
  QUIZ_EI: zahl(leads.formulare.quiz_einrichtung.echt),
  TESTS: zahl(Object.values(leads.formulare).reduce((a, f) => a + f.tests, 0)),
  ROH: zahl(Object.values(leads.formulare).reduce((a, f) => a + f.roh, 0)),
  AUG: bew.monate['2026-08'].gesamt, SEP: bew.monate['2026-09'].gesamt,
  AUG_WEB: bew.monate['2026-08'].herkunft.website ?? 0, SEP_WEB: bew.monate['2026-09'].herkunft.website ?? 0,
  JUN: bew.monate['2026-06'].gesamt,
  COMMITS: zahl(git.commits), ARBEITSTAGE: git.arbeitstage, GIT_VON: git.erster_tag.split('-').reverse().join('.'),
  STUNDEN_OWNER: stundenSumme ? zahl(stundenSumme) + ' Stunden' : OFFEN,
  STUNDENSATZ: ein.stundensatz_eur ? zahl(ein.stundensatz_eur) + ' €' : OFFEN,
  TOKENKOSTEN: ein.tokenkosten_eur_je_monat ? zahl(ein.tokenkosten_eur_je_monat) + ' € im Monat' : OFFEN,
  ADS_STATUS: Object.values(ein.google_ads_je_monat ?? {}).some((v) => v?.conversions != null) ? 'eingetragen' : OFFEN,
  ABSENDER: ein.absender ?? '',
  // Rollenwoerter wie "Auftragnehmer" verwirren je nach Blickwinkel; hier steht der Name.
  ABSENDER_KURZ: ein.absender ?? 'den Ersteller dieses Berichts',
  EMPFAENGER: ein.empfaenger ?? 'Persos Personal Services GmbH',
  GSC_B2B_IMPR: zahl(gsc.gruppen['Kunden/B2B'].impressionen), GSC_B2B_KLICKS: gsc.gruppen['Kunden/B2B'].klicks,
  GSC_B2B_POS: kom(gsc.gruppen['Kunden/B2B'].pos_gewichtet, 1),
  GSC_FK_IMPR: zahl(gsc.gruppen.Fachkraft.impressionen + gsc.gruppen.Spezialisierung.impressionen),
  GSC_FK_KLICKS: gsc.gruppen.Fachkraft.klicks + gsc.gruppen.Spezialisierung.klicks,
  GSC_HK_IMPR: zahl(gsc.gruppen.Hilfskraft.impressionen), GSC_HK_KLICKS: gsc.gruppen.Hilfskraft.klicks,
  GSC_HK_CTR: kom(gsc.gruppen.Hilfskraft.ctr_prozent, 1),
  T_MONATE: tabelleMonate(), T_GRUPPEN: tabelleGruppen(), T_SEITEN: tabelleSeiten(),
  T_SUCHGRUPPEN: tabelleSuchgruppen(), T_GIT: tabelleGit(),
  GA_GESAMT: zahl(ga.gesamt.aufrufe), GA_OHNE: zahl(gaOhne),
  GA_OHNE_PCT: pct(gaOhne, ga.gesamt.aufrufe), GA_ADS_PCT: pct(gaG('Google Ads').aufrufe, ga.gesamt.aufrufe),
  HS_ECHT_GESAMT: zahl(Object.values(leads.formulare).reduce((a, f) => a + f.echt, 0)),
  ADS_HILF: adsSumme('Hilfskraft'), ADS_FACH: adsSumme('Fachkraft'),
  QUIZ_GESAMT: leads.formulare.quiz_pflegekraft.echt + leads.formulare.quiz_einrichtung.echt,
  VON_ZEILE: ein.absender ? ` · Von: ${ein.absender}` : '',
  SITZ_KLICKS: sitzwacheGsc.klicks, SITZ_POS: kom(sitzwacheGsc.pos, 1), SITZ_BEW: sitzwacheHs.gesamt, SITZ_ADS: sitzwacheHs.ads,
  SITZ_ADS_TEXT: sitzwacheHs.ads === 0 ? 'keine davon' : `${sitzwacheHs.ads} davon`,
  STK_KLICKS: Number(stellenkasten[1]), GSC_KLICKS: zahl(gscKlicksGesamt), GA_STK: gaG('Google-Stellenkasten').aufrufe,
  GA_ADS: gaG('Google Ads').aufrufe,
  WERT_OHNE_ANZEIGE: cpa ? `${zahl(Math.round(gaOhne * cpa))} €` : OFFEN,
  CPA: cpa ? `${zahl(cpa)} €` : OFFEN,
  STUNDEN_BISHER: stundenBisher, T_NACHWEIS: tabelleNachweis(),
  T_QUALI_BEW: tabelleQualiBew(), T_QUALI_SUCHE: tabelleQualiSuche(), T_WO_WER: tabelleWoWer(),
  T_GA4_KURZ: tabelleGa4Kurz(), T_MONATE3: tabelleMonate3(),
  PRO_TAG: kom(ga.gesamt.aufrufe / tage, 0), TAGE: tage,
  Q_AP: Q.ap, Q_PFK: Q.pfk,
  AP_POS: kom(gscQ.Altenpflege.pos_gewichtet, 0), GKKP_POS: kom(gscQ.Kinderkrankenpflege.pos_gewichtet, 0),
  GKKP_IMPR: zahl(gscQ.Kinderkrankenpflege.impressionen), OP_IMPR: zahl(gscQ['OP-Pflege, OTA, ATA'].impressionen),
  OP_POS: kom(gscQ['OP-Pflege, OTA, ATA'].pos_gewichtet, 0),
  JOB_FK_G: woFk.g, JOB_FK_F: woFk.f, FK_AUFRUFE: zahl(woFk.aufrufe), HK_AUFRUFE: zahl(woHk.aufrufe),
  FK_JE100: kom((woFk.g / woFk.aufrufe) * 100, 0), HK_JE100: kom((woHk.g / woHk.aufrufe) * 100, 0), FK_SEK: woFk.sek, HK_SEK: woHk.sek,
  HANDY: (tr.geraete.handy_gerundet ? 'rund ' : '') + zahl(tr.geraete.handy), COMPUTER: zahl(tr.geraete.computer), TABLET: tr.geraete.tablet,
  ADS_G: adsSeiten.g, ADS_FACH_PCT: pct(adsSeiten.f, adsSeiten.g),
  LEASING_IMPR: zahl(gsc.seitenplan_cluster.S_leasing.i), LEASING_POS: kom(gsc.seitenplan_cluster.S_leasing.pos, 0),
  T_BESUCH_KANAL: tabelleBesuchKanal(), T_EINSTIEG: tabelleEinstieg(),
  BESUCHER: zahl(tr.gesamt.besucher), BESUCHE: zahl(tr.gesamt.besuche), SEITENAUFRUFE: zahl(tr.gesamt.seitenaufrufe),
  NEUE: zahl(tr.gesamt.neue_besucher), WIEDERKEHR: zahl(tr.gesamt.wiederkehrende), DAUER: tr.gesamt.dauer_je_besuch.replace('m ', ' Min. ').replace(/s$/, ' Sek.'),
  AKTIV_PCT: Math.round(tr.gesamt.aktiv_quote_prozent), EINSTIEG_GESAMT: tr.einstiegsseiten.gesamt_zeilen,
  BEW_JE_100: Math.round((ga.gesamt.aufrufe / tr.gesamt.besuche) * 100), GA_PERSONEN: zahl(ga.gesamt.personen),
  BESUCHER_PCT_BEW: pct(ga.gesamt.personen, tr.gesamt.besucher),
  P_MAIL: leads.personen.einsendungen_mit_email, P_GESCHW: leads.personen.einsendungen_geschwaerzt,
  P_PERSONEN: leads.personen.verschiedene_emails, P_EINMAL: leads.personen.personen_einmal,
  P_MEHRFACH: leads.personen.personen_mehrfach, P_MEHRFACH_EINS: leads.personen.einsendungen_von_mehrfach,
  P_MEHRERE_SEITEN: leads.personen.mehrfach_ueber_mehrere_seiten, P_MAX: leads.personen.hoechste_anzahl,
  T_GA4: tabelleGa4(), T_MONATE2: tabelleMonate2(), T_SEITEN2: tabelleSeiten2(), T_SUCHGRUPPEN2: tabelleSuchgruppen2(),
};

let html = readFileSync(join(ROOT, 'docs/bericht/vorlage.html'), 'utf8');
const fehlend = new Set();
html = html.replace(/\{\{([A-Z0-9_]+)\}\}/g, (_, k) => {
  if (!(k in WERTE)) { fehlend.add(k); return `{{${k}}}`; }
  return String(WERTE[k]);
});
if (fehlend.size) { console.error('❌ Platzhalter ohne Wert: ' + [...fehlend].join(', ')); process.exit(2); }
writeFileSync(join(ROOT, 'docs/praesentation/leistungsbericht.html'), html);
console.log(`✅ docs/praesentation/leistungsbericht.html (${gesamtBew} Bewerbungen, ${anfragen} Anfragen, ${git.commits} Commits)`);

// ---------- Anlage „Aufwand und Zeitplan“ (docs/bericht/aufwand.json) ----------
// Stunden stehen bewusst NUR in dieser Anlage, nicht im Bericht (Owner-Vorgabe 27.09.).
const auf = lies('docs/bericht/aufwand.json');
const spanne = ([a, b]) => (a === b ? `${a}` : `${a}–${b}`);
function tabelleAufwand() {
  const kopf = `<tr><th>Tätigkeit</th>${auf.monate.map((m) => `<th class="n">${m.name}<br><span class="klein">${m.inhalt}</span></th>`).join('')}</tr>`;
  const zeilen = auf.taetigkeiten.map((t) => `<tr><td>${t.name}</td>${auf.monate.map((m) => `<td class="n">${spanne(t.stunden[m.key])} h</td>`).join('')}</tr>`).join('');
  const summen = auf.monate.map((m) => auf.taetigkeiten.reduce(([a, b], t) => [a + t.stunden[m.key][0], b + t.stunden[m.key][1]], [0, 0]));
  const summe = `<tr class="summe"><td>Summe je Monat</td>${summen.map((s) => `<td class="n">${spanne(s)} h</td>`).join('')}</tr>`;
  auf.monate.forEach((m, i) => console.log(`   ${m.name.padEnd(11)} ${spanne(summen[i])} h`));
  return kopf + zeilen + summe;
}
// Bisherige Leistungen und Kosten, getrennt: Bauphase (pauschal vereinbart) und danach.
// Owner-Angabe 27.09.2026, eingaben.json bauphase_pauschale / phase.
const euro = (n) => `${n.toLocaleString('de-DE')} €`;
const kostenPosten = (ein.kosten_bisher ?? []).map((k) => ({ ...k, summe: k.betrag ?? k.je_monat * k.monate }));
const kostenText = (k) => `${k.posten}${k.je_monat ? ` <span class="klein">(${k.monate} × ${euro(k.je_monat)})</span>` : ''}`;
const bauStunden = bisher.filter((z) => z.phase === 'bau');
const danachStunden = bisher.filter((z) => z.phase === 'danach');
const pauschale = ein.bauphase_pauschale;
if (!pauschale?.betrag_eur || !bauStunden.length) { console.error('❌ Bauphase: Pauschale oder Stunden fehlen in eingaben.json'); process.exit(2); }
function tabelleBau() {
  return bauStunden.map((z) => `<tr><td>${z.leistung}</td><td class="n">${z.stunden} h</td></tr>`).join('')
    + kostenPosten.filter((k) => k.phase === 'bau').map((k) => `<tr><td>${kostenText(k)}</td><td class="n">${euro(k.summe)}</td></tr>`).join('');
}
function tabelleDanachStunden() {
  const summe = danachStunden.reduce((a, z) => a + z.stunden, 0);
  return danachStunden.map((z) => `<tr><td>${z.zeitraum}</td><td>${z.leistung}</td><td class="n">${z.stunden} h</td></tr>`).join('')
    + `<tr class="summe"><td colspan="2">Summe seit der Veröffentlichung</td><td class="n">${summe} h</td></tr>`;
}
function tabelleDanachKosten() {
  const posten = kostenPosten.filter((k) => k.phase === 'danach');
  return posten.map((k) => `<tr><td>${k.zeitraum}</td><td>${kostenText(k)}${k.hinweis ? `<br><span class="klein">${k.hinweis}</span>` : ''}</td><td class="n">${euro(k.summe)}${k.berechnet === false ? '<br><span class="klein">nicht berechnet</span>' : ''}</td></tr>`).join('');
}
console.log(`   Bauphase: Pauschale ${euro(pauschale.betrag_eur)} (${pauschale.verrechnung}), danach ${danachStunden.reduce((a, z) => a + z.stunden, 0)} h`);
const AUFWERTE = {
  T_BAU: tabelleBau(), T_DANACH_STUNDEN: tabelleDanachStunden(), T_DANACH_KOSTEN: tabelleDanachKosten(),
  PAUSCHALE: euro(pauschale.betrag_eur), PAUSCHALE_VERRECHNUNG: pauschale.verrechnung,
  AUFWAND_STAND: auf.stand,
  T_AUFWAND: tabelleAufwand(),
  T_TAETIGKEITEN: auf.taetigkeiten.map((t) => `<tr><td><b>${t.name}</b></td><td>${t.erklaerung}</td></tr>`).join(''),
  COMMITS: WERTE.COMMITS, ARBEITSTAGE: WERTE.ARBEITSTAGE, GIT_VON: WERTE.GIT_VON,
};
let anlage = readFileSync(join(ROOT, 'docs/bericht/aufwand-vorlage.html'), 'utf8');
const fehlendA = new Set();
anlage = anlage.replace(/\{\{([A-Z0-9_]+)\}\}/g, (_, k) => (k in AUFWERTE ? String(AUFWERTE[k]) : (fehlendA.add(k), `{{${k}}}`)));
if (fehlendA.size) { console.error('❌ Anlage, Platzhalter ohne Wert: ' + [...fehlendA].join(', ')); process.exit(2); }
// Zwei Fassungen aus EINER Vorlage: BEN (Geschaeftsfuehrer, mit Abrechnung) und TEAM
// (Gruppenchat: nur Arbeitszeit seit der Veroeffentlichung, ohne Gesamtbetrag/Restschulden/Werkzeugkosten).
const fassung = (html, weg, bleibt) => html
  .replace(new RegExp(`<!--${weg}-->[\\s\\S]*?<!--/${weg}-->`, 'g'), '')
  .replace(new RegExp(`<!--/?${bleibt}-->`, 'g'), '');
const ben = fassung(anlage, 'TEAM', 'BEN');
const team = fassung(anlage, 'BEN', 'TEAM');
if (/Restschulden|Gesamtbetrag|Werkzeugkosten|Lovable/.test(team)) { console.error('❌ Team-Fassung enthaelt Abrechnung'); process.exit(2); }
writeFileSync(join(ROOT, 'docs/praesentation/aufwand.html'), ben);
writeFileSync(join(ROOT, 'docs/praesentation/aufwand-team.html'), team);
console.log('✅ docs/praesentation/aufwand.html + aufwand-team.html');

