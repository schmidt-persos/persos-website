# PLAN 27.09.2026 — Leistungsbericht neu schneiden: Fachkräfte in der Breite, verständlich für Nicht-Fachleute

Worktree `~/dev/persos-seo`, Branch `docs/leistungsbericht` (lokal, nicht gepusht). Keine Website-Änderung, kein Push.

## Context

Der Owner hat zwei Kritikpunkte am Leistungsbericht (`docs/PERSOS-Leistungsbericht-2026-09.pdf`, Quelle `docs/bericht/vorlage.html`):

1. **Falscher Schwerpunkt bei Paket 2.** Paket 2 heißt „Einrichtungen gewinnen“. Tatsächlich soll es primär um den
   **Ausbau aller qualifizierten Fachkräfte** gehen: nicht nur Pflegefachkraft (3-jährig), sondern Altenpflege,
   Kinderkrankenpflege, Fachpflege (Intensiv/IMC, Anästhesie, OP, Notfall, Psychiatrie, Onkologie …) und
   Funktionsdienst (OTA/ATA). Einrichtungen laufen **zusätzlich** mit, nicht als Hauptziel.
2. **Zu viel Text, zu viel Fachsprache, wirkt hingeklatscht.** Ein Geschäftsführer ohne Online-Marketing-Wissen
   muss den Bericht einmal lesen und verstehen können. Keine Floskeln.

### Befund aus der Analyse der heutigen Vorlage

- **Dieselbe Botschaft steht vier Mal:** Kap. 1 „Empfehlung“, Kap. 5 (12 Maßnahmen), Kap. 6 (Seitenkonzepte),
  Kap. 7.3/7.4 (Pakete). Der Leser muss Maßnahmen-Nummern, Paket-Nummern und Kapitel-Nummern querlesen.
- **Fachwörter ohne Erklärung:** Impressionen, Ø Platz, Conversion, Anzeigen-Kennung, Stellendaten,
  Stellenkasten, versteckte Felder, Scrollytelling, Visuals, Scroll-Elemente, BKG-Mustervertrag, Suchgruppe.
- **Floskel-/Werbesprache:** „Offensive“, „angreifen“, „Hebel“, „auf dem Niveau eines Marktführers“,
  „Marktlücke besetzen“, „stärkt die ganze Website“.
- **Überschriften sagen Themen, nicht Ergebnisse** („Ergebnis: Woher die Bewerbungen kommen“ statt der Aussage selbst).
- **Fachkraft wird nur als eine Gruppe gezählt** (30 %). Welche Fachkräfte kommen (Pflegefachkraft, Altenpflege,
  Fachpflege, OTA/ATA), steht nirgends, obwohl HubSpot das Feld hat (`src/lib/berufsgruppen.ts`: 4 Fachkraft-Werte).

## Empfehlung (zum Absegnen)

### A. Paket-Neuzuschnitt

| Paket | Neu | Zeitraum | Inhalt |
|---|---|---|---|
| 1 | **Fachkräfte zuerst: Bewerbungswege umstellen** | Oktober | unverändert im Kern: Herkunft messbar, Formulare/Anzeigenseiten ohne Hilfskraft-Einladung, Seite Pflegefachkraft live, Stellenübersicht mit Gehalt je Stelle |
| 2 | **Fachkräfte in der Breite** (Hauptteil) + Einrichtungen (Zusatz) | November–Dezember | je Qualifikation eine eigene Seite und eigene Stellen mit Gehalt: Altenpflege, Kinderkrankenpflege, Intensiv/IMC/Anästhesie, OP-Pflege/OTA/ATA; Anzeigen je Qualifikation getrennt. **Zusätzlich:** Seite Pflegeleasing für Einrichtungen + kurze Kundenanfrage |
| 3 | **Weitere Fachgebiete und Personalvermittlung** | Januar–Februar | Notfall, Psychiatrie, Onkologie, Palliativ … in der Reihenfolge der gemessenen Nachfrage nach Paket 2; Seite Personalvermittlung für Einrichtungen |
| 4 | Gehaltsreport | ab Februar | unverändert, aber als Grundlage für Gehaltsangaben aller Qualifikationen |
| Monat | Fachartikel + Monatsauswertung | ab Oktober | Themen schwerpunktmäßig für Fachkräfte |

Begründung aus den eigenen Daten (alle schon in `gsc-gruppen.json` → `seitenplan_cluster`):
OP/OTA 606 Anzeigen bei Google auf Platz 21 · Kinderkrankenpflege 364 auf Platz 4, **0 Klicks** ·
Intensiv/IMC 79 auf Platz 8 · Pflegefachkraft 374 auf Platz 8. Fachkraft + Spezialisierung zusammen:
1.904 Anzeigen, 11 Klicks in sechs Monaten.

