# HANDOFF 27.09.2026 (Abend) — Bericht neu geschnitten, Besucherzahlen, zwei Anlagen

Folgt auf `docs/HANDOFF-2026-09-27-seo-fundament-und-leistungsbericht.md` (Nachmittag). Was dort steht, gilt weiter,
außer wo dieses Dokument es ausdrücklich ersetzt (Du-Form, Paketzuschnitt, Abrechnung).

## Stand

**Nichts gepusht, nichts deployt.** Worktree `~/dev/persos-seo`, Branch `docs/leistungsbericht`, kein Upstream,
29 Commits auf `origin/main` (`ea1d41d`). Nur Unterlagen und Auswertungsskripte, keine Website-Änderung.

### Drei PDFs, alle aus einem Befehl (siehe „Neu bauen“)

| Datei | Für wen | Inhalt |
|---|---|---|
| `docs/PERSOS-Leistungsbericht-2026-09.pdf` | Ben (GF), **per Du** | 14 S.: 1 Auf einen Blick · 2 Besucher und Herkunft · 3 Fachkräfte · 4 Google je Qualifikation · 5 Plan (4 Pakete) · 6 Einsparung · 7 Bisher erbracht · 8 Deine Entscheidungen · Anhang A Begriffe · B Methodik · C Belege aus GA4 (5 Originalansichten) |
| `docs/PERSOS-Aufwand-und-Zeitplan-2026-09.pdf` | Ben | 2 S.: Monatsplan + „Bisher erbracht“ mit Bauphase (Gesamtbetrag 1.450 € nach Abzug der alten Restschulden, die bei Ben offen waren) und Zeit danach (72 h, Claude Mai–Sep 1.065 € **nicht berechnet**) |
| `docs/PERSOS-Aufwand-und-Zeitplan-2026-09-Team.pdf` | Gruppenchat „die Jungs“ | 2 S.: Monatsplan („eurer Freigabe“) + nur Arbeitszeit seit Veröffentlichung (72 h). **Keine** Bauphase, kein Betrag, keine Werkzeugkosten |

### Was diese Sitzung gebaut hat (Commits `652bab1..170bca1`)

- **Paket 2 neu = „Fachkräfte in der Breite, dazu Einrichtungen“** (Owner-Vorgabe): eigene Seiten für Altenpflege,
  Kinderkrankenpflege, Intensiv/Anästhesie, OP/OTA/ATA; Anzeigen je Qualifikation; Einrichtungen nur zusätzlich.
  Paket 1 „Fachkräfte zuerst“ (Okt.), Paket 3 „Weitere Fachgebiete, Personalvermittlung“ (Jan./Feb.), Paket 4 Gehaltsreport (ab Feb.).
- **Bericht für Nicht-Fachleute:** Aussage-Überschriften, ein Plan statt viermal dieselbe Empfehlung, Fachwörter ersetzt
  (grep auf impression/conversion/scrolly/offensive/hebel = 0), Kapitelnummer als blaues Kästchen (las sich „2 2.558“ als 22.558).
- **Neue Messungen, jede mit Gegenprobe:**
  - `scripts/bericht-leads.mjs`: Fachkräfte je Qualifikation (77 Pflegefachkraft · 54 Altenpflege · 15 OTA/ATA, davon 7 vorbelegt · 9 Fachpflege = 155)
    und Personen über E-Mail (546 echt · 504 mit Adresse von 410 Personen · 75 mehrfach mit 169 Einsendungen · 42 von HubSpot geschwärzt). Nur Zahlen im Repo, keine Adressen.
  - `scripts/bericht-gsc-qualifikationen.mjs` (neu): Search Console je Qualifikation; rechnet die Gruppen aus `gsc-gruppen.json` nach, sonst Exit 2.
  - `scripts/bericht-ga4-traffic.mjs` (neu): liest 11 GA4-PDF-Exporte (`research/healthcheck/data/ga4-export-2026-09-27/`):
    2.558 Besucher · 3.687 Besuche · 8.363 Seitenaufrufe · Kanäle · 99 Seiten · Geräte (Handy ≈1,8 Tsd., GA4 rundet).
- **Kernbefund für Paket 1:** Stellen für Fachkräfte 941 Aufrufe → 32 Bewerbungen (3 je 100, 22 s), Stellen für Hilfskräfte 575 → 94 (16 je 100, 52 s).
- **Anlage in zwei Fassungen aus EINER Vorlage** (`<!--BEN-->`/`<!--TEAM-->`), `build.mjs` bricht ab, wenn ein Abrechnungswort in die Team-Fassung gerät (war rot, dann grün).

## Neu bauen

