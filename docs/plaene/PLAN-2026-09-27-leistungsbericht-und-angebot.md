# PERSOS-Bericht: Kapitel 7 wird ein konkretes Angebot

## Context

Der 9-seitige Bericht (`docs/PERSOS-Leistungsbericht-2026-09.pdf`, Branch `docs/leistungsbericht` im
Worktree `~/dev/persos-seo`) ist freigegeben bis auf **Kapitel 7 „Aufwand und bisherige
Leistung“**. Der Owner findet es zu pauschal, und es fehlt Wesentliches:
- die bereits geleistete Arbeit, getrennt nach Zeiträumen, darunter die Pflegefachkraft-Seite
  (8 h mit Research und Scrollytelling);
- die Gestaltung von Assets (Fotos, Grafiken, Animationen) in den künftigen Leistungen;
- ein Monatspaket.

Ziel: **ein Angebot, wie es ein Marketing-Spezialist einem Geschäftsführer vorlegt.** Je Paket
steht, was Sie bekommen, was wir von Ihnen brauchen, der Aufwand, der Zeitraum und die Abnahme.
**Keine Preise** (Owner-Entscheidung), nur Stunden.

## Owner-Angaben (so verstanden; bitte bei der Freigabe korrigieren, falls falsch)

**Bereits erbracht: 72 h**
| Zeitraum | Leistung | Stunden |
|---|---|---|
| April bis Mitte September | Launch der neuen Website, laufende Betreuung, Abstimmungen, Anpassungen | 60 h |
| Woche 21.–26.09. | Seite „Pflegefachkraft Berlin“: Konzept, Research, Gestaltung, Scrollytelling, 11 Bilder, 5 Runden | 8 h |
| Woche 27.09. | SEO-Analyse und Reparatur (live), Leistungsbericht | 4 h |

Dazu **fertig, noch nicht live** (Beleg aus Git, im Nachweis als Ergebnis gelistet, Stunden in den
60 h enthalten): neue Danke-Seite (06.09.), Vertrauens-Sektionen mit Fotos (20.09.),
Konzept Quiz-Ergebnisse (19.09.).

**Monatspaket** laut Owner: ein vollständig SEO-optimierter Artikel pro Monat, 1.800–2.500 Wörter,
mit Scroll-Animationen und eigens erstellten Visuals und Grafiken, auf Marktführer-Niveau.

## Neu: Seite „Warum sich das lohnt“ (vor dem Angebot)

Auftrag des Owners: Der Geschäftsführer fragt „Wer sagt, dass das etwas bringt?“ Die Antwort steht
auf einer Seite, **nur mit eigenen Daten belegt**, jede Zahl mit Quelle.

1. **Der Wert von heute.** Laut Analytics kommen 290 von 550 Bewerbungen und Anfragen ohne Anzeige,
   229 über Google Ads. Jede Bewerbung ohne Anzeige ersetzt eine bezahlte Conversion. Rechnung:
   290 × Kosten je Ads-Conversion. Die Kosten je Conversion liefert der Owner aus dem Ads-Konto
   (neues Feld `ads_kosten_je_conversion_eur` in `eingaben.json`). Fehlt der Wert, steht die
   Formel mit „liegt noch nicht vor“, keine geschätzte Zahl.
2. **Der Beweis, dass Suchmaschinen-Arbeit wirkt, aus der eigenen Website.** Die Sitzwache-Seite
   steht bei Google auf Platz 4,5. In sechs Monaten brachte sie 228 Klicks aus der Suche, und auf
   ihr gingen 32 Bewerbungen ein, ohne Werbekosten (Search Console `Seiten.csv` + HubSpot).
   Dieselbe Mechanik fehlt heute bei den Fachkraft- und Kundenseiten: Die Fachkraft-Seiten haben
   Impressionen, aber kaum Klicks. Die Kunden-Suchen stehen auf Platz 25.
3. **Wo wir wirtschaftlich angreifen**, je mit Beleg und Ziel, als Tabelle:
   | Hebel | heute | Wettbewerb | Ziel |
   |---|---|---|---|
   | Kunden-Suchen „Pflegeleasing Berlin“ | 44 Suchen, 1.546 Impressionen, Platz 19,5, 12 Anfragen in 5 Monaten | Kundenseiten der Anbieter kurz, keine erwähnt den BKG-Mustervertrag | Seite 1; jede Einrichtung = wiederkehrender Umsatz |
   | Spezialisierungen Berlin (OP/OTA, Intensiv, Anästhesie) | OP/OTA 606 Impressionen, Platz 21 | kein Personaldienstleister mit Berlin-Seite und Stundenlohn; BREKSTAR (Eschborn) wirbt bundesweit mit bis zu 35 €/h | als erster Berliner Anbieter besetzen |
   | Google-Stellenkasten | 310 von 916 Klicks, 12 belegte Bewerbungen (Analytics); alle Stellen mit identischem Gehalt und Datum vom April | Portale mit aktuellen Stellen und Gehalt | Stellen mit echtem Gehalt und aktuellem Datum |
   | Fachkraft-Anteil | 30 % Fachkräfte, Anzeigen bringen 89 Hilfskräfte zu 65 Fachkräften | – | weniger Werbebudget für Hilfskräfte |
4. **Ehrliche Grenze in einem Satz:** Suchmaschinen-Arbeit wirkt nach 3 bis 6 Monaten. Die
   Prognosen je Seite sind Untergrenzen aus der eigenen Klickrate (Kapitel 6 bzw.
   `seo-nachfrage-und-seitenplan.md`). Was mehr Impressionen auf Seite 1 bringen, ist nicht
   eingerechnet.

