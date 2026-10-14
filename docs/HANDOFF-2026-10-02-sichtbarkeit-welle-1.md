# HANDOFF 02.10.2026 — Sichtbarkeit Welle 1 („unsichtbar“), wartet auf Gehälter

## Stand
**Worktree `~/dev/persos-sichtbarkeit`, Branch `feat/sichtbarkeit-welle-1`.**
- Basis ist `origin/main` = `ea1d41d`. Darauf liegen 7 Commits.
- **KEIN Upstream, NICHT gepusht.**
- Owner am 02.10.: *„Dann pushe das noch nicht auf Main, ich werde dir morgen die genauen Gehälter geben.“*
- Live ist unverändert der alte Stand.

**Gebaut (alles Stufe 0, also für Besucher unsichtbar):**
- `Header.tsx`: Das Pflege-Mega-Menü steht immer im HTML, zugeklappt per `hidden`, und enthält alle 4 Gruppen.
- `BerufsgruppenTabs.tsx`: Alle Reiter-Listen auf `/pflegekraefte` stehen im HTML, die inaktiven sind `hidden`.
- Brotkrumen-Schema (Stellen, Blog, Berlin-Seite) und Blog-`mainEntityOfPage` verwenden den Schrägstrich wie die Canonical.
- `jobsData.ts`: neues Feld `offen?: boolean`. Mit `false` entfällt das JobPosting, die Seite bleibt bestehen.
- `scripts/gate-seo.mjs`, Abschnitte 4 und 5:
  - Stellenlinks im HTML, JobPosting abgelaufen, FAQ-Schema sichtbar, Brotkrumen.
  - Schreibt JSON, nimmt `--dist` und `--label`.
- `docs/STATUS.html`: Generator `docs/status/build.mjs`, Urteil `lage.md`, Verlauf `verlauf.md`, Zeilen `zeilen.mjs`.

**Messwerte (aus JSON):**

| Messgröße | vorher | jetzt lokal |
|---|---|---|
| Stellenlinks im HTML der Startseite | 0 | 30 |
| eingehende Links je Stelle, Median | 2 | 50 |
| Stellen ohne jeden Link | 13 | 2 (Buchhaltung, Intern) |

Live ist identisch zum Vorher-Stand.

**Prüfung:**
- `npm run vorflug`: 11 von 11 grün.
- `gate-seo` war auf dem alten Stand lokal **und** live rot. Die Gegenprobe mit eingebauten Defekten wurde rot.
- **Unsichtbar-Beweis:** Der Layout-Fingerabdruck aller 22 Seitenansichten und aller Menü-Zustände ist vorher und nachher identisch.
  - Die Reiter-Abweichungen treten genauso im Rauschtest auf oder sind Kantenglättung.
  - Belege: `docs/screenshots/sichtbarkeit-welle-1/`

## Der nächste Schritt: Gehälter einpflegen (Owner liefert sie)
1. `baseSalary` steht heute fest für alle 33 Stellen auf 2.800–6.200 €/Monat, in `src/pages/jobs/[slug].astro` (Block `baseSalary`).
2. **Bauplan:**
   - Typ `JobData` (`src/data/jobsData.ts`) um `gehalt?: { von: number; bis: number; einheit: 'HOUR' | 'MONTH' }` erweitern.
   - Die Werte je Stelle eintragen.
   - In `[slug].astro`: `baseSalary` aus `job.gehalt`. **Fehlt der Wert, entfällt `baseSalary`.** Google verlangt das tatsächliche Gehalt, keine Schätzung.
3. **Das ist Stufe 0**, denn das JSON-LD sieht der Besucher nicht. Der sichtbare Gehalts-Hinweis auf der Seite bleibt unverändert.
   Gehalt **sichtbar** zu zeigen (Faktenleiste, Titel) wäre Stufe 1 bzw. 2 und braucht die Abklärung mit dem Auftraggeber.
4. **Gate ergänzen, zuerst rot:** `baseSalary` darf nicht für alle Stellen identisch sein, und `minValue` muss kleiner oder gleich `maxValue` sein.
5. Danach `npm run vorflug`, Push **nur mit Owner-Wort**, danach `gate-seo --live` mit 45 s Abstand.
6. Nach dem Livegang beantragt der Owner in der Search Console der www-Property die Indexierung der früher verwaisten Stellen.

## Blocker / offene Owner-Entscheidungen
- 🔴 **Gehälter je Stelle** (angekündigt für 03.10.). Daran hängt der Push.
- 🔴 **Push-Wort für `main`.**
- 🟡 **E4:** Welche Stellen sind wirklich noch offen? Für die geschlossenen gilt `offen: false`.
- 🟡 **Unsichtbares FAQ-Schema der Stellen entfernen?** Es trägt den Arbeitsvertrags-Satz (Owner-Entscheidung 19.09.). Empfehlung: entfernen.
- 🟡 **G1:** Search Console www- oder Domain-Property, als Zugang oder Export. **G2:** Screenshot der Suche „Sitzwache Jobs Berlin“ (Jobs-Kasten).
- 🟡 **Abklärung mit dem Auftraggeber Ben** zu den Stufen 1–3 aus dem Konzept. Dazu gehören:
  - der tote Knopf „Unsere Services“ (`KlinikenHero.tsx:89-93`)
  - OTA fehlt im Menü (`headerJobs.ts`: `fachkraefte-wb` statt des Slugs)
  - die Büro-Stellen ohne Link