„Wird Rettungsdienst (Notfallsanitäter) als Fachkraft ausgebaut?“ bleibt als offene Owner-Entscheidung in Kap. 6 stehen
(bestehende Frage #3), nicht als neues Paket.

### B. Neue Gliederung (ca. 9 Seiten Hauptteil + 2 Seiten Anhang, heute 12)

Jede Überschrift ist die **Aussage**, nicht das Thema. Jede Seite: 1 Satz Einleitung, 1 Tabelle oder Grafik, max. 3 kurze Absätze.

0. **Titel** — unverändert im Aufbau; Untertitel: „Wie viele Bewerbungen die Website bringt, warum zu wenige Fachkräfte darunter sind, und was wir dagegen tun.“
1. **Auf einen Blick** (1 Seite) — 3 Zahlen · 3 Sätze „Was gut läuft / Was fehlt / Was wir vorschlagen“ · Kasten „Was wir von Ihnen brauchen“ (3 Punkte).
2. **„Die Website bringt rund drei Bewerbungen am Tag, mehr als die Hälfte ohne Anzeige“** — GA4-Tabelle (Herkunft), vereinfacht auf 4 Zeilen (Google Ads · Google-Suche/Stellen · Direkt · Sonstige) + Beleg-Screenshot.
3. **„Nur jede dritte Bewerbung kommt von einer Fachkraft“** — Monatstabelle Fachkraft/Hilfskraft **plus neu: Fachkräfte nach Qualifikation** (Pflegefachkraft · Altenpflege · Fachpflege · OTA/ATA) und ein Satz, warum die Anzeigenseiten Hilfskräfte einladen (vorbelegtes Feld, Hilfskraft-Auswahl, Quiz). Seiten-Tabelle nur noch 5 Zeilen.
4. **„Fachkräfte suchen PERSOS bei Google, finden aber keine passende Seite“** — neue Tabelle **je Qualifikation**: wie oft PERSOS angezeigt wurde, auf welchem Platz, wie oft angeklickt, gibt es eine eigene Seite (ja/nein). Darunter 3 Zeilen Wettbewerb (wer hat Seiten je Qualifikation mit Gehalt, wer nicht). Die heutige Suchgruppen-Tabelle wandert in den Anhang.
5. **„Der Plan: vier Schritte, jeder einzeln beauftragt“** — eine Übersichtsseite (Zeitstrahl Okt–Feb, 4 Pakete + Monat), dann **eine halbe Seite je Paket** mit immer denselben 4 Zeilen: *Ziel* · *Was Sie bekommen* · *Woran wir den Erfolg messen* (eine Zahl, z. B. „Anteil Fachkräfte an den Bewerbungen, heute 30 %“) · *Was wir von Ihnen brauchen*. Ersetzt die heutigen Kapitel 5, 6, 7.3 und 7.4 (Maßnahmen-Nummern 1–12 entfallen).
6. **„Was sich die Investition rechnet“** (heute 7.1) — gekürzt auf 2 Aussagen: eingesparte Anzeigenkosten (290 × Kosten je Bewerbung aus Google Ads, bleibt „liegt noch nicht vor“ bis Owner-Angabe) und das Sitzwache-Beispiel als Beleg, dass Google-Plätze Bewerbungen bringen, jetzt übertragen auf Fachkräfte.
7. **Bisher erbracht** (heute 7.2) — unverändert inhaltlich, Fachwörter ersetzt.
8. **Ihre Entscheidungen** — Tabelle nach Paket geordnet (nicht nach Maßnahmen-Nr.): Was · wofür · unsere Empfehlung. Neu: Gehaltsspannen **je Qualifikation** ausdrücklich für Altenpflege, Kinderkrankenpflege, Fachpflege, OTA/ATA.
- **Anhang A: Begriffe** — 8–10 Begriffe in einem Satz (Anzeige bei Google = Impression, Google-Platz, Stellenkasten, Google Ads, Google Analytics, HubSpot, Arbeitnehmerüberlassung, Personalvermittlung).
- **Anhang B: Daten und Methodik** — alte Suchgruppen-Tabelle, Quellen, Testfilter, Zeiträume.

### C. Schreibregeln (werden bei jedem Absatz angewendet)

- Sätze ≤ 20 Wörter, ein Gedanke je Satz. Absätze ≤ 3 Sätze.
- Ersetzungen: Impressionen → „so oft wurde PERSOS bei Google angezeigt“ · Ø Platz → „Platz bei Google“ ·
  Conversion → „Bewerbung über eine Anzeige“ · versteckte Felder / Anzeigen-Kennung → „Herkunft jeder Bewerbung in HubSpot sehen“ ·
  Stellendaten → „Gehalt und Datum an jeder Stelle“ · Scrollytelling/Visuals/Scroll-Elemente → „eigene Bilder und Grafiken“ ·
  Suchgruppe → „Suchbegriffe zu …“.
- Gestrichen: Offensive, angreifen, Hebel, Marktlücke besetzen, Niveau eines Marktführers, stärkt die ganze Website, KI-Antworten.
- Jede Zahl bleibt ein Platzhalter aus `build.mjs`; keine neue Zahl von Hand.
- Keine Stunden (bleiben in der Anlage). Sie-Form.
- Anti-Carryover bleibt: kein „95 % Einbruch“, B2B 3.258 statt 4.163, HubSpot-Herkunft nur Obergrenze.

## Umsetzung — Dateien und Schritte

1. **Messung Fachkräfte je Qualifikation** — `scripts/bericht-leads.mjs`: je Monat und Seite zusätzlich
   `qualifikationen` mit den 4 Fachkraft-Werten aus `BERUFSGRUPPEN` (Rohwert zählen, gleicher Testfilter).
   Token: `set -a; . ~/dev/persos/.env; set +a`. Ausgabe `research/healthcheck/data/leads-monatlich.json`.
   Checkpoint: Summe der 4 Qualifikationen = bisherige `gruppen.Fachkraft` je Monat (155 gesamt). Weicht sie ab → Abbruch, Zuordnung prüfen.
   Hinweis in der Tabelle: Sitzwache/Stationsassistenz sind mit „OTA/ATA“ vorbelegt (`berufsgruppen.ts:49-50`) → diese Zeile als Obergrenze kennzeichnen.
2. **Suchdaten je Qualifikation** — aus `docs/bericht/research/gsc-gruppen.json` → `seitenplan_cluster`
   (`S_pfk`, `S_gkkp`, `S_op`, `S_intensiv`); Altenpflege fehlt als Cluster → in dem Skript, das `gsc-gruppen.json`
   erzeugt (Pfad in `docs/bericht/research/seo-nachfrage-und-seitenplan.md` §10 „Reproduzierbarkeit“), Cluster `S_altenpflege`
   mit derselben Wortlisten-Logik ergänzen. Checkpoint: Kontrollsumme der Datei bleibt `stimmt`.
3. **`docs/bericht/build.mjs`** — neue Tabellenfunktionen `tabelleQualifikationen()` (Bewerbungen je Qualifikation)
   und `tabelleSucheQualifikation()` (Google je Qualifikation + Spalte „eigene Seite“), vereinfachte `tabelleGa4()` (4 Zeilen);
   `tabelleSuchgruppen2()` wandert in den Anhang. Nicht mehr benutzte Platzhalter entfernen. Ein Platzhalter ohne Wert bricht weiter mit Exit 2 ab.
4. **`docs/bericht/vorlage.html`** — nach Gliederung B und Regeln C neu schreiben (CSS bleibt; ggf. eine Klasse `.paket` für die 4-Zeilen-Blöcke und `.zeitstrahl`).
5. **`docs/bericht/aufwand.json`** — Monatszeilen an den neuen Zuschnitt anpassen (Nov/Dez „Paket 2 · Fachkräfte in der Breite, dazu Einrichtungen“, Jan/Feb „Paket 3“, Gehaltsreport ab Feb). Stundenwerte unverändert. `aufwand-vorlage.html`: gleiche Fachwort-Ersetzungen (z. B. „Scrollytelling“ in `taetigkeiten`).
6. **Drucken** (Befehle aus dem Handoff):
   `node docs/bericht/build.mjs` → `node docs/praesentation/drucken.mjs leistungsbericht.html docs/PERSOS-Leistungsbericht-2026-09.pdf "…"` und dasselbe für die Anlage.
7. **Commits** (atomar, `git diff --cached --name-status`, dann `git commit -- <pfade>`):
   (a) Messung Qualifikationen (Skript + JSON), (b) Bericht neu geschnitten (vorlage + build + PDF), (c) Anlage angepasst.

## Verifikation

- `build.mjs` Exit 0, keine `{{…}}` im erzeugten HTML (`grep -c '{{' docs/praesentation/leistungsbericht.html` = 0).
- Gegenprobe Zahlen: Qualifikationssumme = 155; GA4 550 / 290 / 229 unverändert; B2B 3.258.
- **Sprachprüfung automatisch:** `grep -niE 'impression|conversion|scrolly|visual|offensive|angreif|hebel|marktlücke|marktführer|gclid|utm'` auf das erzeugte HTML → nur Treffer im Anhang A/B erlaubt.
- Satzlänge: kleines Wegwerf-Skript im Scratchpad zählt Sätze > 25 Wörter im Hauptteil → Ziel 0.
- PDF ansehen: `pdftoppm -r 60` aller Seiten, jede Seite als Bild prüfen (Umbrüche, keine halbleeren Seiten, Tabellen nicht zerrissen); Seitenzahl Hauptteil ≤ 10.
- Lesetest: Kap. 1 allein beantwortet „Was läuft, was fehlt, was kostet mich eine Entscheidung“.
- Beide PDFs per `open` öffnen, Pfad als Codeblock nennen (PDFs nicht verlinken).

## Offen / blockiert (unverändert, werden im PDF als „liegt noch nicht vor“ gezeigt)

`ads_kosten_je_conversion_eur`, `absender`, `empfaenger` in `eingaben.json`; Gehaltsspannen je Qualifikation; Freigabe Pflegefachkraft-Seite; Entscheidung Rettungsdienst/Hilfskräfte.
