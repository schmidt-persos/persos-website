# KONZEPT 28.09.2026 (Runde 3) — Ratgeber „Pflegereform“: ein edler Blogartikel in der PERSOS-Handschrift

## 0. Context
Stand: Der Artikel läuft seit `0aa3b3a` als echter Blogbeitrag (Collection, `[slug].astro` → `EditorialArtikel.astro`,
`src/styles/persos-editorial.css`). Owner-Urteil nach Ansicht: „Ich will einfach einen Blogartikel.“ Beanstandet:
1. **Spacing** stimmt nicht (Abstände zufällig, Abschnitte kleben).
2. **„Status: Entwurf, noch nicht beschlossen“** — das Etikett war meine Erfindung (Dossier-Designvorgabe, nicht Copy). Raus.
3. **Striche links an Kästen** (`box-shadow: inset 4px 0 0` an Status, Merksatz, Hinweis, Wichtig, Vergleichsmaßstab, Vergütung) — nie bestellt. Raus, überall.
4. **„Das Wichtigste für dich“** muss eine **edle Karte** sein.
5. **„Lass uns über die Bedingungen sprechen“** muss ein **edles Bento** sein.
6. **„Als Pflegefachkraft bewerben“** funktioniert nicht — gemessen: Text rgb(9,108,154) auf Grund rgb(28,92,171), unlesbar
   (`.pe-text a` überschreibt `.pe-knopf`). Sprung zu `#bewerbung` selbst funktioniert.
7. **Quellen** dominieren das Ende.
8. **„Dein Kontakt bei PERSOS“** und **„Dein nächster Schritt“** müssen viel stärker sein.
9. **Keine Bilder, keine eigenen Icons** auf der ganzen Seite.

**Owner-Entscheidungen (28.09.):** Status-Satz bleibt als **normaler Absatz** in der Karte (ohne Label/Etikett) · Quellen **kompakt**
(Satz + 5 wichtigste, Gesamtliste in „Alle 13 Quellen anzeigen“, bleibt im HTML) · weiterhin: Formular im Artikel, Bühne nur als
Grafik neben sichtbarem Text, Stundenlohn-Check, Gesprächszettel. Deploy-Sperre. Text-Freigabe (21 Änderungen, 4 Ben-Fragen) steht noch aus
und ist unabhängig von dieser Gestaltungsrunde.

## 1. Gestaltungsgrundlage: die eigene PERSOS-Handschrift (nichts erfunden)
Vorbild ist die bereits gebaute Pflegefachkraft-Seite (Aufnahmen `docs/screenshots/pfk-04-desktop.jpg`, `pfk-15-desktop.jpg`,
`trust-benefits-desktop.jpg`). Übernommen werden ihre Bauteile, nicht neu erfunden:

| Baustein | Quelle im Repo | Einsatz im Artikel |
|---|---|---|
| Weiße Karte mit 2-px-Markenverlaufsrand (blau→orange), Radius 20 | `.persos-gradient-border` + `-inner` (`global.css:381-410`) | Wichtigste-Karte, Bento-Kacheln, Frage-Karten, Weiter-Karten |
| Hellblaue Rahmenfläche, Radius 28 | `.pfk-rahmen` (`pflegefachkraft.css:34-40`) | Fassung („Doppelrand“) um Wichtigste-Karte, Bento, Bewerbung |
| Icon-Kachel 44/56 px, sky-50, Linien-Icon | `.pfk-icon-kachel` + `PfkIcon.astro` (24 Namen: coins, calendar, headset, doc-check, seal, clock, check, arrow, hospital, care-home, phone …) | Kopf jeder Karte |
| Duoton-Icons 64 px | `PfkProzessIcon` (bewerbung, gespraech), `PfkExtraIcon` (minute) | Bento „Erster Schritt“, Kontakt |
| Navy-Kachel mit oranger Handschrift | `.pfk-navy-kachel` + `PfkHandschrift.astro` | Merksatz, Bento „Erster Schritt“ |
| Skyline-Banner Navy | Muster `PfkSchluss` (`pfk-skyline-quer/-mobil`, KI, gekennzeichnet) | „Dein Kontakt bei PERSOS“ |
| Formular-Layout 5/7 | Muster `PfkBewerbung` | Kontakt + Formular |
| Owner-Icons I01–I08 | `~/Downloads/persos-icon-*.svg` (gleicher Strich wie PfkIcon) | pay, schedule, care-team, hotline |
| Bild mit KI-Hinweis automatisch | `PfkBild.astro` + `bildherkunft.ts` | alle Fotos |

