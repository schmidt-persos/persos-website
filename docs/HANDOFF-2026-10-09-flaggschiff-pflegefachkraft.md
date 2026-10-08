# HANDOFF 09.10.2026 · Flaggschiff-Seite Pflegefachkraft Berlin fertig, wartet auf „hochladen“

**ORT:** `~/dev/persos-flaggschiff` · **ZWEIG:** `feat/flaggschiff-pflegefachkraft` (ohne Upstream, **nicht gepusht**, HEAD siehe `git log -1`)
**Live:** unverändert (`origin/main` = `ea1d41d`). Ein Push dieses Zweigs ist ein sauberer Fast-Forward.

## Boot-Manifest (in dieser Reihenfolge, zusammen ≈ 20 KB)

1. `.claude/skills/persos-bauen/SKILL.md` — Projekt-Skill, **jetzt im Repo** (danach `references/FALLEN.md` P01–P20 nur per `grep`, `references/PRUEFSTAND.md`)
2. diese Datei
3. `docs/zeigen/flaggschiff-pflegefachkraft-2026-10-antwort-ben.md` — Bens Entscheidungen 09.10. und die Regel „keine Annahme als Aussage“
4. `src/data/pflegefachkraft-berlin.ts` — die EINE Quelle aller Texte der Seite

Bei Bedarf, nur abschnittsweise per `grep`: `docs/AUFTRAG-2026-10-08-flaggschiff-pflegefachkraft.md` (75 KB: Prüfkatalog 57 Punkte, Spam-Updates, Grundsätze G1–G13 mit Quellen, Copy-Deck v2).

## Stand (gebaut)

| Was | Stand |
|---|---|
| Bens Paket 07.10. (Welle 1 unsichtbar + 5 Punkte) | im Zweig, abgesegnet |
| Seite `/pflegekraefte/pflegefachkraft/berlin` | im Zweig, Ben 09.10. abgesegnet (5× Ja, 2× Nein umgesetzt), **indexierbar + in der Sitemap** |
| Owner-Lohn | Hero „Bis zu ca. 33,05 €* pro Stunde“, Sternchen = Owner-Text zum Vergleichswert (Variante `vergleichswert` im `PayDisclaimerProvider`). 27,75 € steht **nicht** auf der Seite (Ben Nein). |
| Texte | Copy-Deck v2 ohne Floskeln, Wer-ist-Persos-Satz, Zeitarbeit benannt, § 4 PflBG (`PARAGRAF4 = true`), alte Vorteile-Überschrift (Ben) |
| Owner-Durchsicht 09.10. | „pro Stunde“ statt langer Zeile, Handschrift im Hero weg, „Bewirb dich jetzt als Pflegefachkraft.“, Formular-Knopf „Jetzt als Pflegefachkraft bewerben“ (Prop `absendenText`), **Hero hell** (weißer Verlauf), **alle Knöpfe blau** (`pfk-btn--blau`, im Finale `pfk-btn--leucht`) |
| Schema der Seite | nur FAQPage, ohne Lohnwerte; kein JobPosting, kein BreadcrumbList |
| Links hin | Reiter „Examinierte Pflegefachkräfte“ auf `/pflegekraefte` + Hinweis auf der GKP-Stelle |
| Prüfer | Flaggschiff-Prüfer in `scripts/gate-seo.mjs` (18 Punkte, 0 Befunde), `vorflug` **11/11** auf HEAD-Stand der Seite (Commit `962225f`), Seitenprüfer Handy/Links und Lohn-Bühne grün |
| Statusseite | `docs/STATUS.html` neu gebaut (Lage, Nutzerwege, Entscheidungen, Verlauf) |
| Freigabe-Seite für Ben | `docs/ZEIGEN-2026-10-09-flaggschiff-pflegefachkraft.html` (Antworten liegen vor) |
| Aufnahmen | `docs/screenshots/flaggschiff-2026-10/{vorher,nachher,final}` (Stand vor dem blauen Hero) |

## Nächster Schritt (konkret)

