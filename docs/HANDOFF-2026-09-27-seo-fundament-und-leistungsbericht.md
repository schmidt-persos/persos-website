# HANDOFF 27.09.2026 — SEO-Fundament live, Leistungsbericht + Angebot für den Geschäftsführer

## Stand

**Live (gepusht auf `main`, deployt, gegen die echte Seite geprüft):** Branch `fix/seo-fundament`, 4 Commits
`7bf2319..ea1d41d` auf dem damaligen `origin/main` (`97ef2f8`). Es gab einen reinen Vorlauf ohne Zusammenführen,
nichts anderes ging mit.
- `scripts/gate-seo.mjs`: SEO-Prüfer, lokal (`vercel.json` + `dist/`) und `--live`.
  - Auf dem unveränderten Stand war er rot: lokal 25 Befunde, live 26.
  - Nach der Reparatur ist er live grün.
  - Er hängt in `npm run vorflug` (`scripts/vorflug.mjs`).
- `vercel.json`: 23 neue Weiterleitungen. 7 bestehende Regeln bekamen die Variante mit Schrägstrich
  (`/sitemap.xml` braucht keine), dazu kamen 8 bisher fehlende alte WordPress-Adressen, je mit und ohne
  Schrägstrich. 15 alte Adressen enden jetzt auf einer echten Seite.
- `src/pages/impressum.astro`: `noIndex` entfernt. `astro.config.mjs`: `/datenschutz` steht in
  `SITEMAP_EXCLUDE` (die Sitemap hat jetzt 51 statt 52 Adressen).
- Apex 307 → **308**: Der Owner hat das im Vercel-Dashboard umgestellt, live gemessen.
- Nach dem Deploy: `gate-seo --live` ist sauber (Exit 0), `npm run verify:ads` besteht alle Checks.

**Lokal, nicht gepusht:** Branch `docs/leistungsbericht` (12 Commits auf `origin/main`). Er enthält nur Unterlagen und
Auswertungsskripte, keine Website-Änderung.
- `docs/PERSOS-Leistungsbericht-2026-09.pdf`: 12 Seiten an den Geschäftsführer, Sie-Form, **ohne Stunden**.
  Kapitel: 1 Zusammenfassung · 2 Herkunft der Bewerbungen (GA4) · 3 Wer sich bewirbt · 4 Suche und Wettbewerb ·
  5 Maßnahmenplan mit Paket-Spalte · 6 Neue Seiten · 7.1 Warum sich das lohnt · 7.2 Bisher erbracht ·
  7.3/7.4 Angebot (Pakete 1–4 + Monatspaket) · 8 Entscheidungen und Methodik.
- `docs/PERSOS-Aufwand-und-Zeitplan-2026-09.pdf`: die Anlage mit zwei Seiten.
  - Seite 1: Monatsplan, 8 Tätigkeiten × 5 Zeiträume, 25–40 h je Monat.
  - Seite 2: bisher 236 h und Werkzeugkosten 2.091 €, davon 1.065 € nicht in Rechnung gestellt.
- Die Kernzahlen, jede aus einer Datei gelesen:
  - GA4: 550 Aufrufe der Danke-Seite, davon 229 über Google Ads und 290 ohne Anzeige.
  - HubSpot: 546 echte Einsendungen (Bewerbungen 522, Quiz Pflegekraft 12, Anfrage Einrichtung 12,
    Quiz Einrichtung 0), dazu 179 Testsendungen, die herausgerechnet sind.
  - Berufsgruppen: 46 % Hilfskräfte, 30 % Fachkräfte.
  - Sitzwache-Seite: Platz 4,5, 228 Klicks, 32 Bewerbungen, keine davon über Ads.

## Neu drucken (ein Befehl je Datei)

```bash
cd ~/dev/persos-seo
node docs/bericht/build.mjs      # schreibt docs/praesentation/leistungsbericht.html + aufwand.html
node docs/praesentation/drucken.mjs leistungsbericht.html docs/PERSOS-Leistungsbericht-2026-09.pdf \
  "Persos Personal Services · Website-Leistung und Angebot · Stand 27.09.2026"
node docs/praesentation/drucken.mjs aufwand.html docs/PERSOS-Aufwand-und-Zeitplan-2026-09.pdf \
  "Persos Personal Services · Anlage: Aufwand und Zeitplan · Stand 27.09.2026"
```
- Voraussetzung ist `dist/_astro` mit den Schriften, sonst vorher `npm run build`.
- Bei der Anlage meldet `drucken.mjs` „VERDAECHTIG“ (Exit 2), weil es mindestens 4 Seiten erwartet. Die Anlage hat
  2 Seiten, das ist erwartet und kein Fehler.
