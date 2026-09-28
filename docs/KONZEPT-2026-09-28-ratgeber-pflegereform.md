# KONZEPT 28.09.2026 — PERSOS Ratgeber „Pflegereform 2026“ · dazu Search-Console-Befund und offene Punkte

Owner-Entscheidungen 28.09.: Hauptbühne = **„Weg des Geldes“** (seitwärts, links → rechts) · Bewerbung = **Formular direkt im Artikel**.
Deploy-Sperre gilt: kein Push, kein Deploy ohne Owner-Wort. Alles per **du**.

---

## 0. Context — warum diese Seite, warum jetzt

- **Traffic-Problem ist ein Inhaltsproblem, kein Technikproblem** (Teil B unten): Auch im besten Monat (Juni) kamen nur 250 Klicks aus Google.
  Die Website ist technisch sauber auf www zusammengeführt. Es fehlen Seiten, nach denen Pflegekräfte wirklich suchen.
- **Anlass mit Ablaufdatum:** Kabinettsbefassung zum PNOG (Pflegereform) ist für den **30.09.2026** angestrebt. Die Suchnachfrage
  „Pflegereform Gehalt / Tariftreue Pflege“ steigt um diesen Termin. Wer zuerst eine verständliche, belegte Antwort hat, bekommt Links und Klicks.
- **Conversion-Problem der Seite heute** (gemessen, `docs/bericht/research/conversion-fachkraefte.md`): Stellen für Fachkräfte bekommen
  **3 Bewerbungen je 100 Aufrufe**, Stellen für Hilfskräfte **16 je 100**. Fachkräfte vergleichen länger und stärker. Sie brauchen Belege und
  Zahlen, keinen „Bereit durchzustarten?“-Ton.
- **Material liegt vor:** vollständige Copy `~/Downloads/03_Seiten_Copy.md` (S01–S12, Wortlaut gesperrt) + Dossier
  `~/Downloads/PERSOS_Pflegereform_Masterdossier.html` (21 Quellen, Sektionsplan, Design-Vorgaben) + 5 Fotos `~/Downloads/PERSOS_Fotos`
  + Owner-Icons `~/Downloads/persos-icon-*.svg` + fünf U-Bausteine `~/Downloads/U01–U05_*.html`.

**Ergebnis, das wir wollen:** Eine Pflegefachkraft, die wegen der Reform-Schlagzeile googelt, versteht in 90 Sekunden, dass ihr Vertrag
nicht betroffen ist. Danach prüft sie ihren eigenen Lohn und nimmt einen Gesprächszettel mit. Sie bewirbt sich auf derselben Seite, ohne
Lebenslauf.

---

## 1. Marketing-Konzept

### 1.1 Zielgruppe (Persona aus eigenen Daten, nicht erfunden)
| | |
|---|---|
| Wer | Examinierte Pflegefachkraft oder Altenpflegefachkraft in Berlin, angestellt in Langzeitpflege oder Klinik, nicht aktiv auf Jobsuche |
| Gerät | Handy (GA4: rund 1,8 Tsd. von 2.558 Besuchern) — liest in der Pause, nach der Schicht, im Bus |
| Auslöser | Schlagzeile „Tariftreue ausgesetzt“ / „Pflegegehälter eingefroren“ → Sorge ums eigene Geld |
| Job-to-be-done | 1. „Betrifft mich das?“ → 2. „Verdiene ich genug?“ → 3. „Worauf achte ich bei einem neuen Angebot?“ → 4. „Mit wem rede ich?“ |
| Einwände | „Zeitarbeit = unsicher“ · „Die wollen nur meine Daten“ · „Wieder so ein Werbeartikel“ · „Keine Zeit für Bewerbung“ |
| Antwort der Seite | Quellen + Datum sichtbar · Werkzeug ohne Anmeldung · Redaktion und Angebot getrennt · Bewerbung ohne Lebenslauf, 2 Min |

### 1.2 Suchabsicht und SEO
- Hauptabsicht (informativ): *Pflegereform 2026 Gehalt*, *Tariftreue Pflege ausgesetzt*, *PNOG Tariftreue*.
- Nebenfragen (FAQ S09 deckt sie ab): *Pflegemindestlohn 2026*, *Pflegemindestlohn Pflegefachkraft*, *darf Arbeitgeber Gehalt kürzen*,
  *übertariflich Pflege*, *Nachtzuschlag steuerfrei Pflege*.
- Keine Suchvolumina oder Rankingchancen erfunden (keine Quelle vorhanden). Gemessen wird nach Veröffentlichung in der Search Console (Teil B).
- Technik: URL `/blog/pflegereform-pflegekraefte/` (Canonical www mit `/`, wie alle Seiten) · SEO-Titel „Pflegereform 2026: Gehalt & Tariftreue“
  · Meta aus Copy · BlogPosting + BreadcrumbList mit `datePublished`/`dateModified` · FAQ als sichtbares HTML, **kein** Versprechen von Rich
  Results · in Sitemap · Owner beantragt nach Livegang „URL prüfen → Indexierung beantragen“ in der **www**-Property.
- Aktualisierungsstrategie: Die Adresse bleibt ohne Jahreszahl. Nach Kabinett (30.09.), Bundestag und Inkrafttreten wird die
  **Status-Leiste** aktualisiert und `dateModified` gesetzt. Das Änderungsprotokoll „Was wurde aktualisiert?“ steht in S10. So wächst eine
  Adresse mit dem Thema, statt dass drei dünne Seiten entstehen.

