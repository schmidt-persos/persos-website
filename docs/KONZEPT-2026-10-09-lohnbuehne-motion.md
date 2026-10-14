# KONZEPT 09.10.2026 · Lohn-Bühne als Motion-Graphics-Film — Art-Direction, zwei Varianten, Bild für Bild

ORT: `/Users/shawn/dev/persos-flaggschiff` · Basis-ZWEIG: `feat/flaggschiff-pflegefachkraft` (HEAD `acda406`, nicht gepusht, live unverändert)
Seite: `/pflegekraefte/pflegefachkraft/berlin`, Abschnitt „Dein Einkommen“ (`src/components/pflegefachkraft/PfkVerguetung.astro`)
Owner-Entscheid 09.10.: **nichts geht live**, bis die neue Bühne gewählt und von Ben abgesegnet ist; dann geht alles zusammen hoch.

---

# TEIL I · REGIE

## 0. Bisher · Du fragst · Empfehlung

- **Bisher:** Die Lohn-Bühne ist ein kaltes Navy-Band mit einem zweiten blauen Kasten darin. Davor und danach ist die Seite weiß und hellblau.
  Die Bewegung ist ein Umschalten von Bildern, nichts läuft mit dem Scrollen mit, nichts geht aus dem Vorigen hervor.
- **Du fragst (09.10., wörtlich):** „Muss einfach wärmer sein. Ich finde das Ende geil, wie dieses Persos Logo reinkommt, aber diese Bühne und der Hintergrund …
  wirkt einfach so, als wenn das kein Teil der Seite ist. … wie ein Motion Graphic Style … absoluter Banger … zwei Varianten als Preview komplett planen …
  komplett durchgetaktet … später auch auf anderen Seiten wieder verwenden“ und nach dem ersten Plan: „wirklich screen for screen mit den Wireframes …
  Motion Engine … was können wir aus diesen ganzen Learnings nehmen … wie von einem Art Director … als komplettes Konzept“.
- **Empfehlung:** Die Bühne wird ein **kurzer Film, den man mit dem Daumen abspielt**. Er hält sich an die Grammatik, die deine Motion Engine aus
  43 Referenzvideos gemessen hat (Familie UI-Produktfilm, Bogen des Erklär-Spots), und er spricht **die Bausteine der eigenen Seite**
  (weiße Karte mit blau-orangem Haarrand, Chips, Schalter aus dem Wunschdienstplan, Blau-Orange-Balken). Zwei Varianten, gleiche Texte, gleiche Takte:
  - **A „Goldene Stunde“** — Licht erzählt. Die Seite wird mit jedem Lohn-Baustein wärmer, eine **Sonne** steigt hinter der Säule auf, geht nach dem
    Höhepunkt unter, und **das weiße Persos-Logo geht in der Nacht auf** wie heute — nur jetzt als Ende eines Tages, nicht als fremder Block.
  - **B „Lohn-Film“** — ein **oranger Punkt** ist die Hauptfigur. Er ist der Füllkopf der Lohnleiste, öffnet sich beim Höhepunkt zur großen 60,
    wird zur Marke in der Paket-Karte, die Karte verwandelt sich in die Bewerbung, alles fällt zurück in den Punkt, und **der Punkt öffnet das blaue Logo**.
    Durchgehend hell und warm, die Bühne startet als Karte und **wird beim Scrollen zur Seite** (Vorbild anthropic.com).

## 1. Experten-Auftrag (so arbeitet der Art Director)

| Rolle | Aufgabe in diesem Konzept |
|---|---|
| Art Director Motion | Leitidee, Spannungsbogen, Signatur-Objekt, Einstellungen, Übergänge — belegt mit Motion-Engine-IDs |
| Gestalter Oberfläche | Gestaltungssystem der Bühne aus den Bausteinen der Seite (keine fremden Formen, keine neue Schrift) |
| Bewegungsgestalter | Zeitleiste je Einstellung: was, von wo, wohin, wie lange, welche Kurve, welcher Versatz |
| Barrierefreiheit | Kontraste (nachgerechnet), reduzierte Bewegung, Screenreader, ohne JS |
| Prüfer | „Teil der Seite“, Wärme, Lesbarkeit, Bewegung messbar machen; Gegenprobe auf dem heutigen Stand |
| Kritiker (Engine §3.4) | neuer Agent je Runde sieht nur Aufnahmen + Auftrag + Vorbilder, nie meine Begründung; größter Fehler zuerst |

## 2. Was die Motion Engine uns mitgibt (Belege, übernommen / bewusst nicht)

Quelle: `~/dev/motion-engine-video/registry/` (alle Worktrees gleich, md5 geprüft durch Lese-Agent), Konzept `.planning/KONZEPT-2026-10-08-kampagnen-engine.md`.

| Befund der Engine | Fundstelle | Was wir daraus machen |
|---|---|---|
| Familie **UI-Produktfilm**: 68 % weiche Übergänge, UI führt, Schrift folgt, Einstellung ~2,3 s | `STYLE_FAMILIES.json` profiles | Grundton beider Varianten: ruhige UI-Bühne, kein harter Bildwechsel |
| Familie **Erklär-Spot**: Kamera fährt über **eine durchgehende Fläche** (`continuity` z +0,56) | dito | Die Bühne ist eine Fläche, die man abfährt — kein Szenen-Stapel |
| Alle vier passenden Looks haben `continuity_rating 3`: jedes Element geht aus dem vorigen hervor | `evidence/dossiers/SRC-VID-029/032/033/043` | Regel R1 „nichts erscheint aus dem Nichts“ |
| **Signatur-Objekt**: ein Objekt trägt die Geschichte, Übergabe auf ±1 px (Regiebuch V2 `signatur_objekt`, Grundsatz G2) | `contracts/schemas/regiebuch.schema.json`, Kampagnen-Konzept §3.2 | A: die Sonne. B: der Punkt. Beide übergeben am Ende ans Logo |
| Punkt als Staffelstab „Knopf → Punkt → Marke“ (Go Agent) · Kreis schrumpft zum Punkt und wird erste Kartenmarke (Pocketsflow) | LOOK-SRC-VID-029, -033 | Variante B wörtlich |
| `LEX-ANIM-dot_iris` Punkt wird Blende „sehr markant“ (4 Videos) | `LEXICON.json` | B: Punkt öffnet den Höhepunkt und das Logo |
| `LEX-TRN-morph_transition` „maximale Kontinuität“ (17 Videos), `LEX-SHP-resize_reflow` „Zustandswechsel ohne Bruch“ (16) | `PATTERNS.json` | B: Paket-Karte verwandelt sich in Bewerbungskarte |
| `LEX-VIS-mask_reveal` „präzise, hochwertig“, `LEX-TYPO-line_mask_up` „editorial, edel“ | `LEXICON.json` effect_on_viewer | Alle Texte steigen aus Masken; in A ist der Horizont die Maske |
| `LEX-TIME-expo_out` „knackig, hochwertig“; `bounce` „verspielt, kindlich“, `squash_stretch` „Cartoon“, `linear` „mechanisch“ | `LEXICON.json` | **Kurve: Expo-out.** Mein erster Plan hatte Stauchen und Federn → **gestrichen** |
| `LEX-TRN-blur_slide_swap` „Takt ohne Schnitt“ (Wort schiebt sich unscharf hinaus, nächstes läuft scharf ein) | `LEXICON.json`, hooklab SRC-VID-043 | Bühnen-Titel wechseln so |
| `LEX-TRN-blank_stage_pass` „ein Atemzug zwischen zwei Aussagen“ | Pocketsflow-Endtafel | Takt 6: kurz leere Fläche, dann Logo |
| `LEX-ANIM-logo_resolve` aus Unschärfe in ~5 Bildern scharf, dann halten (21 Videos) | `RECIPES.json` RCP-ANIM-logo_resolve | Logo-Auftritt beider Varianten |
| `LEX-ANIM-spotlight` hell: Umgebung blendet zu Weiß statt abzudunkeln | LOOK-SRC-VID-032 | Höhepunkt: alles außer der 60 tritt zurück ins Helle |
| `LEX-FX-glow` „Hochwertigkeit“, `LEX-FX-light_sweep` „Wertigkeit“, `LEX-FX-grain` „analog, warm, edel“; F31: Licht (Glühen, Vignette, Körnung) ist Pflicht | `LEXICON.json`, FALLEN F31 (Zweig `auftrag/bmx-european-series`) | Warmes Licht + feine Körnung (3 %) auf der Fläche, Lichtkante über die 60 |
| PSY-05 genau **eine** betonte Zahl, allein, ≥ 40 % Bildhöhe · PSY-07 ≤ 7 Wörter je Tafel, ≤ 2 Leseziele · PSY-08 Höhepunkt bei 40–65 % · PSY-09 genau ein CTA, wörtlich | `registry/PSYCHOLOGIE.json` | Takt 3 = 41–53 % des Scrollwegs (gerechnet § 7); „60 %“ allein im Spotlight; ein Knopf am Ende |
| Grundsätze G1–G8: Vordergrund wird Übergang · ein Objekt trägt · eine Hauptbewegung führt · **Tempo wechselt immer („langsam landen, schnell gehen“)** · jede Aktion hat ein sichtbares Ergebnis · Schrift nie ungestützt über Unruhe · Maßstab wechselt, nie zweimal dieselbe Einstellung | Kampagnen-Konzept §3.2 | Regeln R1–R8 unten, je mit Prüfer |
| Owner-Urteil F31: „warum sieht das nicht ansatzweise edel aus?“ — Ursache: kein Licht, Clipart, gleiche Komposition 11×, bis 8 Beschriftungen je Bild | FALLEN F31 | Komposition wechselt je Einstellung (Tabelle § 6), ≤ 2 Leseziele, kein Clipart |
| Owner-Lob: promoaivideos/Pocketsflow „genau unser Prinzip“; vibiz-Haptik | SKILL motion-engine-bauen Z. 29, 95 | Pocketsflow-Grammatik (Punkt, Kreis, Endtafel aus leerer Fläche) ist Kern von B |

**Bewusst nicht übernommen:** Sprecher und Ton (Scroll-Bühne ist stumm, Film muss ohne Ton verständlich sein — Engine §3.3 verlangt das ohnehin) ·
Serif-Kursive als Akzent (`LEX-TYPO-accent_serif`, „Wärme statt Lautstärke“) — wäre eine **neue Schrift** auf Bens Seite; Wärme kommt hier aus Licht und Farbe ·
Partikel/Konfetti (Kampagnen-Gerüst §2.2 verbietet sie) — die Sterne in A sind acht ruhige Lichtpunkte, kein Partikelsystem ·
Kamera-Wischer, Blitze, Glitch (`whip_pan`, `flash`, `glitch` gehören zur Takt-Montage, „Aufmerksamkeit um jeden Preis“).

## 3. Was der Markt macht (Vorbilder, gelesen im Quelltext)

| Vorbild | Was passiert | Was wir nehmen |
|---|---|---|
| anthropic.com Startseite | Bühne startet als abgerundete Karte und **wächst beim Scrollen auf volle Breite, Radius 0** — die Karte wird zur Seite; Name Wort für Wort, Wörter warten ein paar Pixel tiefer und rasten ein; Elfenbein `#faf9f5`, Lehm-Orange `#d97757` | B-Auftakt (Karte → Seite), Wort-für-Wort-Einrasten, Farbwelt Creme + Orange |
| zelt.app (Payroll/Benefits) | Gehaltsbestandteile als **Chips, die an die Summe andocken**; Benefits als **Schalter, die auf „an“ springen**; freigestellt auf Seiten-Beige `#f6f3ef` | B: Chips docken an die Lohnleiste, Extras als Schalter (wie unser Wunschdienstplan) |
| todoist.com | Text links scrollt, Bühne rechts klebt, Szene stimmt auch beim Zurückscrollen; Szenen liegen auf **zart getönter Seitenfläche**, nicht in einer Box (`#fff9eb`, `#fff6f0`) | Grundaufbau bleibt (haben wir), Fläche statt Kasten |
| apple.com/imac | Ein Objekt fächert sich in viele auf | A: Karten der Extras als Fächer über dem Horizont |
| mercury.com | Ein Hauptobjekt geht durch vier Stationen, auch rückwärts | Signatur-Objekt-Prinzip |

Gemeinsames Muster: **Kein Vorbild hat einen eigenen dunklen Hintergrund für die Erklärung.** Die Bühne ist die Seitenfläche.

## 4. Leitideen

```
A „GOLDENE STUNDE“  —  Dein Gehalt wächst wie ein Tag ins Abendlicht.

 Licht  ░░░░▒▒▒▒▓▓▓▓████ Höhepunkt ███▓▓▓▒▒▒  Abend  ▓▓▓  Nacht ████  Logo geht auf
 Sonne       .  ·  ☀ steigt  ☀ ganz oben   ☀ sinkt   ☀ geht unter     ✦ (Logo-Glühen)
 Säule   ▁  ▃  ▅  █ wächst   █ glüht       (tritt zurück, Karten steigen, Bewerbung)
 Takt   −1  0  1  2          3             4·····    5      6       Finale
```

```
B „LOHN-FILM“  —  Ein Punkt wird zu deinem Paket.

 ●  fällt in die Karte, die Karte wird Seite
 ●━━━━━━━━━━━━  Füllkopf der Lohnleiste: Sand → Blau → Orange, Chips docken an
 ◉  öffnet sich zum Kreis: „60 %“ allein im Licht            (Höhepunkt)
 •  schrumpft zur Marke in der Paket-Karte, Schalter springen an
 ▭  die Paket-Karte verwandelt sich in die Bewerbungskarte, Haken ziehen
 ●  alles fällt zurück in den Punkt  →  ◉ Punkt öffnet das blaue Logo
```

## 5. Gestaltungssystem der Bühne (aus der Seite, nicht daneben)

### 5.1 Fläche, Licht, Material

| Baustein | A „Goldene Stunde“ | B „Lohn-Film“ | Herkunft |
|---|---|---|---|
| Grund `--grund` | wandert je Takt: `#FFFAF4` → `#FFF6EB` → `#FFF0DF` → `#FFE7CF` → **`#FFDDBC`** (Höhepunkt) → `#FFE6CC` → `#FDE3CB` → `#F9D3B6` | fest `#FFF7EE` | Todoist/Anthropic Creme |
| Naht oben/unten | 160 px Weiß → Grund; unten Nacht → Weiß 220 px | 120 px Weiß → Grund / Grund → Weiß | Owner „Teil der Seite“ |
| Körnung | feines Rauschen, Deckkraft 3 %, steht still | dito | `LEX-FX-grain` |
| Licht | Sonne (Kern `#FFB54D` → `#FF8A3D`, Hof 420 px `rgba(255,160,80,.35)`), Randlicht an der Säule | Lichthof folgt dem Punkt (`radial-gradient` 360 px, `#FFD9B0` 55 %) | `LEX-FX-glow`, `LEX-EL-glow_blob` |
| Karten | Weiß in `persos-gradient-border` (blau→orange Haarrand), Radius 20, Schatten `0 24px 48px -24px rgba(154,52,18,.25)` (warm, nicht grau) | dito | Bento-Kacheln der Seite |
| Chips | — | wie Einsatzbereich-Chips: Pille, `hsl(var(--sky-50))`, Text sky-500 13 px/600 | Bento „Krankenhaus · Pflegeheim …“ |
| Schalter | — | `.pfk-schalter` (44 × 26) aus dem Wunschdienstplan | `PfkDienstplan.astro:26` |
| Leiste | Säule senkrecht (132 px Computer / 64 px Handy) | Lohnleiste waagerecht (Höhe 20 px, Radius 10), Füllung wie `.pfk-prozess__fuellung` | `pflegefachkraft.css:484` |
| Horizont | 1 px `rgba(122,90,54,.35)`, Boden darunter `rgba(122,90,54,.04)` | Grundlinie 1 px `rgba(122,90,54,.25)` | — |

### 5.2 Farbe mit Bedeutung (beide Varianten gleich)

| Farbe | Wert | Bedeutet | nachgerechnet |
|---|---|---|---|
| Sand | Fläche `#F1E4D3`, Kante `#E2CDB3`, Schrift `#7A5A36` | Grundlohn = Fundament | Schrift auf Sand 5,0:1 |
| Persos-Blau | `hsl(213 72% 39%)` | „Persos legt drauf“ = außertariflich | Blau als Text auf `#FFF7EE` 6,3:1 |
| Orange-Verlauf | `hsl(33 100% 66%)` → `hsl(25 95% 53%)` | Zuschläge Nacht/Sonntag/Feiertag | Fläche, Schrift darauf dunkel `#7C2D12` |
| Gold | `hsl(38 95% 55%)` | Höhepunkt „bis zu +60 %“ | nur Linie/Licht |
| Zahl „60“ | Verlauf `hsl(33 100% 60%)` → `hsl(20 90% 35%)` (A) / weiß auf Kreis `hsl(20 90% 42%)` (B) | der eine Wert | 4,8:1 auf `#FFDDBC` / 4,6:1 |
| Schrift | Titel slate-900 · Text `#475569` · Kicker `#9A3412` | — | auf dem wärmsten Ton 13,9 · 5,9 · 5,7 : 1 |

### 5.3 Schrift (nur die der Seite)

| Ebene | Computer | Handy | Schnitt |
|---|---|---|---|
| Bühnen-Titel (Baustein) | 40/44 px, −0,03 em | 22/26 px | Plus Jakarta Sans 800 |
| Zahl „60“ | A 132 px · B 168 px | A 64 px · B 96 px | Plus Jakarta Sans 800, Ziffern tabellarisch |
| Karten-Titel | 22 px | 17 px | Plus Jakarta Sans 700 |
| Karten-Text | 15 px | 14 px | DM Sans 400 |
| Linien „bis zu +60 %“, „Tariflohn“ | 12 px, +0,04 em | 11 px | Plus Jakarta Sans 700 |
| Text links (unverändert) | 18 px, Höhepunkt 24 px | 17 px | DM Sans / Plus Jakarta |

### 5.4 Bewegungssprache (Regeln R1–R8, je mit Prüfer)