**Nicht verwendet (Owner-Ablehnungen):** Pills/Chips/Badges, Riesenziffern, Stapelkarten mit Schatten, Striche an Kästen,
senkrechter Strich vor Eyebrows (`PfkLabel`, eigene Variante ohne Strich), schwebende CTA-Karte mit Avatar, KI-Foto neben echter Person/Zitat.
Aus Skill `high-end-visual-design` übernommen: Doppelrand (Karte in Fassung), asymmetrisches Bento, weiche statt harte Schatten,
Knopf mit eigenem Pfeil-Kreis, weiche Bewegungskurven. **Nicht** übernommen: Pill-Eyebrows, Einblenden jedes Elements, py-40-Abstände.

## 2. Abstands-System (gemessen und erzwungen, nicht nach Gefühl)
| Token | Computer | Handy | Wofür |
|---|---|---|---|
| `--pe-abschnitt` | 112 px | 72 px | Abstand zwischen zwei Abschnitten (vor jeder H2 bzw. jedem Block) |
| `--pe-block` | 40 px | 28 px | Abstand Text ↔ Karte/Tabelle/Bild innerhalb eines Abschnitts |
| `--pe-absatz` | 20 px | 18 px | zwischen Absätzen |
| H2 → erster Absatz | 20 px | 16 px | |
| H3 → Absatz | 10 px | 8 px | |
| Karten-Innenabstand | 40 px | 24 px | |
| Fassung (Doppelrand) | 10 px | 6 px | Abstand Rahmenfläche → Karte |
| Bento-Lücke | 20 px | 16 px | |
| Lesespalte | 720 px | 100 % − 32 px | |
Alle Abstände über **eine** Regel `.pe-text > * + *` (Stack) plus Ausnahmen je Blocktyp — kein Einzel-`margin-top` mehr in Markdown-Klassen.
Achtung Astro-Falle (Memory): Kombinatoren nur auf eigene Elemente bzw. `:global()`; der Markdown-Inhalt ist nicht gescoped, das Blatt ist global → greift.

## 3. Seite Abschnitt für Abschnitt (Wireframe Computer | Handy)

### Kopf (bleibt, nur Feinschliff)
Heller Hero wie bisher (Breadcrumb, Eyebrow, H1, Einleitung, Metazeile mit `<time>`, Foto rechts / mobil Foto trägt Titel).
Knopf „Was gilt für mein Gehalt?“ im neuen Knopfstil (Pfeil-Kreis). Abstand zum nächsten Block `--pe-abschnitt`.

