# HANDOFF 09.10.2026 · Lohn-Bühne warm, zwei Varianten zur Wahl — wartet auf Owner „A“ oder „B“

**ORT:** `~/dev/persos-flaggschiff` · **ZWEIG:** `feat/pfk-lohnbuehne-motion` (auf `feat/flaggschiff-pflegefachkraft`, ohne Upstream, **nichts gepusht**)
**Live:** unverändert (`origin/main` = `ea1d41d`). Owner-Entscheid 09.10. nachts: **alles geht zusammen live** (Bens Paket + Seite Pflegefachkraft + Lohn-Bühne), erst nach Owner-Wahl und Bens Ja, und nur auf „hochladen“.

## Boot-Manifest (in dieser Reihenfolge, zusammen ≈ 25 KB)

1. `.claude/skills/persos-bauen/SKILL.md` — Projekt-Skill (Fallen P01–P26 nur per `grep` in `references/FALLEN.md`, Prüfstand in `references/PRUEFSTAND.md`)
2. `.claude/skills/persos-oberflaeche/SKILL.md` — **neu**: Material der Seite, warm statt dunkler Bänder, Bewegungsregeln, Gestaltungsfallen aus den Kritiker-Runden
3. diese Datei
4. `docs/KONZEPT-2026-10-09-lohnbuehne-motion.md` — **nur** den „Nachtrag“ am Ende (Abweichungen) und Teil IV § 12 (Tasks T9–T12) per `grep -n "Nachtrag\|T9\|T10\|T11\|T12"`

## Stand (gebaut)

| Was | Stand |
|---|---|
| Konzept | Art-Direction mit der Motion Engine (Stilfamilie UI-Produktfilm, Lexikon, Regiebuch V2, PSYCHOLOGIE), 2 Varianten × 15 Einstellungen mit Wireframes, Owner-Freigabe 09.10. (zweite Fassung) — `docs/KONZEPT-2026-10-09-lohnbuehne-motion.md` + Nachtrag |
| Variante A „Goldene Stunde“ | `pfk-vb-licht.css`: Fläche wird je Takt leicht wärmer, **Lichtdom** auf dem Horizont wächst mit `--t`, Blöcke und Karten steigen hinter dem Horizont auf, Zahl allein beim Höhepunkt, Finale **Bernstein-Abend** mit weißem Logo im Lichthof, kurzer Morgen ins Weiß |
| Variante B „Lohn-Film“ | `pfk-vb-film.css`: Satzpunkt der H2 fliegt in die Bühne (`punktFlug`), Punkt füllt die Lohnleiste, Chips docken an, Punkt öffnet sich zu **weichem Licht** mit „60 %“, Paket-Karte mit orangen **Haken**, Verwandlung in die Bewerbungskarte (Haken grün), Logo im Lichthof, alles hell |
| Gemeinsam | `pfk-verguetung.css` (kein Kasten, `@property --grund`, Körnung, Wörter aus Masken), `PfkVerguetung.astro` (Props `daten`, `variante`; Finale außerhalb `.container`), `leselinie.ts` Option `fluss` (`--t`), `pflegefachkraft-seite.ts` (Zeilen, Zähler, Flug), `VERGUETUNG.wechsel` + Typ `VerguetungDaten` |
| Vorschau | `/vorschau/lohnbuehne-licht` und `/vorschau/lohnbuehne-film` (eigener Commit `ab41d3b`, noindex, `SITEMAP_EXCLUDE`) |
| Prüfer | `scripts/pflegefachkraft-pruefung/pruefen-lohnbuehne-waerme.cjs` (P1–P12 × 15 Einstellungen × Chrome 149/WebKit 26.4/Firefox 151 × 1440/390/375): **beide Varianten grün**; Gegenprobe 1 (`acda406`) rot P1–P3; Gegenprobe 2 (`--defekt`) rot P1, P2, P3, P4, P7, P10. `aufnehmen-verguetung-takte.cjs` grün für A und B. `npm run vorflug` **11/11** (auf dem Vorschau-Stand) |
| Kritiker | drei Runden (je neuer Agent, nur Standbilder): Runde 2 und 3 **A 6/10, B 5/10**; Befunde eingearbeitet (Nachtrag im Konzept) |
| Owner-Seite | `docs/OWNER-2026-10-09-lohnbuehne-wahl.html` (A/B mit Stärken/Schwächen, Empfehlung A, Filmstreifen); Filmstreifen auch in `~/Downloads/Lohnbuehne-A-Goldene-Stunde-Filmstreifen.jpg` und `…-B-Lohn-Film-Filmstreifen.jpg` |
| Statusseite | `docs/STATUS.html` neu gebaut (Lage, Entscheidung E-LB, Verlauf) |

## Nächster Schritt (konkret)