### 1.3 Conversion-Pfad (Psychologie, ohne Druck)
```
 ANGST          ORIENTIERUNG         SELBST-CHECK            WERKZEUG             ANGEBOT             HANDLUNG
 Schlagzeile ─▶ „Weg des Geldes“ ─▶ „Der Boden“ +         ─▶ Gesprächszettel ─▶ PERSOS beantwortet ─▶ Formular im
 (Hero, S02)    (S04: dein Vertrag   Stundenlohn-Check       (S07: 7 Fragen      deine offenen        Artikel (S12)
                ist nicht der         (S05: wo stehst du?)     abhaken, druckbar)  Fragen (S08)         Qualifikation zuerst
                Ansatzpunkt)
 Prinzip:       Klarheit statt       Selbstwirksamkeit       Gegenseitigkeit +    Konsistenz: „die    Kleiner erster
                Panik (Dossier)      (eigene Zahl)           Commitment (Haken)   Fragen, die du      Schritt, ohne CV
                                                                                  offen hast“
```
- **Kein künstlicher Druck:** keine Countdowns, keine „nur noch X Plätze“, keine Angst vor Gehaltsverlust (Dossier-Vorgabe, zugleich UWG-sicher).
- **Brücke Artikel → Angebot:** Der Gesprächszettel aus S07 erscheint in S08 wieder. Jede offene Frage bekommt dort ihren Platz:
  „Darüber sprechen wir mit dir.“ Die Seite fordert also nicht plötzlich zur Bewerbung auf. Sie greift die Fragen auf, die der Leser
  gerade selbst markiert hat.
- **Qualifikation zuerst im Formular:** Die erste Handlung ist ein großer Tipp auf die eigene Qualifikation, nicht die Eingabe von Name und
  Telefon (Fuß-in-der-Tür). Das ist die **ausdrückliche Wahl** der Person, keine Vorbelegung. Die Fachkraft-Zählung bleibt deshalb ehrlich.
  Vorbelegung hat sie laut `conversion-fachkraefte.md` verfälscht.

### 1.4 Verbreitung (was die Seite zu Besuchern bringt)
| Kanal | Maßnahme | Wer |
|---|---|---|
| Google organisch | Veröffentlichen, Indexierung in www-Property beantragen, nach Kabinett aktualisieren | Claude baut, Owner beantragt |
| Interne Links | Aus `/pflegekraefte`, Blog-Übersicht, den 3 alten Artikeln, der Pflegefachkraft-Seite (sobald live) | Claude |
| Teilen | „Link kopieren“ + WhatsApp-Teilen am Gesprächszettel (Pflegekräfte teilen in Stationsgruppen). Teiltext: „Pflegereform: Was gilt für dein Gehalt? 7 Fragen für dein nächstes Jobgespräch.“ | Claude baut, Text zur Freigabe |
| Social (Owner) | 3 Beitragstexte + 3 Bildformate (1:1, 4:5, 9:16) aus der Geldweg-Grafik als Paket in `docs/ratgeber/social/` | Claude liefert, Owner postet |
| Google Ads (optional) | Kleine Suchkampagne auf Reform-Begriffe → diese Seite. **Owner-Entscheidung**, erst wenn gclid in HubSpot ankommt (Paket 1) | Owner |

### 1.5 Messplan (KPIs, keine erfundenen Zielwerte)
| Stufe | Messgröße | Quelle | Vergleichsmaßstab |
|---|---|---|---|
| Nordstern | Bewerbungen **von Fachkräften** mit Absendeseite = Artikel | HubSpot Form C (`pageUri` + `berufsgruppe`) über `scripts/bericht-leads.mjs` | Fachkraft-Stellen: 3 je 100 Aufrufe |
| Mikro 1 | Stundenlohn-Check benutzt (`rg_check`, Ergebnis `ueber`/`unter`/`ohne_angabe`) | GA4 | — erste 4 Wochen = Basis |
| Mikro 2 | Gesprächszettel: gedruckt / geteilt / CTA (`rg_zettel`, `aktion`, `offen`) | GA4 | — |
| Mikro 3 | CTA-Klick (`article_cta_click`, `position` = checklist · persos · final · leiste) | GA4 | — |
| Reichweite | Klicks/Impressionen der URL | Search Console **www**-Property | — |
| Schutz | LCP ≤ 2,5 s · CLS ≤ 0,1 · INP ≤ 200 ms (Handy, gedrosselt) | Lighthouse | Dossier-Ziel |
Auswertung nach 4 Wochen als Nachtrag zum Leistungsbericht. Es werden nur Zahlen aus Dateien verwendet, nie welche von Hand.

---

## 2. Gestaltungsidee

**Leitmotiv „Drei Ebenen, sauber getrennt“** (Dossier): *Entwurf* (orange Linie = Geld, das fließt) · *geltendes Recht* (navy, fester Boden)
· *dein Arbeitsangebot* (Primärblau, dein Vertrag). Jede Ebene trägt immer auch ein **Textlabel**, nicht nur eine Farbe (Barrierefreiheit).

- Tokens aus `src/styles/global.css`: `--primary 213 72% 46%`, `--accent 24 94% 60%`, `--persos-navy*`, `--card-radius 20px`, Plus Jakarta Sans
  800/700 (Überschriften), DM Sans 400/500 (Text). Keine neuen Schriften und keine neue Markenwelt.
- Lesespalte 760 px, Fließtext 18/17 px, Zeilenhöhe 1,7. Sidebar 288 px ab 1200 px (Inhaltsverzeichnis + ein PERSOS-Hinweis). Darunter eine
  Spalte, 16 px Rand.
- **Bewusst NICHT** (Owner-Ablehnungen): Pills/Badges, Riesenziffern 01–07, Stapelkarten mit Schatten, Registerkreuze/„ABB.“, Wort-für-Wort-
  Aufhellen, leere Pin-Bildschirme, schwebende CTA-Karten mit Avatar. **Kein „60 %“, keine proportionalen Balken ohne Beleg.** Maßstabs-
  treue Balken gibt es nur für die amtlichen Mindestlöhne.
- Bilder: A01 „Team mit Tablet“ (Hero), A06 „Nachtdienst“ (S06). Beide sind KI-Bilder, bekommen den Hinweis „KI-generiert“ und einen Eintrag in
  `bildherkunft.ts`. **Lara nur mit ihrem echten Foto**, nie ein KI-Foto neben einem Zitat.

---

## 3. Seite Sektion für Sektion (Wireframe Computer + Handy, Wortlaut am Platz, Zustände)