| Regel | Inhalt | Engine-Herkunft | Prüfer |
|---|---|---|---|
| R1 | Nichts erscheint aus dem Nichts: jedes neue Element kommt aus einer Maske, aus dem Signatur-Objekt oder aus dem vorigen Element | continuity 3, G1 | je Takt-Wechsel: Startpunkt des neuen Hauptobjekts ≤ 40 px vom Endpunkt des alten oder Start hinter einer Maske |
| R2 | Ein Objekt trägt die Geschichte (A Sonne, B Punkt) | G2, `signatur_objekt` | Signatur-Objekt in jeder Einstellung sichtbar oder an der Übergabe-Stelle |
| R3 | Eine Hauptbewegung je Einstellung, höchstens zwei Nebenbewegungen | G3 | Zahl gleichzeitig laufender Animationen ≤ 3 (`document.getAnimations()`) |
| R4 | Langsam landen, schnell gehen | G4 | Abgang ≤ 320 ms, Ankunft ≥ 560 ms |
| R5 | Kurve Expo-out, kein Federn, kein Stauchen | `expo_out` vs `bounce` | CSS-Suche: keine Kurve mit Wert > 1,3 außer Haken/Schalter |
| R6 | Komposition wechselt, nie zweimal dieselbe Einstellung hintereinander | G8, F31 | Tabelle § 6, Spalte „Einstellung“ |
| R7 | ≤ 7 Wörter je Bühnen-Tafel, ≤ 2 Leseziele zugleich | PSY-07 | Wortzählung je Takt im Prüfer |
| R8 | Eine betonte Zahl, allein im Bild (PSY-05 verlangt im Film ≥ 40 % Bildhöhe; auf der Web-Bühne: Zahl ist das einzige voll deckende Element) | PSY-05 | Takt 3: alles außer Zahl (und Sonne bzw. Kreis) ≤ .35 Deckkraft; B: Kreis ≥ 40 % der Bühnenhöhe (Ø 440 von 720); A: Ziffer 132 px = 18 % (Säule tritt dafür zurück) |

**Kurven-Bausteine** (in `pfk-verguetung.css`, Kopf von `.pfk-vb`):

```css
--mg-landen:   var(--ease-out-expo);            /* cubic-bezier(.16,1,.3,1), steht schon in global.css:25 */
--mg-wandeln:  cubic-bezier(.65, 0, .35, 1);     /* Verwandeln (Morph, Kreis, Karte → Karte) */
--mg-gehen:    cubic-bezier(.7, 0, .84, 0);      /* Abgang, schnell */
--mg-akzent:   cubic-bezier(.34, 1.3, .64, 1);   /* NUR Haken und Schalter, Überschwingen ≤ 1,3 */
--mg-ankunft: 680ms;  --mg-wandel: 760ms;  --mg-abgang: 280ms;  --mg-akzentzeit: 360ms;  --mg-versatz: 80ms;
/* --t  = Takt + Anteil (z. B. 2.37), vom Treiber je Bild (nur ohne reduzierte Bewegung)
   --tk = ganzer Takt aus data-takt (Rückfall)                                        */
```

| Art | Auslöser | Wofür |
|---|---|---|
| **mitlaufend** | `--t` je Bild (rAF, Scroll) | Licht, Sonne, Kamera (Maßstab der Szene ±3 %), Füllkopf-Vorschau |
| **abspielend** | Wechsel von `data-takt` / `data-punkt` | Landungen, Verwandlungen, Zähler, Masken |
| **nachlaufend** | Schleife, sehr ruhig | Glühen atmet (3,6 s), Sterne (A), Lichtkante (einmal) |

## 6. Regiebuch-Übersicht (Filmstreifen, beide Varianten)

Felder nach Regiebuch V2 der Engine (`rolle`, `einstellung`, `traeger`, Übergang mit Lexikon-ID). Scrollweg statt Sekunden (Computer · Handy, gerechnet aus `pfk-verguetung.css`).

| E | Takt | Scrollweg ab Bühnenstart (Computer · Handy) | Rolle | A Einstellung · Bild | A Übergang rein | B Einstellung · Bild | B Übergang rein |
|---|---|---|---|---|---|---|---|
| E01 | Kopf | vor der Bühne | Auftakt | weit · Kopf auf Creme | Naht Weiß→Creme | weit · Kopf auf Creme | Naht Weiß→Creme |
| E02 | −1 | 0–40 · 0–30 svh | Hook | weit · leerer Horizont, Linien | `mask_reveal` (Horizont zeichnet) | halbnah · Karte mit Punkt | Karte → Seite (Anthropic) |
| E03 | 0 | 40–118 · 30–78 | Zuspitzung 1 | halbnah · Sand-Block steigt | `mask_reveal` (aus Horizont) | weit · Punkt zieht Leiste auf | `morph_transition` Punkt→Füllkopf |
| E04 | 1 | 118–196 · 78–126 | Zuspitzung 2 | halbnah · Blau steigt, Sonne höher | `mask_reveal` | halbnah · Chip „Außertariflich“ dockt | `stagger_in` + Füllung |
| E05 | 2 | 196–274 · 126–174 | Zuspitzung 3 | weit · Mond, drei Lichter | `mask_reveal` + `word_swap` | halbnah · Chip „Zuschläge“, Mond/Sonne | Füllung + `scale_pop` (Symbole) |
| E06 | 3 | 274–352 · 174–222 | **Höhepunkt** (41–53 %) | nah · „60 %“ vor der Sonne, Säule tritt zurück | `spotlight` hell + `count_up_number` | vollbild_schrift · Kreis mit „60 %“ | `dot_iris` |
| E07–E11 | 4 / Punkt 0–4 | 352–537 · 222–382 | Beweis (Fülle) | halbnah · Karte k steigt aus dem Horizont, Fächer | `card_stack` | halbnah · Paket-Karte, Schalter k springt an | Kreis → Punkt → Marke (`resize_reflow`) |
| E12 | 5 | 537–615 · 382–430 | Lösung | halbnah · Bewerbungskarte steigt, Karten fliegen ein | `card_stack` rückwärts | halbnah · Paket-Karte wird Bewerbungskarte | `morph_transition` |
| E13 | 6 | 615–660 · 430–475 | Atem | weit · leerer Horizont, Sonne geht unter | `blank_stage_pass` | weit · Karte fällt in den Punkt | `resize_reflow` → `blank_stage_pass` |
| E14 | Finale | Block | CTA | weit · Himmel bis Nacht, Logo geht auf | `logo_resolve` | weit · Punkt öffnet das Logo | `dot_iris` + `logo_resolve` |
| E15 | Ausgang | Block-Ende | — | Nacht → Weiß | Naht | Creme → Weiß | Naht |

Maßstab wechselt in beiden Spalten von Einstellung zu Einstellung (R6). Höhepunkt E06 liegt bei 274–352 von 660 svh = **41–53 %** (PSY-08 40–65 % ✓).

## 7. Bauplan (Dateien und Signaturen, gilt für beide Varianten)

```astro
---
// src/components/pflegefachkraft/PfkVerguetung.astro
import { VERGUETUNG, type VerguetungDaten } from '@/data/pflegefachkraft-berlin';
interface Props { daten?: VerguetungDaten; variante?: 'licht' | 'film' }
const { daten: V = VERGUETUNG, variante = 'licht' } = Astro.props;
---
<section id="verguetung" class="pfk-vb" data-pfk-verg data-variante={variante} aria-labelledby="pfk-verg-h2">
  <div class="container mx-auto px-4"> … Kopf, Raster, Rahmen, Bühne, Text wie heute … </div>
  <!-- Finale verlässt den .container (randloser Himmel in A), Inhalt in .pfk-vb__finale-inhalt (max. 760 px) -->
  <div class="pfk-vb__finale"> … </div>
</section>
```

```ts
// src/components/pflegefachkraft/leselinie.ts — neue, abwärtskompatible Option
export type LeselinieOptionen = { /* … wie bisher … */ fluss?: boolean };
// rechne(): nach t
if (o.fluss) {
  const i = Math.max(t, 0);
  const a = schritte[i].getBoundingClientRect().top;
  const b = schritte[i + 1]?.getBoundingClientRect().top ?? a + schritte[i].offsetHeight;
  const f = Math.min(1, Math.max(0, (linie - a) / Math.max(1, b - a)));
  s.style.setProperty('--t', (t < 0 ? -1 + f : t + f).toFixed(3));
}
// src/components/pflegefachkraft/pflegefachkraft-seite.ts — verguetungsBuehne(s)
leselinie(s, { schritt: '.pfk-vb__schritt', punkt: '.pfk-vb__extra', rahmen: '.pfk-vb__rahmen',
  handy: '(max-width: 1099.98px)', fluss: !ruhig,
  wechsel: (takt, punkt) => { zaehle(takt >= 3 ? ziel : 0); paket(takt, punkt); } });
```

| Datei | Änderung |
|---|---|
| `src/data/pflegefachkraft-berlin.ts` | nur `export type VerguetungDaten` (Form: `bausteine[3]`, `takte[6]`, `extras[]`, `finale`, `cta`) — **kein Text geändert** |
| `PfkVerguetung.astro` | Props `daten`, `variante`; Zusatz-Markup je Variante (A: `.pfk-vb__himmel` mit Sonne/Mond/Sternen, `.pfk-vb__bloecke`; B: `.pfk-vb__punkt`, `.pfk-vb__leiste`, `.pfk-vb__chips`, `.pfk-vb__kreis`, `.pfk-vb__paketkarte`); Finale außerhalb `.container` |
| `pfk-verguetung.css` | gemeinsame Grundlage (Fläche, Naht, Körnung, Tokens, `@property --grund`, Schrift dunkel); Block `[data-variante="licht"]`; Block `[data-variante="film"]`. Navy-Regeln entfallen |
| `leselinie.ts`, `pflegefachkraft-seite.ts` | Option `fluss` (s. o.) |
| `src/pages/vorschau/lohnbuehne-[variante].astro` | **nur Vorschau**, eigener Commit, `noIndex`, vor dem Livegang gelöscht |
| `astro.config.mjs` | `'/vorschau'` in `SITEMAP_EXCLUDE` (mit der Vorschau-Datei zusammen wieder raus) |
| `scripts/pflegefachkraft-pruefung/pruefen-lohnbuehne-waerme.cjs` | neuer Prüfer (Teil III) |

Gemeinsame Regeln, die in jeder Einstellung gelten (in den Bereichen nur noch verwiesen):
- **Knöpfe:** In der Bühne gibt es keinen Knopf (alles `aria-hidden`), außer dem Sternchen `*` an „über Tariflohn*“ (bestehend, `data-pfk-stern`, öffnet „Hinweis zur Gesamtvergütung“, Trefferfläche ≥ 24 × 24 px, Fokus-Ring `2px hsl(var(--sky-500))`). Der einzige echte Knopf steht im Finale (E14).
- **Barrierefreiheit:** Der Text links ist die Wahrheit; die Bühne ist Anzeige. `figure` mit `aria-label` bleibt, Ziffer `aria-hidden` + Satz `.sr-only`, Extras als versteckte Liste. **Reduzierte Bewegung:** gleiche Zustände, kein `--t`, keine Übergänge, keine Schleifen, Zahl springt. **Ohne JS:** Endbild (volle Leiste/Säule, 60 %, Extras als sichtbare Liste), nichts klebt, Fläche Creme.
- **Randfälle:** Neuladen mitten im Abschnitt und Sprung per Anker setzen den Zustand aus der Lage (kein Nachspielen); schnelles Überscrollen spielt nur das Ziel; rückwärts läuft jede Bewegung umgekehrt; 1100 px Grenze Computer ↔ Handy baut neu; Handy quer ≤ 480 px hoch: Bühne klebt nicht.

---

# TEIL II · VARIANTE A „GOLDENE STUNDE“ — Bild für Bild

Maße Computer: Fenster 1440 × 900, Kopf 64 px, Text links 500 px, Bühne rechts **740 × 720** (klebt ab 96 px). Horizont bei y = 560 (78 %).
Säule: 132 px breit, 400 px hoch bis zur +60 %-Linie (Grundlohn 250 · Außertariflich 75 · Zuschläge 75 = Verhältnis 100 : 30 : 30 wie heute), Mitte x = 560.
Maße Handy: 390 × 664, Kopf 64 px, Bühne **358 × 279** (klebt oben), Horizont y = 232, Säule 64 × 180 (112 · 34 · 34), Text darunter.
Sonne: Computer Ø 180 (Hof 420), Handy Ø 88 (Hof 200). Weg (mitlaufend über `--t`): unter dem Horizont (−1) → steigt an der Säule (0–2) → wandert zur Mitte, höchster Punkt (3) → sinkt rechts (4–5) → geht unter (6).

### Bereich A-E01 · Kopf: aus Weiß in die warme Fläche

| Rolle | Einstellung | Träger ins nächste Bild | Übergang rein | Licht |
|---|---|---|---|---|
| Auftakt | weit | Wärme der Fläche | Naht Weiß → `#FFFAF4` über 160 px | Grund, Körnung 3 % |

**Wireframe Computer**

```
┌ Kopf 64 weiß ─ ⚕ Persos Personal │ Menschen machen Pflege.     ☎ +49 30 …  [WA] [Jetzt bewerben] ┐
│  … Bento „Deine Vorteile“ endet, hellblaue Rahmenfläche, darunter Weiß …                         │
│ ░░░░░░░░░░░░░░░░░░░░░ 160 px: Weiß → Creme #FFFAF4 (kein Strich, keine Kante) ░░░░░░░░░░░░░░░░░ │
│                                                                                                  │
│   ▌DEIN EINKOMMEN                         ← Kicker wie überall auf der Seite (blauer Balken)     │
│   So setzt sich dein Gehalt               ← H2 44 px slate-900, Zeile 1 steigt aus Maske         │
│   zusammen.                               ← Zeile 2, 90 ms später                                │
│   Dein Gehalt setzt sich aus drei Bausteinen zusammen. Die genaue Höhe hängt von                 │
│   Qualifikation, Einsatzbereich und Berufserfahrung ab.        ← slate-600, blendet nach         │
│                                                                                                  │
│                                       ── Bühne beginnt darunter (E02) ──                         │
└──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │  Kopf 64 weiß
├──────────────────────────────┤
│░ Weiß → Creme (160 px) ░░░░░ │
│▌DEIN EINKOMMEN               │
│So setzt sich dein            │  H2 30 px
│Gehalt zusammen.              │
│Dein Gehalt setzt sich aus    │  16 px slate-600
│drei Bausteinen zusammen. Die │
│genaue Höhe hängt von …       │
│                              │
│  (Bühne beginnt, E02)        │
└──────────────────────────────┘
```

**Knöpfe:** keine (gemeinsame Regel). **Wortlaut:** „Dein Einkommen“ · „So setzt sich dein Gehalt zusammen.“ · „Dein Gehalt setzt sich aus drei Bausteinen zusammen. Die genaue Höhe hängt von Qualifikation, Einsatzbereich und Berufserfahrung ab.“

**Bewegung** (abspielend, sobald 12 % des Kopfs im Bild, IntersectionObserver)

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Kicker-Balken | `scaleY 0 → 1` | landen 360 |
| 80 | H2 Zeile 1 | aus Maske `translateY 110 % → 0` | landen 680 |
| 170 | H2 Zeile 2 | dito | landen 680 |
| 320 | Unterzeile | Deckkraft 0 → 1, `translateY 12 px → 0` | landen 560 |

**Randfälle:** schon im Bild beim Laden → steht ohne Bewegung (wie heutige `data-pfk-reveal`-Regel). **Barrierefreiheit:** echte `<h2 id="pfk-verg-h2">`; Kontrast H2 17,2:1, Unterzeile 7,3:1 auf `#FFFAF4`. **Datei/Signatur:** `PfkVerguetung.astro` Kopf: `<PfkLabel>` ohne `navy`; H2-Zeilen als `<span class="pfk-vb__zeile">` in Maske; CSS `.pfk-vb__zeile { display:block; overflow:hidden }` + `> span { translate: 0 110% }`, `.is-sichtbar > span { translate: 0 0 }`.

### Bereich A-E02 · Anlauf (Takt −1): der Horizont entsteht

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Hook | weit | Morgendämmerung am Horizont | `LEX-VIS-mask_reveal` (Horizont zeichnet sich von der Mitte) | warmer Schein unter dem Horizont, wächst mit `--t` |

**Wireframe Computer**

```
┌ Text 500 (Vorspann, leer) ──────┬ Bühne 740 × 720 · Grund #FFFAF4 · ohne Rahmen ─────────────────┐
│                                 │                                                                │
│                                 │                                    ┄┄┄┄┄┄┄┄┄┄┄  bis zu +60 %   │  y 160
│                                 │                                    ┊          ┊                 │
│                                 │                                    ┊  leerer   ┊                │
│                                 │                                    ┊  Platz    ┊                │
│                                 │                                    ┊          ┊ ┄┄ Tariflohn    │  y 310
│                                 │                                    ┊          ┊                 │
│                                 │                                    ┊          ┊                 │
│                                 │           ░░░░░ warmer Schein ░░░░░┊░░░░░░░░░░┊░░░░             │
│                                 │ ═════════════════════════════════════════════════════════════  │  y 560 Horizont
│                                 │ ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ Boden 4 % dunkler ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │
│                                 │                                  SCHEMATISCHE DARSTELLUNG      │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne 358 × 279 ─────────────┤
│                 ┄┄┄┄┄ +60 %  │
│                 ┊   ┊        │
│                 ┊   ┊ Tarif. │
│      ░░ Schein ░┊░░░┊░░      │
│══════════════════════════════│ y 232
│▒▒▒▒▒▒ SCHEMATISCH ▒▒▒▒▒▒▒▒▒▒ │
├ Creme → durchsichtig 16 px ──┤
│ (Vorspann, Text kommt)       │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** „bis zu +60 %“ · „Tariflohn“ · „Schematische Darstellung“.

**Bewegung** (abspielend, wenn die Bühne zu 30 % im Bild ist; Schein mitlaufend)

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Horizont | `scaleX 0 → 1`, Ursprung Mitte | wandeln 760 |
| 240 | Boden | Deckkraft 0 → 1 | landen 560 |
| 400 | leerer Platz (Strichrahmen 132 × 400) | Strich zeichnet sich als vier Linien `scale 0 → 1` | landen 4 × 160 |
| 560 | Linien +60 % / Tariflohn | von links `scaleX 0 → 1`, Text aus Maske | landen 560 |
| mitlaufend | Schein | Deckkraft `0 → .6` über `--t` −1 → 0 | — |

**Randfälle:** Neuladen hier → alles steht, kein Zeichnen. **Barrierefreiheit:** alles `aria-hidden`; die `figure` trägt `aria-label` „Aufbau der Vergütung: Grundlohn nach TV GVP, Außertarifliche Bestandteile, Steuerfreie Zuschläge (§ 3b EStG)“. **Datei/Signatur:** `.pfk-vb__horizont`, `.pfk-vb__boden`, `.pfk-vb__platz > i` (4 Linien, keine SVG-Strichlinie — Falle `svg-pathlength-gegen-non-scaling-stroke`), `.pfk-vb__himmel { inset: 0 0 22% 0; overflow: hidden }`.

### Bereich A-E03 · Takt 0 „Das Fundament“: Sand steigt aus dem Horizont

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Zuspitzung 1 | halbnah (Szene `scale 1.00`) | Säule | `mask_reveal` — Block steigt hinter der Horizont-Maske hervor | Sonne lugt über den Horizont, Grund `#FFF6EB` |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFF6EB ─────────────────────────────────────┐
│                                 │  Grundlohn                         ┄┄┄┄┄┄┄┄┄┄┄  bis zu +60 %   │
│                                 │  nach TV GVP     ← 40 px, Wörter   ┊          ┊                 │
│                                 │                    aus Maske       ┊          ┊                 │
│ ┌─────────────────────────────┐ │  ❶ ② ③           ← ❶ gefüllt Sand  ┊          ┊ ┄┄ Tariflohn    │
│ │ ①  DAS FUNDAMENT            │ │                                    ┌──────────┐                 │
│ │ Du startest auf dem Grund-  │ │                                    │          │                 │
│ │ lohn nach TV GVP. Die Höhe  │ │                                    │ Grundlohn│ ← Sand 250 px   │
│ │ hängt von Qualifikation,    │ │                          ◠ Sonne   │          │                 │
│ │ Einsatzbereich und Berufs-  │ │══════════════════════════(☀)═══════╧══════════╧═══════════════  │
│ │ erfahrung ab.               │ │ ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │
│ └─ an der Leselinie ──────────┘ │                                   SCHEMATISCHE DARSTELLUNG     │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne 358 × 279 · #FFF6EB ───┤
│Grundlohn         ┄┄┄┄┄ +60 % │  22 px
│nach TV GVP       ┊   ┊       │
│❶ ② ③             ┊   ┊ Tarif.│
│                  ┌───┐       │
│                  │Gr.│ 112   │
│            ◠☀    │   │       │
│══════════════════╧═══╧═══════│
│▒▒▒▒▒▒▒ SCHEMATISCH ▒▒▒▒▒▒▒▒▒ │
├──────────────────────────────┤
│① DAS FUNDAMENT              │
│Du startest auf dem Grundlohn │
│nach TV GVP. Die Höhe hängt … │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** Bühne „Grundlohn nach TV GVP“ (4 Wörter), Block „Grundlohn“; Text „Das Fundament“ · „Du startest auf dem Grundlohn nach TV GVP. Die Höhe hängt von Qualifikation, Einsatzbereich und Berufserfahrung ab.“

