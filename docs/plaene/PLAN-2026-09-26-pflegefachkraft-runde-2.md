# PLAN Runde 2 — Seite Pflegefachkraft Berlin: Mobil-Hierarchie, Querwischen, Prozess-Sektion, Conversion-Funnel

Stand 26.09.2026 · Worktree `~/dev/persos-pflegefachkraft`, Branch `feat/pflegefachkraft-berlin` (5 Commits, **kein Push, kein Deploy** — bleibt so).
Runde 1 (Konzept + Bau) ist committet; das Konzept liegt in `docs/KONZEPT-2026-09-26-pflegefachkraft-berlin.md` und wird am Ende um „Runde 2" ergänzt.

## Context — was der Owner beanstandet und was die Messung sagt

| # | Beanstandung | Befund (gemessen) | Ursache |
|---|---|---|---|
| 1 | „Ich kann Sachen von links nach rechts schieben" | WebKit/iPhone 13: Seite selbst scrollX = 0. **Seitlich wischbar ist die Bewertungs-Sektion**: `GoogleReviews.astro` ist mobil ein Scroll-Snap-Karussell, Karten reichen bis 947 px. Im Mockup: gestapelte Karten. | geteilte Komponente unverändert eingebaut |
| 2 | „Hierarchie komplett missachtet — wann Foto, wann Titel" | Mobil 390×664 (Safari-Leisten): erster Bildschirm = Brotkrumen + Eyebrow + H1 + 7 Zeilen Lead; **das Foto beginnt erst bei ~780 px**, CTA knapp am Rand. Alle Persos-Heros (/, /pflegekraefte, GKP-Job) machen es umgekehrt: **Foto vollflächig oben, Titel auf dem Foto, CTA im ersten Bildschirm.** Außerdem uneinheitlich: Voraussetzungen zeigt Foto VOR dem Titel, Vergütung/Bewerbung Foto NACH dem Inhalt. | Skill `mockup-hero` nicht geladen (Regel 1: „Der Text gehört der SEITE, nicht dem Mockup"); Hero-Stil nicht gegen `FachkraefteHero.tsx` gemessen |
| 3 | § 4 PflBG-Satz — warum steht das da? | `AUFGABEN.fussnote`, gerendert in `PfkAufgaben.astro` | SEO-Gedanke, für Bewerber wertlos |
| 4 | „So einfach geht's" ist kahl | `PfkSchritte.astro`: Nummernkreis + Textkarte, keine Icons, keine Bildsprache | zu dünn gebaut |
| 5 | Was leitet weg? Alles auf Conversion | Link-Inventur (siehe unten): **der orange Header-Knopf „Jetzt bewerben" führt auf `/pflegekraefte#bewerbung` — weg von der Seite**; 7 Nav-Links, Brotkrumen, 2 Google-Links in den Bewertungen, Maps-Link, 16 Footer-Links | voller Seitenrahmen auf einer Funnel-Seite |

## Die Hierarchie-Regel (ab jetzt für jede Sektion dieser Seite, mobil)

1. **Hero: das Foto trägt den Titel.** Foto vollflächig oben, Eyebrow + H1 + Kurz-Lead + CTA liegen unten AUF dem Foto (Verlauf dunkel nach unten), CTA immer im ersten Bildschirm — auch bei 375×553.
2. **Alle anderen Bild-Text-Sektionen: Titel → Inhalt → Foto.** Eyebrow und H2 zuerst, dann Text/Liste/Formular, das Foto schließt ab. Kein Foto über einer Überschrift.
3. **Banner (Berlin, Schluss): Foto als Fläche, Text darauf** — wie der Hero, nicht Foto-Streifen oben + Text darunter.
4. Karten mit Bild (Einsatzbereiche) bleiben Bild-oben-Karten (Kartenmuster, keine Sektion).

## Umsetzung

### A · Hero nach Regel 1 des Skills (`src/components/pflegefachkraft/PfkHero.astro`, `pflegefachkraft.css`)
- **Textstil von `FachkraefteHero.tsx:105-126` übernehmen, gemessen per `getComputedStyle` gegen /pflegekraefte**: H1 `font-extrabold`, 28 / 48 / 56 px, `leading-[1.1]`, `tracking-[-0.03em]`; Lead `font-heading font-medium` 15 / 18 px; CTA `GradientButton variant="accent"`-Optik `min-h-[52px]`, mobil volle Breite; Mikrozeile 13 px kursiv. Eyebrow = `SectionLabel`-Markup (schon so).
- **Kurz-Lead statt 49-Wörter-Absatz** (Seitenstil = eine Zeile): „Wunschdienstplan, bis zu 60 % über Tariflohn* und jede Minute wird bezahlt."
- Der AEO-Absatz („Du bist Pflegefachfrau, Pflegefachmann …") wandert als Unterzeile in S4 „Alles, was vor deinem Start wichtig ist." — bleibt damit in den ersten ~120 Wörtern des Dokuments. Ersetzt dort „Transparent. Persönlich. Auf den Punkt."
- CTA-Text: „Jetzt in 2 Minuten bewerben →" (Seitenmuster „Jetzt in 30 Sekunden bewerben"), darunter „Unverbindlich. Ohne Lebenslauf. Ohne Anschreiben."
- **Mobil (< 1024 px)**: Sektion vollflächig ohne Rundkasten, `min-height: min(calc(100svh - 64px), 700px)`; Bild `pfk-hero-hoch` als Fläche, `object-position: 60% 20%`; Verlauf `linear-gradient(to top, slate-900/.92 0%, /.7 38%, transparent 68%)`; Textblock unten (Eyebrow weiß, H1 weiß mit Himmelblau-Verlauf in Zeile 3 wie Seitenstil, Lead weiß/80, CTA, Mikrozeile). Chip „Mehr Zeit …" mobil weg. Unter dem Hero auf Weiß: Bewertungszeile „★ 4,9 · 47 Google-Bewertungen", Häkchen 2×2, Handschrift „Pflege bewegt. Wir auch.".
- **Desktop** bleibt Mockup-Komposition (heller Kasten, Foto rechts, Badge, Chip, Handschrift) — nur Textwerte wie oben.
- Brotkrumen **sichtbar entfernt** (Wegleiter), `BreadcrumbList`-Schema bleibt.