Seitenfluss und Scroll-Zeitachse:
```
 Scrolltiefe ▼          Was passiert                                        Klebt?   Höhe (Computer)
 ─────────────────────────────────────────────────────────────────────────────────────────────────
 S01 Hero               Foto + Titel, 2 Sprunglinks                          nein     100svh max
 S02 Das Wichtigste     Antwort + Status-Leiste (wischbar)                   nein     ~70svh
 S03 Anlass             Lesespalte                                          nein     Text
 S04 ███ WEG DES GELDES Bühne klebt, fährt 5 Takte seitwärts + Finale       JA       6 × 80svh
 S05 ███ DER BODEN      Leselinie: 4 Schichten + Stundenlohn-Check          JA       5 × 70svh
 S06 Arbeitsalltag      Lesespalte + Foto Nachtdienst                        nein     Text
 S07 ███ GESPRÄCHSZETTEL 7 Fragen abhaken, Zettel wächst mit                 Zettel   Text
 S08 PERSOS-Angebot     Zettel kommt zurück, Fragen finden ihren Platz       JA       4 × 70svh
 S09 FAQ                <details>                                           nein
 S10 Quellen            Links, Herausgeber, Änderungsprotokoll               nein
 S11 Nächste Seiten     2 Links                                             nein
 S12 Lara + FORMULAR    Qualifikation zuerst → 3 Felder → Danke-Seite        nein
 Handy: untere Leiste „Als Pflegefachkraft bewerben“ sichtbar von S07 bis Formular im Bild.
```

### S01 Hero
```
COMPUTER 1440                                                HANDY 375×553 (Safari-Leisten)
┌──────────────────────────────┬────────────────────────┐   ┌───────────────────────┐
│ Startseite / Ratgeber / …    │                        │   │ [Foto A02 hoch,       │
│ PERSOS Pflege-Ratgeber       │   [Foto A01            │   │  vollflächig]         │
│ Pflegereform 2026: Was der   │    Team mit Tablet,    │   │                       │
│ Streit für deinen Pflegejob  │    organisch           │   │▓▓ Verlauf dunkel ▓▓▓▓│
│ bedeutet                     │    beschnitten]        │   │ PERSOS Pflege-Ratgeber│
│ Lead (Copy S01)              │                        │   │ Pflegereform 2026: …  │
│ [Was gilt für mein Gehalt? ▸]│              KI-gen.   │   │ [Was gilt für mein   ▸]│ ← Unterkante < 553
│  Arbeitsangebot prüfen →     │                        │   │  Arbeitsangebot prüfen│
│ Recherchestand 28.09. · PERSOS│                       │   └───────────────────────┘
└──────────────────────────────┴────────────────────────┘   Lead + Metazeile direkt unter dem Foto
```
Wortlaut: Copy S01 unverändert. Primärknopf springt zu `#gehalt` (S05), Textlink zu `#angebotscheck` (S07).
Zustände: kein Loader, kein Einblenden im ersten Bildschirm (Dossier). Nur das Foto ist `fetchpriority="high"`.

### S02 Das Wichtigste + Status-Leiste
```
COMPUTER: Antwortkasten (hell, Primär-Linie links)       HANDY: gleich, Leiste wischbar (scroll-snap)
┌───────────────────────────────────────────────────┐   ┌──────────────────────┐
│ Das Wichtigste für dich                            │   │ Das Wichtigste …     │
│ Die aktuelle Reformdebatte ändert deinen            │   │ Text                 │
│ Arbeitsvertrag nicht. …  [Q03][Q06][Q07]           │   │──────────────────────│
│───────────────────────────────────────────────────│   │ 04.06 ─ 10.06 ─ 23.09 ─▶ (wischen)
│ 04.06 ── 10.06 ── 23.09 ── ●28.09 ── 30.09 ── 2027–2030│ Entwurf Anhörung …   │
│ Entwurf  Anhörung Bundestag  Stand   Kabinett  Fristen │ └──────────────────────┘
│                            dieses    angestrebt        │
│                            Artikels                    │
│ In diesem Artikel: Aktueller Streit · Tarifregeln · …  │
└───────────────────────────────────────────────────┘
```
Die Leiste ist echtes HTML (`<ol>`) und kein Bild, sie bleibt ohne JS lesbar. Termine mit Quelle: Q21 (AOK-Chronologie), Q02, Q01.
**Pflicht vor Veröffentlichung:** Status an der Primärquelle neu prüfen (Kabinett 30.09. kann stattgefunden haben oder verschoben sein).

### S03 Anlass — Lesespalte, Copy S03 unverändert, Quellenkürzel als hochgestellte Links zu S10.

### S04 ███ MOMENT 1 „Weg des Geldes“ (Hauptbühne, seitwärts)
Idee: Geld fließt als **orange Linie von links nach rechts** durch vier Stationen der Pflege. Die Reform greift an genau **einer** Stelle ein
(Ventil). Dein Vertrag ist ein eigenes Schloss am Ende. Das ist der Merksatz der Copy als Bild: *„Die Finanzierung einer Einrichtung und dein
persönlicher Vergütungsanspruch hängen zusammen, sind aber nicht dieselbe rechtliche Frage.“*