- Ein Platzhalter ohne Wert bricht `build.mjs` mit Exit 2 ab.

**Zahlen aktualisieren:**
- `HUBSPOT_TOKEN=… node scripts/bericht-leads.mjs`. Den Token aus `~/dev/persos/.env` laden: `set -a; . ~/dev/persos/.env; set +a`.
- `node scripts/bericht-git.mjs`
- `node scripts/bericht-ga4.mjs <pdf>`. Die Vorlage ist der GA4-Export „Pages and screens“, gefiltert auf
  `bewerbung_gesendet`, zweite Spalte „Session source / medium“.
- Owner-Angaben: `docs/bericht/eingaben.json`. Planstunden: `docs/bericht/aufwand.json`.

## Boot-Manifest (Lesereihenfolge)

1. `/Users/shawn/dev/persos-seo/docs/HANDOFF-2026-09-27-seo-fundament-und-leistungsbericht.md` (diese Datei)
2. `/Users/shawn/dev/persos-seo/docs/PERSOS-Leistungsbericht-2026-09.pdf` und `…/PERSOS-Aufwand-und-Zeitplan-2026-09.pdf`
   (die Fassungen, die der Owner abgenommen hat)
3. `/Users/shawn/dev/persos-seo/docs/bericht/vorlage.html` (Text) und `docs/bericht/build.mjs` (Zahlen)
4. `/Users/shawn/dev/persos-seo/docs/bericht/eingaben.json` und `docs/bericht/aufwand.json` (Owner-Angaben)
5. `/Users/shawn/dev/persos-seo/docs/bericht/research/` mit den drei Analysen: seo-nachfrage-und-seitenplan.md,
   conversion-fachkraefte.md, markt-wettbewerb-2026-09.md
6. `/Users/shawn/dev/persos-seo/docs/SEO-FORENSIK-2026-09-20.md` §5 (Phasen) und §7 (Anti-Carryover)
7. `/Users/shawn/dev/persos-seo/docs/plaene/PLAN-2026-09-27-leistungsbericht-und-angebot.md`

## Blocker / offene Owner-Entscheidungen

**Für den Bericht, nicht blockierend** (im PDF sichtbar als „liegt noch nicht vor“):
1. **Kosten je Conversion aus Google Ads** (`ads_kosten_je_conversion_eur`). Damit rechnet Kapitel 7.1 das
   eingesparte Werbebudget aus (290 × Kosten je Conversion).
2. **Absender und Empfänger** (`absender`, `empfaenger`).
3. **Zwei Annahmen prüfen:**
   - 1.065 € = 5 Monate (Mai–Sep) × 213 € Claude-Abo, nicht in Rechnung gestellt.
   - Bei Lovable 600 € und Claude 2 × 213 € in der Bauphase steht kein Abrechnungsvermerk.
4. Die Planstunden in `aufwand.json` sind ein Claude-Vorschlag im Owner-Rahmen von 25–40 h je Monat und noch
   nicht einzeln bestätigt.

**Für die Umsetzung (Paket 1 ff.), blockierend:**
5. Gehaltsspannen je Qualifikation (Pakete 1, 3, 4).
6. Freigabe der Seite „Pflegefachkraft Berlin“ (Worktree `~/dev/persos-pflegefachkraft`).
7. Versteckte Felder in HubSpot (gclid, utm) in allen 4 Formularen. Das ist Owner-Arbeit im Editor, weil
   HubSpot unbekannte Felder still verwirft.
8. Vermittelt PERSOS weiter Hilfskräfte, Rettungsdienst und Sozialassistenz?
9. Erlaubnis zur Arbeitnehmerüberlassung und BKG-Mustervertrag (Paket 2), Honorarmodell (Paket 3),
   Lohndaten (Paket 4).
10. **Deploy-Sperre gilt weiter:** Jeder Push braucht ein ausdrückliches Owner-Wort.

## Anti-Carryover (NICHT wiederbeleben)

- **Keine Stunden in den Bericht.** Aufwand steht nur in der Anlage (Owner-Vorgabe).
- **Kein „95 % Einbruch“.** Der August-Einbruch war ein Messfehler der non-www-Property. GA4 zeigt einen
  gleichmäßigen Tagesverlauf.
- **„Kunden-Suchen 4.163 Impressionen“ (Forensik/PDF 26.09.) ist falsch**, weil „op schwester“ mitgezählt
  wurde. Richtig sind 3.258.