```bash
cd ~/dev/persos-seo
node docs/bericht/build.mjs      # leistungsbericht.html + aufwand.html + aufwand-team.html
node docs/praesentation/drucken.mjs leistungsbericht.html docs/PERSOS-Leistungsbericht-2026-09.pdf "Persos Personal Services · Website-Leistung und Angebot · Stand 27.09.2026"
node docs/praesentation/drucken.mjs aufwand.html docs/PERSOS-Aufwand-und-Zeitplan-2026-09.pdf "Persos Personal Services · Anlage: Aufwand und Zeitplan · Stand 27.09.2026"
node docs/praesentation/drucken.mjs aufwand-team.html docs/PERSOS-Aufwand-und-Zeitplan-2026-09-Team.pdf "Persos Personal Services · Aufwand und Zeitplan · Stand 27.09.2026"
```
- „VERDAECHTIG: nur 2 Seiten“ bei den Anlagen ist erwartet.
- Zahlen neu holen: `set -a; . ~/dev/persos/.env; set +a; node scripts/bericht-leads.mjs` · `node scripts/bericht-gsc-qualifikationen.mjs` · `node scripts/bericht-ga4-traffic.mjs` (erzeugen nur einen neuen Zeitstempel, wenn die Quellen gleich sind).
- Selbsttest am Ende dieser Sitzung: Neubau ergab bitgleiche HTML-Dateien.

## Boot-Manifest (Lesereihenfolge)

1. `/Users/shawn/dev/persos-seo/docs/HANDOFF-2026-09-27-bericht-neuschnitt-besucher-anlage.md` (diese Datei)
2. `/Users/shawn/dev/persos-seo/docs/HANDOFF-2026-09-27-seo-fundament-und-leistungsbericht.md` (Vorgänger: Git-Fallen, Anti-Carryover, Env)
3. Die drei PDFs unter `/Users/shawn/dev/persos-seo/docs/` (Tabelle oben)
4. `/Users/shawn/dev/persos-seo/docs/bericht/vorlage.html`, `aufwand-vorlage.html`, `build.mjs`
5. `/Users/shawn/dev/persos-seo/docs/bericht/eingaben.json` (Owner-Angaben, u. a. `bauphase_pauschale`, `phase`)
6. `/Users/shawn/dev/persos-seo/docs/plaene/PLAN-2026-09-27-bericht-neuschnitt-fachkraefte-in-der-breite.md`
7. `/Users/shawn/dev/persos-seo/docs/bericht/research/conversion-fachkraefte.md` (Grundlage für Paket 1)

## Blocker / offene Owner-Entscheidungen

**Für den Bericht (nicht blockierend, im PDF sichtbar als „liegt noch nicht vor“):**
1. `ads_kosten_je_conversion_eur` in `eingaben.json` → Kapitel 6 rechnet dann 290 × Kosten. **Einzige sichtbare Lücke im PDF.**
2. `absender` / `empfaenger` in `eingaben.json` (Titel zeigt nur „Für: Persos Personal Services GmbH“).
3. Stundensatz, falls die 72 h in Ben-Fassung als Euro erscheinen sollen (Owner hat das nicht verlangt).
4. Optional: Search-Console-Export bzw. Screenshot der **www**-Property (Kapitel 4 nutzt noch den non-www-Export bis 17.09.); Monatsverlauf aus GA4 (sechs Exporte „Traffic acquisition“, je ein Monat).
5. Owner-Wort „Reststunden“ wurde als „Restschulden“ gelesen — bei Bedarf korrigieren.

**Für die Umsetzung (blockierend, erst nach Beauftragung, Paket für Paket, Plan zuerst):**
6. Gehaltsspannen je Qualifikation (Pflegefachkraft, Altenpflege, Kinderkrankenpflege, Fachpflege, OTA/ATA).
7. Freigabe der Seite „Pflegefachkraft Berlin“ (Worktree `~/dev/persos-pflegefachkraft`).
8. Zwei Felder in HubSpot (gclid/utm) — Owner-Arbeit im Editor, Klickweg nur nach Owner-Screenshot.
9. Hilfskräfte/Rettungsdienst/Sozialassistenz weiter bewerben? Notfallsanitäter als Fachkraft?
10. **Deploy-Sperre:** kein Push ohne ausdrückliches Owner-Wort.

## Anti-Carryover (NICHT wiederbeleben)

