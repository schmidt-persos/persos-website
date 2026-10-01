# Lage — das Urteil (von Hand). Zahlen NUR als Platzhalter (doppelte geschweifte Klammern: datei.feld), nie getippt.
# Abschnittsueberschriften sind Anker des Generators — nicht umbenennen.

## Kennzahlen
{{seo-lokal.startseiteStellen}} | Stellenlinks im HTML der Startseite (vorher {{seo-lokal-vorher.startseiteStellen}})
{{seo-lokal.eingehendMedian}} | eingehende Links je Stelle, Median (vorher {{seo-lokal-vorher.eingehendMedian}})
{{seo-lokal.stellenOhneLinks}} | Stellen ohne internen Link (vorher {{seo-lokal-vorher.stellenOhneLinks}})
{{seo-lokal.jobPostingSeiten}} | Stellenseiten mit JobPosting
{{seo-lokal.befunde}} | Befunde SEO-Prüfer lokal (vorher {{seo-lokal-vorher.befunde}})
{{zeilen.codeZeilen}} | Zeilen eigener Code ({{zeilen.codeDateien}} Dateien)
{{zeilen.gesamtMitBibliotheken}} | Zeilen Code gesamt inkl. Bibliotheken
{{zeilen.dokuZeilen}} | Zeilen Projektdokumentation ({{zeilen.dokuDateien}} Dateien)

## Lage
**Was gerade wahr ist:** Die Website ist technisch gesund, aber Google sah die Wege zu den Stellen nicht — das Menü und die Reiter entstanden erst beim Darüberfahren bzw. Klicken, und Google klickt nicht. Welle 1 (Branch `feat/sichtbarkeit-welle-1`, **nicht gepusht**) schreibt diese Wege ins HTML, **ohne dass sich für Besucher ein Pixel ändert**. Live ist weiterhin der alte Stand.

Grundlage: `docs/KONZEPT-2026-10-01-sichtbarkeit.md` (Stufen 0–3, Belegregister mit Google-Zitaten, Wortlaut-Nachweis). Wie groß der Traffic-Verlust wirklich ist, weiß niemand, solange die Search-Console-Daten der **www**-Property fehlen.

## Nutzerwege
| Ampel | Kann … | Stand |
|---|---|---|
| 🟡 | … Google von jeder Seite aus die Pflege-Stellen finden? | lokal ja (Menü im HTML), **live noch nein** — wartet auf Push |
| 🟡 | … Google die Büro-Stellen (Buchhaltung, Intern) finden? | nein, kein Link irgendwo; nur sichtbar lösbar (Abklärung) |
| 🟢 | … eine Pflegekraft über das Menü eine Stelle öffnen? | ja, unverändert (Pixelvergleich, siehe Verlauf) |
| 🟡 | … eine Pflegekraft über das Menü die OTA-/OP-Stelle finden? | nein — fehlt im Menü (Datenfehler `headerJobs.ts`), sichtbar lösbar |
| 🟢 | … sich bewerben (alle Formularwege)? | ja, laut `vorflug` |
| ⚪ | … eine Pflegekraft PERSOS im Google-Jobs-Kasten sehen? | **ungeprüft** — Owner-Screenshot fehlt |
| ⚪ | … eine Klinik PERSOS bei „Pflegeleasing Berlin“ finden? | **ungeprüft** — www-Property-Daten fehlen |
| 🔴 | … eine Klinik auf `/einrichtungen` „Unsere Services“ benutzen? | nein, der Knopf springt ins Leere (`KlinikenHero.tsx:89-93`) |

## Features
| Funktion | gebaut | verdrahtet | befüllt | sichtbar (live) |
|---|---|---|---|---|
| Pflege-Menü im HTML (Stufe 0) | 🟢 | 🟢 | 🟢 | 🟡 nach Push |
| Reiter `/pflegekraefte` im HTML (Stufe 0) | 🟢 | 🟢 | 🟢 | 🟡 nach Push |
| Brotkrumen in Canonical-Schreibweise | 🟢 | 🟢 | 🟢 | 🟡 nach Push |
| Feld `offen` (geschlossene Stelle ohne JobPosting) | 🟢 | 🟢 | ⚪ alle offen, Owner-Bestätigung fehlt | 🟡 |
| SEO-Prüfer Stellen/Schema | 🟢 | 🟢 in `vorflug` | 🟢 | — |
| Stellenübersicht `/jobs/` (Stufe 3) | 🔴 | — | — | — |
| Seite Pflegefachkraft Berlin | 🟢 Branch | 🟡 | 🟢 | 🔴 nicht live |
| Ratgeber Pflegereform | 🟢 Branch | 🟡 | 🟡 Textfreigabe | 🔴 nicht live |

## Defekte
- 🔴 `/einrichtungen`: Knopf „Unsere Services“ zielt auf `#services`, die Marke gibt es nicht (`src/components/kliniken/KlinikenHero.tsx:89-93`) — sichtbare Korrektur, Abklärung.
- 🟡 OTA / OP-Schwester fehlt im Pflege-Menü: `src/data/headerJobs.ts` führt sie unter `fachkraefte-wb` statt `job-als-ota-op-schwester`.
- 🟡 Stellenseiten tragen ein FAQ-Schema, dessen Fragen nirgends auf der Seite stehen (`src/pages/jobs/[slug].astro`, `faqSchema`) — bewusst stehen gelassen, Owner-Entscheidung (Arbeitsvertrags-Satz).
- 🟡 Alle Stellen tragen dasselbe Gehalt 2.800–6.200 €/Monat im JobPosting (`[slug].astro`, `baseSalary`) — Google verlangt das tatsächliche Gehalt, keine Schätzung.
- 🟡 Büro-Stellen ohne internen Link (siehe Kennzahlen).

## Entscheidungen
- **E0 — Push Welle 1** (nur unsichtbare Änderungen, Layout-Fingerabdruck belegt): **vom Owner am 02.10. zurückgestellt** — erst kommen die Gehälter, dann gemeinsam.
- **E4 — Welche Stellen sind wirklich offen?** Geschlossene bekommen `offen: false`.
- **E4b/E3 — Gehälter je Stelle:** Owner liefert sie (angekündigt für 03.10.). Dann `baseSalary` je Stelle statt Einheitsspanne.
- **FAQ-Schema der Stellen entfernen?** Es bringt PERSOS nichts (FAQ-Rich-Results nur für Behörden/Gesundheit) und widerspricht Googles Regeln, trägt aber den Arbeitsvertrags-Satz. Empfehlung: entfernen.
- **G1 — Search Console www-/Domain-Property:** Zugang oder Exporte. Ohne sie ist kein Nutzen messbar.
- **G2 — Screenshot „Sitzwache Jobs Berlin“:** steht PERSOS im Jobs-Kasten?
- **Abklärung mit dem Auftraggeber:** alle sichtbaren Maßnahmen (Stufen 1–3) aus dem Konzept.

## Naechstes
1. Gehälter vom Owner einpflegen (`baseSalary` je Stelle, `vorflug`), dann Owner-Wort zu E0 → Push → `gate-seo --live` → Indexierung der früher verwaisten Stellen in der Search Console beantragen.
2. G1/G2 einholen; 4 Wochen messen (Konzept Teil 0.4).
3. Freigabe-Seite für den Auftraggeber: Stufe-2-Fixes zuerst (toter Knopf, OTA im Menü), dann Snippets und `/jobs/`.
4. Liegengebliebene Branches (Pflegefachkraft-Seite, Ratgeber) nach Freigabe live bringen.