1. **Owner-Wort „hochladen“** → `git push origin feat/flaggschiff-pflegefachkraft:main` → 45 s warten → `node scripts/gate-seo.mjs --live` → Seite live messen (`curl -sI` 200, kein noindex, in `sitemap-0.xml`) → Bild der Live-Seite (Computer + Handy). Danach Owner: Sitemap in der Search Console einreichen + URL-Prüfung der neuen Seite.
2. **Neue Aufgabe (Owner 09.10.):** Die Scroll-Animation der Seite (Lohn-Bühne, Einblendungen) im „neuen Cloud-/Motion-Graphics-Stil“. **Erst Plan-Modus mit Konzept** (Wireframes je Takt Computer/Handy, Bewegungstabelle, Reichweite Safari/Firefox, reduzierte Bewegung). **Zuerst beim Owner klären, welcher Stil gemeint ist** (Referenz-Video/-Seite). Mögliche Quelle, nicht angenommen: Stilfamilien der Motion Engine (`~/dev/motion-engine`, `registry/STYLE_FAMILIES.json`). Die Bühne: `src/components/pflegefachkraft/PfkVerguetung.astro`, `pfk-verguetung.css`, `leselinie.ts`, Prüfer `aufnehmen-verguetung-takte.cjs`.
3. Danach: jev-seo einmal von außen (Scratchpad, ohne Schlüssel), PostHog (Bauweise Immo Homies: erst nach Zustimmung laden, Schlüssel + Datenschutz-Absatz nur zusammen; vorher Datenschutzerklärung um GTM/GA4/Ads/HubSpot ergänzen).

## Blocker / offene Owner-Entscheidungen

- 🔴 **„hochladen“** (ein Push bringt Bens Paket + Seite live)
- 🔴 **Welcher Motion-Graphics-Stil** für die Scroll-Animation (Referenz)
- 🟡 GKP-Stelle bei Google: „genau 27,75 €“ vs. Owner-Text „bis zu 27,75 €“ — so lassen?
- 🟡 FAQ „Erfährt mein jetziger Arbeitgeber davon?“ nur mit Owner-Bestätigung
- 🟡 Search-Console-Zugang www-Property (G1), Jobs-Kasten-Screenshot (G2), welche Stellen offen (E4), Löhne je Berufsgruppe (bei Ben)
- 🟡 Datenschutzerklärung nennt GTM, GA4, Google Ads, HubSpot nicht (Befund 08.10., `src/components/pages/DatenschutzPage.tsx`) — vor PostHog Pflicht

## Known Gaps

- Nach dem blauen Hero gibt es keine neue Vorher/Nachher-Seite für Ben (Owner hat es selbst angesehen und entschieden).
- Die Aufnahmen unter `docs/screenshots/flaggschiff-2026-10/final` zeigen noch die orangen Knöpfe und den dunklen Handy-Hero.
- Formular-Absendung auf der Seite Pflegefachkraft wird von `verify-quiz-flows` nicht befahren (gleiche Komponente ist über andere Seiten geprüft).
- WebKit: nach Neuladen mitten in der Lohn-Bühne steht am Handy Takt 6 statt 2 (bekannt seit 26.09., nur Emulation).
- GKP-Stelle (live) enthält „Wertschätzung“ (laut PERSOS_STANDARD verboten), Menü-Doppelungen, Büro-Stellen ohne Link, 60 % vs. 38 % auf anderen Seiten — nicht angefasst.

## Tech-Schuld

- Zwei Blautöne: `pfk-btn--blau` (sky-500→blue-600) und Formular `GradientButton variant="blue"` (blue-500→blue-700) — fast gleich, nicht identisch.
- Floskel-Ausnahme „Mehr als nur ein Job“ steht als Kommentar in `gate-seo.mjs` (Ben-Entscheid).
- `docs/vorlage/zeigen-bauen.mjs` liegt nur untracked im Haupt-Checkout `~/dev/persos` (fremder Stand) — Vorlage gehört eigentlich ins Repo.
- Statusseite ist noch v1 (Vorlage `projekt-statusseite` v2 nicht übernommen).

## Anti-Carryover (NICHT wiederbeleben)

