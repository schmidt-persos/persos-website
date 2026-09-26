# HANDOFF 26.09.2026 (abends) · Seite Pflegefachkraft Berlin, Runden 3 bis 5

**Ort:** Worktree `~/dev/persos-pflegefachkraft`, Branch `feat/pflegefachkraft-berlin`.
**Stand:** 5 Runden gebaut, **nicht gepusht, nicht gemergt, nicht deployt**. Die Seite steht auf `noindex` und außerhalb der Sitemap.
**Route:** `/pflegekraefte/pflegefachkraft/berlin`, lokal unter http://localhost:4461/pflegekraefte/pflegefachkraft/berlin (Vorschau-Server läuft absichtlich weiter).
**Vorgänger:** `docs/HANDOFF-2026-09-26-pflegefachkraft-seite.md` (Runden 1 und 2, Owner-Entscheidungen O1 bis O7). Dieses Dokument ergänzt ihn und ersetzt ihn nicht.

## Boot-Manifest (in dieser Reihenfolge lesen)

1. `docs/HANDOFF-2026-09-26-pflegefachkraft-runden-3-bis-5.md` (diese Datei)
2. `docs/HANDOFF-2026-09-26-pflegefachkraft-seite.md`: Owner-Entscheidungen O1 bis O7, Env-Stand, Anti-Carryover der Runden 1 und 2
3. `docs/KONZEPT-2026-09-26-pflegefachkraft-berlin.md`, **Abschnitte „Runde 3" bis „Runde 5"** (ab Zeile ~474): Wireframes, Zeitachsen, Wortlaut mit Belegen, gemessene Ergebnisse
4. `src/data/pflegefachkraft-berlin.ts`: die EINE Quelle aller Texte; `VERGUETUNG` ist die Bühne
5. `src/components/pflegefachkraft/PfkVerguetung.astro` + `pfk-verguetung.css` + `leselinie.ts` + `pflegefachkraft-seite.ts` (Funktion `verguetungsBuehne`)
6. `scripts/pflegefachkraft-pruefung/README.md`, dazu `aufnehmen-verguetung-takte.cjs` (der Prüfer der Bühne, Exit 0/2)
7. `docs/screenshots/pfk-r5-verg-*` (aktueller Stand der Bühne), `pfk-r3-orte-*` (Einsatzorte-Leiste)

## Was in diesen Runden gebaut ist

| Runde | Was | Dateien |
|---|---|---|
| 3 | Ein Ziel: keine Seitensprünge (Bento-Textlinks, Start-Karten-Links, Hero-Zweitknopf raus), Kontakt-Sektion mit Standort raus | `PfkBento`, `PfkStart`, `PfkHero`, `berlin.astro`, Daten |
| 3 | Hero mobil: unter dem Foto nur die Bewertungszeile | `PfkHero`, CSS |
| 3 | Einsatzorte-Leiste „Hier kannst du arbeiten": 5 eigene animierte Icons | `PfkNetzwerk`, `PfkOrtIcon`, Treiber `[data-pfk-orte]` |
| 3 | Vergütungs-Bühne (Scrollytelling nach Immo Homies `/denkmal`): Säule baut sich auf, Zahl zählt auf 60 % | `PfkVerguetung`, `pfk-verguetung.css`, `leselinie.ts` (übernommen, unverändert) |
| 4 | Takt 4 „Dein Paket": 5 Extra-Karten mit animierten Icons, Ablage „Im Paket" · KI-Foto + echtes Zitat (Zeinab E.) entfernt | `PfkExtraIcon` |
| 5 | Takt 4 ohne Doppelung (nur der Satz klebt), Takt 5 Bewerbungskarte = Formularschritte, Takt 6 Bühne blendet aus, **Finale** zentriert mit Wortmarke und Knopf | `PfkVerguetung`, CSS, Daten |

**Takte der Bühne:** −1 Anlauf · 0–2 Säule · 3 Zahl 60 % · 4 Paket (Punkte 0–4) · 5 Bewerbungskarte · 6 Ausklang · danach das Finale.

## Gemessen (letzter Lauf, 26.09.2026 ~19:00, Load 1,9)