```
COMPUTER ≥1100 — Sektion 6×80svh hoch, innen klebt ein 100svh-Rahmen; Scrollen schiebt die Spur nach links
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ Soll die Tariftreue in der Pflege ausgesetzt werden?                        Takt 2/5 ── │
│                                                                                        │
│   ╭─────────╮          ╭─────────╮     ┃▼┃     ╭─────────╮          ╭─────────╮          │
│   │ [Icon]  │══════════│ [Icon]  │═════┃ ┃═════│ [Icon]  │══════════│ [Icon]  │ 🔒       │
│   │Pflege-  │  Beiträge│Pflege-  │ Ver-┃V┃gütung│Arbeit-  │  Lohn    │  DU     │ Dein     │
│   │versich. │          │heim/    │     ┃E┃     │geber    │          │         │ Vertrag  │
│   ╰─────────╯          │Dienst   │     ┃N┃     ╰─────────╯          ╰─────────╯          │
│                        ╰─────────╯   Entwurf: Entlohnungs- und Refinanzierungsregeln   │
│                                      02.01.2027 – 31.12.2030 nicht angewendet          │
│                                      (Verfahrensregeln: bis 31.12.2029)                 │
│ ────────────────────────────────────────────────────────────────────────────────────── │
│ Satz des Takts (klebt unten, 2 Zeilen, 20 px):                                          │
│ „Der veröffentlichte Entwurf sieht eine befristete Nichtanwendung zentraler …“ [Q04]    │
└────────────────────────────────────────────────────────────────────────────────────────┘

HANDY 375×553 — Rahmen klebt, oben Bühne 55svh (eine Station zentriert, Nachbarn angeschnitten), unten Satz
┌───────────────────────┐
│ ◀ Heim ═══┃V┃═══ Arb ▶ │   ← Spur gleitet seitwärts, aktive Station in der Mitte
│    Ventil 2027–2030    │
│───────────────────────│
│ Satz des Takts         │
│ ● ● ◉ ○ ○  (Takt)      │   ← Fortschritt als 5 kleine Punkte, KEINE Pills
└───────────────────────┘
```
| Takt | Spur-Position | Bühne zeigt | Satz (Copy S04, Wortlaut gesperrt) |
|---|---|---|---|
| −1 (Eintritt) | Station 1 | Alles grau, Linie leer | H2 „Soll die Tariftreue in der Pflege ausgesetzt werden?“ |
| 0 | Station 1 | Linie läuft orange bis Pflegeheim, Label „Beiträge“ | „Einrichtungen müssen ihre Ausgaben finanzieren können.“ |
| 1 | Station 2 | Ventil fährt ein, zwei Datumsbänder getrennt (2029 grau / 2030 navy) | „Der veröffentlichte Entwurf … vom 2. Januar 2027 bis zum 31. Dezember 2030 … Beide Zeiträume … nicht verwechselt werden.“ |
| 2 | Station 2→3 | Linie hinter dem Ventil wird dünner (gestrichelt), Label „Vergütung“ | „Gemeint sind Vorgaben im Zulassungs- und Vergütungsrecht … keine allgemeine Abschaffung von Tarifverträgen …“ |
| 3 | Station 3→4 | Linie erreicht „Du“, Schloss rastet ein, Label „Dein Vertrag“ | „Bestehende arbeits- und tarifvertragliche Ansprüche sind davon zu unterscheiden.“ |
| 4 | Station 4 | DBfK-Hinweis als Zitat-Linie am Ventil | „Der DBfK warnt vor einer Schwächung … verlangt eine verlässliche Finanzierung …“ [Q12] |
| Finale | Spur blendet aus | **Merksatz allein, zentriert**, 32 px | Merksatz S04 |
Bewegung: Spur-Verschiebung = Scrollfortschritt (direkt, kein Nachlauf). Stationen und Ventil blenden in 300 ms mit `--ease-out` über.
Orange Linie per `stroke-dashoffset` **ohne** `pathLength`/`non-scaling-stroke`-Mischung (Memory: Linie reißt sonst ab).
Ohne JS / `prefers-reduced-motion`: kein Kleben. Die vier Stationen stehen untereinander als statische Grafik im Endzustand, die Sätze
darunter als normaler Text. Der Merksatz steht am Ende.
Barrierefreiheit: Die Bühne ist `aria-hidden`, die Sätze sind echter Text in DOM-Reihenfolge, die Stationen stehen zusätzlich als `sr-only`-Liste.
Pflege-Elemente: Owner-Icons `persos-icon-facilities.svg` (Heim), `persos-icon-pay.svg` (Lohn), `persos-icon-care-team.svg` (Du),
`persos-icon-placement.svg` (Arbeitgeber) plus ein eigenes Icon für die Pflegeversicherung im selben Strich.

### S05 ███ MOMENT 2 „Der Boden“ (Leselinie) + Stundenlohn-Check
```
COMPUTER: Text links (Copy S05), Bühne klebt rechts          HANDY: Bühne oben 42svh, Text darunter
┌──────────────────────────┬─────────────────────────────┐   ┌──────────────────────┐
│ Was gilt heute für dein  │  ┌─ Deine vereinbarte ─────┐│   │ [Querschnitt klein]  │
│ Gehalt?                  │  │   Vergütung (Vertrag)   ││   │──────────────────────│
│ Dein Arbeitgeber ist zur │  ├─ Tariftreue SGB XI ─────┤│   │ Absatz „Tariflohn“   │
│ Zahlung … verpflichtet.  │  ├─ Tariflohn ─────────────┤│   │ …                    │
│                          │  ╞═ BODEN: Pflegemindestlohn═╡│   └──────────────────────┘
│ ▸ Pflegemindestlohn  ◀── │  │ Hilfskraft   ████ 16,52 ││
│ ▸ Tariflohn              │  │ 1-jährig     █████ 17,80││
│ ▸ Tariftreue nach SGB XI │  │ Fachkraft    ██████ 21,03││
│ ▸ Deine Vergütung        │  └ gilt nicht in Krankenhäusern┘
└──────────────────────────┴─────────────────────────────┘
```
Die Begriffstabelle der Copy wird zu vier Absätzen. Jeder Absatz schaltet „seine“ Schicht im Querschnitt: flach, als Linien, ohne
Schattenkarten. Die Mindestlohn-Tabelle bleibt zusätzlich als echte `<table>` im Text (Barrierefreiheit, AEO).

| Takt | Schicht aktiv | Bühne |
|---|---|---|
| 0 | Boden | drei Balken wachsen maßstabsgetreu (Basis 0 €, keine abgeschnittene Achse) |
| 1 | Tariflohn | Schicht über dem Boden, ohne Zahl (es gibt keine allgemeingültige) |
| 2 | Tariftreue SGB XI | Schicht in Orange gerahmt + kleines Ventil-Symbol → Rückbezug auf S04 |
| 3 | Deine Vergütung | oberste Schicht blau, Schloss-Symbol → Rückbezug auf S04 |
| 4 | **Check** | Eingabefeld erscheint (siehe unten) |

