# Lage — das Urteil (von Hand). Zahlen NUR als Platzhalter (doppelte geschweifte Klammern: datei.feld), nie getippt.
# Abschnittsueberschriften sind Anker des Generators — nicht umbenennen.

## Kennzahlen
{{seo-lokal.startseiteStellen}} | Stellenlinks im HTML der Startseite (vorher {{seo-lokal-vorher.startseiteStellen}})
{{seo-lokal.eingehendMedian}} | eingehende Links je Stelle, Median (vorher {{seo-lokal-vorher.eingehendMedian}})
{{seo-lokal.stellenOhneLinks}} | Stellen ohne internen Link (vorher {{seo-lokal-vorher.stellenOhneLinks}})
{{seo-lokal.jobPostingSeiten}} | Stellenseiten mit JobPosting
{{seo-lokal.gehaltStellen}} | davon mit tatsächlichem Gehalt laut Owner (Rest: Feld weggelassen statt Schätzung)
{{seo-lokal.titelAbgeschnitten}} | Seitentitel mit „…“ abgeschnitten
{{seo-lokal.befunde}} | Befunde SEO-Prüfer lokal (vorher {{seo-lokal-vorher.befunde}})
{{zeilen.codeZeilen}} | Zeilen eigener Code ({{zeilen.codeDateien}} Dateien)
{{zeilen.gesamtMitBibliotheken}} | Zeilen Code gesamt inkl. Bibliotheken
{{zeilen.dokuZeilen}} | Zeilen Projektdokumentation ({{zeilen.dokuDateien}} Dateien)
{{seo-lokal.flaggschiffBefunde}} | Befunde Flaggschiff-Prüfer Seite Pflegefachkraft (18 Punkte)
{{seo-lokal.flaggschiffEingehend}} | Seiten, die auf die Seite Pflegefachkraft verlinken

## Lage
**Was gerade wahr ist (09.10.2026 nachts):** Live ist unverändert der alte Stand. Neu: die Lohn-Bühne ist in zwei Varianten warm umgebaut (Zweig `feat/pfk-lohnbuehne-motion`), der Owner wählt. Lokal liegt **ein** pushbarer Zweig `feat/flaggschiff-pflegefachkraft` (Worktree `~/dev/persos-flaggschiff`, ohne Upstream): Bens Paket vom 07.10. (Welle 1 + 5 freigegebene Punkte) **plus** die Seite Pflegefachkraft Berlin, von Ben am 09.10. abgesegnet, indexierbar, in der Sitemap, alle Knöpfe blau, Hero hell. `npm run vorflug` 11/11 grün auf dem Auslieferungsstand. **Wartet nur auf das Owner-Wort „hochladen“.**

Grundlage: `docs/AUFTRAG-2026-10-08-flaggschiff-pflegefachkraft.md` (Prüfkatalog 57 Punkte, Spam-Updates Aug/Sep 2026, SEO-Grundsätze G1–G13, Copy-Deck v2) und `docs/zeigen/flaggschiff-pflegefachkraft-2026-10-antwort-ben.md` (Bens Entscheidungen).

## Nutzerwege
| Ampel | Kann … | Stand |
|---|---|---|
| 🟡 | … Google von jeder Seite aus die Pflege-Stellen finden? | lokal ja (Menü im HTML), **live noch nein** — wartet auf „hochladen“ |
| 🟡 | … eine Pflegefachkraft die Seite Pflegefachkraft Berlin über Google finden? | lokal indexierbar, in der Sitemap, 2 Links führen hin; **live 404** bis „hochladen“ |
| 🟢 | … sich auf der Seite Pflegefachkraft bewerben? | Formular C, Knopf „Jetzt als Pflegefachkraft bewerben“, Knopf im ersten Bildschirm bei 8 Handygrößen (lokal) |
| 🟡 | … Google die Büro-Stellen (Buchhaltung, Intern) finden? | nein, kein Link irgendwo; nur sichtbar lösbar (Abklärung) |
| 🟢 | … sich bewerben (alle Formularwege)? | ja, laut `vorflug` |
| ⚪ | … eine Pflegekraft PERSOS im Google-Jobs-Kasten sehen? | **ungeprüft** — Owner-Screenshot fehlt |
| ⚪ | … eine Klinik PERSOS bei „Pflegeleasing Berlin“ finden? | **ungeprüft** — www-Property-Daten fehlen |
| 🔴 | … eine Klinik auf `/einrichtungen` „Unsere Services“ benutzen? | live nein; im Zweig behoben, wartet auf „hochladen“ |

