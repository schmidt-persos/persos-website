# HANDOFF 26.09.2026 · Seite „Pflegefachmann & Pflegefachfrau: Jobs in Berlin"

**Ort:** Worktree `~/dev/persos-pflegefachkraft`, Branch `feat/pflegefachkraft-berlin` (abgezweigt von `feat/trust-sektionen` @ `beeaa3f`).
**Stand:** gebaut in zwei Runden, 9 Commits, **nicht gepusht, nicht deployt, nicht gemergt**. Seite steht auf `noindex` und außerhalb der Sitemap.
**Route:** `/pflegekraefte/pflegefachkraft/berlin`

> **Aktueller Einstieg:** `docs/HANDOFF-2026-09-26-pflegefachkraft-runden-3-bis-5.md` (Runden 3–5, Stand abends). Diese Datei bleibt für O1–O7 und Runden 1–2.
>
> **Nachtrag Runde 4 (26.09.2026, spät):** Vergütungs-Bühne Takt 4 = „Dein Paket" (5 Extra-Karten mit animierten Icons,
> je Listenzeile eine), Takt 5 = „Bewirb dich jetzt" (Bewerbungskarte mit Knopf). KI-Foto + echtes Zitat entfernt, O2 erledigt.
> Konzept + Ergebnis: Abschnitt „Runde 4" im KONZEPT-Dokument, Aufnahmen `pfk-r4-*`.
>
> **Nachtrag Runde 3 (26.09.2026, abends):** Seitensprünge raus (17 Links, 0 führen weg), Kontakt-Sektion raus,
> Hero mobil entrümpelt, Einsatzorte-Leiste mit eigenen animierten Icons, Vergütungs-Bühne als Scrollytelling
> (Takte 0–5, Zahl zählt auf 60). Konzept + Ergebnis: Abschnitt „Runde 3" im KONZEPT-Dokument. Prüfskripte neu:
> `aufnehmen-verguetung-takte.cjs` (Exit 0/2), `aufnehmen-einsatzorte.cjs`. `npm run vorflug` weiterhin NICHT gelaufen.

## Boot-Manifest (in dieser Reihenfolge lesen)

