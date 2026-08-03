#!/usr/bin/env node
/**
 * fetch-reviews.cjs — holt Google-Bewertungen über SerpApi und schreibt src/data/reviews.json
 * ------------------------------------------------------------------------------------------
 * Läuft AUSSCHLIESSLICH serverseitig (GitHub Action / lokal). Der API-Key steht nur in der
 * Umgebung — niemals in einer Datei, niemals im Website-Code, niemals in reviews.json.
 *
 * .cjs und nicht .js: package.json hat "type": "module". Als .js würde dieses Skript sofort
 * mit `ReferenceError: require is not defined in ES module scope` sterben.
 *
 * Benötigt Node 18+ (globales fetch).
 *
 * Nutzung:
 *   node scripts/fetch-reviews.cjs --place-id            # data_id aus der place_id auflösen
 *   node scripts/fetch-reviews.cjs --find "Name, Ort"    # data_id per Textsuche finden
 *   node scripts/fetch-reviews.cjs --dry-run             # abrufen, ausgeben, NICHTS schreiben
 *   node scripts/fetch-reviews.cjs                       # abrufen -> src/data/reviews.json
 *
 * Umgebung:
 *   SERPAPI_KEY       (Pflicht)  SerpApi-Schlüssel
 *   PERSOS_DATA_ID    (Pflicht für den Abruf)  "0x...:0x..."
 *   PERSOS_PLACE_ID   (optional) überschreibt die fest hinterlegte place_id
 */

"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

/* --- Konfiguration ---------------------------------------------------------- */

const OUT = path.join(__dirname, "..", "src", "data", "reviews.json");
const TMP = OUT + ".tmp";

const KEY = process.env.SERPAPI_KEY;
const DATA_ID = process.env.PERSOS_DATA_ID;
const PLACE_ID = process.env.PERSOS_PLACE_ID || "ChIJ3cuIpzRaqEcRKp6LG4ItJjE";

const LANG = "de";
const PAGES = 2; // Ergebnisseiten à ~8 Bewertungen
const SORT = "newestFirst"; // newestFirst | qualityScore | ratingHigh | ratingLow

// Schreib-Schutz: lieber die alte Datei behalten als eine kaputte schreiben.
const MIN_REVIEWS = 4; // darunter wird nicht geschrieben
const MAX_SHRINK = 0.6; // neue Datei darf höchstens 40 % kleiner sein als die alte

const PROFILE_URL = "https://search.google.com/local/reviews?placeid=" + PLACE_ID;
const WRITE_URL = "https://search.google.com/local/writereview?placeid=" + PLACE_ID;

/* --- Vorbedingungen --------------------------------------------------------- */

if (typeof fetch !== "function") {
  fail("Node 18 oder neuer erforderlich (globales fetch fehlt). Aktuell: " + process.version);
}

function fail(msg) {
  console.error("FEHLER: " + msg);
  process.exit(1);
}

/* --- SerpApi ---------------------------------------------------------------- */

function serpUrl(params) {
  const url = new URL("https://serpapi.com/search.json");
  Object.keys(params).forEach((k) => {
    if (params[k] !== undefined && params[k] !== null) url.searchParams.set(k, params[k]);
  });
  url.searchParams.set("api_key", KEY);
  return url;
}

async function serpGet(params) {
  const res = await fetch(serpUrl(params));
  if (!res.ok) throw new Error("SerpApi HTTP " + res.status + " " + res.statusText);
  const data = await res.json();
  // Deckt u. a. "Your account has run out of searches" und ungültige data_id ab.
  if (data.error) throw new Error("SerpApi: " + data.error);
  return data;
}

/* --- Modus: data_id ermitteln ------------------------------------------------ */

function reportPlace(p) {
  if (!p || !p.data_id) {
    fail("Keine data_id gefunden. Stimmen place_id und Key?");
  }
  console.log("Treffer:   " + (p.title || "-"));
  console.log("Adresse:   " + (p.address || "-"));
  console.log("Bewertung: " + (p.rating || "-") + " (" + (p.reviews || "-") + " Bewertungen)");
  console.log("data_id:   " + p.data_id);
  console.log("");
  console.log("-> Diesen Wert als PERSOS_DATA_ID setzen (GitHub-Secret) und ohne Flag erneut starten.");
  console.log("-> Vorher Name und Adresse gegenprüfen!");
}