### „Das Wichtigste für dich“ — edle Karte
```
COMPUTER                                                         HANDY
┌ hellblaue Fassung, Radius 28, 10 px ────────────────────────┐  ┌ Fassung 6 px ───────────────┐
│ ┌ weiße Karte, Verlaufsrand 2 px, Radius 20, 40 px innen ─┐ │  │ ┌ Karte 24 px innen ──────┐ │
│ │ [▢ doc-check]  Das Wichtigste für dich                  │ │  │ │ [▢] Das Wichtigste …    │ │
│ │                                                          │ │  │ │ Antwort (19 px)         │ │
│ │ Die aktuelle Reformdebatte ändert deinen Arbeitsvertrag  │ │  │ │ Status-Satz (17 px)     │ │
│ │ nicht. … (20 px, dunkel)                         Q03 Q06 │ │  │ │ ── feine Linie ──       │ │
│ │ Referentenentwurf und politische Verhandlungen. … (18px) │ │  │ │ In diesem Artikel       │ │
│ │ ───────────────── feine Linie ─────────────────          │ │  │ │ → Aktueller Streit      │ │
│ │ In diesem Artikel                                        │ │  │ │ → Tarifregeln …         │ │
│ │ → Aktueller Streit   → Dein Gehalt    → PERSOS           │ │  │ └─────────────────────────┘ │
│ │ → Tarifregeln        → Arbeitsalltag  → Häufige Fragen   │ │  └─────────────────────────────┘
│ │                      → Angebotscheck  → Quellen          │ │
│ └──────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
```
Status-Satz: Wortlaut der Copy **ohne** „Status:“-Label (Owner 28.09.). Links als 3-spaltiges Raster mit Pfeil-Icon, keine Pills.

### Bildband (neu) nach „Warum wird gerade … gestritten?“
Querformat-Foto über die Lesespalte, Radius 28, Höhe 360/220 px, Motiv **Stock gekauft, kein KI:** `src/assets/jobs/pflegekraefte-outdoor.webp`
(Herkunft „gekauft“ in `bildherkunft.ts`). Alt-Text beschreibend. Kein Text auf dem Foto.

### „Soll die Tariftreue …“
Text in der Lesespalte. Bühne „Weg des Geldes“ (Modul, später) klebt über den Absätzen. **Merksatz = Navy-Kachel**
(Muster `.pfk-navy-kachel`): weißer Satz 22/26 px, oben „Merksatz“ als Eyebrow in hellem Blau, **kein Strich**.
Tabelle „geplant / heute“ kommt mit der Text-Freigabe.

### „Was gilt heute für dein Gehalt?“
Begriffe: **eine** Darstellung, keine Dopplung = echte `<table>` (für Suche und Screenreader), gestaltet als Karte mit Verlaufsrand,
jede Zeile mit Icon links (seal, coins, doc-check, check).
Mindestlohn-Tabelle ebenso, Beträge rechtsbündig groß (Jakarta 700). „Wichtig: Ein Mindestlohn …“ als ruhige Zeile mit Icon-Kachel, kein Kasten-Strich.
Stundenlohn-Check (Modul, später) direkt darunter.

### „Was könnte sich im Pflegealltag verändern?“
Computer: Text links, Foto rechts `trust/persos-benefit-night-shift.webp` (KI, Hinweis automatisch), Radius 20.
Handy: Titel → Text → Foto. Der Aktualitäts-Absatz wird eine **warme Karte** (orange-50 Fläche, Icon-Kachel `calendar`), kein Strich.

### „Sieben Fragen …“ (Angebotscheck)
```
COMPUTER: 2 Spalten Frage-Karten                                  HANDY: 1 Spalte
┌ Karte ────────────────────┐ ┌ Karte ────────────────────┐
│ (1) Welcher Grundlohn …   │ │ (2) Welcher Tarifvertrag … │      (n) = kleiner Kreis 32 px, sky-50,
│ Text                      │ │ Text                       │          Zahl 14 px — keine Riesenziffer
└───────────────────────────┘ └────────────────────────────┘
… 7 Karten, die 7. breit über beide Spalten
Dein Vergleichsmaßstab: Navy-freie, helle Abschlusszeile mit Icon `check`
→ Pflegejobs bei PERSOS ansehen   (Textlink mit Pfeil-Kreis)
```
Gesprächszettel (Modul, später) hängt sich an die Karten.