**Stundenlohn-Check (neu, Ratgeber-Werkzeug 1)** — direkt unter „Wichtig: Ein Mindestlohn ist eine Untergrenze“:
```
┌ Wo stehst du? ─────────────────────────────────────────────┐
│ Deine Qualifikation   (•) Pflegefachkraft ( ) 1-jährig ( ) Hilfskraft │
│ Brutto im Monat [ 3.450 ] €   Stunden pro Woche [ 38,5 ]    │
│   oder Stundenlohn direkt [       ] €                        │
│ ─────────────────────────────────────────────────────────── │
│ ≈ 20,68 € pro Stunde  →  Marker erscheint auf dem Balken     │
│ „Dein Stundenlohn liegt 0,35 € unter dem Pflegemindestlohn   │
│  für Pflegefachkräfte (21,03 €) …“                           │
└──────────────────────────────────────────────────────────────┘
```
Rechnung: Stundenlohn = Monatsbrutto ÷ (Wochenstunden × 13 ÷ 3). 13/3 = 4,333 Wochen je Monat ist die übliche arbeitsrechtliche
Umrechnung. Ergebnistexte (**neue Copy → Owner-Freigabe nötig**):
- darüber: „Dein Stundenlohn liegt {x} € über dem Pflegemindestlohn für {Qualifikation}. Der Mindestlohn ist eine Untergrenze. Ob ein Angebot zu dir passt, zeigt der Vergleich weiter unten.“ → Link `#angebotscheck`
- darunter: „Dein Stundenlohn liegt {x} € unter dem Pflegemindestlohn für {Qualifikation}. Der Pflegemindestlohn gilt nur im Geltungsbereich der Pflegearbeitsbedingungenverordnung, zum Beispiel nicht in Krankenhäusern. Lass deine Abrechnung prüfen, etwa bei deiner Gewerkschaft oder Beratungsstelle.“ Kein PERSOS-Versprechen an dieser Stelle.
- Nichts wird gespeichert oder gesendet. GA4 bekommt nur `rg_check` mit `ergebnis` = ueber | unter, **nie den Betrag**.

### S06 Arbeitsalltag
Computer: Text links, Foto A06 „Nachtdienst“ rechts (KI-Hinweis). Handy: Titel → Text → Foto. Copy S06 unverändert. Der Satz
„Eine politische Ankündigung ist allerdings noch keine verabschiedete Neuregelung“ steht als warmer Hinweiskasten (Orange-50) im Text.

### S07 ███ MOMENT 3 „Dein Gesprächszettel“ (Ratgeber-Werkzeug 2, Anker `#angebotscheck`)
```
COMPUTER: Fragen links (Lesespalte), Zettel klebt rechts          HANDY: Fragen untereinander; Zettel als
┌────────────────────────────────┬───────────────────────────┐    einklappbare Leiste unten
│ Sieben Fragen, mit denen du ein│  DEIN GESPRÄCHSZETTEL      │   ┌──────────────────────┐
│ Arbeitsangebot besser beurteilst│  ─────────────────────── │   │ 1 Welcher Grundlohn …│
│                                │  ☐ Grundlohn + Stunden    │   │ Text                 │
│ 1  Welcher Grundlohn ist für   │  ☐ Tarifmaßstab benannt?  │   │ [✓ Geklärt][? Frage  │
│    meine Arbeitszeit vereinbart?│  ☐ Feste vs. erarbeitete │   │           ich nach] │
│    Text (Copy)                 │    Bestandteile            │   │ …                    │
│    [✓ Geklärt] [? Frage ich    │  …                        │   ├──────────────────────┤
│                   nach]        │  3 von 7 offen            │   │▣ Zettel · 3 offen  ▴│ ← tippen öffnet
│ 2  …                           │  [Ausdrucken] [Teilen]    │   └──────────────────────┘
│ …                              │  [Diese Fragen mit Lara   │
│ Dein Vergleichsmaßstab (Copy)  │   klären →]               │
└────────────────────────────────┴───────────────────────────┘
```
Zahlen 1–7 sind klein und inline (16 px, Primärblau), **keine Riesenziffern**. Knöpfe mindestens 48 px hoch.

| Zustand | Zettel zeigt | CTA |
|---|---|---|
| nichts gewählt | alle 7 als ☐, „7 Fragen für dein Gespräch“ | „Fragen für dein Gespräch ausdrucken“ |
| teils „Geklärt“ | geklärte durchgestrichen, grau | — |
| mind. 1 „Frage ich nach“ | offene Fragen fett, Zähler „n von 7 offen“ | „Diese Fragen mit Lara klären →“ (Anker `#bewerbung`), Event `article_cta_click{position:checklist}` |
| alle geklärt | „Du weißt, worauf es ankommt.“ (**neue Copy → Freigabe**) | Textlink „Pflegejobs bei PERSOS ansehen“ (Copy „Dezenter Link“) |
| Druck | Druck-CSS: nur Zettel + PERSOS-Logo + URL + Recherchestand | `rg_zettel{aktion:druck, offen:n}` |
| Teilen | Web Share API, sonst WhatsApp-Link + „Link kopieren“ | `rg_zettel{aktion:teilen}` |
Die Auswahl bleibt nur im Browser (`sessionStorage`, in `try/catch`) und wird **nie an HubSpot gesendet**. Form C kennt kein Freitextfeld;
ein unbekanntes Feld würde still verworfen. Ohne JS: nummerierte Liste mit Text, der Zettel ist ausgeblendet.