- **HubSpot-Zahlen nie ohne Testfilter.** ZZTEST, `@funnelpruefung-persos.de` und PROBE (`/probe`) liegen als
  echte Einsendungen in HubSpot. `bericht-leads.mjs` filtert sie.
- **„Ohne Werbe-Kennung“ in HubSpot ist nur eine Obergrenze**, weil die gclid HubSpot nie erreicht.
  Belastbar ist nur GA4.
- „Blogartikel pushen die Ads“ wird nicht behauptet. Ads werden an der Landingpage bewertet.
- Kein `trailingSlash` global; `.replace(/\/$/, '')` in `astro.config.mjs` bleibt (Forensik §7).
- Fremde Oberflächen (GA4, HubSpot, Vercel): Klickwege nur anhand eines Owner-Screenshots mit Markierung
  (Vorlagen: `docs/bericht/belege/ga4-anleitung/schritt-1..4.png`).
- Nicht stagen: die fremden Änderungen im Haupt-Checkout `~/dev/persos` (FUNNEL-LANDKARTE, forms.json,
  quiz-flows.json, Entwicklungsumgebung-Dateien).

## Git-Stand und Fallen

- `origin/main` = `ea1d41d` (SEO-Fundament).
- **Das lokale `main` im Haupt-Checkout ist abgezweigt:** 3 nie veröffentlichte Commits (Danke-Seite,
  Quiz-Konzept) auf dem alten Stand `97ef2f8`. Vor deren Veröffentlichung auf `origin/main` rebasen, nicht
  zusammenführen, nicht mit Force pushen.
- `feat/trust-sektionen` und `feat/pflegefachkraft-berlin` basieren ebenfalls auf dem alten Stand. Vor dem
  Livegang auf `origin/main` holen und `npm run vorflug` fahren; das SEO-Gate läuft darin mit.
- **Falle beim Worktree:** `git worktree add … origin/main` setzt `origin/main` automatisch als Upstream. Sofort
  `git branch --unset-upstream`, sonst geht ein versehentliches `git push` live.

## Known Gaps / Tech-Schuld

- `docs/STATUS.html` fehlt weiterhin (Forensik Phase 9).
- Der GA4-Export enthält 10 von 15 Zeilen (10 Aufrufe fehlen, ausgewiesen). Eine Monatsaufteilung nach
  Herkunft fehlt; dafür bräuchte es 6 Exporte, je ein Monat.
- Die Search-Console-Daten sind nur aus der non-www-Property (bis 17.09.). Der Export der www-Property steht aus.
- `berufsgruppen.ts:49-50`: Sitzwache und Stationsassistenz werden mit „Funktionsfachkraft (ATA/OTA)“ vorbelegt,
  Rettungssanitäter mit „Pflegehilfskraft mit Basiskurs“. Das verfälscht die Berufsgruppen-Zählung (Paket 1).
- `docs/QUIZ_FLOW.md` passt nicht mehr zum Code (Befund der Conversion-Analyse).
- `vorflug` braucht im Worktree `HUBSPOT_TOKEN`. Ohne ihn meldet der HubSpot-Prüfer „konnte nicht laufen“.

## Prozess-Learnings

- **Den Prüfer zuerst rot, dann reparieren.** `gate-seo` wurde auf dem unveränderten Stand lokal und live rot.
  Beide Wege zeigten identische Befunde, das bestätigt die lokale Nachbildung von Vercel.
- **Test-Daten im Produktivsystem verfälschen Berichte.** Die erste Zählung war um 179 Einsendungen zu hoch.
  Bei jeder Zählung zuerst nach Testmarkern suchen.
- **Kreuzprobe mit zwei Quellen:** GA4 550 gegen HubSpot 546 hat die GA4-Herkunft belastbar gemacht und gezeigt,
  dass die Prüfsoftware nicht in GA4 landet.
- **Owner-Wünsche an Unterlagen:** Sie-Form, kein Füllstoff, konkretes Angebot (Sie bekommen / Wir brauchen /
  Warum es wirkt / Abnahme), Stunden separat, jede Aussage datenbelegt.

## Env-Stand

- Worktree `~/dev/persos-seo` hat `node_modules` (npm ci) und `dist/` (letzter Build), aber kein `.env`.
- Keine Dev-Server aus dieser Sitzung. Laufende fremde Server (nicht anfassen): Port 4461 (persos-pflegefachkraft,
  Vorschau vom 26.09.), 4390 robin-support, 4374 bmx-coaching.
- Werkzeuge: Chrome (Druck), `pdftoppm`/`pdftotext` (poppler), Python 3 mit PIL, Node 25.
- Der HubSpot-Token hat nur den Bereich `forms` (Kontakte → 403).