## Known Gaps / Tech-Schuld
- Die Büro-Stellen Buchhaltung und Intern haben keinen internen Link. Das ist nur sichtbar lösbar. `gate-seo` führt sie unter `BEKANNT_OHNE_LINKS`.
- Die Berlin-Reiter (`BerlinBerufeTabs.tsx`) wurden bewusst nicht angefasst. Das Menü deckt die Stellen ab.
- Für das Handy-Menü gilt dasselbe: Es wurde nicht angefasst, weil das Computer-Menü in jedem HTML steht.
- Eine Routenmessung für die Statusseite gibt es nicht. Der Abschnitt ist als ungeprüft ausgewiesen.
- Core Web Vitals sind weiter ungemessen. Das PageSpeed-Kontingent war erschöpft, die Maschine stand bei Swap von etwa 19–21 von 20–22 GB.
- Die liegengebliebenen Branches (Pflegefachkraft-Seite, Ratgeber, Vertrauens-Sektionen, Danke-Seite) sind weiterhin nicht live.

## Prozess-Learnings (auch im Skill `persos-bauen`)
- **Den Google-Wortlaut holen, bevor gegen einen Code-Kommentar gebaut wird.** Bei `validThrough` hatte der Kommentar recht und mein Plan unrecht.
- **Eine Owner-Entscheidung kann im Schema stecken.** Das FAQ-Schema trug den Arbeitsvertrags-Satz.
- **Ganze Seiten sind hier nicht reproduzierbar fotografierbar** (17/29 Rauschen). Beweis über Layout-Fingerabdruck plus Bauteil-Pixel, immer erst den Rauschtest.
- `timeout` fehlt auf macOS, und `| tail` verdeckt den Exit-Code. In zsh werden Pfade in einer Variable nicht aufgeteilt.

## Wiederverwendbare Werkzeuge
- `scripts/gate-seo.mjs` (lokal, `--live`, `--dist`/`--label`)
- `docs/status/build.mjs`, `docs/status/zeilen.mjs`
- `docs/werkzeuge/unsichtbar-beweis/` (`fingerabdruck.mjs`, `vergleich.py`, README mit Ablauf)

## Boot-Manifest (Lesereihenfolge)
1. Skill `persos-bauen` (`~/.claude/skills/persos-bauen/SKILL.md`, dann `references/FALLEN.md` und `references/PRUEFSTAND.md`)
2. `/Users/shawn/dev/persos-sichtbarkeit/docs/HANDOFF-2026-10-02-sichtbarkeit-welle-1.md` (diese Datei)
3. `/Users/shawn/dev/persos-sichtbarkeit/docs/STATUS.html` (oder `docs/status/lage.md`)
4. `/Users/shawn/dev/persos-sichtbarkeit/docs/KONZEPT-2026-10-01-sichtbarkeit.md`: **zuerst den Kasten „Korrekturen bei der Umsetzung“**, dann Teil 0 (Stufen, Belegregister)
5. `/Users/shawn/dev/persos-sichtbarkeit/src/pages/jobs/[slug].astro` (Block `baseSalary`) und `src/data/jobsData.ts` (Typ `JobData`)
6. `/Users/shawn/dev/persos-sichtbarkeit/scripts/gate-seo.mjs` (Abschnitte 4/5)

## Anti-Carryover (NICHT wiederbeleben)
- **Kein `validThrough` = Bestätigung + 60 Tage.** Google: bei unbefristeten Stellen weglassen.
- **`datePosted` nie auf „heute“ setzen.**
- **FAQ-Schema nicht als Gewinn verkaufen** und nicht ohne Owner-Wort entfernen.
- **Kein Pixelvergleich ganzer Seiten als Beweis** (Rauschen).
- **Kein Push auf `main` ohne Owner-Wort.** Feature-Branch-Push nur nach Rückfrage (Vercel baut eine Vorschau).
- Die Titelentwürfe „Pflege-Jobs Berlin“ sind widerlegt (14 Impressionen). Belegt ist „Stellenangebote“.
- Alles aus dem Konzept, das über „Korrekturen bei der Umsetzung“ korrigiert wurde, nicht in der alten Fassung umsetzen.
- Die Zeitstempel-Änderungen, die `vorflug` in `FUNNEL-LANDKARTE.html`, `forms.json` und `quiz-flows.json` schreibt, nicht committen.
- Fremde Worktrees (`persos`, `persos-pflegefachkraft`, `persos-ratgeber`, `persos-seo`, `persos-tarifzahlen`) nicht anfassen.

## Env-Stand
- `~/dev/persos-sichtbarkeit`: `node_modules` installiert (npm ci), `.env` als Verknüpfung auf `~/dev/persos/.env` (HUBSPOT_TOKEN), `dist/` = neuer Stand.
- Keine Dev- oder Preview-Server gestartet. Verwaiste Prozesse: 0 (`dev-aufraeumen.sh`).
- playwright-core 1.61.1 liegt nur im Sitzungs-Scratchpad und ist danach weg. Neu installieren nach README `docs/werkzeuge/unsichtbar-beweis/`.
- Chrome des Systems unter `/Applications/Google Chrome.app`. Python 3 mit PIL 12.3.
- Nicht verfügbar: Gmail und Google Calendar (MCP nicht autorisiert), irrelevant.

## Skill-Pflege
- **Aufgenommen**, neuer Skill `persos-bauen` (Commit `3863d8b` in `~/.claude/skills`):
  - Boot, harte Regeln (Push, Upstream lösen, Stufen, Unantastbares, Commit-Hygiene)
  - SEO-Grundsätze mit Google-Belegen
  - Fallen P01–P08
  - Prüfstand
- **Bewusst nicht aufgenommen:**
  - Messwerte und Sitzungsstand (gehören ins Handoff bzw. in die Statusseite)
  - ein Skill `persos-oberflaeche`: Diese Sitzung hat keine Gestaltungsregeln erarbeitet, nur „nichts Sichtbares ändern“. Er wird angelegt, sobald Stufe 2/3 gebaut wird.