**Bewegung** (abspielend bei `data-takt="0"`; Sonne mitlaufend)

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Strichrahmen „leerer Platz“ | Deckkraft 1 → 0 | gehen 280 |
| 0 | Sand-Block | `translateY 100 % → 0` hinter `.pfk-vb__bloecke` (schneidet am Horizont) | landen 680 |
| 120 | Bühnen-Titel | Wörter aus Maske, je 80 ms | landen 560 |
| 200 | Legende ❶ | füllt sich Sand | akzent 360 |
| 300 | Grund | `--grund #FFFAF4 → #FFF6EB` | wandeln 700 |
| mitlaufend | Sonne | Mitte von Horizont + 120 px → Horizont + 40 px (`--t` 0 → 1) | — |

**Randfälle:** rückwärts zu −1 → Block sinkt (gehen 280), Strichrahmen kehrt zurück. **Barrierefreiheit:** Block-Beschriftung `aria-hidden`, Sand-Schrift `#7A5A36` auf `#F1E4D3` 5,0:1. **Datei/Signatur:** `.pfk-vb[data-variante="licht"].ist-js:not(:is([data-takt="0"],…,[data-takt="6"])) .pfk-vb__block--1 { translate: 0 100% }`; `.pfk-vb__sonne { translate: 0 calc((1 - clamp(0, (var(--t, var(--tk)) + 1) / 4, 1)) * 95%) }`.

### Bereich A-E04 · Takt 1 „Obendrauf“: Blau setzt auf, die Sonne steigt

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Zuspitzung 2 | halbnah, Szene `scale 1.02` (mitlaufend, leichtes Heranfahren) | Säule + Sonne | `mask_reveal` + Titel per `LEX-TRN-blur_slide_swap` | Sonne halb über dem Horizont, Grund `#FFF0DF` |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFF0DF ─────────────────────────────────────┐
│                                 │  Außertarifliche                   ┄┄┄┄┄┄┄┄┄┄┄  bis zu +60 %   │
│                                 │  Bestandteile    ← alter Titel     ┊          ┊                 │
│                                 │                    unscharf hoch   ┊          ┊                 │
│                                 │  ❶ ❷ ③                             ┌──────────┐                 │
│ ┌─────────────────────────────┐ │                                    │Außertarif│ ← Blau 75 px    │
│ │ ②  OBENDRAUF                │ │                                    ├──────────┤ ┄┄ Tariflohn    │
│ │ Als examinierte Pflegefach- │ │                         ╲ │ ╱      │          │                 │
│ │ kraft bekommst du außer-    │ │                        ─ ☀ ─       │ Grundlohn│                 │
│ │ tarifliche Bestandteile     │ │                         ╱ │ ╲      │          │                 │
│ │ zusätzlich zum Tariflohn.   │ │════════════════════════════════════╧══════════╧═══════════════  │
│ └─────────────────────────────┘ │ ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne · #FFF0DF ─────────────┤
│Außertarifliche   ┄┄┄┄┄ +60 % │
│Bestandteile      ┌───┐       │
│❶ ❷ ③             │Bl.│ 34    │
│                  ├───┤ Tarif.│
│          ─☀─     │Gr.│       │
│══════════════════╧═══╧═══════│
│▒▒▒▒▒▒▒ SCHEMATISCH ▒▒▒▒▒▒▒▒▒ │
├──────────────────────────────┤
│② OBENDRAUF                  │
│Als examinierte Pflegefach-   │
│kraft bekommst du …           │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** Bühne „Außertarifliche Bestandteile“, Block „Außertariflich“; Text „Obendrauf“ · „Als examinierte Pflegefachkraft bekommst du außertarifliche Bestandteile zusätzlich zum Tariflohn.“

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | alter Titel | `translateY 0 → −24 px`, Unschärfe 0 → 6 px, Deckkraft → 0 | gehen 280 |
| 0 | Blau-Block | aus `.pfk-vb__bloecke` von unten durch den Sand nach oben **geschoben** (Sand steht, Blau gleitet hinter ihm hoch und setzt auf) | landen 680 |
| 160 | neuer Titel | von +24 px unscharf → scharf, Wörter je 80 ms | landen 560 |
| 260 | Legende ❷ | füllt sich Blau | akzent 360 |
| 300 | Grund | `#FFF6EB → #FFF0DF` | wandeln 700 |
| mitlaufend | Sonne | steigt bis halbe Säulenhöhe; Szene `scale 1.00 → 1.02` | — |

**Randfälle:** schnelles Scrollen 0 → 2 → nur Endbild von Takt 2, kein Doppelschieben. **Barrierefreiheit:** Blau-Block Schrift weiß auf `hsl(213 72% 39%)` 7,0:1. **Datei/Signatur:** Blöcke liegen in `.pfk-vb__bloecke` übereinander (absolut, `bottom` aus Verhältnis); Block 2 `translate: 0 calc(100% + 250px)` vor Takt 1 → `0`; Titel-Wechsel über `.pfk-vb__titel[data-baustein]` mit `.ist-weg`/`.ist-da`.

### Bereich A-E05 · Takt 2 „Steuerfrei“: Orange, der Mond kommt dazu

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Zuspitzung 3 | weit (Szene zurück auf `scale 1.00`, Himmel sichtbar) | Sonne + Mond | `mask_reveal` + `LEX-TYPO-word_swap` (unter dem Titel wechseln „Nacht“ → „Sonntag“ → „Feiertag“) | Sonne an der Säulenspitze, Mond links, drei Lichtpunkte; Grund `#FFE7CF` |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFE7CF ─────────────────────────────────────┐
│                                 │   ☾        ·          ·            ┄┄┄┄┄┄┄┄┄┄┄  bis zu +60 %   │
│                                 │  Steuerfreie                       ┌──────────┐                 │
│                                 │  Zuschläge                         │Zuschläge☾│ ← Orange 75 px  │
│                                 │  (§ 3b EStG)                       ├──────────┤                 │
│ ┌─────────────────────────────┐ │  Nacht ▸ Sonntag ▸ Feiertag  ←swap │Außertarif│                 │
│ │ ③  STEUERFREI               │ │  ❶ ❷ ❸                      ╲ │ ╱  ├──────────┤ ┄┄ Tariflohn    │
│ │ Für Nacht-, Sonn- und       │ │                            ─ ☀ ─   │          │                 │
│ │ Feiertagsdienste gibt es    │ │                             ╱ │ ╲  │ Grundlohn│                 │
│ │ Zuschläge, im gesetzlichen  │ │                                    │          │                 │
│ │ Rahmen steuerfrei nach      │ │════════════════════════════════════╧══════════╧═══════════════  │
│ │ § 3b EStG.                  │ │ ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne · #FFE7CF ─────────────┤
│☾  ·   Steuerfreie  ┄┄┄┄ +60 %│
│       Zuschläge    ┌───┐     │
│       (§ 3b EStG)  │Zu.│     │
│❶ ❷ ❸               ├───┤     │
│             ─☀─    │Bl.│     │
│                    ├───┤Tar. │
│                    │Gr.│     │
│════════════════════╧═══╧═════│
├──────────────────────────────┤
│③ STEUERFREI                 │
│Für Nacht-, Sonn- und Feier-  │
│tagsdienste gibt es …         │
└──────────────────────────────┘
```

(Handy ohne Wortwechsel-Zeile: ≤ 2 Leseziele, R7.)

**Knöpfe:** keine. **Wortlaut:** Bühne „Steuerfreie Zuschläge (§ 3b EStG)“, Block „Zuschläge“ + Mond-Zeichen; Wortwechsel nur aus Wörtern des Textes: „Nacht“, „Sonntag“, „Feiertag“ (stehen im Absatz als „Nacht-, Sonn- und Feiertagsdienste“ — **keine neue Aussage**); Text „Steuerfrei“ · „Für Nacht-, Sonn- und Feiertagsdienste gibt es Zuschläge, im gesetzlichen Rahmen steuerfrei nach § 3b EStG.“

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Titel | blur_slide_swap wie E04 | gehen 280 / landen 560 |
| 0 | Orange-Block | wie Blau in E04 | landen 680 |
| 300 | Mond | Deckkraft 0 → 1, `rotate −20° → 0`, `translateY 16 px → 0` | landen 760 |
| 420 | drei Lichtpunkte | Deckkraft 0 → .8, je 120 ms, dann blinken (2,4 s Schleife) | landen 560 |
| 500 | Wortwechsel | jedes Wort 900 ms sichtbar, Wechsel per `blur_slide_swap` (240 ms), einmal durch, bleibt auf „Feiertag“ stehen | landen |
| 300 | Grund | `#FFF0DF → #FFE7CF` | wandeln 700 |
| mitlaufend | Sonne | erreicht die Säulenspitze; Szene `scale 1.02 → 1.00` (Maßstab wechselt, R6) | — |

**Randfälle:** Wortwechsel läuft nur einmal (keine Endlosschleife, die vom Text ablenkt); rückwärts → Mond sinkt, Lichter aus. **Barrierefreiheit:** Wortwechsel `aria-hidden` (der Absatz sagt es), bei reduzierter Bewegung steht „Nacht · Sonntag · Feiertag“ als eine Zeile. **Datei/Signatur:** `.pfk-vb__mond`, `.pfk-vb__lichter > i`, `.pfk-vb__wechsel > span:nth-child(n)` mit `animation: mg-wortwechsel 2.94s steps(1) forwards` nur bei `[data-takt="2"]`.

### Bereich A-E06 · Takt 3 „Zusammen“ — HÖHEPUNKT: „60 %“ vor der Sonne

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Höhepunkt (41–53 % des Wegs, PSY-08) | **nah** — Szene fährt heran (`scale 1.00 → 1.06`, mitlaufend), Zahl in die Mitte | Sonne wandert hinter die Zahl | `LEX-ANIM-spotlight` hell (alles außer Zahl und Sonne tritt ins Helle zurück) + `count_up_number` | wärmster Ton `#FFDDBC`, Sonne ganz oben, Lichtkante gleitet einmal über die Zahl (`LEX-FX-light_sweep`), +60 %-Linie wird gold |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFDDBC (goldene Stunde) ────────────────────┐
│                                 │          Vergütung Pflegefachkraft (m/w/d)        ━━━━━━━━━━━━  │ ← +60 % gold
│                                 │                 ╲    │    ╱                       ┊ 35 %     ┊   │
│                                 │           bis zu ─  (☀)  ─                        ┊ Säule    ┊   │
│ ┌─────────────────────────────┐ │          ┌──────────────────┐                     ┊ tritt    ┊   │
│ │ ④  ZUSAMMEN                 │ │          │   6 0  %         │ ← 132 px, zählt     ┊ zurück   ┊   │
│ │ Bis zu 60 % über Tarif-     │ │          └──────────────────┘   0 → 60, Licht-    ┊ (hell)   ┊   │
│ │ lohn*, inklusive steuer-    │ │           über Tariflohn*        kante gleitet    ┊          ┊   │
│ │ freier Zuschläge.           │ │           inklusive steuerfreier Zuschläge        ┊          ┊   │
│ │ (24 px fett)                │ │════════════════════════════════════════════════════╧══════════╧═ │
│ └─────────────────────────────┘ │ ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne · #FFDDBC ─────────────┤
│        ╲  │  ╱      ━━━━━━━  │ gold
│ bis zu ─ (☀) ─      ┊ 35 % ┊ │
│  6 0 %   ← 64 px    ┊Säule ┊ │
│ über Tariflohn*     ┊      ┊ │
│ inkl. steuerfreier  ┊      ┊ │
│ Zuschläge           ┊      ┊ │
│═════════════════════╧══════╧═│
├──────────────────────────────┤
│④ ZUSAMMEN                   │
│Bis zu 60 % über Tariflohn*,  │
│inklusive steuerfreier …      │
└──────────────────────────────┘
```

**Knöpfe:** Sternchen an „über Tariflohn*“ (gemeinsame Regel). **Wortlaut:** „Vergütung Pflegefachkraft (m/w/d)“ · „bis zu“ · „60“ · „ %“ · „über Tariflohn*“ · „inklusive steuerfreier Zuschläge“ · Linie „bis zu +60 %“; Text „Zusammen“ · „Bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge.“

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Bühnen-Titel, Legende | Deckkraft → 0 | gehen 280 |
| 0 | Säule | Deckkraft 1 → .35, `scale .94`, nach rechts 24 px (Spotlight hell) | wandeln 760 |
| 120 | Zahl-Gruppe | aus Maske von unten, „bis zu“ zuerst, dann Ziffer | landen 680 |
| 200 | Ziffer | zählt 0 → 60 (bestehender Zähler, 900 ms, ease-out); Ziffern tabellarisch, damit nichts springt | ease-out 900 |
| 600 | +60 %-Linie | Strich gestrichelt → durchgezogen gold, Text gold-dunkel | landen 560 |
| 1100 | Lichtkante | `background-position −100 % → 200 %` einmal über die Ziffer | landen 1200 |
| 300 | Grund | `#FFE7CF → #FFDDBC` | wandeln 700 |
| mitlaufend | Sonne | wandert von der Säulenspitze nach links hinter die Zahl (x 560 → 300), höchster Punkt bei `--t 3.0`; Hof .6 → 1 | — |
| mitlaufend | Kamera | Szene `scale 1.00 → 1.06` zwischen `--t 2.5` und `3.3`, dann zurück | — |
| nachlaufend | Sonnenhof | atmet .9 ↔ 1 (3,6 s) | — |

**Randfälle:** Neuladen in Takt 3 → Zahl 60 sofort, Lichtkante nicht. 375 × 553 → Ziffer 56 px, „inkl. steuerfreier Zuschläge“ zweizeilig, Überlappung gemessen. **Barrierefreiheit:** Ziffer `aria-hidden`, Satz `.sr-only` (besteht); Ziffer-Verlauf endet `hsl(20 90% 35%)` = 4,8:1; R8: einzig voll deckendes Element, Säule ≤ .35. **Datei/Signatur:** `.pfk-vb[data-variante="licht"]:is([data-takt="3"]) .pfk-vb__saeule { opacity:.35; scale:.94; translate:24px 0 }`; `.pfk-vb__ziffer { font-variant-numeric: tabular-nums; background: linear-gradient(100deg, hsl(33 100% 60%), hsl(20 90% 35%) 60%, #fff8 70%, hsl(20 90% 35%) 80%) 0 0/250% 100%; -webkit-background-clip:text }`.

### Bereich A-E07 · Takt 4, Extra 1 „Jede Minute bezahlt“: die erste Laterne

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Beweis (Fülle) | halbnah — Zahl schrumpft nach oben links, Kartenfeld in der Mitte | Sonne sinkt rechts | `card_stack` — Karte steigt hinter der Horizont-Maske auf | Grund `#FFE6CC` (heller, damit Weiß trägt), warmer Hof hinter der vorderen Karte |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFE6CC ─────────────────────────────────────┐
│                                 │  DEIN PAKET                         Extra 1 von 5  ● ○ ○ ○ ○    │
│ ┌─────────────────────────────┐ │  bis zu 60 % ← klein 28 px, bleibt als Anker                    │
│ │ ⑤  UND DAZU                 │ │                                                       ╲ │ ╱     │
│ │ Dazu kommen fünf Extras.    │ │        ┌──────────────────────────────────────┐      ─ ☀ ─      │
│ │ (klebt, darunter leerer     │ │        │ ┌────┐  Jede Minute bezahlt         │ ← Persos-Rahmen │
│ │  Scrollweg 5 × 34svh)       │ │        │ │ ⏱ │  Minutengenau nach TV GVP.   │   blau→orange   │
│ └─────────────────────────────┘ │        │ └────┘  Auch die Übergabe.           │   420 × 132     │
│                                 │        └──────────────────────────────────────┘                 │
│                                 │           ░░░ warmer Hof ░░░                                    │
│                                 │═════════════════════════════════════════════════════════════════│
│                                 │  IM PAKET   [⏱]  [ ]  [ ]  [ ]  [ ]  ← auf dem Boden            │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne · #FFE6CC ─────────────┤
│DEIN PAKET   Extra 1 von 5 ●○○│
│                       ─☀─    │
│┌────────────────────────────┐│
││[⏱] Jede Minute bezahlt     ││ 326 × 96
││    Minutengenau nach TV GVP.││
││    Auch die Übergabe.       ││
│└────────────────────────────┘│
│══════════════════════════════│
│IM PAKET [⏱][ ][ ][ ][ ]     │
├──────────────────────────────┤
│⑤ UND DAZU (klebt)           │
│Dazu kommen fünf Extras.      │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** „Dein Paket“ · „Extra 1 von 5“ · „Jede Minute bezahlt“ · „Minutengenau nach TV GVP. Auch die Übergabe.“ · „Im Paket“; Text „Und dazu“ · „Dazu kommen fünf Extras.“

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Zahl-Gruppe | schrumpft nach links oben (`scale .3`, verbleibt als „bis zu 60 %“ 28 px) | wandeln 760 |
| 0 | Säule | sinkt ganz hinter den Horizont | gehen 280 |
| 200 | Karte 1 | aus der Horizont-Maske: `translateY 140 px → 0`, Deckkraft 0 → 1 bei 40 % | landen 680 |
| 420 | Symbol ⏱ | Zeiger dreht einmal 360° | landen 760 |
| 500 | Kopfzeile, Zähler | „Dein Paket“ aus Maske, Punkt 1 füllt sich | landen 560 |
| 640 | Ablage-Feld 1 | Rahmen leuchtet, Symbol springt hinein | akzent 360 |
| mitlaufend | Sonne | von der Mitte nach rechts oben, sinkt um 15 % (`--t 3 → 3.4`) | — |