### S08 PERSOS-Angebot (Anker `#persos`) — der Zettel kommt zurück
Klar als Arbeitgeberangebot gekennzeichnet (Eyebrow „Arbeiten bei PERSOS“, getrennte Fläche Sky-50, Transparenz laut Copy).
Mechanik der Vergütungs-Bühne (Leselinie), **Inhalt neu**:
```
COMPUTER: Text links (4 Absätze Copy S08), rechts klebt der Zettel      HANDY: Zettel oben 40svh, Text darunter
┌─────────────────────────────┬──────────────────────────────┐
│ Lass uns über die Bedingungen│  DEIN GESPRÄCHSZETTEL        │
│ sprechen, die dir wichtig sind│  ☐ Grundlohn + Stunden  ─┐  │
│                              │  ☐ Tarifmaßstab          ─┼─▶ „Vergütung mit
│ ▸ Vergütung mit außer-  ◀──  │  ☐ Feste/erarbeitete     ─┘   außertariflichen
│   tariflichen Bestandteilen  │  ☐ Dienstplanwünsche  ──────▶ „Deine Wünsche …“
│ ▸ Deine Wünsche …            │  ☐ Mehrarbeit                  
│ ▸ Ein persönlicher Kontakt   │  ☐ Einsatzorte                 
│ ▸ Ein einfacher erster Schritt│ ☐ Wer klärt Unstimmigkeiten ─▶ „Lara …“
│ Hinweis zur Vergütung (Copy) │  „Darüber sprechen wir mit dir.“
│ [Als Pflegefachkraft bewerben]│                              │
└─────────────────────────────┴──────────────────────────────┘
```
| Takt | Absatz | Zettel |
|---|---|---|
| 0 | Vergütung | Fragen 1–3 bekommen eine blaue Klammer + „Darüber sprechen wir mit dir.“ (**neue Copy → Freigabe**) |
| 1 | Wünsche | Fragen 4–6 Klammer |
| 2 | Kontakt | Frage 7 Klammer + Lara-Foto klein (echtes Foto) |
| 3 | Erster Schritt | Zettel faltet sich zu „Bewerbung ohne Lebenslauf“, Knopf erscheint |
Hat der Leser in S07 nichts markiert, zeigt der Zettel alle 7 Fragen. Hat er markiert, zeigt er **seine** offenen Fragen: Personalisierung
ohne Daten. Keine Zahl, kein Prozent, keine Balken (Dossier S08/U01). Ohne JS: vier Absätze + Knopf.
Haupt-CTA „Als Pflegefachkraft bewerben“ → `#bewerbung` (auf derselben Seite), `article_cta_click{position:persos}`.

### S09 FAQ — Copy S09, 6 Fragen als `<details>`, alle Antworten im HTML. Erste Frage offen.
### S10 Quellen — Copy S10. Q01–Q21 als Liste mit Link „Quelle und Dokument öffnen“. Dazu „Was wurde aktualisiert?“ (Änderungsprotokoll) und „Hinweis zum Artikel geben“ → `/kontakt`.
### S11 Nächste Seiten — Copy S11, 2 schlichte Links mit Pfeil, keine Karten mit Schatten.

### S12 Lara + Formular im Artikel (Anker `#bewerbung`)
```
COMPUTER (Navy-Fläche)                                        HANDY
┌───────────────────────┬──────────────────────────────────┐ ┌──────────────────────┐
│ Dein Kontakt bei PERSOS│ SCHRITT 1: Welche Qualifikation   │ │ Eyebrow + H2         │
│ Welche Bedingungen     │ hast du?                          │ │ Text (Copy S12)      │
│ wünschst du dir für    │ [Pflegefachkraft (3-jährig)     ] │ │ Schritt 1: 4 große   │
│ deinen nächsten        │ [Altenpflegefachkraft           ] │ │ Knöpfe + „Andere …“  │
│ Pflegejob?             │ [Fachpflegekraft (ITS, OP …)    ] │ │ Schritt 2: Formular  │
│ Text (Copy S12)        │ [OTA / ATA                      ] │ │ Lara-Karte           │
│ [Lara, echtes Foto]    │  Andere Qualifikation ▾           │ │ Mikrotext            │
│ Lara · Recruiting-     │ ───────────────────────────────── │ └──────────────────────┘
│ Beraterin              │ SCHRITT 2 (nach Tipp): bestehendes│
│                        │ Formular, Berufsgruppe übernommen │
│                        │ Vorname · Nachname · Telefon · …  │
│                        │ Kostenlos und unverbindlich …     │
└───────────────────────┴──────────────────────────────────┘
```
Die vier Knöpfe tragen **exakt** die Werte aus `src/lib/berufsgruppen.ts` (Typ `Berufsgruppe`). HubSpot verwirft jeden anderen Wert still.
„Andere Qualifikation“ klappt die übrigen Werte auf. Hilfskräfte sind also nicht ausgeschlossen, bekommen aber nicht die Bühne.
Danach das bestehende `KarriereBewerbung` (`variante="landing"`), Absendeweg unverändert → `/bewerbung_gesendet` → GTM-Conversion.
Ohne JS: Schritt 1 entfällt, das Formular steht direkt da. Mikrotext aus Copy S12.
Kein BjoernSection (B2B), kein Quiz-Hinweis, kein zweiter FloatingCTA.

### Untere Leiste (nur Handy)
Erscheint, sobald S07 den Bildschirm erreicht. Verschwindet, sobald `#bewerbung` im Bild ist. Inhalt: „Als Pflegefachkraft bewerben“ ·
„ohne Lebenslauf“. 56 px hoch, `env(safe-area-inset-bottom)`. `article_cta_click{position:leiste}`. Während S04/S05 kleben, ist sie
ausgeblendet, damit die Bühne frei bleibt.

---

## 4. Technik (senior-tauglich: leicht, robust, überall lauffähig)

- **Keine neue Bibliothek.** Kein GSAP/Lenis, keine CSS scroll-timeline (Firefox/Safari). Alle Bühnen laufen mit `position: sticky` +
  IntersectionObserver als Wecker + rAF-gedrosselter Rechnung **aus der Lage** (Skill stacking-scroll, `LESELINIE.md`). So stimmt der
  Zustand auch nach einem Sprung oder Neuladen.