- **Keine Sie-Form mehr.** Bericht und Anlagen per **Du** (Owner: „Deine Entscheidungen, nicht Ihre“).
- **Keine Erlaubnis zur Arbeitnehmerüberlassung** in Unterlagen (Owner: „den juckt das nicht“). Auch nicht im Glossar.
- **Nicht „Pauschale“ und nicht „noch offen“** für die 1.450 € — Wortlaut: „Vereinbarter Gesamtbetrag nach Abzug der alten Restschulden, die bei dir offen waren“. Steht **nur** in der Ben-Anlage, nie im Bericht, nie in der Team-Fassung.
- **Claude Mai–Sep 1.065 € = nicht berechnet** (eigenes Kontingent) — nicht als offene Forderung darstellen.
- **Keine Personenzahl als Bewerbungszahl** („381 davon haben sich beworben“ las sich wie 381 Bewerbungen). Es sind 550 Bewerbungen/Anfragen; Mehrfach-Bewerber werden ausgewiesen, nie gestrichen.
- **Die 42 geschwärzten HubSpot-Adressen sind NICHT eine Person** (`*redacted*`).
- **`/jobs/fachkraefte-und-hilfskraefte` ist keine Stellenübersicht**, sondern eine alte WordPress-Adresse, die bis 27.09. ins Leere lief (seitdem umgeleitet).
- **Belege nicht entfernen.** GA4-Screenshots gehören in Anhang C; wenn Platz fehlt, umstellen statt streichen.
- **Keinen Google-Cloud-/API-Zugang vorschlagen** — Owner hat das als zu kompliziert abgelehnt; Daten kommen als Exporte/Screenshots.
- Aus dem Vorgänger weiter gültig: kein „95 % Einbruch“, Kunden-Suchen 3.258 (nicht 4.163), HubSpot-Herkunft nur Obergrenze, kein `trailingSlash` global, fremde Änderungen im Haupt-Checkout nicht stagen, fremde Server 4461/4390/4374 nicht anfassen.

## Env-Stand

- Worktree hat `node_modules` und `dist/` (Schriften für den Druck), kein `.env` — HubSpot-Token aus `~/dev/persos/.env`.
- Werkzeuge: Chrome (Druck), poppler (`pdftotext`, `pdftoppm`), Python 3 + PIL, Node 25. Kein `gcloud`, keine Google-API-Zugänge.
- Keine eigenen Dev-Server aus dieser Sitzung.
- Neue Danke-Seite (nach Owner-Vorlage) liegt NUR im lokalen `main` des Haupt-Checkouts (`9e2a6c2`, `09b5ce2`, 06.09.), nicht live; Vergleich: `/Users/shawn/dev/persos/docs/screenshots/vergleich-danke.html`. Vor Veröffentlichung auf `origin/main` rebasen.

## Known Gaps / Tech-Schuld

- `docs/STATUS.html` fehlt weiterhin (Forensik Phase 9).
- `build.mjs` enthält alte, nicht mehr aufgerufene Tabellenfunktionen (`tabelleGa4`, `tabelleSuchgruppen`, `tabelleMonate` u. a.) und unbenutzte Werte (`jobFk`, `jobHk`) — harmlos, beim nächsten Umbau entfernen.
- Kapitel 4 (Google-Plätze) stammt aus dem non-www-Export bis 17.09.
- GA4-Gerätezahl „1,8 Tsd.“ ist von GA4 gerundet (im Bericht als „rund“ ausgewiesen).
- `berufsgruppen.ts:49-50`: Sitzwache/Stationsassistenz mit OTA/ATA vorbelegt → im Bericht als Obergrenze gekennzeichnet; Behebung in Paket 1.

## Prozess-Learnings

- **Eine Überschrift, die mit einer Zahl beginnt, braucht eine abgesetzte Kapitelnummer.** „2 2.558“ liest sich als eine Zahl.
- **Personen ≠ Einsendungen.** Wer eine Personenzahl in die Überschrift setzt, erzeugt den Eindruck gestrichener Bewerbungen. Beide Zahlen nennen und den Unterschied messen, nicht behaupten.
- **Ein Ausreißer (eine Adresse 42-mal) ist zuerst ein Verdacht gegen die Daten:** hier HubSpot-Schwärzung, keine Person.
- **Eine neue Sperre hat sofort etwas gefunden** — den eigenen Kopfkommentar der Vorlage. Sperren auf das Ausgabe-HTML legen, nicht auf die Quelle.
- **GA4-PDF-Export:** Summenzeile steht direkt vor „Total“; die Diagrammachse („05 12 19 …“) sieht wie eine Zahlenzeile aus. Tabellen enthalten nur „Rows per page“ Zeilen (Owner kann auf 250 stellen).
- **Belege beim Kürzen nicht streichen**, sondern in einen Anhang verlagern — der Owner vermisst sie sofort.

## Wiederverwendbare Werkzeuge

- `scripts/bericht-ga4-traffic.mjs` — GA4-PDF-Exporte lesen, mit zwei Gegenproben (für andere Astro/GA4-Projekte übertragbar).
- `scripts/bericht-gsc-qualifikationen.mjs` — Search-Console-CSV nach Regeln gruppieren, Summen gegen Referenz prüfen.
- `docs/bericht/build.mjs` — Vorlage mit `{{PLATZHALTER}}`, Abbruch bei fehlendem Wert, Fassungen per Kommentar-Markierung.