**Randfälle:** Sprung direkt in Extra 3 → Karten 1–2 liegen schon hinten, kein Nachspielen. **Barrierefreiheit:** Liste der fünf Extras für Screenreader (`.pfk-vb__extras`, besteht), Karten `aria-hidden`; Kartentext slate-600 auf Weiß 7,6:1. **Datei/Signatur:** `.pfk-vb__karte` bekommt `persos-gradient-border`/`-inner`; Stapel über bestehendes `--j`: `translate: 0 calc(clamp(0, var(--j) - var(--k), 4) * -18px)`, `scale: calc(1 - clamp(0, var(--j) - var(--k), 4) * .06)`.

### Bereich A-E08 · Takt 4, Extra 2 „Urlaubs- und Weihnachtsgeld“: der Fächer beginnt

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Beweis | halbnah, Kartenfeld 24 px nach rechts versetzt (Maßstab/Lage wechselt, R6) | Sonne sinkt weiter | `card_stack`: Karte 1 tritt nach hinten-oben, Karte 2 steigt | Hof wandert mit der vorderen Karte |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFE6CC ─────────────────────────────────────┐
│                                 │  DEIN PAKET   bis zu 60 %           Extra 2 von 5  ● ● ○ ○ ○    │
│ ┌─────────────────────────────┐ │              ┌──────────────────────────────────────┐ ╲ │ ╱     │
│ │ ⑤  UND DAZU (klebt)         │ │              │ ⏱ Jede Minute bezahlt   (55 %, −18) │─ ☀ ─      │
│ │ Dazu kommen fünf Extras.    │ │            ┌─┴──────────────────────────────────────┴┐          │
│ └─────────────────────────────┘ │            │ ┌────┐  Urlaubs- und Weihnachtsgeld     │          │
│                                 │            │ │ ☀★ │  Zusätzlich zum Monatsgehalt.    │          │
│                                 │            │ └────┘                                  │          │
│                                 │            └─────────────────────────────────────────┘          │
│                                 │═════════════════════════════════════════════════════════════════│
│                                 │  IM PAKET   [⏱]  [☀]  [ ]  [ ]  [ ]                             │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne · #FFE6CC ─────────────┤
│DEIN PAKET   Extra 2 von 5 ●●○│
│ ┌──────────────────────────┐ │ Karte 1 hinten
│┌┴──────────────────────────┴┐│
││[☀] Urlaubs- und            ││
││    Weihnachtsgeld          ││
││    Zusätzlich zum Monats-  ││
││    gehalt.                 ││
│└────────────────────────────┘│
│══════════════════════════════│
│IM PAKET [⏱][☀][ ][ ][ ]     │
├──────────────────────────────┤
│⑤ UND DAZU (klebt)           │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** „Extra 2 von 5“ · „Urlaubs- und Weihnachtsgeld“ · „Zusätzlich zum Monatsgehalt.“

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Karte 1 | nach hinten: `translateY −18 px`, `scale .94`, Deckkraft .55 | gehen 320 |
| 120 | Karte 2 | steigt aus dem Horizont wie E07 | landen 680 |
| 400 | Symbol ☀★ | Stern blinkt einmal (Deckkraft .4 → 1 → .7) | landen 560 |
| 560 | Zähler, Ablage 2 | wie E07 | akzent 360 |
| mitlaufend | Kartenfeld | `translateX 0 → 24 px` (`--t` 4.0 → 4.2) | — |

**Randfälle / Barrierefreiheit:** wie E07. **Datei/Signatur:** gleiche Regeln, `--j = 1`; Kartenfeld `.pfk-vb__deck { translate: calc(var(--j, 0) * 12px) 0 }` (mitlaufend über `--t` statt `--j`, wenn `fluss` an).

### Bereich A-E09 · Takt 4, Extra 3 „BVG-Abo bei Vollzeit“

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Beweis | halbnah, Fächer mit drei Lagen | Sonne bei 50 % über dem Horizont | `card_stack` | Grund bleibt `#FFE6CC` |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFE6CC ─────────────────────────────────────┐
│                                 │  DEIN PAKET   bis zu 60 %           Extra 3 von 5  ● ● ● ○ ○    │
│ ┌─────────────────────────────┐ │                 ┌──────────────────────────────────┐            │
│ │ ⑤  UND DAZU (klebt)         │ │               ┌─┴─ ☀ Urlaubs- und Weihnachtsgeld ──┴┐  ─ ☀ ─    │
│ │ Dazu kommen fünf Extras.    │ │             ┌─┴──────────────────────────────────────┴┐         │
│ └─────────────────────────────┘ │             │ ┌────┐  BVG-Abo bei Vollzeit            │         │
│                                 │             │ │ 🎫 │  Bus und Bahn in Berlin, bei     │         │
│                                 │             │ └────┘  Vollzeit komplett übernommen.   │         │
│                                 │             └──────────────────────────────────────────┘         │
│                                 │═════════════════════════════════════════════════════════════════│
│                                 │  IM PAKET   [⏱]  [☀]  [🎫]  [ ]  [ ]                            │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne ───────────────────────┤
│DEIN PAKET   Extra 3 von 5 ●●●│
│  ┌────────────────────────┐  │
│ ┌┴────────────────────────┴┐ │
│┌┴──────────────────────────┴┐│
││[🎫] BVG-Abo bei Vollzeit    ││
││    Bus und Bahn in Berlin, ││
││    bei Vollzeit komplett … ││
│└────────────────────────────┘│
│══════════════════════════════│
│IM PAKET [⏱][☀][🎫][ ][ ]    │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** „Extra 3 von 5“ · „BVG-Abo bei Vollzeit“ · „Bus und Bahn in Berlin, bei Vollzeit komplett übernommen.“

**Bewegung:** wie E08 (Karte 2 nach hinten 320 ms, Karte 1 eine Stufe weiter, Karte 3 steigt 680 ms); Symbol 🎫 „stempelt“: `scale 1.12 → 1` bei 420 ms (akzent 360). Kartenfeld mitlaufend `translateX 24 → 0 px` (Lage wechselt zurück, R6).

**Randfälle:** Handy 375 × 553: höchstens zwei Lagen hinter der vorderen Karte sichtbar (Lage ≥ 3 Deckkraft 0). **Barrierefreiheit:** wie E07. **Datei/Signatur:** `--j = 2`; `.pfk-vb__karte { opacity: calc(1 - clamp(0, var(--j) - var(--k), 3) * .3) }`, auf Handy `clamp(0, …, 2)`.

### Bereich A-E10 · Takt 4, Extra 4 „Betriebliche Altersvorsorge“

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Beweis | halbnah, Fächer vier Lagen, Kamera minimal tiefer (`translateY +12 px`, R6) | Sonne bei 35 % | `card_stack` | Grund `#FFE6CC → #FFE3C8` (Abend kündigt sich an) |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFE3C8 ─────────────────────────────────────┐
│                                 │  DEIN PAKET   bis zu 60 %           Extra 4 von 5  ● ● ● ● ○    │
│ ┌─────────────────────────────┐ │                  ┌───────────────────────────────┐              │
│ │ ⑤  UND DAZU (klebt)         │ │                ┌─┴───────────────────────────────┴┐             │
│ │ Dazu kommen fünf Extras.    │ │              ┌─┴─ 🎫 BVG-Abo bei Vollzeit ──────────┴┐   ─☀─     │
│ └─────────────────────────────┘ │            ┌─┴──────────────────────────────────────┴┐          │
│                                 │            │ ┌────┐  Betriebliche Altersvorsorge     │          │
│                                 │            │ │ 🌱 │  Vorsorge fürs Alter, direkt     │          │
│                                 │            │ └────┘  über deinen Arbeitgeber.        │          │
│                                 │            └─────────────────────────────────────────┘          │
│                                 │═════════════════════════════════════════════════════════════════│
│                                 │  IM PAKET   [⏱]  [☀]  [🎫]  [🌱]  [ ]                           │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne ───────────────────────┤
│DEIN PAKET   Extra 4 von 5 ●●●│
│ ┌┴────────────────────────┴┐ │
│┌┴──────────────────────────┴┐│
││[🌱] Betriebliche            ││
││    Altersvorsorge          ││
││    Vorsorge fürs Alter, …  ││
│└────────────────────────────┘│
│══════════════════════════════│
│IM PAKET [⏱][☀][🎫][🌱][ ]   │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** „Extra 4 von 5“ · „Betriebliche Altersvorsorge“ · „Vorsorge fürs Alter, direkt über deinen Arbeitgeber.“

**Bewegung:** wie E08; Symbol 🌱 „wächst“: Stängel `scaleY 0 → 1` von unten (landen 560, 420 ms Verzug). Grund-Übergang wandeln 700.

**Randfälle / Barrierefreiheit:** wie E09. **Datei/Signatur:** `--j = 3`; `.pfk-xi--vorsorge .stiel { transform-origin: 50% 100% }`.

### Bereich A-E11 · Takt 4, Extra 5 „Kita-Zuschuss möglich“: Paket voll

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Beweis, Abschluss der Fülle | weit — Fächer komplett, Ablage voll, kurzes Halten | Sonne bei 25 %, Licht wird golden-abendlich | `card_stack` + `LEX-DESC-hold` | Grund `#FFE0C4`, Ablage-Reihe leuchtet einmal als Ganzes |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFE0C4 ─────────────────────────────────────┐
│                                 │  DEIN PAKET   bis zu 60 %           Extra 5 von 5  ● ● ● ● ●    │
│ ┌─────────────────────────────┐ │                   ┌─────────────────────────────┐               │
│ │ ⑤  UND DAZU (klebt)         │ │                 ┌─┴─────────────────────────────┴┐              │
│ │ Dazu kommen fünf Extras.    │ │               ┌─┴───────────────────────────────┴┐              │
│ └─────────────────────────────┘ │             ┌─┴─ 🌱 Betriebliche Altersvorsorge ──┴┐     ─☀─     │
│                                 │           ┌─┴──────────────────────────────────────┴┐           │
│                                 │           │ ┌────┐  Kita-Zuschuss möglich           │           │
│                                 │           │ │ 🏠 │  Für Eltern: Zuschuss zu den     │           │
│                                 │           │ └────┘  Betreuungskosten möglich.       │           │
│                                 │           └─────────────────────────────────────────┘           │
│                                 │═════════════════════════════════════════════════════════════════│
│                                 │  IM PAKET   [⏱]  [☀]  [🎫]  [🌱]  [🏠]   ← Reihe leuchtet einmal │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne ───────────────────────┤
│DEIN PAKET   Extra 5 von 5 ●●●│
│ ┌┴────────────────────────┴┐ │
│┌┴──────────────────────────┴┐│
││[🏠] Kita-Zuschuss möglich   ││
││    Für Eltern: Zuschuss zu ││
││    den Betreuungskosten …  ││
│└────────────────────────────┘│
│══════════════════════════════│
│IM PAKET [⏱][☀][🎫][🌱][🏠]  │ leuchtet
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** „Extra 5 von 5“ · „Kita-Zuschuss möglich“ · „Für Eltern: Zuschuss zu den Betreuungskosten möglich.“

**Bewegung:** wie E08; danach bei 900 ms Ablage-Reihe: Lichtkante läuft einmal von links nach rechts (`light_sweep`, 800 ms landen) — „Paket voll“.

**Randfälle:** Scrollen zurück auf Extra 4 → Karte 5 sinkt, Ablage-Feld 5 erlischt. **Barrierefreiheit:** wie E07. **Datei/Signatur:** `--j = 4`; `.pfk-vb__ablage::after` (Lichtkante) nur bei `[data-punkt="4"]`.

### Bereich A-E12 · Takt 5 „Deine Bewerbung“: alles fließt in eine Karte

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Lösung | halbnah, Karte mittig, Sonne berührt den Horizont rechts | Sonne | `card_stack` rückwärts (fünf Karten fallen in die Mitte zusammen) + Karte steigt aus dem Horizont | Grund `#FDE3CB`, Abendlicht von rechts |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FDE3CB ─────────────────────────────────────┐
│                                 │             ↘  ↘  ↓  ↙  ↙   (5 Karten schrumpfen in die Mitte)  │
│                                 │        ┌─────────────────────────────────────────┐              │
│ ┌─────────────────────────────┐ │        │ Deine Bewerbung            ca. 2 Minuten │ ← Persos-    │
│ │ ⑥  DEINE BEWERBUNG          │ │        │ ┌───────────────────────────────────────┐│   Rahmen     │
│ │ In 2 Minuten erledigt.      │ │        │ │ ✓  Basis: Name und Kontakt            ││   360 × 300  │
│ └─────────────────────────────┘ │        │ │ ✓  Beruf: Pflegefachkraft             ││              │
│                                 │        │ │ ✓  Deine Wünsche                      ││              │
│                                 │        │ └───────────────────────────────────────┘│              │
│                                 │        │ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │ ← Blau→Orange│
│                                 │        └─────────────────────────────────────────┘              │
│                                 │═══════════════════════════════════════════════════════◠☀◠═══════│ Sonne am Horizont
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne · #FDE3CB ─────────────┤
│┌────────────────────────────┐│
││Deine Bewerbung   ca. 2 Min.││
││✓ Basis: Name und Kontakt   ││
││✓ Beruf: Pflegefachkraft    ││
││✓ Deine Wünsche             ││
││━━━━━━━━━━━━━━━━━━━━━━━━━━━━││
│└────────────────────────────┘│
│════════════════════◠☀◠═══════│
├──────────────────────────────┤
│⑥ DEINE BEWERBUNG            │
│In 2 Minuten erledigt.        │
└──────────────────────────────┘
```

**Knöpfe:** keine (die Karte hat bewusst keinen Knopf; Runde 5). **Wortlaut:** „Deine Bewerbung“ · „ca. 2 Minuten“ · „Basis: Name und Kontakt“ · „Beruf: Pflegefachkraft“ · „Deine Wünsche“; Text „Deine Bewerbung“ · „In 2 Minuten erledigt.“

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | fünf Karten | in die Kartenmitte, `scale .2`, Deckkraft → 0, je 60 ms | wandeln 520 |
| 0 | Kopf „Dein Paket“, Zähler, Ablage | Deckkraft → 0 | gehen 280 |
| 240 | Bewerbungskarte | aus dem Horizont `translateY 120 px → 0` | landen 680 |
| 600 | Zeilen 1–3 | aus Maske, je 180 ms | landen 560 |
| 700 | Haken 1–3 | Kreis füllt Grün, Haken zieht (`stroke-dashoffset` an echtem, unverzerrtem SVG, nur `pathLength`) | akzent 360 |
| 1100 | Balken | Füllung Blau→Orange `scaleX 0 → 1` | landen 900 |
| mitlaufend | Sonne | sinkt bis zum Horizont (`--t` 5.0 → 5.5), Hof wird breiter und flacher | — |

**Randfälle:** rückwärts → Karte sinkt, Karten kehren an ihre Plätze. **Barrierefreiheit:** Zeilen `aria-hidden`, kein fokussierbares Element; Haken grün `hsl(142 71% 35%)` ≥ 3:1. **Datei/Signatur:** bestehende `.pfk-vb__bkarte`, `.pfk-vb__bzeilen`, `.pfk-vb__bhaken`; neu `persos-gradient-border` statt weißem Kasten; Balken `.pfk-vb__balken span { background: linear-gradient(90deg, hsl(var(--sky-400)), hsl(213 72% 50%) 60%, hsl(var(--orange-400))) }` (wie `.pfk-prozess__fuellung`).

### Bereich A-E13 · Takt 6 Ausklang: leerer Horizont, die Sonne geht unter

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Atem vor der Endtafel | weit, leer | **Sonnenuntergang** — Übergabe ans Logo | `LEX-TRN-blank_stage_pass` (Inhalt geht, nur Horizont und Licht bleiben) | Grund `#F9D3B6`, Hof flach und rot-orange |

**Wireframe Computer**

```
┌ Text 500 (Ausklang 45svh, leer) ┬ Bühne 740 × 720 · #F9D3B6 ─────────────────────────────────────┐
│                                 │                                                                 │
│                                 │                                                                 │
│                                 │                     (leer — ein Atemzug)                        │
│                                 │                                                                 │
│                                 │          ░░░░░░░░░░░ Abendrot-Hof ░░░░░░░░░░░                   │
│                                 │═════════════════════════════◠◠◠═════════════════════════════════│ Sonne halb unter
│                                 │ ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │
│                                 │                                                                 │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
          ↓ Bühne blendet aus (Deckkraft ≤ .05, Prüfer besteht), darunter beginnt der Himmel des Finales
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne · #F9D3B6 ─────────────┤
│                              │
│      (leer)                  │
│   ░░░ Abendrot ░░░           │
│═════════════◠◠◠══════════════│
│▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │
├──────────────────────────────┤
│ (Ausklang, kein Text)        │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** keiner (bewusst leer).

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Bewerbungskarte | sinkt hinter den Horizont | gehen 320 |
| 300 | Grund | `#FDE3CB → #F9D3B6` | wandeln 700 |
| mitlaufend | Sonne | Mittelpunkt wandert zur **Mitte x = 370** und unter den Horizont (`--t` 5.5 → 6.6) — dort, wo im Finale das Logo aufgeht | — |
| mitlaufend | ganze Bühne | Deckkraft 1 → 0 über `--t` 6.4 → 6.9 (bestehende Regel: Takt 6 ≤ .05) | — |

**Randfälle:** Prüfer verlangt Bühne in Takt 6 ≤ .05 Deckkraft — bleibt erfüllt. **Barrierefreiheit:** nichts zu lesen; bei reduzierter Bewegung springt die Bühne aus. **Datei/Signatur:** bestehende Regel `.pfk-vb.ist-js[data-takt="6"] .pfk-vb__rahmen { opacity: 0 }` bleibt; Sonne `translate` x über `clamp((var(--t) - 5.5) / 1.1, 0, 1)`.

### Bereich A-E14 · Finale: Himmel bis zur Nacht, das Logo geht auf

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| CTA / Endtafel (PSY-09) | weit, randloser Himmel, Inhalt mittig 760 px | Sonne → **Logo-Glühen an derselben Stelle (Mitte)** | Himmel-Vorlauf 38svh (Abend → Abendrot → Dämmerung → Nacht), dann `LEX-ANIM-logo_resolve` | Sterne, warmes Glühen hinter dem Logo atmet |