### B · Querwischen beheben (`src/components/shared/GoogleReviews.astro`)
- Neuer Prop `variante?: 'standard' | 'landing'` (Standard unverändert für alle anderen Seiten).
- `landing`: mobil **gestapelte Karten** statt Karussell; **3 sichtbar**, die übrigen im DOM hinter „Alle {n} Bewertungen anzeigen" (`<details>`, kein JS). So bleibt die Transparenzzusage „wir zeigen jede Bewertung mit Text" wahr (§ 5b Abs. 3 UWG) — nichts wird ausgewählt, nur eingeklappt, Reihenfolge wie geliefert.
- `landing`: **ohne** „Bewertung schreiben" und ohne „Alle Bewertungen bei Google ansehen" (beide führen weg; Pflicht ist die Transparenzangabe, nicht der Link). Transparenztext bleibt wörtlich.
- Zusätzlich Sicherheitsnetz: `.pfk-seite { overflow-x: clip; }`.

### C · Wortlaut/Abschnitt entfernen
- `AUFGABEN.fussnote` und `<p class="pfk-fussnote">` in `PfkAufgaben.astro` löschen.

### D · „So einfach geht's" als Banger (`PfkSchritte.astro` neu, `PfkProzessIcon.astro` neu, CSS, `pflegefachkraft-seite.ts`)
**Aufbau je Schritt:** großes Custom-Icon (72 px, Duoton: Linie `sky-500` + Fläche `sky-50`/Akzent orange, viewBox 64, Stil der TrustIcons) in einer Kachel mit Verlaufsring · Zeit-Badge · Nummer · Titel · Text.

| # | Icon (eigenes SVG) | Mikro-Animation beim Aktivwerden | Badge | Titel | Text |
|---|---|---|---|---|---|
| 1 | Handy mit Formular, drei Zeilen + Häkchen | Zeilen füllen sich nacheinander, Häkchen zeichnet sich | „2 Minuten" | Bewerbung | In 2 Minuten online, ohne Anschreiben und ohne Lebenslauf. |
| 2 | Headset mit Sprechblase | Sprechblase ploppt, drei Punkte tippen | „in 24 Stunden" | Persönliches Gespräch | Wir rufen dich an und klären deine Wünsche: Dienste, Bezirk, Stunden. |
| 3 | Kartennadel über Gebäude, Häkchen-Siegel | Nadel fällt, Siegel erscheint | „gemeinsam" | Passender Einsatz | Du bekommst Einsätze, die zu deinem Wunschdienstplan passen. Du entscheidest. |
| 4 | Kalender mit markiertem Tag + Stern | Tag färbt sich orange, Stern funkelt einmal | „oft in 48 Stunden" | Dein Start | Viele starten innerhalb von 48 Stunden nach dem Gespräch. |

(Zeitangaben belegt: adsFaqs `pflege-jobs-berlin.astro:27`; „2 Minuten" wird vor dem Bau einmal gestoppt, sonst „in wenigen Minuten".)
- **Desktop**: 4 Spalten, darüber eine Verlaufslinie (sky → orange), die sich von links füllt; erreicht sie einen Schritt, wird er aktiv (Icon-Animation, Ring leuchtet). Nacheinander, 450 ms Abstand, ausgelöst per IntersectionObserver.
- **Mobil**: senkrechte Zeitleiste links; die Linie füllt sich **mit dem Scrollen** (Leselinie: IO schaltet einen passiven, rAF-gedrosselten Scroll-Listener, `--fortschritt` 0–1), jeder Schritt wird aktiv, wenn er die Leselinie (60 % Höhe) kreuzt. Vorher `~/.claude/skills/stacking-scroll/references/LESELINIE.md` lesen und dessen Treiber verwenden.
- Abschluss-CTA unter den Schritten: orange „Schritt 1 starten: jetzt bewerben →" → `#bewerbung`.
- `prefers-reduced-motion` und ohne JS: alle Schritte aktiv, Linie voll. Keine `animation-timeline` (Safari/Firefox).