- Seite ist **statisches Astro**. Einziges React-Island ist das Formular (`client:visible`, bestehend, rund 160 kB gzip, lädt erst beim
  Hinscrollen). Budget für das Seiten-Skript: **≤ 5 kB gzip**, Seiten-CSS ≤ 14 kB gzip.
- Bilder: A01/A02 als `<picture>` (AVIF + WebP, `astro:assets`), echte width/height, nur das Hero-Bild priorisiert.
- Aufbau: Eigene Seite `src/pages/blog/pflegereform-pflegekraefte.astro` (statische Route), Texte in `src/data/ratgeber-pflegereform.ts`.
  Das ist dasselbe Muster wie bei `pflegefachkraft-berlin.ts`. Der Collection-Eintrag in `src/content/blog/pflegereform-pflegekraefte.md`
  trägt nur Titel, Beschreibung und Bild für die Blog-Übersicht. `[slug].astro` filtert Einträge mit `presentation: 'editorial'` aus
  `getStaticPaths`, sonst gäbe es zwei Routen.

### Bauplan (Datei · Einhängepunkt · Signatur · Prüfpunkt · Fehlerfall)
Arbeitsort: neuer Worktree `~/dev/persos-ratgeber`, Branch `feat/ratgeber-pflegereform` von `feat/pflegefachkraft-berlin`
(dort liegen `leselinie.ts`, `PfkBewerbung.astro`, `KarriereBewerbung variante`, BaseLayout-Schalter). Danach `git rebase origin/main`
(4 Commits). Vorschau per `build` + `preview` auf freiem Port, Port aus der Ausgabe lesen, am Ende stoppen (Dev liefert dort 500).

| # | Datei | Was | Prüfpunkt (erwartet) | Fehlerfall |
|---|---|---|---|---|
| T1 | `src/content/config.ts` | Blog-Schema um `presentation: z.enum(['standard','editorial']).default('standard')` erweitern | `astro check` 0 Fehler; alte 3 Artikel bauen unverändert (HTML-Diff leer) | Diff nicht leer → Default falsch, zurück |
| T2 | `src/pages/blog/[slug].astro` `getStaticPaths` | `.filter(p => p.data.presentation !== 'editorial')` | `dist/blog/` hat genau 1 Verzeichnis `pflegereform-pflegekraefte` | 2 Routen/Build-Warnung → Filter fehlt |
| T3 | `src/data/ratgeber-pflegereform.ts` | alle Texte S01–S12 aus der Copy, `export const S01 = {…}` … + `QUELLEN: {id,titel,url}[]` + `MINDESTLOHN = [{q:'Pflegehilfskräfte',eur:16.52},…]` | Gegenprobe: Skript vergleicht jeden Satz mit `03_Seiten_Copy.md` → 0 Abweichungen außer den als NEU markierten | Abweichung → Copy gewinnt |
| T4 | `src/scripts/seitwaerts.ts` | `export function seitwaerts(s: HTMLElement, o: { spur: string; takte: number; wechsel?: (takt: number) => void }): void` — Fortschritt p = clamp(−rect.top / (rect.height − innerHeight)); `translateX(-p·(spurBreite − rahmenBreite))`; `data-takt = floor(p·takte)` | Playwright: Scroll auf 0/25/50/75/100 % → takt −1…Finale, in Chromium **und** WebKit **und** Firefox | Takt springt/stockt → IO nur Wecker prüfen |
| T5 | `src/scripts/leselinie.ts` | aus Worktree übernehmen, unverändert | — | — |
| T6 | `src/components/ratgeber/RgGeldweg.astro` + `ratgeber.css` | S04 Bühne (SVG-Spur, 4 Stationen, Ventil, Schloss), `data-rg-geldweg` | Screenshot je Takt bei 1440 und 375×553; ohne JS: Endzustand statisch | Linie reißt → dashoffset-Rechnung |
| T7 | `RgBoden.astro` | S05 Querschnitt + Balken (Breite = eur/21,03·100 %, Basis 0) + Check-Formular | Balkenbreiten gemessen 78,6 % / 84,6 % / 100 % ±1 px | Abweichung → Achse falsch |
| T8 | `src/scripts/ratgeber-seite.ts` → `stundenlohn(brutto: number, std: number): number` = `brutto / (std * 13 / 3)` | Unit-Test: 3450 / 38,5 → 20,68 (auf 2 Stellen); leere Eingabe → kein Ergebnis | falsche Zahl → Test rot |
| T9 | `RgZettel.astro` + Logik | S07 Zettel, Zustände laut Tabelle, `@media print` | Druck-PDF ansehen: nur Zettel, 1 Seite | 2 Seiten → Druck-CSS |
| T10 | `RgAngebot.astro` | S08 Leselinie, Klammern aus Zettel-Zustand | Screenshot mit 0 und mit 3 markierten Fragen | — |
| T11 | `RgBewerbung.astro` + `KarriereBewerbung.tsx` | Schritt 1 Knöpfe; `window.dispatchEvent(new CustomEvent('persos:berufsgruppe',{detail: wert}))`; im Formular `useEffect` → `setValue('berufsgruppe', detail)` nur wenn `BERUFSGRUPPEN.includes(detail)` | `npm run vorflug`: 41 Formular-Wege grün + neuer Weg „Ratgeber“ in `verify-quiz-flows.mjs`; `gate:hubspot` grün | ein Weg rot → Listener zurück, Formular unverändert |
| T12 | `src/lib/analytics.ts:27-37` | `EventName` += `'article_cta_click' \| 'rg_check' \| 'rg_zettel'` | GTM-Vorschau/dataLayer-Log zeigt Events, **kein Betrag** in Parametern | Betrag im Event → entfernen |
| T13 | `src/pages/blog/pflegereform-pflegekraefte.astro` | Komposition S01–S12, BaseLayout mit `canonical`, `ogImage`, JSON-LD BlogPosting + BreadcrumbList | `gate-seo` grün; genau 1 H1; Sitemap enthält URL mit www + `/` | — |
| T14 | `src/data/bildherkunft.ts` | A01, A02, A06 als KI | `gate-bildherkunft` grün | — |
| T15 | interne Links | Blog-Übersicht, `/pflegekraefte`, 3 alte Artikel | Link-Inventar: 0 tote Links | — |