**Wireframe Computer**

```
┌─────────────────────────────── randlos, volle Breite ───────────────────────────────────────────┐
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░ #F9D3B6 Abend ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│ ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ #E9A27A Abendrot (12svh) ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓  ·  ▓▓▓▓▓▓▓▓ #3B2B4F Dämmerung (26svh) ▓▓▓▓▓▓  ·  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ████████  ✦  ███████████████████ #161C33 Nacht (38svh) ██████████████████████  ✦  █████████████ │
│ ██████████████████████████████████  ( warmes Glühen steigt )  ███████████████████████████████ │
│ ████████████████████████████████████   ⚕ Persos Personal   ████████████████  ← 150 px, weiß   │
│ ██████████████████████████████████   DEIN NÄCHSTER SCHRITT   ████████████████  ← Kicker gold   │
│ ████████████████████████████████████   Bewirb dich jetzt.   █████████████████  ← 64 px weiß    │
│ ████████  Vor der Unterschrift bekommst du deine persönliche Gehaltssimulation.  ████████████ │
│ ████████████████████████████  So weißt du vorher, was du verdienst.  █████████████████████████ │
│ ██████████████████████  [  Jetzt als Pflegefachkraft bewerben  → ]  ██████████████████████████ │
│ ██████████████████████████████████  ✓ Antwort in 24 Stunden  █████████████████████████████████ │
└──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├──────────────────────────────┤
│░░ Abend ░░░░░░░░░░░░░░░░░░░░ │
│▒▒ Abendrot ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │
│▓▓ Dämmerung  ·      ·  ▓▓▓▓▓ │
│██ ✦  Nacht ████████  ✦ █████ │
│███ ( Glühen ) ███████████████│
│███  ⚕ Persos Personal  ██████│ 120 px
│██ DEIN NÄCHSTER SCHRITT ████ │
│███ Bewirb dich jetzt. ███████│ 36 px
│█ Vor der Unterschrift be-  █ │
│█ kommst du deine persön- █   │
│█ liche Gehaltssimulation. █  │
│[ Jetzt als Pflegefachkraft ] │ volle Breite
│[ bewerben →                ] │
│██ ✓ Antwort in 24 Stunden ██ │
└──────────────────────────────┘
```

**Knöpfe**

| Knopf | Maß | Ruhe | Hover | Gedrückt | Fokus | Aus |
|---|---|---|---|---|---|---|
| „Jetzt als Pflegefachkraft bewerben →“ | min. 52 px hoch, Rand 28 px, Radius 16; Handy volle Breite bis 360 px | `pfk-btn--leucht` (Himmelblau, Lichtrand) — auf Nacht | Schatten 18/40 px stärker | `translateY(1px)` | `outline 3px #fff, offset 3px` | gibt es nicht |
| Ziel | `#bewerbung` (unverändert) | | | | | |

**Wortlaut:** Logo-Alt „Persos Personal“ · „Dein nächster Schritt“ · „Bewirb dich jetzt.“ · „Vor der Unterschrift bekommst du deine persönliche Gehaltssimulation. So weißt du vorher, was du verdienst.“ · Knopf „Jetzt als Pflegefachkraft bewerben“ · „Antwort in 24 Stunden“.

**Bewegung** (Himmel ist fest im Block und wird durchscrollt; Auftritte über IntersectionObserver am **Wrapper**, nie am beschnittenen Element)

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| beim Durchscrollen | 8 Sterne | erscheinen einzeln, sobald ihre Zeile im Bild ist, dann ruhiges Blinken (2,4–4 s) | landen 560 |
| 0 | Glühen | steigt `translateY 40 px → 0`, Deckkraft 0 → 1 (Übergabe der Sonne, gleiche Mitte) | landen 900 |
| 200 | Logo | Unschärfe 10 px → 0, `scale 1.04 → 1`, Deckkraft 0 → 1 (heutiger Lieblingsmoment, verstärkt) | landen 760 |
| 400 / 480 / 560 | Kicker, Titel, Text | aus Maske, je 80 ms | landen 680 |
| 700 | Knopf | `translateY 16 px → 0`, Deckkraft 0 → 1 | landen 680 |
| 820 | „Antwort in 24 Stunden“ | Deckkraft 0 → 1 | landen 560 |
| nachlaufend | Glühen | atmet (3,6 s) | — |

**Randfälle:** Kontrast: Schrift steht erst ab 38svh im Nacht-Teil (ohne Vorlauf läge das weiße Logo auf Abendrot < 3:1); Sprung zu `#bewerbung` überspringt das Finale ohne Hängen; Logo-Quelle 300 px → höchstens 150 px. Knopfmitte = Fenstermitte ± 2 px (bestehender Prüfer). **Barrierefreiheit:** Weiß auf `#161C33` 16,8:1; Sterne/Glühen `aria-hidden`; reduziert: alles steht, keine Unschärfe. **Datei/Signatur:** `.pfk-vb[data-variante="licht"] .pfk-vb__finale { padding-top: calc(38svh + 72px); background: linear-gradient(180deg, #F9D3B6 0, #E9A27A 12svh, #3B2B4F 26svh, #161C33 38svh, #161C33 calc(100% - 220px), #fff 100%) }`; `.pfk-vb__logo-buehne[data-pfk-reveal]` umschließt `<img class="pfk-vb__logo">` (Filter weiß bleibt).

### Bereich A-E15 · Ausgang: Nacht → Weiß, „Deine Aufgaben“

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Übergang | weit | Morgen | Verlauf Nacht → Weiß über 220 px | — |

**Wireframe Computer**

```
│ ██████████████████████████████  ✓ Antwort in 24 Stunden  ██████████████████████████████████████ │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ 220 px Nacht → Weiß („Morgen“) ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
├──────────────────────────────────────── Seite WEISS ─────────────────────────────────────────────┤
│   ▌DEINE AUFGABEN                                                                                │
│   Deine Aufgaben als Pflegefachkraft                                                             │
│   Drei Aufgaben sind laut § 4 Pflegeberufegesetz nur Pflegefachkräften vorbehalten. …           │
└──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
│██ ✓ Antwort in 24 Stunden ██ │
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│▒▒ Nacht → Weiß (220 px) ▒▒▒▒ │
│░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
├──────── Seite WEISS ─────────┤
│▌DEINE AUFGABEN               │
│Deine Aufgaben als Pflege-    │
│fachkraft                     │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** unverändert (nächster Abschnitt). **Bewegung:** keine eigene (fester Verlauf). **Randfälle:** Der Prüfer misst die Naht: letzte Pixelzeile des Abschnitts gegen erste Zeile von „Deine Aufgaben“, Farbabstand < 6. **Barrierefreiheit:** Im Verlauf steht keine Schrift (Abstand ≥ 40 px zum „Antwort in 24 Stunden“). **Datei/Signatur:** Verlauf ist Teil des Finale-Hintergrunds (`… #161C33 calc(100% - 220px), #fff 100%`), `padding-bottom: 260px`.

---

# TEIL III · VARIANTE B „LOHN-FILM“ — Bild für Bild

Maße Computer: Bühne **740 × 720**, Grund fest `#FFF7EE`, Körnung 3 %. **Lohnleiste** waagerecht: y = 470, x 60 → 680 (620 px), Höhe 20, Radius 10;
Füllung Sand 0 → 387 px (Tariflohn-Marke bei x = 447) · Blau 387 → 504 · Orange 504 → 620 (Verhältnis 100 : 30 : 30 wie heute). Chips schweben bei y = 410.
**Punkt** (Signatur-Objekt): Ø 22 px, `hsl(var(--orange-500))`, Lichthof 360 px `#FFD9B0` 55 %, Hof hängt am Punkt.
Maße Handy: Bühne **358 × 279**, Leiste y = 200, x 16 → 342 (326 px), Tariflohn-Marke x = 220, Chips y = 160, Punkt Ø 16.

### Bereich B-E01 · Kopf: der Satzpunkt wird orange

| Rolle | Einstellung | Träger ins nächste Bild | Übergang rein | Licht |
|---|---|---|---|---|
| Auftakt | weit | **der Punkt am Ende der Überschrift** (orange) | Naht Weiß → `#FFF7EE` über 120 px | Grund, Körnung |

**Wireframe Computer**

```
┌ Kopf 64 weiß ─ ⚕ Persos Personal │ Menschen machen Pflege.     ☎ +49 30 …  [WA] [Jetzt bewerben] ┐
│  … Bento „Deine Vorteile“ endet …                                                                │
│ ░░░░░░░░░░░░░░░░░░░░░░░ 120 px: Weiß → Creme #FFF7EE ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│   ▌DEIN EINKOMMEN                                                                                │
│   So setzt sich dein Gehalt                                                                      │
│   zusammen●            ← der Satzpunkt ist orange (Farbe, kein neues Zeichen) und „atmet“ einmal │
│   Dein Gehalt setzt sich aus drei Bausteinen zusammen. Die genaue Höhe hängt von …              │
└──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├──────────────────────────────┤
│░ Weiß → Creme (120 px) ░░░░░ │
│▌DEIN EINKOMMEN               │
│So setzt sich dein            │
│Gehalt zusammen●   ← orange   │
│Dein Gehalt setzt sich aus    │
│drei Bausteinen zusammen. …   │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** unverändert wie A-E01 (der Punkt bleibt der Satzpunkt, nur orange gefärbt).

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0–320 | Kicker, H2-Zeilen, Unterzeile | wie A-E01 | landen |
| 760 | Satzpunkt | `scale 1 → 1.35 → 1` einmal (Aufmerksamkeit, kein Hüpfen) | wandeln 560 |

**Randfälle:** ohne JS bleibt der Punkt orange und still. **Barrierefreiheit:** Punkt ist ein `<span class="pfk-vb__satzpunkt">` im H2-Text, Screenreader liest „.“ wie bisher; Orange auf Creme nur Zierde (Satzzeichen). **Datei/Signatur:** `PfkVerguetung.astro`: `{V.h2.replace(/\.$/, '')}<span class="pfk-vb__satzpunkt">.</span>`; CSS `.pfk-vb[data-variante="film"] .pfk-vb__satzpunkt { color: hsl(var(--orange-500)) }`.

### Bereich B-E02 · Anlauf (Takt −1): der Punkt fällt in die Karte, die Karte wird Seite

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Hook | halbnah — Bühne als **Karte** (innen 32 px, Radius 28, Persos-Rahmen) | Punkt | Flug Satzpunkt → Leistenanfang; dann **Karte → Seite** (anthropic.com, mitlaufend) | Hof am Punkt, Karte weiß |

**Wireframe Computer**

```
 Zustand 1 (Bühne kommt ins Bild)                   Zustand 2 (--t −1 → −0,2: Karte wird Seite)
┌ Bühne 740 × 720 · Grund #FFF7EE ───────────────┐ ┌ Bühne 740 × 720 · Grund #FFF7EE ───────────────┐
│  ┌──────────── Karte weiß, Rahmen ───────────┐ │ │                                                │
│  │                                           │ │ │                                                │
│  │   ● ← Punkt kommt im Bogen aus dem H2     │ │ │                    (keine Kante mehr)          │
│  │    ╲                                      │ │ │                       Tariflohn     +60 %      │
│  │     ╲            Tariflohn       +60 %    │ │ │                           ┊            ┊       │
│  │      ●━─────────────────┊────────────┊    │ │ │   ●━──────────────────────┊────────────┊       │
│  │      ↑ landet am Leistenanfang (leer)     │ │ │   SCHEMATISCHE DARSTELLUNG                     │
│  └───────────────────────────────────────────┘ │ │                                                │
└────────────────────────────────────────────────┘ └────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
 Zustand 1                       Zustand 2
┌ Bühne 358 × 279 ─────────────┐┌ Bühne 358 × 279 ─────────────┐
│┌──── Karte weiß ───────────┐ ││                              │
││  ●  (fällt)               │ ││          Tarif.    +60 %     │
││   ╲      Tarif.   +60 %   │ ││●━────────────┊───────┊       │
││    ●━──────┊───────┊      │ ││SCHEMATISCH                   │
│└───────────────────────────┘ ││                              │
├──────────────────────────────┤├──────────────────────────────┤
│ (Vorspann)                   ││ (Vorspann)                   │
└──────────────────────────────┘└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** „Tariflohn“ · „bis zu +60 %“ · „Schematische Darstellung“.

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Karte | Deckkraft 0 → 1, `scale .98 → 1` | landen 680 |
| 120 | Punkt (Flug) | von der gemessenen Lage des Satzpunkts (`--von-x/--von-y`, einmal gemessen beim Auslösen) zum Leistenanfang; x mit `landen`, y mit `wandeln` → ergibt einen Bogen | 760 |
| 120 | Satzpunkt im H2 | Farbe orange → slate-900 (der Punkt „ist gegangen“) | 280 |
| 880 | leere Leiste, Marken | Leiste `scaleX 0 → 1` vom Punkt aus, Marken aus Maske | landen 680 |
| mitlaufend | Karte → Seite | Innenabstand 32 → 0 px, Radius 28 → 0, Weiß → durchsichtig, Rahmen-Deckkraft 1 → 0 über `--t` −1 → −0,2 | — |

**Randfälle:** Satzpunkt beim Auslösen nicht im Bild (Neuladen, Sprung) → kein Flug, Punkt erscheint am Leistenanfang (`scale 0 → 1`, landen 560). Rückwärts → Karte kommt zurück (mitlaufend), der Punkt bleibt. **Barrierefreiheit:** alles `aria-hidden`; reduziert: keine Karte, Bühne gleich als Fläche, Punkt steht. **Datei/Signatur:** `pflegefachkraft-seite.ts`: `function punktFlug(s: HTMLElement): void` (misst `.pfk-vb__satzpunkt` und `.pfk-vb__punkt`, setzt `--von-x/--von-y`, Klasse `ist-geflogen`); CSS (eigene Ebene, weil `.pfk-vb__buehne` nicht absolut sitzt; Name `--zur-seite`, denn `--k` ist auf der Seite schon die Kartennummer):
`.pfk-vb[data-variante="film"] .pfk-vb__buehne::before { --zur-seite: clamp(0, (var(--t, 0) + 1) / .8, 1); content: ""; position: absolute; inset: calc((1 - var(--zur-seite)) * 32px); border-radius: calc((1 - var(--zur-seite)) * 28px); background: rgb(255 255 255 / calc(1 - var(--zur-seite))); box-shadow: 0 0 0 1px hsl(213 72% 39% / calc(.25 * (1 - var(--zur-seite)))); z-index: 0 }` — reduziert/ohne `--t`: `--zur-seite: 1` (gleich Fläche).

### Bereich B-E03 · Takt 0 „Das Fundament“: der Punkt zieht den Grundlohn auf

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Zuspitzung 1 | **weit** (ganze Leiste sichtbar) | Punkt = Füllkopf | `LEX-TRN-morph_transition`: Punkt zieht die Füllung hinter sich her | Hof folgt dem Punkt |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFF7EE ─────────────────────────────────────┐
│                                 │  Grundlohn                                                      │
│                                 │  nach TV GVP      ← 40 px, Wörter aus Maske                     │
│ ┌─────────────────────────────┐ │                                                                 │
│ │ ①  DAS FUNDAMENT            │ │                 ( Grundlohn )  ← Chip, kam aus dem Punkt        │
│ │ Du startest auf dem Grund-  │ │                                    Tariflohn           +60 %    │
│ │ lohn nach TV GVP. Die Höhe  │ │                                       ┊ ░░Hof░░          ┊      │
│ │ hängt von Qualifikation,    │ │   ▓▓▓▓▓▓▓▓▓▓▓▓ Sand ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓●━━━━━━━━━━━━━━━━┊      │
│ │ Einsatzbereich und …        │ │   x 60                              x 447                x 680  │
│ └─────────────────────────────┘ │   SCHEMATISCHE DARSTELLUNG                                      │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne · #FFF7EE ─────────────┤
│Grundlohn nach TV GVP         │ 22 px
│       ( Grundlohn )          │
│              Tarif.  +60 %   │
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓●━━━━━━━┊       │
│SCHEMATISCH                   │
├──────────────────────────────┤
│① DAS FUNDAMENT              │
│Du startest auf dem Grundlohn │
│nach TV GVP. Die Höhe hängt … │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** „Grundlohn nach TV GVP“ · Chip „Grundlohn“; Text wie A-E03.

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Punkt | `translateX 0 → 387 px` (Handy 204) | wandeln 760 |
| 0 | Sand-Füllung | `scaleX 0 → 1` (Ursprung links), gleich lang wie der Punkt → Füllung klebt am Punkt | wandeln 760 |
| 300 | Chip „Grundlohn“ | wächst aus dem Punkt (`scale .2 → 1`), steigt 60 px auf seine Lage über der Sandmitte | landen 680 |
| 120 | Titel | Wörter aus Maske, je 80 ms | landen 560 |
| 760 | Tariflohn-Marke | leuchtet auf, als der Punkt ankommt (Strich slate → sand-dunkel) | akzent 360 |
| mitlaufend | Kamera | Szene `scale 1.00 → 1.03` (`--t` 0 → 1) | — |

**Randfälle:** rückwärts → Punkt fährt zurück, Füllung schrumpft mit, Chip sinkt in den Punkt. **Barrierefreiheit:** Chip-Text sky-500/sand auf hell ≥ 5:1; `figure` mit `aria-label` bleibt. **Datei/Signatur:** `.pfk-vb__leiste > .pfk-vb__fuell--1 { scale: var(--f1, 0) 1 }`, `--f1: 1` ab Takt 0; Punkt `.pfk-vb__kopf-spur { translate: calc((var(--fuell) - 1) * 100%) 0 }` (Spur = Leistenbreite, kein JS nötig), `--fuell: .625 / .8125 / 1` je Takt.