Zusätzlich bekommt **jeder Paketkasten eine Zeile „Warum es wirkt“** mit dem passenden Beleg aus
Punkt 2 und 3.

## Neuer Aufbau von Kapitel 7 „Angebot“ (4 Seiten: Wert, Nachweis, 2× Pakete)

**Seite 7a: Bisher erbracht.** Tabelle wie oben (72 h). Darunter „Fertig und bereit zur
Veröffentlichung“ als kurze Liste. Dazu eine Zeile Git-Beleg: 296 Änderungen an 43 Arbeitstagen.
Der grüne Kasten „Behoben am 27.09.“ wandert als Zeile in die Tabelle.

**Seite 7b und 7c: Pakete.** Je Paket ein Kasten im Stil der vorhandenen `.seitenplan`-Boxen mit
fünf Zeilen: **Sie bekommen · Wir brauchen von Ihnen · Aufwand · Zeitraum · Abnahme**.

| Paket | Sie bekommen (Kurzform) | Aufwand | Zeitraum |
|---|---|---|---|
| **1 · Fachkraft-Offensive** | Herkunft in HubSpot messbar; Bewerbungswege auf Examinierte umgestellt; Seite „Pflegefachkraft Berlin“ live und als Anzeigenziel getestet; Stellenübersicht mit Gehalt und aktuellen Daten für den Google-Stellenkasten; Empfehlungen für Google Ads | 14–20 h | Oktober |
| **2 · Einrichtungen gewinnen** | Seite „Pflegeleasing Berlin“ mit eigenen Visuals und Scroll-Elementen (Maßstab: Pflegefachkraft-Seite); vereinfachte Kundenanfrage mit Rückruf-Zusage; Einrichtungs-Quiz entfernt | 10–13 h | November |
| **3 · Spezialisierungen** | Seite OP-Pflege/OTA und Seite Personalvermittlung, je mit Visuals; optional Intensiv und Anästhesie (je 6–8 h), sobald Suchvolumen belegt | 12–16 h | Dezember–Januar |
| **4 · Gehaltsreport** | Seite mit eigenen Gehaltsdaten, Diagrammen und Methodik als zitierfähige Quelle | 10–14 h | ab Januar |
| **Monatspaket** | 1 Artikel, 1.800–2.500 Wörter, SEO-optimiert, Scroll-Animationen, eigene Visuals und Grafiken; Monatsauswertung (Analytics + Search Console, 1 Seite) | 9–12 h / Monat | ab Oktober |

Schätzbasis, offen genannt: Die Pflegefachkraft-Seite (8 h) ist der Maßstab für eine gestaltete
Seite. Die Stunden-Spannen enthalten Konzept, Gestaltung, Umsetzung, Test auf Computer und Handy,
Veröffentlichung und Kontrolle danach.

**Abschluss-Tabelle** „Übersicht“: Paket · Zeitraum · Aufwand · benötigt von PERSOS. Darunter eine
Zeile Konditionen: jedes Paket einzeln beauftragt und abgenommen; Messung 6 Wochen nach
Veröffentlichung im Monatsbericht.

**Abstimmung mit dem Rest des Berichts:**
- Kapitel 5 „Maßnahmenplan“ bekommt eine Spalte „Paket“ (1–4 bzw. Monat), damit Plan und Angebot
  zusammenpassen.
- Kapitel 8 verweist bei „Benötigt von PERSOS“ auf die Pakete.
- Die Zusammenfassung (Kapitel 1) bekommt einen Satz zum Angebot.
- Die alte Aufwand-Tabelle und die Git-Monatstabelle entfallen.

## Umsetzung (Dateien)

- `docs/bericht/eingaben.json`: neues Feld `leistung_bisher` (Liste: zeitraum, leistung, stunden)
  mit den drei Zeilen oben. Die alten Felder `stunden_owner_je_monat`, `stundensatz_eur` und
  `tokenkosten_eur_je_monat` bleiben unbenutzt stehen.
- `docs/bericht/build.mjs`: `tabelleNachweis()` aus `leistung_bisher` plus Summe; `T_GIT` wird
  nicht mehr genutzt.
- `docs/bericht/vorlage.html`: Kapitel 7 ersetzen (drei `section.seite`), Kapitel 5 um die
  Paket-Spalte ergänzen, zwei Sätze in Kapitel 1 und 8.
- Bauen: `node docs/bericht/build.mjs`, drucken:
  `node docs/praesentation/drucken.mjs leistungsbericht.html docs/PERSOS-Leistungsbericht-2026-09.pdf "<Fuß>"`.

## Verifikation

- Build ohne fehlende Platzhalter (Exit 0). Das PDF hat 12 Seiten (Titel + 8 Kapitel, Kapitel 7
  mit 4 Seiten), kein Überlauf: Seitenzahl = Anzahl der Abschnitte.
- Sitzwache-Beleg vor dem Schreiben erneut aus den Quellen gezogen: Klicks aus `Seiten.csv`
  (beide Schreibweisen der Adresse addiert), Bewerbungen aus `leads-monatlich.json`
  (beide Schreibweisen). Die Zahlen kommen über `build.mjs` in den Text, nicht abgetippt.
- Jede Seite als Bild angesehen, besonders die Paketkästen (keine Umbrüche in einem Kasten).
- Summe „Bisher erbracht“ = 72 h aus `eingaben.json`, nicht getippt.
- Commit nur mit eigenen Pfaden (`git diff --cached --name-status`, `git commit -- <pfade>`),
  kein Push. PDF per `open`.