---

## 5. Verifikation (Definition of Done)
- Maschine prüfen (Load/CPU/Swap), dann **einmal** `npm run vorflug` auf dem auszuliefernden Stand (alle Prüfer in einem Befehl).
- Screenshots der **echten Route** bei 1440, 1024, 768, 390×844, **375×553**: je Bühne **jeder Takt**, plus ohne JS und mit reduzierter
  Bewegung. Hell (die Seite hat keinen Dunkelmodus, wird geprüft). Ablage `docs/screenshots/ratgeber/`.
- Firefox + WebKit per Playwright für S04/S05/S08 (Chromium allein beweist nichts).
- Lighthouse mobil gedrosselt: LCP ≤ 2,5 s, CLS ≤ 0,1 (Hydration-Shift gedrosselt messen), INP ≤ 200 ms.
- Formular: nur Absendeweg; Echt-Sendung nur mit freigegebenen Testdaten (`--echt`).
- Zettel-Druck als PDF → als Bild ansehen.
- Fakten: Q01–Q04, Q08–Q10 an der Primärquelle am Tag der Veröffentlichung neu öffnen.

## 6. Reihenfolge
1. Nach Freigabe dieses Konzepts: als `docs/KONZEPT-2026-09-28-ratgeber-pflegereform.md` + ansehbare HTML-Fassung ins Repo retten.
2. **Klickbarer Prototyp der Hauptbühne S04 zuerst** (Computer + Handy), Owner schaut an. Die Hauptbühne trägt die Seite; wenn sie nicht
   „wow“ ist, bauen wir den Rest nicht darauf.
3. T1–T3, dann T4–T6 (Geldweg), T7–T8 (Boden + Check), T9–T10 (Zettel + Angebot), T11–T15. Nach jedem Moment rendern, ansehen, zeigen.
4. Owner-Vorschau lokal (open + Link), Korrekturrunde.
5. Erst auf Owner-Wort: Rebase, vorflug, Push → live. Danach Owner beantragt Indexierung in der www-Property.

## 7. Offene Owner-Punkte (werden in EINER Nachricht gestellt, mit Bild am Platz)
1. **Neue Copy freigeben** (in der gelieferten Copy nicht enthalten): Ergebnistexte Stundenlohn-Check, „Du weißt, worauf es ankommt.“,
   „Darüber sprechen wir mit dir.“, Teiltext WhatsApp.
2. Hero-Foto A01 „Team mit Tablet“ + A06 „Nachtdienst“ (KI, gekennzeichnet) ok?
3. Lara-Text ohne „innerhalb von 24 Stunden“ (ungeprüft) ok?
4. Vergütungsaussage S08 („Grundlohn und außertarifliche Bestandteile“) von Ben bestätigt?
5. Google Ads auf Reform-Begriffe: ja/nein (erst nach gclid in HubSpot).

---

## Teil A — Was aus dem letzten Chat offen ist
Bericht (nicht blockierend): `ads_kosten_je_conversion_eur` (einzige sichtbare Lücke, Kap. 6) · `absender`/`empfaenger` in `eingaben.json`
· www-Search-Console-Export für Kap. 4 · optional GA4-Monatsverlauf · Wort „Reststunden/Restschulden“ bestätigen.
Umsetzung (erst nach Beauftragung): Paket 1 „Fachkräfte zuerst“: Gehaltsspannen je Qualifikation · Freigabe Seite „Pflegefachkraft Berlin“
· HubSpot-Felder gclid/utm · Hilfskräfte weiter bewerben? Dazu: `docs/STATUS.html` fehlt; SEO-Forensik Phase 0 wartet auf dieselben GSC-Exporte.

## Teil B — Search-Console-Test (gemessen 28.09., nur lesend)
**Die Website ist sauber auf www zusammengeführt.** http und ohne-www → 308 → https://www. Die Sitemap hat 51 Adressen, alle mit www.
Canonical und og:url zeigen auf www. Es gibt kein ungewolltes noindex und keinen x-robots-tag. Kleiner Schönheitsfehler:
Weiterleitungsziele in `vercel.json:107-129` stehen ohne `/`, das Canonical mit `/`. Das ist ein weiches Signal, kein globales `trailingSlash`.

**Warum die Zahlen „nicht stimmen“:** Alle deine Exporte in ~/Downloads stammen aus der Property **ohne www** (`https://persos-personal.de/`).
Seit dem Wechsel der Canonicals auf www (06.08.) bucht Google die Zugriffe schrittweise in die www-Property um. In der Property ohne www
fallen die Impressionen deshalb ab 14.08. von 100–190 auf 40–57 pro Tag; im September sind es 8 Klicks. **Keine der beiden Properties zeigt
das Ganze.** Nur eine **Domain-Property** fasst beide zusammen. GA4 zeigt einen gleichmäßigen Verlauf. Das spricht für eine Umbuchung, nicht
für einen Absturz. Beweisbar ist es erst mit den www-Daten.

**Von dir gebraucht:** 1. Screenshot des Property-Menüs oben links (alle Einträge) · 2. Export „Leistung → Suchergebnisse → Letzte 6 Monate“ aus
der www-Property (bzw. Domain-Property) · 3. Export „Indexierung → Seiten“ · 4. Screenshot Sitemaps-Status · 5. Gibt es keine Domain-Property,
empfehle ich sie anzulegen (DNS-Eintrag beim Domain-Anbieter). Die Anleitung schreibe ich erst anhand deines Screenshots, ohne zu raten.
Danach: Export nach `research/healthcheck/data/gsc-export-www-<datum>/`, `scripts/bericht-gsc-qualifikationen.mjs` darauf laufen lassen (zwei
Gegenproben), beide Properties als Verlauf übereinanderlegen, Kapitel 4 neu drucken.