### „Lass uns über die Bedingungen sprechen …“ — edles Bento
```
COMPUTER (Fassung hellblau, Radius 28, 48 px innen)
ARBEITEN BEI PERSOS (Eyebrow ohne Strich)
Lass uns über die Bedingungen sprechen, die dir wichtig sind.       (H2)
Du suchst einen Pflegejob in Berlin … (Intro, 18 px, max 60ch)
┌──────────────────────────────┬───────────────────┐
│ [▢ calendar]  Deine Wünsche  │ [▢ coins]          │
│ gehören ins Gespräch          │ Vergütung mit      │
│ Text                          │ außertariflichen   │
│ [Dienstplan-Widget Früh/Spät/ │ Bestandteilen      │
│  Nacht, „Beispiel“ als Text]  │ Text               │
│        (2 × 2 Felder)         ├───────────────────┤
│                               │ [▢ headset]        │
│                               │ Ein persönlicher   │
│                               │ Kontakt · Text     │
├──────────────────────────────┴───────────────────┤
│ NAVY  [Duoton bewerbung]  Ein einfacher erster Schritt · Text       │
│       Handschrift orange: „Ohne Lebenslauf. Ohne Anschreiben.“ (NEU)│
└──────────────────────────────────────────────────────────────────────┘
Hinweis zur Vergütung (klein, grau, mit Icon „i“, kein Kasten)
[ Als Pflegefachkraft bewerben  (→) ]   Mikrozeile „Kostenlos und unverbindlich.“
HANDY: alle Kacheln untereinander, Wünsche zuerst, Navy zuletzt, Knopf volle Breite.
```
Dienstplan-Widget: Muster `PfkDienstplan.astro` als Variante mit Props (Hinweis „Beispiel, keine Dienstbuchung.“ als Text, keine Pille).
Lara-Foto in „Ein persönlicher Kontakt“ **erst nach Ben-Freigabe (B4)**; bis dahin Icon-Kachel `headset`.
Knopf: **eigene Klasse mit höherer Spezifität** (`.pe-artikel .pe-knopf`), weißer Text auf Blau (Kontrast ≥ 4,5 : 1 gemessen), Pfeil im eigenen Kreis.

### Häufige Fragen
Weiße Karten mit feinem Rand, 12 px Abstand, Chevron rechts; erste offen. Unverändert bis auf Spacing.

### „Worauf sich diese Einordnung stützt“ — kompakt
```
H2 · ein Absatz (Copy) · „Wichtige Quellen:“ 5 Zeilen mit Dokument-Icon
▸ Alle 13 Quellen anzeigen      ← <details>, Liste mit Ankern q-Q01…, bleibt im HTML
Recherchehinweis · Herausgeber · Transparenzhinweis   (14 px grau, eine ruhige Fußzeile)
Hinweis zum Artikel geben →
```
Klick auf einen Q-Verweis im Text öffnet den Aufklapper und springt zur Quelle (kleines Skript; ohne JS springt er zum Aufklapper).

### „Dein nächster Schritt“ — zwei Bildkarten
```
┌ Foto jobs/altenpflege (Stock) ─┐ ┌ Foto pfk-skyline-quer (KI) ──┐
│                                  │ │                               │
├──────────────────────────────────┤ ├───────────────────────────────┤
│ Pflegejobs in Berlin             │ │ PERSOS kennenlernen           │
│ Text                  [(→)]      │ │ Text                  [(→)]   │
└──────────────────────────────────┘ └───────────────────────────────┘
ganze Karte klickbar, Hover: Foto zoomt 1,03 (weiche Kurve), Pfeil-Kreis rückt 2 px
```