async function findByPlaceId(placeId) {
  const data = await serpGet({ engine: "google_maps", place_id: placeId, hl: LANG });
  reportPlace(data.place_results || (data.local_results && data.local_results[0]));
}

async function findByQuery(query) {
  const data = await serpGet({ engine: "google_maps", type: "search", q: query, hl: LANG });
  reportPlace((data.local_results && data.local_results[0]) || data.place_results);
}

/* --- Normalisierung ---------------------------------------------------------- */

/** "Max Mustermann" -> "Max M."  ·  Titel (Dr./Prof.) bleiben erhalten. */
function shortName(name) {
  const t = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (t.length <= 1) return t[0] || "Google-Nutzer";
  const titles = /^(dr|prof|dipl|med|ing)\.?$/i;
  const lead = [];
  let i = 0;
  while (i < t.length - 1 && titles.test(t[i])) {
    lead.push(t[i]);
    i++;
  }
  const first = t[i] || "";
  const last = t[t.length - 1];
  if (last === first) return (lead.length ? lead.join(" ") + " " : "") + first;
  const initial = /^[A-Za-zÄÖÜäöüß]\.?$/.test(last)
    ? last.replace(/\.?$/, ".")
    : last.charAt(0).toUpperCase() + ".";
  return (lead.length ? lead.join(" ") + " " : "") + first + " " + initial;
}

/**
 * Bewusst OHNE avatar-Feld: die Sektion zeigt Initialen. Eine gespeicherte
 * lh3.googleusercontent.com-URL wäre ein Fremd-Request im Besucher-Browser,
 * vermeidbare personenbezogene Datenhaltung und ein CSP-Eintrag mehr.
 */
function normalizeReview(r) {
  const text = String(
    (r.extracted_snippet && r.extracted_snippet.original) || r.snippet || ""
  ).trim();
  const author = shortName((r.user && r.user.name) || "Google-Nutzer");
  const iso = String(r.iso_date || r.date || "").slice(0, 10); // Tagesgenauigkeit hält Diffs klein
  return {
    // Stabile id aus Inhalt: bleibt über Läufe hinweg gleich, taugt als Anker und Key.
    id: crypto
      .createHash("sha1")
      .update(author + "|" + iso + "|" + text.slice(0, 80))
      .digest("hex")
      .slice(0, 12),
    author,
    rating: Math.max(1, Math.min(5, Math.round(Number(r.rating) || 0))),
    iso_date: iso,
    text,
    response: String((r.response && r.response.snippet) || "").trim(),
  };
}

/* --- Abruf ------------------------------------------------------------------- */

async function fetchAll() {
  let reviews = [];
  let placeInfo = {};
  let token = null;

  for (let i = 0; i < PAGES; i++) {
    const data = await serpGet({
      engine: "google_maps_reviews",
      data_id: DATA_ID,
      hl: LANG,
      sort_by: SORT,
      next_page_token: token,
    });
    if (i === 0) placeInfo = data.place_info || {};
    (data.reviews || []).forEach((r) => reviews.push(normalizeReview(r)));
    token = data.serpapi_pagination && data.serpapi_pagination.next_page_token;
    if (!token) break;
  }

  // Nur Bewertungen mit Text — eine leere Karte hilft niemandem.
  reviews = reviews.filter((r) => r.text.length > 0);

  // Duplikate über Seitengrenzen hinweg entfernen.
  const seen = new Set();
  reviews = reviews.filter((r) => (seen.has(r.id) ? false : (seen.add(r.id), true)));

  // Deterministisch sortieren, sonst rauscht jeder git diff.
  reviews.sort((a, b) => b.iso_date.localeCompare(a.iso_date) || a.id.localeCompare(b.id));

  return { placeInfo, reviews };
}

/* --- Bestand lesen ----------------------------------------------------------- */

function readPrevious() {
  try {
    return JSON.parse(fs.readFileSync(OUT, "utf8"));
  } catch (e) {
    return null;
  }
}

/* --- Hauptlauf --------------------------------------------------------------- */