1. **Owner sagt „A“ oder „B“** (plus ggf. ein Satz, was zum „Banger“ fehlt).
2. T9: Verlierer-Variante vollständig entfernen — CSS-Datei (`pfk-vb-licht.css` bzw. `pfk-vb-film.css`), ihren `import` und alle `{licht && …}`/`{film && …}`-Zweige in `PfkVerguetung.astro`, den `variante`-Prop-Standard auf die Gewinnerin; bei B auch `punktFlug` bleibt, bei A entfällt `punktFlug` + Zeilen-Logik in `pflegefachkraft-seite.ts`. Vorschau-Commit `ab41d3b` zurücknehmen (`git revert ab41d3b`), `grep -rn "data-variante\|vorschau" src astro.config.mjs` prüfen.
3. Prüfer erneut: `pruefen-lohnbuehne-waerme.cjs` gegen die echte Seite (`PFK_URL=…/pflegekraefte/pflegefachkraft/berlin`), volle Matrix im Hintergrund; `aufnehmen-verguetung-takte.cjs <scratchpad>`.
4. T10: Ben Vorher/Nachher über die Zeigen-Vorlage (`node ~/dev/persos/docs/vorlage/zeigen-bauen.mjs docs/zeigen/lohnbuehne-2026-10.json docs/ZEIGEN-2026-10-xx-lohnbuehne.html`, 3 Karten: Aufbau, 60 %, Finale; Vorher-Bilder: `docs/screenshots/pfk-r4-verg-*`, `pfk-r5-verg-desktop-finale.jpg`). Antwort wörtlich nach `docs/zeigen/lohnbuehne-2026-10-antwort-ben.md`.
5. T11: `npm run vorflug` einmal auf dem Auslieferungsstand; Zeitstempel-Dateien zurücksetzen.
6. T12: nur auf „hochladen“: `git push origin feat/pfk-lohnbuehne-motion:main` (Fast-Forward), 45 s, `node scripts/gate-seo.mjs --live`, live messen; danach Owner: Sitemap + URL-Prüfung in der Search Console.

## Blocker / offene Owner-Entscheidungen

- 🔴 **E-LB: Variante A oder B** (Empfehlung A) — blockiert T9–T12
- 🔴 **„hochladen“** — erst nach Wahl und Bens Ja; alles zusammen
- 🟡 Ben: Vorher/Nachher der Bühne (sichtbare Änderung, Stufe 2)
- 🟡 aus dem vorigen Handoff weiter offen: GKP bei Google „genau“ vs. „bis zu 27,75 €“ · FAQ „Erfährt mein Arbeitgeber davon?“ · Search-Console-Zugang www · Datenschutzerklärung (GTM/GA4/Ads/HubSpot) vor PostHog · jev-seo einmal von außen

## Known Gaps

- **Kein „Banger“-Urteil der Kritiker**: sie sahen nur Standbilder (A 6/10, B 5/10). Die Bewegung kann nur der Owner beurteilen.
- B, kleines Handy (≤ 600 px hoch): Leiste liegt bei 74 %, die Startlage des Lichtkreises (`--kreis-dx/dy`) ist noch auf 66 % gerechnet → kleiner Versatz beim Öffnen.
- Der Zahl-Anker „bis zu 60 %“ in Takt 4 (Konzept) entfiel; der Satz zur 60 steht mit Treiber nur noch im Absatz links (`.pfk-vb.ist-js .pfk-vb__zusatz { display: none }`).
- `vorflug` lief auf dem Vorschau-Stand (mit `/vorschau`-Seiten) — nach T9 erneut.
- WebKit: Neuladen mitten in der Bühne steht am Handy auf Takt 6 statt 2 (bekannt seit 26.09., nur Emulation).
- Seitenweite schwebende Knöpfe überdecken am Handy Fließtext (nicht Teil dieser Arbeit, Kritiker-Hinweis).
- Leistung von `--t` je Bild (Stil-Neuberechnung der Sektion) auf alten Handys nicht gemessen.

## Tech-Schuld

- Zwei Varianten nebeneinander (CSS + Markup-Zweige) bis zur Wahl.
- Prüfer startet Chromium/Firefox über `~/dev/pflegelohn-check/node_modules/playwright-core` (1.61.1), weil `playwright-skill` 1.59.1 die installierten Builds nicht findet (P24).
- Filmstreifen-JPGs je ≈ 0,8 MB im Repo (`docs/screenshots/lohnbuehne-2026-10/`).
- Nach der Wahl liegen in `pfk-verguetung.css` Regeln, die nur eine Variante nutzt (z. B. `.pfk-vb__zeile`-Icon-Selektoren für B) — mit der Verliererin aufräumen.

## Anti-Carryover (NICHT wiederbeleben)