### Bereich B-E04 · Takt 1 „Obendrauf“: Blau dockt an, die Kamera fährt heran

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Zuspitzung 2 | **halbnah** — Kamera fährt auf das rechte Leistenende (`scale 1.12`, Ursprung bei x 560) | Punkt | Füllung + `LEX-ANIM-stagger_in` (Chip) + Titel `blur_slide_swap` | Hof |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFF7EE (Kamera näher) ──────────────────────┐
│                                 │  Außertarifliche                                                │
│                                 │  Bestandteile        ← alter Titel unscharf nach oben           │
│ ┌─────────────────────────────┐ │                                                                 │
│ │ ②  OBENDRAUF                │ │            ( Grundlohn )      ( Außertariflich )                │
│ │ Als examinierte Pflegefach- │ │                         Tariflohn                  +60 %        │
│ │ kraft bekommst du außer-    │ │                            ┊      ░░Hof░░            ┊          │
│ │ tarifliche Bestandteile     │ │  ▓▓▓▓▓▓▓▓▓▓ Sand ▓▓▓▓▓▓▓▓▓▓┊████ Blau ████●━━━━━━━━━━━┊          │
│ │ zusätzlich zum Tariflohn.   │ │                                                                 │
│ └─────────────────────────────┘ │  SCHEMATISCHE DARSTELLUNG                                       │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne ───────────────────────┤
│Außertarifliche Bestandteile  │
│ (Grundl.) (Außertariflich)   │
│              Tarif.  +60 %   │
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓┊██████●━┊      │
│SCHEMATISCH                   │
├──────────────────────────────┤
│② OBENDRAUF                  │
│Als examinierte Pflegefach-   │
│kraft bekommst du …           │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** „Außertarifliche Bestandteile“ · Chip „Außertariflich“; Text wie A-E04.

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | alter Titel | blur_slide_swap hinaus | gehen 280 |
| 0 | Punkt + Blau-Füllung | weiter bis x 504 (Handy 265) | wandeln 760 |
| 300 | Chip „Außertariflich“ | aus dem Punkt, steigt auf; Chip „Grundlohn“ rückt 8 px nach links (Platz) | landen 680 |
| 160 | neuer Titel | scharf von unten | landen 560 |
| mitlaufend | Kamera | `scale 1.03 → 1.12` mit Ursprung auf dem rechten Leistendrittel (`--t` 1.0 → 1.6) | — |

**Randfälle:** Handy: Kamera nur bis `scale 1.05` (sonst schneidet sie die Chips). **Barrierefreiheit:** Blau-Chip-Text weiß auf `hsl(213 72% 39%)` 7,0:1. **Datei/Signatur:** `--f2: 1` ab Takt 1; `.pfk-vb[data-variante="film"] .pfk-vb__szene { scale: calc(1 + clamp(0, var(--t, var(--tk)) - 1, .6) * .15); transform-origin: 75% 65% }`.

### Bereich B-E05 · Takt 2 „Steuerfrei“: Orange, Sonne und Mond springen heraus

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Zuspitzung 3 | **halbnah, Schwenk** nach rechts (Kamera fährt mit dem Punkt, `canvas_travel`) | Punkt erreicht +60 % | Füllung + `scale_pop` (Symbole) + `word_swap` | +60 %-Marke wird gold, als der Punkt ankommt |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFF7EE (Kamera schwenkt rechts) ────────────┐
│                                 │  Steuerfreie Zuschläge                                          │
│                                 │  (§ 3b EStG)                                                    │
│ ┌─────────────────────────────┐ │  Nacht ▸ Sonntag ▸ Feiertag   ← Wortwechsel, einmal             │
│ │ ③  STEUERFREI               │ │                                          ☾   ☀  ← sprangen aus  │
│ │ Für Nacht-, Sonn- und       │ │      ( Grundlohn ) ( Außertariflich ) ( Zuschläge )   dem Chip  │
│ │ Feiertagsdienste gibt es    │ │                 Tariflohn                         bis zu +60 %  │
│ │ Zuschläge, im gesetzlichen  │ │                    ┊                                  ┃ gold    │
│ │ Rahmen steuerfrei nach      │ │  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓┊██████ Blau ██████▒▒▒ Orange ▒▒▒●            │
│ │ § 3b EStG.                  │ │  SCHEMATISCHE DARSTELLUNG                                       │
│ └─────────────────────────────┘ │                                                                 │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne ───────────────────────┤
│Steuerfreie Zuschläge         │
│(§ 3b EStG)          ☾ ☀      │
│(Grundl.)(Außert.)(Zuschläge) │
│              Tarif.  ┃+60 %  │
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓┊██████▒▒▒▒●    │
│SCHEMATISCH                   │
├──────────────────────────────┤
│③ STEUERFREI                 │
│Für Nacht-, Sonn- und …       │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** „Steuerfreie Zuschläge (§ 3b EStG)“ · Chip „Zuschläge“ · Wortwechsel „Nacht“, „Sonntag“, „Feiertag“ (nur Computer, Wörter aus dem Absatz); Text wie A-E05.

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Titel | blur_slide_swap | 280 / 560 |
| 0 | Punkt + Orange-Füllung | bis x 620 (Ende) | wandeln 760 |
| 300 | Chip „Zuschläge“ | aus dem Punkt | landen 680 |
| 760 | +60 %-Marke | Strich wird gold, Text „bis zu +60 %“ aus Maske | akzent 360 |
| 900 | ☾ und ☀ | springen aus dem Chip (`scale 0 → 1`, 28 px schräg nach oben), je 80 ms | akzent 360 |
| 500 | Wortwechsel | wie A-E05 | — |
| mitlaufend | Kamera | `scale 1.12 → 1.06`, Ursprung wandert von 75 % → 90 % (Schwenk mit dem Punkt) | — |

**Randfälle / Barrierefreiheit:** wie A-E05 (Wortwechsel `aria-hidden`, einmalig, reduziert als Zeile). **Datei/Signatur:** `--f3: 1` ab Takt 2; `.pfk-vb__chip--3 .pfk-vb__symbol { scale: 0 }` → `1` bei `[data-takt="2"]`.

### Bereich B-E06 · Takt 3 „Zusammen“ — HÖHEPUNKT: der Punkt öffnet sich zur 60

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Höhepunkt (41–53 %) | **vollbild_schrift** — Kreis Ø 440 in der Bühnenmitte, Zahl allein | Punkt → Kreis | `LEX-ANIM-dot_iris` + `count_up_number` + `spotlight` hell | Kreis: innen `#CB4B0B` (hsl 20 90% 42%) → außen `hsl(28 95% 55%)` → weicher Hof; Lichtkante über die Ziffer |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFF7EE ─────────────────────────────────────┐
│                                 │           Vergütung Pflegefachkraft (m/w/d)                     │
│                                 │                   ░░░░░░░░░░░░░░░░░░░░                          │
│ ┌─────────────────────────────┐ │              ░░▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒░░                       │
│ │ ④  ZUSAMMEN                 │ │            ░▒▒▓▓▓▓      bis zu      ▓▓▓▓▒▒░                     │
│ │ Bis zu 60 % über Tarif-     │ │           ░▒▓▓▓▓▓   6 0  %   ▓▓▓▓▓▓▓▒░   ← 168 px weiß           │
│ │ lohn*, inklusive steuer-    │ │            ░▒▒▓▓▓▓   über Tariflohn*  ▓▓▒▒░                     │
│ │ freier Zuschläge.           │ │              ░░▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒░░                       │
│ │ (24 px fett)                │ │                   ░░░░░░░░░░░░░░░░░░░░                          │
│ └─────────────────────────────┘ │          inklusive steuerfreier Zuschläge  ← slate-600         │
│                                 │   ▓▓▓▓▓▓▓▓▓▓██████▒▒▒▒   (Leiste 25 %, unten, tritt zurück)    │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne ───────────────────────┤
│      ░░▒▒▒▒▒▒▒▒▒▒▒▒░░        │
│    ░▒▓▓   bis zu   ▓▓▒░      │
│   ░▒▓▓▓  6 0 %  ▓▓▓▓▒░       │ Kreis Ø 230
│    ░▒▓ über Tariflohn* ▒░    │ Ziffer 88 px
│      ░░▒▒▒▒▒▒▒▒▒▒▒▒░░        │
│ ▓▓▓▓████▒▒ (25 %)            │
├──────────────────────────────┤
│④ ZUSAMMEN                   │
│Bis zu 60 % über Tariflohn*,  │
│inklusive steuerfreier …      │
└──────────────────────────────┘
```

**Knöpfe:** Sternchen an „über Tariflohn*“ im Kreis (weiß, Fokus-Ring weiß 2 px). **Wortlaut:** wie A-E06.

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Chips, Titel, Wortwechsel | Deckkraft → 0 | gehen 280 |
| 0 | Leiste | Deckkraft .25, 40 px nach unten, `scale .96` | wandeln 760 |
| 0 | Punkt | vom Leistenende zur Bühnenmitte | wandeln 520 |
| 480 | Punkt → Kreis | `scale 1 → 20` (Ø 22 → 440), Hof wird Kreisrand | wandeln 760 |
| 760 | „bis zu“, Ziffer, „über Tariflohn*“ | aus Maske im Kreis, je 80 ms | landen 680 |
| 840 | Ziffer | zählt 0 → 60 | ease-out 900 |
| 1400 | Lichtkante | einmal über die Ziffer | landen 1200 |
| 1200 | „inklusive steuerfreier Zuschläge“ | unter dem Kreis aus Maske | landen 560 |
| nachlaufend | Kreisrand | atmet 1 ↔ 1.02 (3,6 s) | — |

**Randfälle:** Neuladen in Takt 3 → Kreis offen, Zahl 60. 375 × 553: Kreis Ø 210, Ziffer 80 px; Überlappung gemessen. **Barrierefreiheit:** Weiß auf `#CB4B0B` 4,6:1 (Ziffer und „über Tariflohn*“ stehen nur im inneren Drittel); Ziffer `aria-hidden`, `.sr-only`-Satz; R8: Kreis = 61 % der Bühnenhöhe, einzig voll deckend. **Datei/Signatur:** `.pfk-vb__kreis` (eigenes Element, Mittelpunkt = Bühnenmitte; der Punkt fährt hin, dann übernimmt der Kreis: Deckkraft-Tausch in 1 Bild, `LEX-TRN-soft_cut`); `scale` auf dem Kreis, nicht `width` (nur Transform).

### Bereich B-E07 · Takt 4, Extra 1: der Kreis wird zur Kartenmarke, Schalter 1 springt an

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Beweis (Fülle) | halbnah — Paket-Karte 520 × 470 in der Mitte | Punkt = Marke der aktiven Zeile | Kreis schließt sich (`dot_iris` rückwärts), Karte öffnet sich aus der Marke nach unten (`LEX-VIS-mask_reveal`) — Pocketsflow: „Kreis schrumpft zum Punkt und wird erste Kartenmarke“ | Hof hinter der aktiven Zeile |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFF7EE ─────────────────────────────────────┐
│                                 │    bis zu 60 %  ← klein oben links, bleibt als Anker            │
│ ┌─────────────────────────────┐ │        ┌──────────────── Persos-Rahmen 520 × 470 ───────────┐   │
│ │ ⑤  UND DAZU                 │ │        │ DEIN PAKET                  Extra 1 von 5  ● ○ ○ ○ ○│   │
│ │ Dazu kommen fünf Extras.    │ │        │●┌────┐ Jede Minute bezahlt                  [●══] │   │ ← Schalter AN
│ │ (klebt, darunter leerer     │ │        │ │ ⏱ │ Minutengenau nach TV GVP.                  │   │
│ │  Scrollweg 5 × 34svh)       │ │        │ └────┘ Auch die Übergabe.                         │   │
│ └─────────────────────────────┘ │        │  ┌────┐ Urlaubs- und Weihnachtsgeld        [══○]  │   │ ← aus
│                                 │        │  ┌────┐ BVG-Abo bei Vollzeit               [══○]  │   │
│                                 │        │  ┌────┐ Betriebliche Altersvorsorge        [══○]  │   │
│                                 │        │  ┌────┐ Kita-Zuschuss möglich              [══○]  │   │
│                                 │        └────────────────────────────────────────────────────┘   │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne ───────────────────────┤
│┌ DEIN PAKET   Extra 1 von 5 ┐│
││●[⏱] Jede Minute bez. [●═] ││ aktiv 60 px
││     Minutengenau nach TV   ││
││     GVP. Auch die Übergabe.││
││ [☀] Urlaubs- und W… [═○]   ││ 38 px
││ [🎫] BVG-Abo bei V… [═○]    ││
││ [🌱] Betriebliche … [═○]    ││
││ [🏠] Kita-Zuschuss  [═○]    ││
│└────────────────────────────┘│
├──────────────────────────────┤
│⑤ UND DAZU (klebt)           │
└──────────────────────────────┘
```

**Knöpfe:** Die Schalter sind **Anzeige**, keine Bedienelemente (`aria-hidden`, nicht fokussierbar, `pointer-events: none`) — sonst würde man sie für eine Einstellung halten. **Wortlaut:** „Dein Paket“ · „Extra 1 von 5“ · alle fünf Titel (Zeilen zu) · aktive Zeile mit Text „Minutengenau nach TV GVP. Auch die Übergabe.“; Text „Und dazu“ · „Dazu kommen fünf Extras.“ (Leseziele: aktive Zeile + Text links = 2, R7.)

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Ziffer-Gruppe | schrumpft nach links oben zu „bis zu 60 %“ 28 px | wandeln 760 |
| 0 | Kreis | `scale 20 → 1` (zurück zum Punkt), fährt zur Marke von Zeile 1 | wandeln 760 |
| 0 | Leiste | Deckkraft → 0 | gehen 280 |
| 600 | Paket-Karte | `clip-path: inset(0 0 100% 0 round 20px) → inset(0 round 20px)` von der Marke nach unten | landen 680 |
| 900 | Zeilentitel 1–5 | aus Maske, je 60 ms | landen 560 |
| 1100 | Schalter 1 | Knopf gleitet nach rechts, Bahn wird `sky-400` | akzent 360 |
| 1150 | Zeile 1 | klappt auf (Text erscheint, `grid-template-rows 0fr → 1fr`) | landen 560 |
| 1200 | Symbol ⏱ | Zeiger dreht einmal | landen 760 |

**Randfälle:** Sprung in Extra 4 → Schalter 1–4 an, Zeile 4 offen, kein Nachspielen. **Barrierefreiheit:** versteckte Liste der Extras bleibt; Zeilentext slate-600 auf Weiß 7,6:1; Schalter rein dekorativ. **Datei/Signatur:** `.pfk-vb__paketkarte.persos-gradient-border`; Zeile `.pfk-vb__zeile[data-k]` mit `--an: clamp(0, var(--j) - var(--k) + 1, 1)`; Schalter `.pfk-schalter` (vorhandene Klasse, `data-ziel` nicht gesetzt, Zustand über `--an`); Punkt-Marke `translate: 0 calc(var(--j) * var(--zeile-h))`.

### Bereich B-E08 · Takt 4, Extra 2: die Marke wandert, Schalter 2 springt an

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Beweis | halbnah, Karte 16 px höher (Lage wechselt, R6) | Punkt-Marke | Marke gleitet eine Zeile tiefer, Zeile 1 klappt zu, Zeile 2 auf | Hof wandert mit |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFF7EE ─────────────────────────────────────┐
│                                 │    bis zu 60 %                                                  │
│ ┌─────────────────────────────┐ │        ┌───────────────────────────────────────────────────┐    │
│ │ ⑤  UND DAZU (klebt)         │ │        │ DEIN PAKET                  Extra 2 von 5  ● ● ○ ○ ○│    │
│ │ Dazu kommen fünf Extras.    │ │        │  ┌────┐ Jede Minute bezahlt                  [●══] │    │ an, zu
│ └─────────────────────────────┘ │        │●┌────┐ Urlaubs- und Weihnachtsgeld          [●══] │    │ ← AN
│                                 │        │ │ ☀★ │ Zusätzlich zum Monatsgehalt.               │    │
│                                 │        │ └────┘                                            │    │
│                                 │        │  ┌────┐ BVG-Abo bei Vollzeit               [══○]  │    │
│                                 │        │  ┌────┐ Betriebliche Altersvorsorge        [══○]  │    │
│                                 │        │  ┌────┐ Kita-Zuschuss möglich              [══○]  │    │
│                                 │        └───────────────────────────────────────────────────┘    │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne ───────────────────────┤
│┌ DEIN PAKET   Extra 2 von 5 ┐│
││ [⏱] Jede Minute bez. [●═]  ││
││●[☀] Urlaubs- und     [●═]  ││ aktiv
││     Weihnachtsgeld · Zu-   ││
││     sätzlich zum Monatsg.  ││
││ [🎫] BVG-Abo bei V… [═○]    ││
││ [🌱] Betriebliche … [═○]    ││
││ [🏠] Kita-Zuschuss  [═○]    ││
│└────────────────────────────┘│
└──────────────────────────────┘
```

**Knöpfe:** keine Bedienelemente (wie E07). **Wortlaut:** „Extra 2 von 5“ · „Urlaubs- und Weihnachtsgeld“ · „Zusätzlich zum Monatsgehalt.“

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Zeile 1 | klappt zu (Text Deckkraft → 0, Höhe zu) | gehen 280 |
| 0 | Punkt-Marke | eine Zeile tiefer | landen 560 |
| 200 | Zeile 2 | klappt auf | landen 560 |
| 280 | Schalter 2 | an | akzent 360 |
| 400 | Symbol ☀★ | Stern blinkt einmal | landen 560 |
| mitlaufend | Karte | `translateY 0 → −16 px` (`--t` 4.0 → 4.2) | — |

**Randfälle:** rückwärts zu Extra 1 → Schalter 2 geht aus, Marke zurück. **Barrierefreiheit:** wie E07. **Datei/Signatur:** `--j = 1`; `.pfk-vb__zeile` Höhe über `grid-template-rows` (Chrome 107+, Safari 16+, Firefox 66+), sonst ohne Übergang.