### E · Conversion-Funnel: nichts führt weg
| Stelle | heute | neu |
|---|---|---|
| Header (7 Nav-Links, Burger, CTA → `/pflegekraefte#bewerbung`) | voller Seitenrahmen | **Landing-Kopf** `PfkKopf.astro`: Logo (ohne Link), Telefon, WhatsApp-Symbol, orange „Jetzt bewerben" → `#bewerbung`; sticky, weiß. Mechanik: Pfad in `OHNE_SEITENRAHMEN` (`BaseLayout.astro:94`), wie die Danke-Seite. |
| Footer (16 Links) | voller Footer | **Landing-Fuß** `PfkFuss.astro`: Logo, „Menschen machen Pflege.", Impressum · Datenschutz · Bildnachweis (Pflicht), Muster `DankePage.tsx:579-605`. |
| Schwebender Knopf (Modal + „24/7 erreichbar") | überdeckt Inhalt, zweiter Formularweg | auf dieser Seite aus (`OHNE_FLOATING_CTA`); der sticky Landing-Kopf trägt den CTA. |
| Brotkrumen | 2 Links weg | sichtbar entfernt (Schema bleibt) |
| Bewertungen: „Bewertung schreiben", „Alle bei Google" | weg zu Google | entfällt (B) |
| Kontakt: Adresse → Google Maps | weg | reiner Text |
| Kontakt: Telefon, WhatsApp, E-Mail | Kontakt-Conversion | bleibt |
| Hero „Vergütung ansehen", Startkarten, Bento-Links | Anker auf der Seite | bleibt |
| **zusätzliche CTAs** | 3 orange CTAs (Hero, Berlin, Schluss) | + nach dem Bento („Jetzt bewerben →" unter der Rahmenfläche), + unter „So einfach geht's"; Berlin-Knopf wird orange statt weiß |
- Nachteil, bewusst in Kauf genommen: keine Navigation = weniger interne Links von dieser Seite. Eingehende Links (GKP-Jobseite, /pflegekraefte, Blog) bleiben; für Suchmaschinen zählt die Seite selbst.

### F · Übrige Sektionen nach der Hierarchie-Regel (mobil)
- `PfkVoraussetzungen.astro`: Reihenfolge Titel → Checkliste → Foto (heute Foto zuerst); Handschrift auf dem Foto unten links.
- `PfkBerlin.astro`, `PfkSchluss.astro`: mobil Foto als Fläche mit Verlauf, Text darauf (kein 16:9-Streifen oben).
- Vergütung, Bewerbung: bleiben (Titel → Inhalt → Foto).

## Dateien
`PfkHero.astro` · `PfkSchritte.astro` · neu `PfkProzessIcon.astro`, `PfkKopf.astro`, `PfkFuss.astro` · `PfkAufgaben.astro` · `PfkVoraussetzungen.astro` · `PfkBerlin.astro` · `PfkSchluss.astro` · `PfkKontakt.astro` · `PfkBento.astro` (CTA) · `pflegefachkraft.css` · `pflegefachkraft-seite.ts` · `src/data/pflegefachkraft-berlin.ts` (Wortlaut) · `src/pages/pflegekraefte/pflegefachkraft/berlin.astro` (Kopf/Fuß) · `src/components/shared/GoogleReviews.astro` (Prop, Standard unverändert) · `src/layouts/BaseLayout.astro` (zwei Pfadlisten) · Konzept-Doc ergänzen.

## Verifikation
- Skill `mockup-hero` laden, Regel 1: Tabelle `getComputedStyle` H1/Lead/CTA neue Seite vs. /pflegekraefte → identisch.
- Build, dann Vorschau-Server (Port aus der Ausgabe lesen); Dev-Modus des Projekts ist unabhängig davon kaputt (8× `import { ReactNode }`), nicht Teil dieser Runde.
- **WebKit** (iPhone 13) + Chrome, Viewports **390×664, 375×553, 430×740, 360×640** und 1440×900 / 1280×720: kein Element rechts > Fensterbreite außerhalb geclippter Behälter; `scrollTo(300,0)` → scrollX 0; Bewertungen gestapelt.
- Erster Bildschirm bei 375×553: Foto + H1 + CTA vollständig sichtbar (Messung Unterkante CTA < 553).
- Link-Inventur erneut: außer tel/WhatsApp/mailto/Rechtslinks **kein Link verlässt die Seite**; alle Anker haben Ziele.
- Schritte-Animation in 50-ms-Abständen aufnehmen (Desktop Ablauf, Mobil Scroll), reduced-motion-Endzustand prüfen.
- Screenshots je Sektion Desktop + Handy nach `docs/screenshots/`, neben den Mockup gelegt, angesehen.
- `npm run vorflug` nur bei freiem Swap (heute 18,2/19,5 GB → vorher prüfen, sonst ausdrücklich „nicht gelaufen").
- Atomare Commits mit `git commit -- <pfade>`, **kein Push**. Vorschau-Server bleibt für den Owner laufen, Link wird genannt.