- **Nicht** die alte Navy-Bühne (Stand `acda406`) als Basis; **nicht** den orangen Kreis mit weißer 60 (Rabatt-Aufkleber), **nicht** Schalter in der Paket-Karte, **nicht** die Startkarte „Karte wird Seite“, **nicht** Sonne als wandernden Ball, Mond, Sterne, gestrichelten Platzhalter, Navy- oder Aubergine-Nacht.
- **Nicht** vorab `feat/flaggschiff-pflegefachkraft` allein hochladen (Owner: alles zusammen).
- **Nicht** `feat/pflegefachkraft-berlin` mergen; Aufklapper 27,75 €, „Deine Dienste planst du selbst“, „200+ Einrichtungen“ nicht zurückholen; Vergleichswerte nie ins Schema; Bewertungen nie umsortieren.
- Fremde uncommittete Dateien im Haupt-Checkout `~/dev/persos` und in `~/.claude/skills` (`CLAUDE-GLOBAL.md`, `behoerdenkompass-formulare/SKILL.md`) nicht anfassen.

## Env-Stand

- **Vorschau-Server läuft absichtlich weiter** (für die Owner-Wahl): `npx astro preview --port 4511`, PID in `/private/tmp/…/scratchpad/preview.pid` (zuletzt 68655). Nach der Wahl beenden: `p=$(lsof -tiTCP:4511 -sTCP:LISTEN); kill $p`. Port 4501 (Altstand-Server) ist beendet.
- `dist/` = Stand nach `vorflug` (Vorschau-Commit enthalten).
- `.env` im Worktree vorhanden (HubSpot), `node_modules` installiert, `sharp` aus dem Projekt.
- Playwright: Chrome 149 / Firefox 151 über playwright-core 1.61.1 (`~/dev/pflegelohn-check`), WebKit 26.4 über `~/.claude/skills/playwright-skill`.

## Prozess-Learnings

- Erster Plan wurde abgelehnt („wie ein Art Director … screen for screen … Motion Engine“): Bei Motion-Konzepten zuerst die Engine auswerten (STYLE_FAMILIES, LEXICON, PATTERNS, RECIPES, PSYCHOLOGIE, Regiebuch-Schema) und **jeden Zustand je Variante** als eigenen Bereich zeichnen.
- Der neue Prüfer hatte sechs Messfehler, bevor sein Urteil zählte (P21, P22, P26 im Skill): jedes Ergebnis, das dem Bild widersprach, zuerst gegen das Werkzeug geprüft — und die Gegenprobe deckte eine echte Lücke auf (P10 sah überdeckten Text nicht).
- Kritiker-Runden mit neuem Agenten fanden, was Messwerte nicht sehen (Rabatt-Aufkleber, Textsalat, Apricot-Band). Nach Runde 3 stagnierten die Noten → Standbilder reichen nicht, der Owner muss die Bewegung sehen.
- Lange Läufe in den Hintergrund, Ende per `until`-Schleife abwarten; bei Last > 16 nicht messen (Spotlight indizierte die neuen Bilder).

## Wiederverwendbare Werkzeuge

- `scripts/pflegefachkraft-pruefung/pruefen-lohnbuehne-waerme.cjs` (P1–P12, `--bilder`, `--defekt`, `--nur`)
- `scripts/pflegefachkraft-pruefung/filmstreifen-lohnbuehne.cjs <bilder> <ziel.jpg> "<Titel>"`
- Kritiker-Auftrag: Vorlage siehe `persos-oberflaeche` § 5 (neuer Agent, nur Bilder + Owner-Wortlaut + Vorbilder, Note 1–10)
- `leselinie({ fluss: true })` für mitlaufende Werte an jeder Scroll-Bühne

## Skill-Pflege

- **Aufgenommen in `persos-bauen`:** Fallen P21 (smooth scroll in Messskripten), P22 (Kontrast aus Pixeln richtig messen), P23 (großer box-shadow → Rechteckkante), P24 (Playwright-Fassung ↔ Browser), P25 (Takt-Prüfer schreibt sonst in fremden Worktree), P26 (Textersetzung über Pfade, zsh-Wortteilung); Prüfstand-Abschnitt „Lohn-Bühne“ (Befehle, Gegenproben, Kritiker-Runde, Last); SKILL.md § 3a (Design-Skill laden, Vorschau-Commit-Regel).
- **Neu angelegt: `persos-oberflaeche`** (Projekt hatte keinen Design-Skill): Material der Seite, warm statt Band, Bewegungsregeln, acht Gestaltungsfallen aus den Kritiker-Runden, Ablauf für Bühnen. Im Wegweiser eingetragen (`~/.claude/skills` Commit `59f61da`).
- **Bewusst nicht aufgenommen:** die konkreten Farbwerte je Takt und die Noten der Kritiker (Sitzungsstand, steht hier und im Konzept-Nachtrag); die Engine-Belege im Einzelnen (stehen im Konzept Teil I § 2).