### „Dein Kontakt bei PERSOS“ + Formular — das Finale
```
COMPUTER: Navy-Banner mit Skyline (Muster PfkSchluss), darin 5/7-Raster
┌────────────────────────────────────────────────────────────────────────────┐
│ DEIN KONTAKT BEI PERSOS                    ┌ weiße Formularkarte ──────────┐ │
│ Welche Bedingungen wünschst du dir         │ Welche Qualifikation hast du? │ │
│ für deinen nächsten Pflegejob?  (H2 weiß)  │ [Pflegefachkraft] [Altenpfl.] │ │
│ Text (Copy S12)                            │ [Fachpflege]      [ATA/OTA]   │ │
│ [▢ headset] Lara · Recruiting-Beraterin    │ ▸ Andere Qualifikation        │ │
│ ✓ Kostenlos und unverbindlich              │ Vorname · Nachname · Telefon… │ │
│ ✓ kein Lebenslauf, kein Anschreiben        │ [Bewerbung senden]            │ │
│ Handschrift: „Pflege bewegt. Wir auch.“*   └───────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────────────┘
HANDY: Banner-Text oben (Skyline als Fläche dahinter), Formularkarte darunter volle Breite.
```
*Handschrift-Zeile ist auf der Pflegefachkraft-Seite schon im Einsatz; hier **NEU → Freigabe**.
Häkchen-Zeilen = Mikrotext der Copy aufgeteilt (Wortlaut unverändert).

## 4. Dateien
- `src/styles/persos-editorial.css` — Neufassung: Abstands-Tokens §2, alle `inset 4px`-Striche entfernt, Karten = `persos-gradient-border`-Muster,
  Knopf mit höherer Spezifität, Bento-Raster, Bildkarten, Finale.
- `src/components/blog/editorial/EditorialArtikel.astro` — Finale (Banner + 5/7-Formular), „Dein nächster Schritt“-Bildkarten aus Layout,
  Bildband, Quellen-Aufklapper, Icon-Einsatz (`PfkIcon`, `PfkProzessIcon`, `PfkHandschrift`, `PfkBild`).
- neu `src/components/blog/editorial/{EdKarteKopf,EdDienstplan}.astro` (Icon-Kachel + Titel; Dienstplan-Widget mit Props).
- `docs/ratgeber/copy-zu-artikel.py` — Markup je Block: Wichtigste-Karte (ohne Label), Merksatz-Navy, Begriffs-/Mindestlohn-Karten,
  Frage-Karten, Bento-Struktur, Quellen kompakt + `<details>`; S11/S12 ins Layout (Text weiter aus der Copy, Gegenprobe bleibt grün).
- `src/components/blog/editorial/editorial.ts` — Q-Verweis öffnet Quellen-Aufklapper.
- `src/data/bildherkunft.ts` — nur prüfen (alle genannten Bilder haben schon Einträge).

## 5. Verifikation (sichtbar, nicht behauptet)
- Neuer Prüfschritt in `scripts/sicht-ratgeber.mjs`:
  (a) **Kontrast** jedes Knopfs/Links im Artikel berechnet (≥ 4,5 : 1) — muss auf dem jetzigen Stand am Bewerben-Knopf **rot** werden;
  (b) **keine Striche**: kein Element im Artikel mit `box-shadow inset` oder `border-left-width > 2 px`;
  (c) **Abstände**: gemessener Abstand zwischen aufeinanderfolgenden Abschnitten = 112 ± 4 px (Computer) / 72 ± 4 px (Handy);
  (d) versteckter Text 0 (besteht).
  Gegenprobe: (a)–(c) laufen zuerst gegen den jetzigen Stand und müssen dort rot sein.
- Aufnahmen jeder Sektion, Computer 1440 (Chrome) + Handy 375×553 (WebKit) + ohne JS, nach `docs/screenshots/ratgeber/`, angesehen vor „fertig“.
- `gate-blog-semantik.mjs`: bleibt bei den 5 Punkten, die an der Text-Freigabe hängen; sonst grün. `copy-zu-artikel.py` Gegenprobe grün.
- Build grün; Vorschau öffnen und Link schicken.

## 6. Offen beim Owner (unverändert, in der Freigabeseite)
Text-Freigabe (21 Änderungen) · Ben: B1–B4 (u. a. Lara-Foto) · NEU-Texte: Handschrift-Zeilen, Bühnen-Beschriftungen, Check/Zettel ·
Funde live: falscher Firmenname im Formular-Datenschutzhinweis (50 Seiten), alte Artikel mit 60 %/5.200 €/§ 3 Nr. 31.
