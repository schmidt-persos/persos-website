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

## Lage
**Was gerade wahr ist:** Live ist unverändert der alte Stand. Lokal liegen zwei Zweige, **beide nicht gepusht**:
`feat/sichtbarkeit-welle-1` (für Besucher unsichtbar: Wege zu den Stellen im HTML, Gehalt im JobPosting nur noch, wo der Owner es tatsächlich genannt hat) — pushbar, sobald der Owner das Wort gibt.
`feat/sichtbarkeit-stufe-1-2` (darauf aufbauend, **sichtbare** Vorschläge) — **Ben hat am 07.10. alle fünf Punkte freigegeben**; der Zweig ist damit vollständig abgesegnet und wartet nur noch auf das Push-Wort.

Grundlage: `docs/KONZEPT-2026-10-01-sichtbarkeit.md` (Stufen 0–3, Belegregister mit Google-Zitaten, Wortlaut-Nachweis). Wie groß der Traffic-Verlust wirklich ist, weiß niemand, solange die Search-Console-Daten der **www**-Property fehlen.

## Nutzerwege
| Ampel | Kann … | Stand |
|---|---|---|
| 🟡 | … Google von jeder Seite aus die Pflege-Stellen finden? | lokal ja (Menü im HTML), **live noch nein** — wartet auf Push |
| 🟡 | … Google die Büro-Stellen (Buchhaltung, Intern) finden? | nein, kein Link irgendwo; nur sichtbar lösbar (Abklärung) |
| 🟢 | … eine Pflegekraft über das Menü eine Stelle öffnen? | ja, unverändert (Pixelvergleich, siehe Verlauf) |
| 🟡 | … eine Pflegekraft über das Menü die OTA-/OP-Stelle finden? | live nein; auf Zweig `stufe-1-2` ja (Freigabe Punkt 2) |
| 🟢 | … sich bewerben (alle Formularwege)? | ja, laut `vorflug` |
| ⚪ | … eine Pflegekraft PERSOS im Google-Jobs-Kasten sehen? | **ungeprüft** — Owner-Screenshot fehlt |
| ⚪ | … eine Klinik PERSOS bei „Pflegeleasing Berlin“ finden? | **ungeprüft** — www-Property-Daten fehlen |
| 🔴 | … eine Klinik auf `/einrichtungen` „Unsere Services“ benutzen? | live nein (Knopf springt ins Leere); auf Zweig `stufe-1-2` behoben (Freigabe Punkt 1) |
| 🟡 | … eine OTA-Bewerberin sehen, was sie verdient? | live nein; auf Zweig `stufe-1-2` Vergütungs-Block nach Owner-Text (Freigabe Punkt 3) |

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
Alle unten sind auf Zweig `feat/sichtbarkeit-stufe-1-2` behoben und von Ben freigegeben (07.10.); live bestehen sie bis zum Push weiter.
- 🔴 `/einrichtungen`: Knopf „Unsere Services“ zielt auf `#services`, die Marke gibt es nicht (`src/components/kliniken/KlinikenHero.tsx:92`).
- 🟡 OTA / OP-Schwester fehlt im Pflege-Menü (`src/data/headerJobs.ts:9`).
- 🟡 FAQ-Schema der Stellen ohne sichtbare Fragen (`src/pages/jobs/[slug].astro`, `faqSchema`).
- 🟡 Fünf Seitentitel mit „…“ abgeschnitten (vier Stellen, ein Blogartikel).
- 🟡 Pflege-Menü zeigt viele Stellen doppelt (z. B. „IMC“ und „FGKP IMC“ → dieselbe Seite) — nicht angefasst, in der Freigabe als Nebenbefund genannt.
- 🟡 Büro-Stellen ohne internen Link (siehe Kennzahlen).
Auf Zweig `feat/sichtbarkeit-welle-1` behoben (unsichtbar): Einheitsgehalt 2.800–6.200 €/Monat im JobPosting aller Stellen.

## Entscheidungen
- **E0 — Push Welle 1** (nur unsichtbare Änderungen): Owner 02.10.: Gehälter kommen vorerst nicht; alles bauen, Ben Vorher/Nachher zeigen, **deployen später**. Push nur mit Owner-Wort.
- ~~Freigabe Ben (Stufe 1–2)~~ — erledigt 07.10.: alle fünf Punkte Ja, nichts zurückgenommen (`docs/ZEIGEN-2026-10-07-ben-vorschlaege.html`).
- **27,75 € auch für Altenpflege und GKKP?** Ben 07.10.: „klären wir noch später“ — bis dahin kein Gehalt für diese Stellen.
- **Löhne je Berufsgruppe für den Vergütungs-Block** (Ben 07.10.: Ja, auf mehr Stellen): Anfrage liegt bei Ben, `docs/ZEIGEN-2026-10-07-lohn-anfrage.html`.
- **E4 — Welche Stellen sind wirklich offen?** Geschlossene bekommen `offen: false`.
- **E4b/E3 — Gehälter je Stelle:** vorerst nicht. Eingetragen ist nur, was der Owner am 02.10. als tatsächlich nannte (OTA 33,00 €/h, GKP/Krankenschwester 27,75 €/h); alle anderen Stellen ohne `baseSalary`.
- **G1 — Search Console www-/Domain-Property:** Zugang oder Exporte. Ohne sie ist kein Nutzen messbar.
- **G2 — Screenshot „Sitzwache Jobs Berlin“:** steht PERSOS im Jobs-Kasten?
- **Abklärung mit dem Auftraggeber:** alle sichtbaren Maßnahmen (Stufen 1–3) aus dem Konzept.

## Naechstes
1. Ben die Lohn-Anfrage schicken; mit seinen Zahlen `gehalt` und Vergütungs-Block je Berufsgruppe eintragen.
2. Owner-Wort zu E0 → Push → `gate-seo --live` (45 s Abstand) → Indexierung in der Search Console beantragen (Reihenfolge im Handoff).
3. G1/G2 einholen; 4 Wochen messen (Konzept Teil 0.4).
4. Liegengebliebene Branches (Pflegefachkraft-Seite, Ratgeber) nach Freigabe live bringen.