### Bereich B-E09 · Takt 4, Extra 3 „BVG-Abo“

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Beweis | halbnah, Karte zurück auf Mitte (R6) | Punkt-Marke | wie E08 | Hof |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFF7EE ─────────────────────────────────────┐
│                                 │    bis zu 60 %                                                  │
│ ┌─────────────────────────────┐ │        ┌───────────────────────────────────────────────────┐    │
│ │ ⑤  UND DAZU (klebt)         │ │        │ DEIN PAKET                  Extra 3 von 5  ● ● ● ○ ○│    │
│ │ Dazu kommen fünf Extras.    │ │        │  ┌────┐ Jede Minute bezahlt                  [●══] │    │
│ └─────────────────────────────┘ │        │  ┌────┐ Urlaubs- und Weihnachtsgeld          [●══] │    │
│                                 │        │●┌────┐ BVG-Abo bei Vollzeit                 [●══] │    │ ← AN
│                                 │        │ │ 🎫 │ Bus und Bahn in Berlin, bei Vollzeit       │    │
│                                 │        │ └────┘ komplett übernommen.                       │    │
│                                 │        │  ┌────┐ Betriebliche Altersvorsorge        [══○]  │    │
│                                 │        │  ┌────┐ Kita-Zuschuss möglich              [══○]  │    │
│                                 │        └───────────────────────────────────────────────────┘    │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne ───────────────────────┤
│┌ DEIN PAKET   Extra 3 von 5 ┐│
││ [⏱] Jede Minute bez. [●═]  ││
││ [☀] Urlaubs- und W… [●═]   ││
││●[🎫] BVG-Abo bei Vollz.[●═] ││ aktiv
││     Bus und Bahn in Berlin,││
││     bei Vollzeit komplett …││
││ [🌱] Betriebliche … [═○]    ││
││ [🏠] Kita-Zuschuss  [═○]    ││
│└────────────────────────────┘│
└──────────────────────────────┘
```

**Knöpfe:** keine Bedienelemente. **Wortlaut:** „Extra 3 von 5“ · „BVG-Abo bei Vollzeit“ · „Bus und Bahn in Berlin, bei Vollzeit komplett übernommen.“ **Bewegung:** wie E08; Symbol 🎫 „stempelt“ (`scale 1.12 → 1`, akzent 360, 400 ms); Karte mitlaufend `−16 → 0 px`. **Randfälle:** Handy-Text der aktiven Zeile höchstens 2 Zeilen, sonst gekürzt mit „…“ **nur auf der Bühne** (voller Text steht in der versteckten Liste und links bleibt der Satz). **Barrierefreiheit:** wie E07. **Datei/Signatur:** `--j = 2`; `.pfk-vb__zeile-text { -webkit-line-clamp: 2 }` nur Handy.

### Bereich B-E10 · Takt 4, Extra 4 „Betriebliche Altersvorsorge“

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Beweis | halbnah, Karte 16 px tiefer (R6) | Punkt-Marke | wie E08 | Hof |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFF7EE ─────────────────────────────────────┐
│                                 │    bis zu 60 %                                                  │
│ ┌─────────────────────────────┐ │        ┌───────────────────────────────────────────────────┐    │
│ │ ⑤  UND DAZU (klebt)         │ │        │ DEIN PAKET                  Extra 4 von 5  ● ● ● ● ○│    │
│ │ Dazu kommen fünf Extras.    │ │        │  ┌────┐ Jede Minute bezahlt                  [●══] │    │
│ └─────────────────────────────┘ │        │  ┌────┐ Urlaubs- und Weihnachtsgeld          [●══] │    │
│                                 │        │  ┌────┐ BVG-Abo bei Vollzeit                 [●══] │    │
│                                 │        │●┌────┐ Betriebliche Altersvorsorge          [●══] │    │ ← AN
│                                 │        │ │ 🌱 │ Vorsorge fürs Alter, direkt über deinen    │    │
│                                 │        │ └────┘ Arbeitgeber.                               │    │
│                                 │        │  ┌────┐ Kita-Zuschuss möglich              [══○]  │    │
│                                 │        └───────────────────────────────────────────────────┘    │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne ───────────────────────┤
│┌ DEIN PAKET   Extra 4 von 5 ┐│
││ [⏱] Jede Minute bez. [●═]  ││
││ [☀] Urlaubs- und W… [●═]   ││
││ [🎫] BVG-Abo bei V… [●═]    ││
││●[🌱] Betriebliche     [●═]  ││ aktiv
││     Altersvorsorge · Vor-  ││
││     sorge fürs Alter, …    ││
││ [🏠] Kita-Zuschuss  [═○]    ││
│└────────────────────────────┘│
└──────────────────────────────┘
```

**Knöpfe:** keine Bedienelemente. **Wortlaut:** „Extra 4 von 5“ · „Betriebliche Altersvorsorge“ · „Vorsorge fürs Alter, direkt über deinen Arbeitgeber.“ **Bewegung:** wie E08; Symbol 🌱 wächst (Stängel `scaleY 0 → 1`, landen 560). Karte mitlaufend `0 → +16 px`. **Randfälle / Barrierefreiheit:** wie E09. **Datei/Signatur:** `--j = 3`.

### Bereich B-E11 · Takt 4, Extra 5 „Kita-Zuschuss“: alle Schalter an

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Beweis, Fülle komplett | halbnah, kurzes Halten | Punkt-Marke | wie E08 + Lichtkante läuft die Schalter-Spalte hinunter (`light_sweep`) | Hof + Lichtkante |

**Wireframe Computer**

```
┌ Text 500 ───────────────────────┬ Bühne 740 × 720 · #FFF7EE ─────────────────────────────────────┐
│                                 │    bis zu 60 %                                                  │
│ ┌─────────────────────────────┐ │        ┌───────────────────────────────────────────────────┐    │
│ │ ⑤  UND DAZU (klebt)         │ │        │ DEIN PAKET                  Extra 5 von 5  ● ● ● ● ●│    │
│ │ Dazu kommen fünf Extras.    │ │        │  ┌────┐ Jede Minute bezahlt                  [●══]✦│    │
│ └─────────────────────────────┘ │        │  ┌────┐ Urlaubs- und Weihnachtsgeld          [●══] │    │ Lichtkante
│                                 │        │  ┌────┐ BVG-Abo bei Vollzeit                 [●══] │    │ läuft ↓
│                                 │        │  ┌────┐ Betriebliche Altersvorsorge          [●══] │    │
│                                 │        │●┌────┐ Kita-Zuschuss möglich                [●══] │    │ ← AN
│                                 │        │ │ 🏠 │ Für Eltern: Zuschuss zu den                │    │
│                                 │        │ └────┘ Betreuungskosten möglich.                  │    │
│                                 │        └───────────────────────────────────────────────────┘    │
└─────────────────────────────────┴────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne ───────────────────────┤
│┌ DEIN PAKET   Extra 5 von 5 ┐│
││ [⏱] Jede Minute bez. [●═]✦ ││
││ [☀] Urlaubs- und W… [●═]   ││
││ [🎫] BVG-Abo bei V… [●═]    ││
││ [🌱] Betriebliche … [●═]    ││
││●[🏠] Kita-Zuschuss    [●═]  ││ aktiv
││     Für Eltern: Zuschuss … ││
│└────────────────────────────┘│
└──────────────────────────────┘
```

**Knöpfe:** keine Bedienelemente. **Wortlaut:** „Extra 5 von 5“ · „Kita-Zuschuss möglich“ · „Für Eltern: Zuschuss zu den Betreuungskosten möglich.“ **Bewegung:** wie E08; bei 700 ms Lichtkante von Schalter 1 bis 5 (landen 800); Symbol 🏠: Fenster leuchtet auf (Deckkraft .3 → 1, landen 560). **Randfälle:** rückwärts → Schalter 5 aus, keine Lichtkante. **Barrierefreiheit:** wie E07. **Datei/Signatur:** `--j = 4`; `.pfk-vb__paketkarte::after` (Lichtkante) nur bei `[data-punkt="4"]`.

### Bereich B-E12 · Takt 5 „Deine Bewerbung“: die Paket-Karte verwandelt sich

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Lösung | halbnah, Karte 520 × 340 | Punkt wird **Füllkopf** des Fortschrittsbalkens (Echo der Lohnleiste) | `LEX-TRN-morph_transition` + `LEX-SHP-resize_reflow`: Schalterknöpfe 1–3 gleiten nach links und **werden die Haken-Kreise** | Hof am Füllkopf |

**Wireframe Computer**

```
 Zwischenbild (380 ms)                                Endbild
┌ Bühne 740 × 720 ───────────────────────────────┐ ┌ Bühne 740 × 720 ───────────────────────────────┐
│   ┌──────────────── Karte schrumpft ────────┐  │ │   ┌──────────── Persos-Rahmen 520 × 340 ─────┐ │
│   │ DEIN PAKET → Deine Bewerbung  (Tausch)  │  │ │   │ Deine Bewerbung           ca. 2 Minuten │ │
│   │ ◯ ← ← ← ←  Knopf 1 gleitet nach links   │  │ │   │ ✓  Basis: Name und Kontakt              │ │
│   │ ◯ ← ← ← ←  Knopf 2                      │  │ │   │ ✓  Beruf: Pflegefachkraft               │ │
│   │ ◯ ← ← ← ←  Knopf 3                      │  │ │   │ ✓  Deine Wünsche                        │ │
│   │ ░ Zeile 4 geht ↑   ░ Zeile 5 geht ↑     │  │ │   │ ████████████████████●━━━━━━━━━━━━━━━━━━ │ │
│   └─────────────────────────────────────────┘  │ │   └─────────────────────────────────────────┘ │
└────────────────────────────────────────────────┘ └────────────────────────────────────────────────┘
 Text links: ⑥ DEINE BEWERBUNG · In 2 Minuten erledigt.
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├ Bühne ───────────────────────┤
│┌ Deine Bewerbung  ca. 2 Min.┐│
││✓ Basis: Name und Kontakt   ││
││✓ Beruf: Pflegefachkraft    ││
││✓ Deine Wünsche             ││
││██████████████●━━━━━━━━━━━━ ││
│└────────────────────────────┘│
├──────────────────────────────┤
│⑥ DEINE BEWERBUNG            │
│In 2 Minuten erledigt.        │
└──────────────────────────────┘
```

**Knöpfe:** keine (Karte ohne Knopf, Runde 5). **Wortlaut:** „Deine Bewerbung“ · „ca. 2 Minuten“ · „Basis: Name und Kontakt“ · „Beruf: Pflegefachkraft“ · „Deine Wünsche“; Text „Deine Bewerbung“ · „In 2 Minuten erledigt.“

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Zeilen 4–5 | nach oben aus, Deckkraft → 0, je 40 ms | gehen 280 |
| 0 | Kopf | „Dein Paket · Extra 5 von 5“ → „Deine Bewerbung · ca. 2 Minuten“ per `blur_slide_swap` | 280 / 560 |
| 0 | Karte | Höhe 470 → 340 (`clip-path inset` unten, Inhalt bleibt stehen) | wandeln 760 |
| 120 | Schalterknöpfe 1–3 | gleiten von rechts nach links an die Haken-Stelle, Bahn verblasst | wandeln 760 |
| 500 | Zeilentitel 1–3 | blur_slide_swap: Extra-Titel → „Basis …“, „Beruf …“, „Deine Wünsche“ | 280 / 560 |
| 880 | Knopf-Kreise | füllen Grün, Haken zieht, je 180 ms | akzent 360 |
| 1200 | Punkt-Marke | springt in den Balken (Füllkopf), fährt nach rechts, Füllung Blau→Orange folgt | landen 900 |

**Randfälle:** rückwärts → Karte wird wieder Paket-Karte (umgekehrte Reihenfolge, Schalter alle an). **Barrierefreiheit:** Zeilen `aria-hidden`; Haken grün ≥ 3:1. **Datei/Signatur:** Zeilen tragen beide Titel (`.pfk-vb__zeile-a` Extra, `.pfk-vb__zeile-b` Bewerbung), Tausch per Klasse bei `[data-takt="5"]`; Knopf `.pfk-schalter > span { translate: calc(var(--zur-haken) * -1 * var(--weg)) 0 }`, `--weg` aus Raster gerechnet (Kommentar im CSS).

### Bereich B-E13 · Takt 6 Ausklang: alles fällt zurück in den Punkt

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Atem | weit, leer | Punkt | `resize_reflow` (Karte schrumpft zum Kreis) → `blank_stage_pass` | Hof nur am Punkt |

**Wireframe Computer**

```
 Zwischenbild (400 ms)                                Endbild (Bühne leer, Punkt fällt)
┌ Bühne 740 × 720 · #FFF7EE ─────────────────────┐ ┌ Bühne 740 × 720 · #FFF7EE ─────────────────────┐
│                                                │ │                                                │
│              ┌───────────┐                     │ │                                                │
│              │  ░░░░░░░  │ ← Karte zieht sich   │ │                                                │
│              │  ░░●░░░░  │   um den Punkt       │ │                      ●                         │
│              └───────────┘   zusammen          │ │                      ↓  fällt aus der Bühne    │
│                                                │ │                      ↓  (Übergabe ans Finale)  │
└────────────────────────────────────────────────┘ └────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
 Zwischenbild                    Endbild
┌ Bühne ───────────────────────┐┌ Bühne ───────────────────────┐
│        ┌──────┐              ││                              │
│        │ ░●░  │              ││             ●                │
│        └──────┘              ││             ↓                │
├──────────────────────────────┤├──────────────────────────────┤
│ (Ausklang)                   ││ (Ausklang)                   │
└──────────────────────────────┘└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** keiner.

**Bewegung**

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Karteninhalt | Deckkraft → 0 | gehen 200 |
| 0 | Karte | `clip-path: inset(0 round 20px) → inset(… round 50%)` bis Ø 22 um den Füllkopf | wandeln 760 |
| 760 | Punkt | allein, 200 ms halten | — |
| 960 | Punkt | `translateY → +60svh` (aus der Bühne) | gehen 320 |
| mitlaufend | ganze Bühne | Deckkraft 1 → 0 ab `--t 6.6` (Prüfer: ≤ .05 in Takt 6) | — |

**Randfälle:** Takt 6 übersprungen (schnell) → Bühne aus, Finale-Punkt startet trotzdem oben. **Barrierefreiheit:** nichts zu lesen. **Datei/Signatur:** `.pfk-vb[data-variante="film"][data-takt="6"] .pfk-vb__bkarte { clip-path: inset(calc(50% - 11px) calc(var(--kopf-x) …) round 50%) }` — Werte aus Raster gerechnet, Kommentar im CSS.

### Bereich B-E14 · Finale: der Punkt öffnet das blaue Logo

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| CTA / Endtafel | weit, Creme, Inhalt mittig 760 px | Punkt → warmer Kreis → Logo | `blank_stage_pass` (kurz nur Creme) → Punkt landet → `dot_iris` → `logo_resolve` | warmer Hof `#FFD9B0` hinter dem Logo atmet |

**Wireframe Computer**

```
┌──────────────────────────── Creme #FFF7EE, volle Breite ─────────────────────────────────────────┐
│                                              ●   ← Punkt kommt von oben, landet in der Mitte     │
│                                  ░░░░░░░░░░░░░░░░░░░░░░░░                                        │
│                              ░░░░  ⚕ Persos Personal  ░░░░  ← Logo in Originalfarben (blau),     │
│                                  ░░░░░░░░░░░░░░░░░░░░░░░░      aus Unschärfe, im warmen Kreis    │
│                                   DEIN NÄCHSTER SCHRITT       ← Kicker orange-800                │
│                                    Bewirb dich jetzt.         ← 64 px slate-900                  │
│            Vor der Unterschrift bekommst du deine persönliche Gehaltssimulation.                 │
│                         So weißt du vorher, was du verdienst.                                    │
│                       [  Jetzt als Pflegefachkraft bewerben  → ]   ← pfk-btn--blau               │
│                                ✓ Antwort in 24 Stunden                                           │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░ 120 px Creme → Weiß ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
└──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
┌ 390 ─────────────────────────┐
│⚕ Persos   ☎ [WA][Bewerben]  │
├──────────────────────────────┤
│             ●                │
│      ░░░░░░░░░░░░░░░         │
│    ░░ ⚕ Persos Personal ░░   │ 120 px
│      ░░░░░░░░░░░░░░░         │
│   DEIN NÄCHSTER SCHRITT      │
│    Bewirb dich jetzt.        │ 36 px
│ Vor der Unterschrift be-     │
│ kommst du deine persönliche  │
│ Gehaltssimulation. …         │
│[ Jetzt als Pflegefachkraft ] │ volle Breite
│[ bewerben →                ] │
│   ✓ Antwort in 24 Stunden    │
└──────────────────────────────┘
```

**Knöpfe**

| Knopf | Maß | Ruhe | Hover | Gedrückt | Fokus | Aus |
|---|---|---|---|---|---|---|
| „Jetzt als Pflegefachkraft bewerben →“ | min. 52 px hoch, Rand 28 px, Radius 16; Handy volle Breite bis 360 px | `pfk-btn--blau` (sky-500 → blue-600) | Schatten 16/30 px | `translateY(1px)` | `outline 3px hsl(var(--sky-300)), offset 2px` | gibt es nicht |
| Ziel | `#bewerbung` (unverändert) | | | | | |

**Wortlaut:** wie A-E14.

**Bewegung** (IntersectionObserver am Wrapper `.pfk-vb__logo-buehne`)

| ms | Element | von → nach | Kurve |
|---|---|---|---|
| 0 | Punkt | von oben (`translateY −160 px`) in die Logo-Mitte | landen 680 |
| 680 | Punkt | 160 ms halten | — |
| 840 | Punkt → Kreis | `scale 1 → 24`, Farbe orange → Hof `#FFD9B0` (Deckkraft .55, weicher Rand) | wandeln 760 |
| 1000 | Logo | Unschärfe 10 px → 0, `scale 1.04 → 1`, Deckkraft 0 → 1, Originalfarben | landen 760 |
| 1200 / 1280 / 1360 | Kicker, Titel, Text | aus Maske | landen 680 |
| 1500 | Knopf | `translateY 16 px → 0` | landen 680 |
| 1620 | „Antwort in 24 Stunden“ | Deckkraft 0 → 1 | landen 560 |
| nachlaufend | Hof | atmet (3,6 s) | — |

**Randfälle:** Logo-Quelle 300 px → höchstens 150 px Computer / 120 px Handy; ohne Filter (Originalfarben). Knopfmitte = Fenstermitte ± 2 px. **Barrierefreiheit:** Titel slate-900 auf `#FFF7EE` 16,8:1, Text 7,1:1, Kicker orange-800 auf Creme ≥ 5,7:1; reduziert: alles steht. **Datei/Signatur:** `.pfk-vb[data-variante="film"] .pfk-vb__logo { filter: none }`; `.pfk-vb__finale-punkt`, `.pfk-vb__finale-glut`; Knopfklasse je Variante `class:list={['pfk-btn', variante === 'licht' ? 'pfk-btn--leucht' : 'pfk-btn--blau', 'pfk-vb__finale-knopf']}`.

### Bereich B-E15 · Ausgang: Creme → Weiß, „Deine Aufgaben“

| Rolle | Einstellung | Träger | Übergang rein | Licht |
|---|---|---|---|---|
| Übergang | weit | — | Verlauf Creme → Weiß über 120 px | — |

**Wireframe Computer**