async function run(dryRun) {
  if (!DATA_ID) {
    fail('PERSOS_DATA_ID fehlt. Zuerst "node scripts/fetch-reviews.cjs --place-id" ausführen.');
  }

  const { placeInfo, reviews } = await fetchAll();
  const prev = readPrevious();

  /* --- Gates: ALLE Prüfungen vor dem ersten Schreibzugriff ------------------- */

  if (reviews.length < MIN_REVIEWS) {
    fail(
      "Nur " + reviews.length + " Bewertungen erhalten (mindestens " + MIN_REVIEWS +
        " erwartet). Bestehende Datei bleibt unverändert."
    );
  }

  if (prev && Array.isArray(prev.reviews) && prev.reviews.length) {
    const floor = Math.floor(prev.reviews.length * MAX_SHRINK);
    if (reviews.length < floor) {
      fail(
        "Verdacht auf Teil-Antwort: " + reviews.length + " statt bisher " + prev.reviews.length +
          " Bewertungen (Untergrenze " + floor + "). Bestehende Datei bleibt unverändert."
      );
    }
  }

  const rating = Number(placeInfo.rating);
  const total = Number(placeInfo.reviews);
  if (!rating || !total) {
    // Ohne diese beiden stünde "null bei Google" auf 31 Jobseiten.
    fail(
      "place_info unvollständig (rating=" + placeInfo.rating + ", reviews=" + placeInfo.reviews +
        "). Bestehende Datei bleibt unverändert."
    );
  }

  /* --- Nutzlast bauen -------------------------------------------------------- */

  const payload = {
    place: {
      name: placeInfo.title || "Persos Personal Services GmbH",
      rating,
      total,
      // Aus der bekannten place_id gebildet, NICHT aus SerpApis Echo: place_info.place_id
      // fehlt gelegentlich, dann stünden hier leere Links bzw. REPLACE_WITH_PLACE_ID.
      profile_url: PROFILE_URL,
      write_url: WRITE_URL,
    },
    reviews,
  };

  // "updated" nur bewegen, wenn sich inhaltlich etwas geändert hat. Sonst erzeugt der
  // Cron jeden Tag einen Commit plus ein volles Vercel-Deploy — 365 Rausch-Commits/Jahr.
  const changed =
    !prev || JSON.stringify({ place: prev.place, reviews: prev.reviews }) !== JSON.stringify(payload);

  const out = {
    place: payload.place,
    updated: changed ? new Date().toISOString() : prev.updated,
    reviews: payload.reviews,
  };

  if (dryRun) {
    console.log(JSON.stringify(out, null, 2));
    console.error(
      "\n[dry-run] " + reviews.length + " Bewertungen abgerufen, " +
        (changed ? "Änderung erkannt" : "unverändert") + ". Nichts geschrieben."
    );
    return;
  }

  if (!changed) {
    console.log("Unverändert — keine Schreiboperation. (" + reviews.length + " Bewertungen)");
    return;
  }

  // Atomar: erst Temp-Datei, dann rename. Eine halb geschriebene Datei ist nie sichtbar.
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(TMP, JSON.stringify(out, null, 2) + "\n", "utf8");
  fs.renameSync(TMP, OUT);

  console.log(
    "OK — " + reviews.length + " Bewertungen geschrieben (" + rating + " / " + total +
      " gesamt) nach " + path.relative(process.cwd(), OUT)
  );
}

/* --- Einstieg ---------------------------------------------------------------- */

const argv = process.argv.slice(2);
const arg = (flag) => {
  const i = argv.indexOf(flag);
  return i === -1 ? undefined : argv[i + 1];
};

if (!KEY) {
  fail("SERPAPI_KEY fehlt (Umgebungsvariable).");
}

const onError = (e) => {
  console.error("FEHLER: " + e.message);
  process.exit(1);
};

if (argv.includes("--place-id")) {
  findByPlaceId(arg("--place-id") || PLACE_ID).catch(onError);
} else if (argv.includes("--find")) {
  const q = arg("--find");
  if (!q) fail('Nutzung: node scripts/fetch-reviews.cjs --find "Name, Ort"');
  findByQuery(q).catch(onError);
} else {
  run(argv.includes("--dry-run")).catch(onError);
}