1. `docs/HANDOFF-2026-09-26-pflegefachkraft-seite.md` (diese Datei)
2. `docs/KONZEPT-2026-09-26-pflegefachkraft-berlin.md` (Konzept Runde 1 mit Wortlaut, SEO, Defekten D1–D5; unten „Runde 2")
3. `docs/plaene/PLAN-2026-09-26-pflegefachkraft-runde-2.md` (Plan der zweiten Runde: Hierarchie, Querwischen, Prozess, Funnel)
4. `docs/mockups/2026-09-26-pflegefachkraft-berlin.png` (Owner-Mockup, zwei Spalten = eine Seite)
5. `src/data/pflegefachkraft-berlin.ts` (die EINE Quelle aller Texte, FAQ und Schema-Daten)
6. `src/pages/pflegekraefte/pflegefachkraft/berlin.astro` + `src/components/pflegefachkraft/` (Bau)
7. `scripts/pflegefachkraft-pruefung/README.md` (Prüfskripte)
8. `docs/screenshots/pfk-*` (Stand Desktop 1440 / Handy 390, erster Bildschirm in 5 Größen, Prozess-Animation)

## Was gebaut ist

| Teil | Datei(en) | Stand |
|---|---|---|
| 15 Sektionen nach Mockup | `src/components/pflegefachkraft/Pfk*.astro`, `pflegefachkraft.css`, `pflegefachkraft-seite.ts` | fertig, angesehen |
| Landing-Kopf/-Fuß (kein Menü, keine Wegleiter) | `PfkKopf.astro`, `PfkFuss.astro`; Pfad in `OHNE_SEITENRAHMEN`, `OHNE_FLOATING_CTA`, `OHNE_LOADER` (`src/layouts/BaseLayout.astro`) | fertig |
| Hero nach Seitenstil (gemessen an `FachkraefteHero.tsx`), mobil Foto trägt Titel | `PfkHero.astro` | fertig, CTA im 1. Bildschirm bei 360×640 · 375×553 · 390×664 · 430×740 |
| „So einfach geht's" mit 4 eigenen Icons + Animation | `PfkSchritte.astro`, `PfkProzessIcon.astro`, Treiber `prozessTreiber()` | fertig (Desktop Ablauf, Handy nach Scroll-Lage) |
| Bewertungen gestapelt, ohne Google-Links | `src/components/shared/GoogleReviews.astro` Prop `variante="landing"` | fertig, Standard für andere Seiten unverändert |
| Formular Form C, Darstellungsvariante | `src/components/karriere/KarriereBewerbung.tsx` Prop `variante="landing"` | fertig, Sendeweg unverändert |
| 11 KI-Fotos | `src/assets/pflegefachkraft/*.webp`, Herkunft `src/data/bildherkunft.ts` | fertig, alle mit „KI-generiert" |
| JobPosting + FAQPage + BreadcrumbList | `strukturierteDaten()` in der Datendatei | fertig, kein `baseSalary` |
| Sitemap-Ausschluss, 308 Hub-Pfad | `astro.config.mjs`, `vercel.json` | fertig |

## Known Gaps (ehrlich)

- **`npm run vorflug` ist NICHT gelaufen** — Swap 18,99 von 19,46 GB, Messung wäre nicht verlässlich. Ungeprüft sind damit: Typen-Gate, Bildherkunft-Gate, Formular-Deckung (neue Sende-Stelle auf dieser Seite!), HubSpot-Felder. **Erster Schritt der nächsten Sitzung.**
- Der Prüfstand (`scripts/verify-quiz-flows.mjs`) kennt die neue Seite noch nicht als Formular-Weg — das Deckungs-Gate kann deshalb rot werden. Dann einen Weg ergänzen (Form C, `defaultBerufsgruppe` „Pflegefachkraft (3-jährig)").
- Nicht auf einem echten iPhone geprüft, nur WebKit-Emulation. Der Owner meldete „seitlich schieben"; gemessen und behoben ist die Bewertungs-Sektion. Falls er eine andere Stelle meinte: Screenshot anfordern, nicht raten.
- Kein Freigabe-HTML (Mockup-Ausschnitt ↔ Render je Sektion) erstellt; Screenshots liegen einzeln vor.
- `docs/STATUS.html` gibt es in Persos nicht (globale Regel verlangt sie) — offen.
- Dev-Modus des Projekts liefert für JEDE Seite HTTP 500: acht Dateien importieren `ReactNode` als Wert statt `import type` (u. a. `src/components/ui/GradientButton.tsx:1`, `AnimatedSection.tsx:1`, `PayDisclaimerProvider.tsx:1`). Build ist grün. Vorschau deshalb über `astro build` + `astro preview`.

## Tech-Schuld

- `.pfk-kopf` (Sektionskopf) und der Landing-Kopf kollidierten im Namen → Landing-Kopf heißt `pfk-lkopf`. Beim Umbenennen drauf achten.
- Das Formular sitzt als React-Island (`client:visible`) in einer sonst statischen Seite; der Berufsgruppen-Select ist vor der Hydration leer (bestehend, auf allen Seiten gleich).
- Prüfskripte laden Playwright aus `~/.claude/skills/playwright-skill/node_modules` (kein Repo-Paket) und nutzen `channel: 'chrome'`.

## Blocker / offene Owner-Entscheidungen

1. **Freigabe der Seite** (O1 URL `/pflegekraefte/pflegefachkraft/berlin`) → erst dann `noIndex: false`, Sitemap-Eintrag raus, Merge, Deploy. **Nichts geht live ohne ausdrückliches Wort des Owners.**
2. O2 Zitat Zeinab E. auf dem Vergütungsfoto (Empfehlung: ja).
3. O4 „unbefristet ab Tag 1" — Repo widerspricht sich; bis dahin nur „sozialversicherungspflichtig angestellt".
4. O5 Ansprechpartnerin Lara mit Foto in der Betreuungs-Kachel?
5. O6 Stufe 2 Kannibalisierung (Canonical der GKP-Jobseite auf die neue Seite, Menüpunkt `headerJobs.ts` umhängen) nach 2 Wochen Indexierung.
6. **O7 Rechtsfehler auf bestehenden Seiten** (Empfehlung: sofort, eigener Commit): D1 `DreiWahrheiten.tsx:29` § 3 Nr. 31 EStG → § 3b EStG · D2 „Lohnfortzahlung ab Tag 1" (`FuerFachkraeftePage.tsx`) widerspricht § 3 Abs. 3 EFZG · D3 Firmenname im Formular „Persos Personal GmbH" statt „Persos Personal Services GmbH" · D6 JobPosting der Jobseiten meldet `baseSalary` 2.800–6.200 €/Monat ohne Beleg (`src/pages/jobs/[slug].astro`).

## Anti-Carryover (NICHT wiederbeleben)

- Mockup-Platzhalter: 030 555 788 0 · pflege@persos.de · Friedrichstraße 125 · „ab 26,00 €/Stunde" · „Über 2.000 Pflegekräfte" · Klinik-Logos (Charité, Vivantes, DRK, Helios, Sana, vitos) · erfundene Zitate (Sarah K., Lisa M., Markus S., Anna K.).
- Wörter „fair", „Wertschätzung", Gedankenstriche im Fließtext; der § 4 PflBG-Satz (vom Owner gestrichen).
- Runde-1-Hero mit langem Lead und Foto unter dem Text auf dem Handy; die sichtbaren Brotkrumen; der Website-Header/-Footer auf dieser Seite; das Bewertungs-Karussell auf dieser Seite.
- Bewertung „Bezahlung stimmt auch" (stammt vom Owner selbst, 2022).
- Die fremden uncommitteten Änderungen im Haupt-Checkout `~/dev/persos` (`FUNNEL-LANDKARTE.html`, `forms.json`, `quiz-flows.json`, `formc-sicherung-*.json`, `docs/praesentation/` …) — nicht anfassen, nicht stagen.
- `~/Downloads/AGENTS.md` gehört zu Altlandsberg, nicht zu Persos.

## Env-Stand

- Worktree `~/dev/persos-pflegefachkraft` mit eigenem `node_modules` (npm ci). Haupt-Checkout `~/dev/persos` auf `feat/trust-sektionen`, unverändert.
- **Vorschau-Server läuft absichtlich weiter** (Owner-Wunsch): `astro preview` Port **4461**, PID 23620 (Kind 23639). Beenden: `kill 23620 23639` (oder `npx astro preview stop` im Worktree). Nach Code-Änderungen: `npx astro build` — der Server liefert dann den neuen Stand.
- Dev-Server: nicht nutzbar (500, siehe Known Gaps).
- Higgsfield: Modell `gpt_image_2_5`, quality high, 2k; Guthaben zu Sitzungsbeginn 5.082 Credits.
- Playwright: Browser-Build des Skill-Pakets fehlt → `channel: 'chrome'`; WebKit `webkit_mac14_arm64_special-2251` vorhanden und funktioniert.
- Swap der Maschine fast voll (18,99/19,46 GB) — vor Messungen `uptime`, CPU-Idle, `sysctl vm.swapusage` prüfen.
- Gmail- und Google-Calendar-Konnektoren sind nicht autorisiert (claude.ai-Connector-Einstellungen), für diese Arbeit nicht nötig.

## Prozess-Learnings

- Skill `mockup-hero` MUSS bei jedem Mockup-Hero geladen werden; Regel 1 (Text = Seitenstil, per `getComputedStyle` gemessen) hätte Runde 2 erspart. → Memory `mobil-hierarchie-foto-traegt-titel`.
- Funnel-Seiten: Link-Inventur per Skript vor „fertig"; der Website-Header-CTA zeigte auf eine andere Seite. → Memory `funnel-seite-ohne-wegleiter`.
- Eine Überstand-Prüfung, die geclippte Behälter überspringt, findet ein Wisch-Karussell nie — erst die Prüfung auf seitlich scrollbare Behälter reproduzierte den gemeldeten Defekt (Gegenprobe Startseite rot).
- `| grep` hinter `astro build` maskiert den Exit-Code (Build war rot, Pipe meldete 0).
- Mehrzeiliger `export type` mit führendem `|` im Astro-Frontmatter bricht den Build („Unexpected |") → Typ in eigene `.ts`-Datei.
- Ganzseiten-Screenshot bei DPR 2 über ~16.000 px wiederholt den Seitenanfang (Aufnahmefehler, nicht Seitenfehler).

## Wiederverwendbare Werkzeuge

- `scripts/pflegefachkraft-pruefung/pruefen-mobil-und-links.cjs` — WebKit+Chrome, 4 Telefonhöhen, CTA/Foto/Überstand, Link-Inventur (Exit 0/2)
- `scripts/pflegefachkraft-pruefung/pruefen-querwischen.cjs <url>` — seitlich scrollbare Behälter (Exit 0/2)
- `scripts/pflegefachkraft-pruefung/messen-hero-stil.cjs` — Hero-Stiltabelle gegen /pflegekraefte
- `scripts/pflegefachkraft-pruefung/aufnehmen-*.cjs` — Sektions- und Animations-Screenshots

## Nächster konkreter Schritt

Maschine prüfen → bei freiem Swap im Worktree `npm run vorflug` im Hintergrund → Ergebnis-Tabelle lesen → ggf. Prüfstands-Weg für die neue Sende-Stelle ergänzen → Owner-Entscheidungen O1–O7 in EINER Nachricht vorlegen (Empfehlungen stehen oben) → erst nach „Freigabe" noindex aufheben, mergen, deployen.