## Features
| Funktion | gebaut | verdrahtet | befüllt | sichtbar (live) |
|---|---|---|---|---|
| Pflege-Menü im HTML (Stufe 0) | 🟢 | 🟢 | 🟢 | 🟡 nach Push |
| Reiter `/pflegekraefte` im HTML (Stufe 0) | 🟢 | 🟢 | 🟢 | 🟡 nach Push |
| Brotkrumen in Canonical-Schreibweise | 🟢 | 🟢 | 🟢 | 🟡 nach Push |
| Feld `offen` (geschlossene Stelle ohne JobPosting) | 🟢 | 🟢 | ⚪ alle offen, Owner-Bestätigung fehlt | 🟡 |
| SEO-Prüfer Stellen/Schema | 🟢 | 🟢 in `vorflug` | 🟢 | — |
| Gehalt im JobPosting nur tatsächlich (OTA, GKP, Krankenschwester) | 🟢 | 🟢 | 🟡 3 von 33, Rest wartet auf Owner | 🟡 nach Push |
| Sichtbare FAQ auf Stellen (Stufe 2) | 🟢 Zweig | 🟢 | 🟢 | 🔴 wartet auf Freigabe |
| Vergütungs-Block OTA (Stufe 2) | 🟢 Zweig | 🟢 | 🟢 | 🔴 wartet auf Freigabe |
| Klare Google-Texte 34 Seiten (Stufe 1) | 🟢 Zweig | 🟢 | 🟢 | 🔴 wartet auf Freigabe |
| Stellenübersicht `/jobs/` (Stufe 3) | 🔴 | — | — | — |
| Seite Pflegefachkraft Berlin | 🟢 Branch | 🟡 | 🟢 | 🔴 nicht live |
| Ratgeber Pflegereform | 🟢 Branch | 🟡 | 🟡 Textfreigabe | 🔴 nicht live |

## Defekte
Im Zweig `feat/flaggschiff-pflegefachkraft` behoben, live bis „hochladen“:
- 🔴 `/einrichtungen`: Knopf „Unsere Services“ ohne Ziel (`src/components/kliniken/KlinikenHero.tsx`).
- 🟡 OTA / OP-Schwester fehlt im Pflege-Menü (`src/data/headerJobs.ts`).
- 🟡 FAQ-Schema der Stellen ohne sichtbare Fragen.
- 🟡 Fünf Seitentitel mit „…“ abgeschnitten.
- 🟡 Einheitsgehalt 2.800–6.200 € im JobPosting aller Stellen.
Offen:
- 🟡 Pflege-Menü zeigt viele Stellen doppelt (z. B. „IMC“ und „FGKP IMC“) — nicht angefasst.
- 🟡 Büro-Stellen ohne internen Link.
- 🟡 GKP-Stelle (live) enthält „Wertschätzung“ (laut PERSOS_STANDARD 6.1 verboten) — nicht angefasst.
- 🟡 Website sagt „60 %“ und „38 %“ über Tarif (Inventur 30.09.) — nicht Teil dieser Runde.

## Entscheidungen
- **E-LB — Lohn-Bühne: Variante A „Goldene Stunde“ oder B „Lohn-Film“?** (beide gebaut auf `feat/pfk-lohnbuehne-motion`, Vorschau lokal, Entscheidungsseite `docs/OWNER-2026-10-09-lohnbuehne-wahl.html`; Empfehlung A). Danach Ben Vorher/Nachher.
- **E0 — „hochladen“**: Owner 09.10. nachts: **alles zusammen** (Bens Paket + Seite Pflegefachkraft + Lohn-Bühne), erst nach Wahl und Bens Ja. Push dann von `feat/pfk-lohnbuehne-motion` (ohne Vorschau-Commit).
- **Lohn bei Google (GKP-Stelle):** steht „genau 27,75 €“; Owner-Text sagt „bis zu 27,75 €“. So lassen?
- **FAQ „Erfährt mein jetziger Arbeitgeber davon?“** nur mit Owner-Bestätigung.
- **Löhne je Berufsgruppe für den Vergütungs-Block** (Ben 07.10.: Ja): Anfrage liegt bei Ben.
- **E4 — Welche Stellen sind wirklich offen?** · **G1 — Search Console www-Property** · **G2 — Screenshot „Sitzwache Jobs Berlin“**.

## Naechstes
1. Owner wählt A oder B → andere Variante und Vorschau-Commit entfernen → Ben Vorher/Nachher (Zeigen-Vorlage) → `npm run vorflug`.
2. Owner-Wort „hochladen“ → Push → `gate-seo --live` (45 s Abstand) → Seite live messen (200, indexierbar, Sitemap, Formular, Lohn-Bühne).
3. Owner reicht `sitemap-index.xml` in der Search Console ein und beantragt die Prüfung der neuen Seite.
4. jev-seo einmal von außen; danach PostHog (Bauweise Immo Homies).