- **Nicht** `feat/pflegefachkraft-berlin` mergen (trägt Danke-Seite, Quiz-Konzept, Vertrauens-Sektionen, nie freigegeben).
- **Nicht** den Aufklapper mit 27,75 € zurückholen, **nicht** „Dein freier Tag bleibt frei / Deine Dienste planst du selbst“, **nicht** „200+ Einrichtungen“ (Ben Nein).
- **Nicht** Bewertungen umsortieren (Zusage im Fuß der Bewertungen).
- **Nie** 33,05 €, 36,66 €, 27,75 € oder „60 %“ in strukturierte Daten.
- **Nicht** jev-ultrafast, Jev/TypeSafe, Leadpipe, lemlist (abgelehnt).
- Uncommittete Fremd-Dateien im Haupt-Checkout `~/dev/persos` (`docs/ZEIGEN-2026-10-07-lage.html`, `docs/vorlage/`, Messdateien) nicht anfassen.
- Worktree `~/dev/persos-indexierung` ist entfernt; Zweig `feat/indexierung-livegang` ist eine Teilmenge dieses Zweigs.

## Env-Stand

- Kein eigener Server läuft (Vorschauen auf 4481/4483/4485/4487 beendet). Port 4471 gehört einer fremden Sitzung.
- `.env` (HubSpot-Token) im Worktree vorhanden, gitignored, `chmod 600`.
- `node_modules` installiert (`npm ci`). Playwright aus `~/.claude/skills/playwright-skill` (1.59.1, Chrome).
- Seitenprüfer brauchen `PFK_URL=http://localhost:<port>/pflegekraefte/pflegefachkraft/berlin` + eigene `npx astro preview --port <frei>` (Port aus der Startzeile lesen, danach beenden).

## Prozess-Learnings

- Owner-Material zur Zahl kritisch lesen: „33,05 €“ war Vergleichswert, „27,75 €“ der echte Lohn — der Owner hatte beides verwechselt; die Rückfrage mit beiden Zitaten hat es geklärt.
- Ein freigegebenes Konzept deckt keine Abweichung, die der Owner nicht sehen konnte (§ 4-Satz, Bewertungs-Reihenfolge) → als eigene Frage vorlegen.
- Empfehlungen an der echten Seite prüfen, bevor sie ausgesprochen werden („alle Knöpfe blau“ hätte im dunklen Finale versagt).
- Jede Messung einmal auf dem Auslieferungsstand; nach jeder sichtbaren Änderung `vorflug` erneut (dreimal an diesem Tag, jedes Mal 11/11).

## Wiederverwendbare Werkzeuge

- `scripts/gate-seo.mjs` Abschnitt 6 (Flaggschiff-Prüfer, lokal und `--live`)
- `docs/werkzeuge/vorher-nachher/flaggschiff-aufnahmen.mjs <dist-seite> <dist-rest> <ziel>`
- `node ~/dev/persos/docs/vorlage/zeigen-bauen.mjs docs/zeigen/<x>.json docs/ZEIGEN-<datum>-<x>.html`
- `PFK_URL=… node scripts/pflegefachkraft-pruefung/{pruefen-mobil-und-links,aufnehmen-verguetung-takte}.cjs`

## Skill-Pflege

- **Umzug:** `persos-bauen` liegt jetzt im Repo (`.claude/skills/persos-bauen/`, Commit `b4ef4c9`); global nur Verweis, Wegweiser aktualisiert (`~/.claude/skills` Commit `4bf7cee`).
- **Aufgenommen:** Regel „keine Annahme als Aussage“ (Ben), Bewertungs-Zusage unantastbar, JobPosting nur auf Stellenseiten, Vergleichswerte nie im Schema, Spam-Updates Aug/Sep 2026, Zeigen-Ablauf für Ben, `.env` im Worktree; Fallen P11–P20; Prüfstand Flaggschiff-Prüfer, Aufnahmen, Zeigen-Vorlage.
- **Bewusst nicht aufgenommen:** Einzelheiten der Lohn-Zahlen (Sitzungsstand, steht hier und im Antwort-Dokument), die Spam-Update-Daten selbst (stehen mit Quellen im Auftrag), Farbwerte des blauen Hero (stehen im CSS-Kommentar).
