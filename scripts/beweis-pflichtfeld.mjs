#!/usr/bin/env node
/**
 * Beweis: Was macht HubSpot mit dem PFLICHTFELD `berufsgruppe` (Form C)?
 *
 * Anlass: /recruiting/rettungssanitaeter sendet `berufsgruppe: ""`, weil
 * BERUF_SLUG_ZU_BERUFSGRUPPE in src/lib/berufsgruppen.ts nur zwei der drei
 * Recruiting-Slugs kennt. Aus der HubSpot-API ausgelesen ist dieses Feld
 * `required: true` (radio, 8 Optionen).
 *
 * Die Frage, die kein Codelesen beantwortet: Weist HubSpot das ab (HTTP 400,
 * dann greift meldeSendefehler() und es gibt weder Bewerbung noch Conversion)
 * oder nimmt es das leere Pflichtfeld mit 200 an?
 *
 * DREI Sendungen, weil die dritte die Regressionsfrage mit beantwortet:
 *   A "leer"    berufsgruppe: ""                          <- der HEUTIGE Stand
 *   B "slug"    berufsgruppe: "rettungssanitaeter"        <- Stand VOR dem letzten Fluss
 *   C "gueltig" berufsgruppe: "Pflegehilfskraft mit Basiskurs"  <- die geplante Reparatur
 *
 * Alle drei tragen ALLE uebrigen Pflichtfelder vollstaendig und realistisch
 * ausgefuellt (Owner-Vorgabe). Variiert wird ausschliesslich das eine Feld,
 * ueber das der Beweis gefuehrt wird — sonst waere es kein Vergleich.
 *
 * ACHTUNG: Das erzeugt ECHTE Kontakte in HubSpot. Alle tragen den Vornamen
 * ZZTEST und stehen damit auf der Loeschliste des Owners. Laeuft nur mit
 * --ja-wirklich-senden, damit niemand es versehentlich anstoesst.
 *
 * FALLE: `fetch()` wirft bei HTTP 400 NICHT. Deshalb wird hier ueberall
 * res.status ausgewertet und nie ein leeres catch benutzt.
 *
 * FALLE: HubSpot filtert Sendungen von unbekannten Domains als Spam. Der
 * context.pageUri muss deshalb die echte Live-URL sein, nicht localhost.
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const PORTAL = "26928242";
const FORM_C = "d071da07-8431-47a8-a70a-176478604cd4";
const URL = `https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL}/${FORM_C}`;
const SEITE = "https://www.persos-personal.de/recruiting/rettungssanitaeter";
const JSON_OUT = "research/healthcheck/data/pflichtfeld-beweis.json";

if (!process.argv.includes("--ja-wirklich-senden")) {
  console.error("Dieses Skript erzeugt ECHTE HubSpot-Kontakte.");
  console.error("Bewusst starten mit:  node scripts/beweis-pflichtfeld.mjs --ja-wirklich-senden");
  process.exit(1);
}

const FAELLE = [
  {
    id: "leer",
    beschreibung: "berufsgruppe leer — der heutige Stand von /recruiting/rettungssanitaeter",
    berufsgruppe: "",
    erwartung: "400, wenn HubSpot das Pflichtfeld erzwingt",
  },
  {
    id: "slug",
    beschreibung: "berufsgruppe = roher Slug — der Stand vor dem letzten Fluss",
    berufsgruppe: "rettungssanitaeter",
    erwartung: "unbekannt: 200 mit stillem Verwurf ODER 400 wegen ungueltiger Option",
  },
  {
    id: "gueltig",
    beschreibung: "berufsgruppe = gueltiger Auswahlwert — die geplante Reparatur",
    berufsgruppe: "Pflegehilfskraft mit Basiskurs",
    erwartung: "200",
  },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const ergebnisse = [];
let fehlerBeimMessen = 0;

for (const f of FAELLE) {
  const koerper = {
    fields: [
      { name: "firstname", value: "ZZTEST" },
      { name: "lastname", value: `Pflichtfeld-${f.id}` },
      { name: "phone", value: "+4930123456789" },
      { name: "email", value: `zztest.pflichtfeld-${f.id}@funnelpruefung-persos.de` },
      { name: "berufsgruppe", value: f.berufsgruppe },
      {
        name: "message",
        value:
          `Berufsgruppe: ${f.berufsgruppe || "KEINE ANGABE"} | ` +
          `Von der Recruiting-Seite: rettungssanitaeter | ` +
          `TESTSENDUNG des Pruefstands — bitte loeschen (Fall: ${f.id})`,
      },
    ],
    context: { pageUri: SEITE, pageName: SEITE },
  };

  let status = null;
  let antwort = null;
  let netzfehler = null;

  try {
    const res = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(koerper),
    });
    status = res.status;
    antwort = await res.text();
  } catch (e) {
    // Kein leeres catch: ein Netzfehler ist ein NICHT-MESSWERT, kein Ergebnis.
    netzfehler = String(e && e.message ? e.message : e);
    fehlerBeimMessen++;
  }

  const zeile = {
    id: f.id,
    beschreibung: f.beschreibung,
    gesendeteBerufsgruppe: f.berufsgruppe,
    erwartung: f.erwartung,
    status,
    antwort: antwort ? antwort.slice(0, 900) : null,
    netzfehler,
  };
  ergebnisse.push(zeile);

  const kopf = netzfehler ? "KONNTE NICHT MESSEN" : `HTTP ${status}`;
  console.log(`\n── ${f.id} ── ${kopf}`);
  console.log(`   gesendet: berufsgruppe = ${JSON.stringify(f.berufsgruppe)}`);
  console.log(`   erwartet: ${f.erwartung}`);
  console.log(`   Antwort : ${netzfehler || (antwort || "").slice(0, 300)}`);

  await sleep(1200); // nicht in HubSpots Ratenbegrenzung laufen
}

mkdirSync(dirname(JSON_OUT), { recursive: true });
writeFileSync(
  JSON_OUT,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      zweck: "Verhaelt sich das HubSpot-Pflichtfeld berufsgruppe (Form C) bei leerem, ungueltigem und gueltigem Wert?",
      portal: PORTAL,
      formular: FORM_C,
      seite: SEITE,
      hinweis: "Erzeugt echte ZZTEST-Kontakte. Vom Owner zu loeschen.",
      ergebnisse,
    },
    null,
    2
  ) + "\n"
);

console.log(`\nGeschrieben: ${JSON_OUT}`);

// Drei Zustaende, nie zwei: konnte nicht messen (1) ist kein Ergebnis.
if (fehlerBeimMessen > 0) {
  console.error(`\n${fehlerBeimMessen} von ${FAELLE.length} Sendungen konnten nicht gemessen werden.`);
  process.exit(1);
}
console.log("Alle drei Sendungen gemessen.");