- `npx astro build`: Exit 0
- `aufnehmen-verguetung-takte.cjs`: **GRÜN**
  - alle Takte und Punkte in Chrome 1440×900, WebKit 390×664 und 375×553
  - Takt 6: Bühne mit Deckkraft 0
  - Finale: Knopf und Logo mittig
  - Gegenprobe: kein Foto, kein Zitat
- `pruefen-mobil-und-links.cjs`: **GRÜN**. CTA im 1. Bildschirm bei 4 Telefonhöhen, **17 Links, 0 führen weg**, 0 Anker ohne Ziel.
- `pruefen-querwischen.cjs`: 0 seitlich scrollbare Behälter.

## Known Gaps (ehrlich)

- **`npm run vorflug` ist NICHT gelaufen.** Der Owner hat es für diese Sitzung ausdrücklich ausgeschlossen („kein vorflug"). Ungeprüft sind damit Typen-Gate, Bildherkunft-Gate, Formular-Deckung (neue Sende-Stelle Form C auf dieser Seite) und HubSpot-Felder.
- **Kein echtes iPhone.** Geprüft ist nur in der WebKit-Emulation. WebKit meldet nach **Neuladen mitten in der Bühne** auf dem Handy Takt 5 oder 6 statt 2 (Desktop korrekt). Der Treiber rechnet aus der Lage; vermutlich stellt WebKit die Scrollposition vor dem Umbau der Höhen wieder her. Auf dem Gerät prüfen.
- **Wortmarke unscharf auf Retina:** Die Quelle `src/assets/persos-logo.webp` ist 300 px breit und wird bis 260 px gezeigt. **Material vom Owner angefordert:** SVG, oder PNG mit mindestens 1200 px.
- `docs/STATUS.html` fehlt im Projekt (globale Regel), `.planning/STATE.md` und `WORK_TREE.md` gibt es hier nicht.
- Dev-Modus liefert weiter überall 500 (`import { ReactNode }` ohne `type`, 8 Dateien). Vorschau nur über build + preview.

## Tech-Schuld

- Die Bühne hat viele kumulative Takt-Selektoren (`:is([data-takt="3"],…)`). Kommt ein Takt dazu, muss jede Liste mitwachsen: vorher `grep 'data-takt' pfk-verguetung.css`.
- Die Stapellage der Karten rechnet mit `calc()` aus `--j` und `--k` (gesetzt in `verguetungsBuehne`). `z-index: calc(…)` funktioniert nur mit ganzen Zahlen.
- `pfk-verguetung.webp` wird auf der Seite nicht mehr benutzt. Die Datei und ihr Eintrag in `bildherkunft.ts` bleiben als Nachweis. Ein Bildherkunft-Gate könnte „unbenutzt" melden; das ist gewollt.
- Die alten Aufnahmen `pfk-r3-verg-*-takt5` zeigen die verworfene Fassung mit Foto und Zitat. Sie bleiben nur als Verlauf.

## Blocker / offene Owner-Entscheidungen

1. **Freigabe der Seite (O1).** Erst dann: `noIndex: false`, Sitemap-Ausschluss raus, `vorflug`, Merge, Deploy, danach gegen die echte Adresse messen. **Nichts geht live ohne ausdrückliches Wort des Owners.**
2. **Wortmarke als SVG oder großes PNG** (Material, blockiert nur die Schärfe, nicht den Bau).
3. O4 bis O7 aus dem Vorgänger-Handoff sind unverändert offen, besonders **O7 Rechtsfehler auf Bestandsseiten**. Neu dazu: `PERSOS_STANDARD.md:337` nennt für steuerfreie Zuschläge § 3 Nr. 31 EStG, richtig ist § 3b EStG (die neue Seite nennt korrekt § 3b).
4. **O2 ist erledigt:** Das Zitat auf dem Vergütungsfoto ist entfallen (Runde 4).

## Anti-Carryover (NICHT wiederbeleben)

- **KI-Foto neben echter Bewertung einer echten Person**, egal wo (Owner: „wir sind keine Betrüger").
- Die Vergütungs-Chips (Runde 3) und die sichtbare Extras-Liste unter den Karten (Runde 4): Karte **und** Liste ist eine Doppelung.
- Den Knopf auf der Bewerbungskarte (Runde 4) und den Finale-Text links neben der Bühne.
- „Wunschdienste" als Kartenzeile (kein Feld im Formular).
- „bis zu 0 %" vor Takt 3.
- Seitensprünge: Textlinks im Bento, Links der Start-Karten, Zweitknopf im Hero, Kontakt-Sektion mit Standort.
- Handschrift und Häkchen unter dem Hero-Foto auf dem Handy.
- Eine nachgebaute Wortmarke in einer Schrift (gefälschte Marke).
- Alles aus dem Anti-Carryover des Vorgänger-Handoffs gilt weiter (Mockup-Platzhalter, fremde uncommittete Änderungen in `~/dev/persos`, `~/Downloads/AGENTS.md` gehört zu Altlandsberg).

## Env-Stand

- **Vorschau-Server läuft (Owner-Wunsch):** `astro preview` auf Port **4461**, PID 23620 (Kind 23639). Nach Code-Änderungen `npx astro build`, der Server liefert dann den neuen Stand. Beenden: `kill 23620 23639`.
- **Zweiter Server:** `python3 -m http.server` auf Port **4462**, PID 67627. Er zeigt das Bento-Grid `StatsSectionV2` vom 20.09. unter http://127.0.0.1:4462/vorschau-trust/#zahlen, aus einem Build im Scratchpad. Der Ordner verschwindet mit der Sitzung. Beenden: `kill 67627`. Neu bauen: `node scripts/vorschau-trust.mjs --nur-kopieren && npx astro build --outDir <ordner>; rm src/pages/vorschau-trust.astro`.
- Die Prüfskripte laden Playwright aus `~/.claude/skills/playwright-skill/node_modules` (WebKit vorhanden, Chrome über `channel: 'chrome'`).
- Maschine zuletzt: Load 1,9, Swap 832 MB frei von 9,2 GB.
- Gmail- und Google-Calendar-Konnektoren sind nicht autorisiert, für diese Arbeit nicht nötig.

## Prozess-Learnings

- **Die Bühne erzählt, der Text wiederholt nicht.** Braucht ein Scrollytelling Scrollweg, gehört er in leere Punkte, nicht in eine zweite Liste mit demselben Inhalt.
- **Ein echtes Zitat steht nie auf einem KI-Foto.** Neben einer Person liest sich jede Bewertung als ihre. Sternzahlen ohne Person sind unkritisch.
- **Eine Kartenzeile, die ein Formular beschreibt, kommt aus dem Formular** (`KarriereBewerbung.tsx:48-50`), nicht aus dem Gefühl.
- **Die Kamera lügt beim Timing:** Das Bild bei 450 ms zeigte den Endzustand. Erst eine Messung im Browser (`getComputedStyle` pro Frame) bewies, dass die Animation läuft.
- **Eine unsichtbare Spalte kann die sichtbare sprengen:** Die ausgeblendeten Chips waren 219 px hoch und drückten „über Tariflohn" aus der 210-px-Bühne. `grid-template-rows: minmax(0, 1fr)` hält die Zeile fest.
- **Eine Gegenprobe muss eng genug sein:** „keine Bilder" wurde durch die Wortmarke rot. Gemeint war „keine Fotos".
- **Mein Zeilenfilter auf CSS hat Regelreste stehen lassen.** Mehrzeilige Regeln nie zeilenweise löschen; danach Klammern zählen.

## Wiederverwendbare Werkzeuge

- `scripts/pflegefachkraft-pruefung/aufnehmen-verguetung-takte.cjs [zielordner]`: fährt jeden Takt und Punkt an, prüft Zahl, Karte, Bühnen-Deckkraft, Finale-Mitte und Gegenprobe; nimmt alles auf (Exit 0/2).
- `scripts/pflegefachkraft-pruefung/aufnehmen-einsatzorte.cjs`: Einsatzorte-Leiste vor, während und nach der Animation.
- `src/components/pflegefachkraft/leselinie.ts`: Treiber für jede weitere Bühne (Takt aus der Lage, Punkte je Schritt).

## Nächster konkreter Schritt

Der Owner sieht die Seite auf 4461 an. Danach:
- Kommt Feedback, wird es gebaut; Wortmarke tauschen, sobald das Material da ist.
- Kommt die Freigabe: Maschine prüfen → `npm run vorflug` im Hintergrund → Rotes beheben (wahrscheinlich die Deckung der Form C) → `noIndex: false` und Sitemap-Ausschluss raus → Owner-Wort für Merge und Deploy → danach gegen die echte Adresse messen.