```
│                                ✓ Antwort in 24 Stunden                                           │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░ 120 px Creme #FFF7EE → Weiß ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
├──────────────────────────────────────── Seite WEISS ─────────────────────────────────────────────┤
│   ▌DEINE AUFGABEN                                                                                │
│   Deine Aufgaben als Pflegefachkraft                                                             │
└──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy**

```
│   ✓ Antwort in 24 Stunden    │
│░░ Creme → Weiß (120 px) ░░░░ │
├──────── Seite WEISS ─────────┤
│▌DEINE AUFGABEN               │
│Deine Aufgaben als Pflege-    │
│fachkraft                     │
└──────────────────────────────┘
```

**Knöpfe:** keine. **Wortlaut:** unverändert. **Bewegung:** keine. **Randfälle:** Naht-Prüfung wie A-E15. **Barrierefreiheit:** keine Schrift im Verlauf. **Datei/Signatur:** `.pfk-vb[data-variante="film"]` Hintergrund-Schicht `linear-gradient(transparent, #fff) bottom / 100% 120px no-repeat`.

---

# TEIL IV · BAU, PRÜFUNG, WEG BIS LIVE

## 8. Sonderzustände (gelten für jede Einstellung beider Varianten)

| Zustand | A „Goldene Stunde“ | B „Lohn-Film“ |
|---|---|---|
| Reduzierte Bewegung | Zustände wie im Fahrplan, ohne Übergänge; Sonne steht je Takt an fester Stelle (`--tk`); Zahl springt; keine Sterne-Schleife | Zustände ohne Übergänge; kein Flug, keine Karte → Seite; Kreis steht offen in Takt 3; Schalter springen ohne Gleiten |
| Ohne JavaScript | Creme-Fläche, volle Säule, 60 %, Extras als Liste, Bewerbungskarte nicht gezeigt, Finale mit Nacht-Himmel; nichts klebt | Creme, volle Leiste mit drei Chips, 60 % als Text, Extras als Liste, Finale mit blauem Logo; nichts klebt |
| Rückwärts scrollen | jede Bewegung umgekehrt, gleiche Dauer | dito; Punkt fährt seinen Weg zurück |
| Neuladen / Sprung | Endbild des Takts sofort, ohne Nachspielen | dito; Satzpunkt-Flug entfällt |
| Handy quer ≤ 480 px hoch | Bühne klebt nicht (besteht), Bewegung bleibt | dito |

## 9. Daten und Wiederverwendung

- **Daten:** Alle Texte bleiben in `VERGUETUNG` (`src/data/pflegefachkraft-berlin.ts`). Neu ist nur der Typ `VerguetungDaten`. Keine Zahl, kein Satz, kein Schema ändert sich;
  Vergleichswerte (33,05 / 36,66 / 27,75 / „60 %“) stehen weiter **nicht** in strukturierten Daten. Der Flaggschiff-Prüfer (`gate-seo.mjs` Abschnitt 6) bleibt Pflicht.
- **Andere Seiten:** `<PfkVerguetung daten={…} variante="…" />` mit eigener Daten-Datei und **eigenen belegten Fakten** (Spam-Updates Aug/Sep 2026: keine Tauschwort-Vorlagen).
  Klassen `pfk-vb__*` und `data-pfk-verg` bleiben, damit die Prüfer weiterlaufen.

## 10. Vorschau für dich

1. Zweig `feat/pfk-lohnbuehne-motion` von `feat/flaggschiff-pflegefachkraft` (`acda406`), **ohne Upstream** (`git branch --unset-upstream`).
2. Zwei Adressen auf dem lokalen Vorschau-Server: `/vorschau/lohnbuehne-licht` (A) und `/vorschau/lohnbuehne-film` (B) — jeweils die **ganze echte Seite** mit der Variante,
   `noIndex`, `'/vorschau'` in `SITEMAP_EXCLUDE`, **eigener Commit**, wird vor dem Livegang gelöscht.
3. Je Variante ein **Filmstreifen** (alle 15 Einstellungen, Computer und Handy nebeneinander, ein Bild) unter `docs/screenshots/lohnbuehne-2026-10/{licht,film}/`
   und eine **Bildschirmaufnahme des Durchscrollens** (ca. 25 s, Computer und Handy). Beides sehe ich vorher selbst Bild für Bild an
   ([[technik-test-nie-als-film-zeigen]]); F31 der Engine: zeigen als Film oder Filmstreifen, nie als Bericht.
4. Du scrollst beide selbst und wählst.

## 11. Prüfer und Gegenproben

**Neuer Prüfer** `scripts/pflegefachkraft-pruefung/pruefen-lohnbuehne-waerme.cjs` — läuft in **Chromium, WebKit, Firefox** (Playwright 1.59.1, Firefox und WebKit installiert),
Fenster 1440 × 900, 390 × 664, 375 × 553; je Takt und je Extra (15 Einstellungen); Exit 0 = gemessen grün, 1 = rot, 2 = konnte nicht laufen (nie 0).

| # | Prüfung | Regel | Schwelle |
|---|---|---|---|
| P1 | Naht oben und unten: Pixelzeile über/unter der Abschnittskante gegen Nachbarabschnitt | G1 | Farbabstand < 6 |
| P2 | Kein Kasten: `.pfk-vb__buehne` ohne Hintergrund und Schatten (B: ab `--t ≥ −0,2`) | G1 | `background` transparent, `box-shadow: none` |
| P3 | Wärme: Mittelwert des Bühnen-Ausschnitts | G2 | Rot − Blau ≥ 8 |
| P4 | Lesbarkeit: jede sichtbare Textzeile gegen ihren tatsächlichen Hintergrund (Pixel unter der Zeile) | G5 | ≥ 4,5:1, große Zahl ≥ 3:1 |
| P5 | Bewegung läuft und kommt zur Ruhe | G4/R4 | Bild 200 ms nach Wechsel ≠ vorher; nach 1,5 s Unterschied < 0,5 % |
| P6 | Gleichzeitige Bewegungen | R3 | `getAnimations()` ohne Schleifen ≤ 3 |
| P7 | Kurven | R5 | keine `cubic-bezier` mit y > 1,3 außer `.pfk-schalter`, `.pfk-vb__bhaken` |
| P8 | Wörter je Bühnen-Titel, Leseziele | R7 | ≤ 7 Wörter, ≤ 2 Textblöcke gleichzeitig voll deckend |
| P9 | Höhepunkt | R8 | Takt 3: Zahl einzig voll deckend, alles andere ≤ .35; B: Kreis ≥ 40 % Bühnenhöhe |
| P10 | Keine Textkollision auf der Bühne | F31 | Text-Rechtecke überschneiden sich nicht |
| P11 | Wortlaut ⊆ `VERGUETUNG` | G9 | 0 fremde Wörter |
| P12 | Reduzierte Bewegung | G7 | `getAnimations().length === 0` nach jedem Wechsel |

Bestehende Prüfer bleiben: `aufnehmen-verguetung-takte.cjs` (Takte, Punkte, Zahl, Bühne in Takt 6 ≤ .05, Finale mittig, kein Foto/Zitat), `npm run vorflug` (11 Prüfer).

**Gegenprobe 1 (gemeldeter Defekt, Regel 6):** Prüfer läuft **zuerst auf `acda406`** → muss bei P1, P2, P3 **rot** sein (Weiß gegen Navy, Kasten, Blau > Rot). Bleibt er grün, misst er Falsches.
**Gegenprobe 2 (anderer Mechanismus):** auf der neuen Variante per `addStyleTag` `.pfk-vb__buehne{background:#123;box-shadow:0 0 0 1px #fff}` und `.pfk-vb{--grund:#1a2a44}`
→ P1–P4 rot; ohne Eingriff grün. Zusätzlich `.pfk-vb *{transition-timing-function:cubic-bezier(.3,1.8,.6,1)!important}` → P7 rot.

## 12. Phasen und Tasks

**Phase 1 Grundlage** · **Phase 2 Varianten** (mit Haltepunkt und Kritiker wie in der Engine, Kampagnen-Konzept §3.4) · **Phase 3 Wahl und Livegang** (erst nach deinem Urteil).

| # | Phase | Task | Datei | Checkpoint (erwartete Ausgabe) | Fehlerfall entschieden |
|---|---|---|---|---|---|
| T0 | 1 | Maschine prüfen (`uptime`, CPU, Swap), Zweig anlegen, Upstream lösen, **dieses Konzept ins Repo** | `docs/KONZEPT-2026-10-09-lohnbuehne-motion.md` | Last < 16; `git branch -vv` ohne Upstream; Konzept committet | Last hoch → nur Code schreiben, nicht messen |
| T1 | 1 | Prüfer P1–P12 bauen, Gegenprobe 1 auf `acda406` | `scripts/pflegefachkraft-pruefung/pruefen-lohnbuehne-waerme.cjs` | „ROT: P1 Naht, P2 Kasten, P3 Wärme“ | grün auf Altstand → Prüfer reparieren, nicht weiterbauen |
| T2 | 1 | Treiber `fluss` (`--t`), `--tk` je Takt | `leselinie.ts`, `pflegefachkraft-seite.ts` | `aufnehmen-verguetung-takte` grün; `--t` steigt stetig beim Scrollen | Takt springt falsch → `fluss` aus, Takte haben Vorrang |
| T3 | 1 | Grundlage: Fläche, Naht, Körnung, Tokens, `@property --grund`, Schrift dunkel, Finale aus `.container`, Navy-Regeln raus | `pfk-verguetung.css`, `PfkVerguetung.astro` | P1/P2 grün in beiden Varianten (noch ohne Bewegung) | Firefox < 128 ohne `@property` → harter Farbwechsel, kein Fehler |
| T4 | 2 | **Haltepunkt A:** E03, E06, E12, E14 als Standbilder (Computer + Handy), **Kritiker-Runde 1** (neuer Agent sieht nur Bilder + Auftrag + Vorbilder) | CSS-Block `licht`, Himmel-Markup | 8 Standbilder, Kritiker-Befund, größter Fehler behoben | Kritiker findet „billig“ → Komposition ändern, nicht nachpolieren |
| T5 | 2 | A komplett E01–E15, Prüfer P1–P12 in drei Browsern | dito | Filmstreifen A, alle P grün | WebKit-Bug Neuladen (Takt 6 statt 2, bekannt) → benannt, nicht verschwiegen |
| T6 | 2 | **Haltepunkt B** (E02, E06, E12, E14) + Kritiker-Runde 1 | CSS-Block `film`, Punkt/Leiste/Chips/Kreis/Paketkarte | 8 Standbilder, Befund behoben | Morph E12 ruckelt in WebKit → Knöpfe blenden statt gleiten (Ergebnis gleich) |
| T7 | 2 | B komplett E01–E15, Prüfer in drei Browsern | dito | Filmstreifen B, alle P grün | Satzpunkt-Flug ungenau → Punkt erscheint am Leistenanfang (Rückfall aus E02) |
| T8 | 2 | Vorschau-Seiten (eigener Commit), Filmstreifen + Bildschirmaufnahme je Variante, **Kritiker-Runde 2** (neuer Agent) | `src/pages/vorschau/lohnbuehne-[variante].astro`, `astro.config.mjs` | zwei Adressen laufen; Kritiker ohne Befund „billig/kalt/Fremdkörper“ | — |
| T9 | 3 | **Nach deiner Wahl:** andere Variante vollständig entfernen, Vorschau-Commit zurücknehmen | alle oben | `grep data-variante` nur eine Variante; P1–P12 grün | — |
| T10 | 3 | Ben: Vorher/Nachher (3 Karten: Aufbau, 60 %, Finale) über die Zeigen-Vorlage, Antwort wörtlich ablegen | `docs/zeigen/lohnbuehne-2026-10.json`, `docs/ZEIGEN-2026-10-xx-lohnbuehne.html`, `…-antwort-ben.md` | Bens Ja | Ben Nein zu einem Punkt → nur diesen Punkt ändern, erneut zeigen |
| T11 | 3 | `npm run vorflug` einmal auf dem Auslieferungsstand | — | 11/11 | rot → beheben, nicht pushen |
| T12 | 3 | **Nur auf „hochladen“:** `git push origin feat/pfk-lohnbuehne-motion:main` (Fast-Forward, enthält Bens Paket + Seite + Bühne), 45 s, `gate-seo --live`, Live-Bild; danach du: Sitemap in der Search Console einreichen + URL-Prüfung | — | 200, kein noindex, in `sitemap-0.xml` | kein Fast-Forward → anhalten, `git fetch`, melden; nie `--force` |

Commits atomar: Konzept · Prüfer · Treiber · Grundlage · Variante A · Variante B · Vorschau (eigener) · Aufnahmen. Vor jedem Commit `git diff --cached --name-status`, `git commit -- <pfade>`.
Vorschau-Server: `npx astro preview --port <frei>`, Port aus der Startzeile lesen, danach `npx astro preview stop`. Lange Läufe (Prüfer in drei Browsern) im Hintergrund, vorher ein Satz.

## 13. Offene Owner-Entscheidungen (gebündelt)

1. ~~„hochladen“ für den heutigen Stand~~ — **entschieden 09.10.: warten**, alles geht zusammen live.
2. **Welche Variante** — nach der Vorschau. Vorab-Empfehlung: **B „Lohn-Film“**, weil sie die Engine-Grammatik am konsequentesten umsetzt (ein Signatur-Objekt, nur Verwandlungen,
   Bausteine der Seite) und durchgehend hell bleibt — das löst „kein Teil der Seite“ am gründlichsten. **A** behält deinen Lieblingsmoment wörtlich (weißes Logo in der Nacht).
3. **Ben vor live:** Empfehlung ja (sichtbare Änderung, Stufe 2). In B ist auch der orange Satzpunkt der Überschrift sichtbar neu — kommt mit auf Bens Seite.

## 14. Risiken

| Risiko | Gegenmittel |
|---|---|
| Bewegung je Bild (`--t`) kostet Rechenzeit auf alten Handys | nur Transform/Deckkraft; Farbe wechselt je Takt per Übergang, nicht je Bild; `--t` nur am Abschnitt |
| B ist deutlich aufwendiger (Flug, Kreis, Morph) | Haltepunkt + Kritiker vor dem Vollbau; jeder Effekt hat einen Rückfall mit gleichem Endbild |
| A endet dunkel | Nacht nur im Finale nach 38svh Himmel, unten 220 px zurück ins Weiß; P1 misst die Naht |
| `@property` fehlt (Firefox < 128, Safari < 16.4) | harter Farbwechsel statt Übergang, sonst gleich |
| `grid-template-rows`-Übergang fehlt (alt) | Zeile klappt ohne Übergang |
| Engine-Kurven nur schwach belegt (`expo_out` 1 Video) | Wirkung „hochwertig“ ist Lexikon-Urteil; der Kritiker prüft am Bild |
| Maschine überlastet (Last 97 um 02:12) | vor jeder Messung prüfen; nicht messen bei Last > 16 |

## 15. Verifikation (Ende zu Ende)

1. `node scripts/pflegefachkraft-pruefung/pruefen-lohnbuehne-waerme.cjs` gegen `acda406` → rot (P1–P3); gegen beide Vorschau-Adressen → grün; Gegenprobe 2 → rot.
2. `PFK_URL=http://localhost:<port>/vorschau/lohnbuehne-licht node scripts/pflegefachkraft-pruefung/aufnehmen-verguetung-takte.cjs` → Exit 0; ebenso `-film`.
3. Filmstreifen und Bildschirmaufnahme je Variante selbst ansehen (alle 15 Einstellungen, Computer + Handy, plus reduzierte Bewegung und ohne JS).
4. Kritiker-Runde 2 ohne Befund „kalt / Fremdkörper / billig“.
5. Nach der Wahl: `npm run vorflug` 11/11 auf dem Auslieferungsstand.
6. Nach „hochladen“: `node scripts/gate-seo.mjs --live`, `curl -sI` 200, Live-Bild Computer + Handy.

## 16. Grenzen (Anti-Carryover)

- Keine Textänderung, keine neue Aussage, keine Lohnwerte (33,05 / 36,66 / 27,75) auf der Bühne oder in strukturierten Daten; Wortwechsel nur aus Wörtern des Absatzes.
- Keine neue Schrift, keine neue Bibliothek (kein GSAP, kein Lottie), keine CSS-Scroll-Zeitachse: Treiber bleibt IntersectionObserver + rAF.
- Bewertungen, Formular, `form_submit_success`, Anker unangetastet. `feat/pflegefachkraft-berlin` nicht mergen. Haupt-Checkout `~/dev/persos` nicht anfassen.
- Keine Partikel, kein Federn, kein Stauchen, keine Blitze/Wischer (Engine: „verspielt, kindlich“ / Takt-Montage).

---

## Nachtrag 09.10.2026 nachts · Abweichungen vom freigegebenen Konzept (nach drei Kritiker-Runden und der Browser-Matrix)

Drei unabhängige Kritiker (je ein neuer Agent, sahen nur Standbilder, Auftrag und Vorbilder; Engine §3.4) bewerteten nach Runde 2 und 3: A 6/10, B 5/10. Jede Abweichung unten ist eine Antwort auf einen konkreten Befund und wird dem Owner auf der Entscheidungsseite gezeigt.

| Bereich | Konzept | Jetzt | Anlass |
|---|---|---|---|
| A Signatur-Objekt | Sonne wandert (steigt, hinter die Zahl, geht unter) | **Lichtdom** auf dem Horizont hinter der Säule, wächst mit dem Lohn, sinkt zum Abend | „Ball, Fleck, kein Licht“ (Kritiker 1–3) |
| A Fläche | bis `#FFDDBC` | heller, höchstens `#FFE8D2`; Wärme aus dem Licht | „Apricot-Band von Rand zu Rand“ |
| A Mond, Sterne, Platzhalter | Mond + 3 Lichter (Takt 2), 8 Sterne (Finale), gestrichelter „leerer Platz“ | entfallen | „Clipart“, „Platzhalter“ |
| A Höhepunkt | Säule tritt zurück (.35) | Säule sinkt unter den Horizont, Zahl steht allein | „graue Rest-Säule wirkt schmutzig“ |
| A Finale | Nacht `#161C33` | **Bernstein-Abend** `#8A3A14`, kurzer Morgen ins Weiß | „wieder ein dunkles Navy-Band“ |
| A Kartenstapel | ältere Karten sichtbar mit Text | hintere Karten nur als Kante | „Textsalat“ am Handy |
| A Horizont | nur Bühnenbreite | läuft nach links über die Seite | „Bühne bleibt ein rechter Kasten“ |
| B Start | Karte wird Seite (Anthropic) | entfällt, Bühne ist von Anfang an Fläche | „wirkt wie Kasten/Ladegerüst“ |
| B Höhepunkt | oranger Kreis mit weißer 60 | **weiches Licht ohne Kante und Ring**, Zahl in dunkler Rost-Typografie | „Rabatt-Aufkleber“ |
| B Paket | Schalter springen an | **orange Haken „im Paket“**, in Takt 5 grün „erledigt“ | „Einstellungsdialog, verspricht Bedienung“ |
| B Fläche | fest `#FFF7EE` | wärmer `#FFF2E3`, leichter Wärme-Höhepunkt bis Takt 3 | „fast weiß, keine Dramaturgie“ |
| beide | Bühne zeigt „inklusive steuerfreier Zuschläge“ | nur im Absatz links | Satz stand doppelt im Bild |
| beide | Takt 6 Ausklang 45svh | 26svh | „toter Takt“ |
| beide | Zahl-Höhepunkt mit Anker „bis zu 60 %“ in Takt 4 | Zahl geht in Takt 4 | Platz für Paket, weniger Leseziele |

Messung auf dem Endstand (Chrome 149, WebKit 26.4, Firefox 151 × 1440/390/375 × 15 Einstellungen, `pruefen-lohnbuehne-waerme.cjs`): beide Varianten grün nach den letzten zwei Korrekturen (Kicker Weiß in A, kleines Handy in B), Takt-Prüfer `aufnehmen-verguetung-takte.cjs` grün. Gegenprobe 1 (Altstand) rot bei P1–P3, Gegenprobe 2 (`--defekt`) rot bei P1, P2, P3, P4, P7, P10.
