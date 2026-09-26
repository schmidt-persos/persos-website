# KONZEPT — „Pflegefachmann & Pflegefachfrau: Jobs in Berlin" (Persos)

Stand 26.09.2026 · Vorlage: Owner-Mockup `~/Downloads/9BE45775-5302-4554-9835-8EB404D9B7CF.PNG` (826×1904; zwei Spalten = EINE Seite, gelesen links oben → links unten → rechts oben → rechts unten) · Basis-Branch `feat/trust-sektionen` (Bento V2) · **Nichts geht live, kein Push.**
Entschieden vom Owner: **neue KI-Fotos erzeugen** · Vergütung als **„bis zu 60 % über Tariflohn*"**.

---

## 0. Worum es geht und warum diese Seite gewinnen kann

**Die Suchlücke.** Seit dem Pflegeberufegesetz (2020) heißt der Abschluss „Pflegefachfrau / Pflegefachmann". Persos hat **keine einzige indexierbare Seite** auf diese Berufsbezeichnung + Berlin. „Pflegefachmann/-frau" im Menü zeigt heute auf die GKP-Jobseite (`jobsData.ts:62-63`). Wer nach dem neuen Titel sucht, landet bei Portalen (Indeed, Stepstone, medwing), nie bei einem Anbieter.

**Was der Wettbewerb nicht hat** (SEO_WAR_ROOM.md §1, Dossier): Die Zeitarbeits-Konkurrenz in Berlin (vitago, tricuraflex, maskemed, anbosa) hat keine FAQPage, kein JobPosting, keine Erklärung des Gehaltsaufbaus, keine Bezirksbezüge und keine Aussage zum Pflegeberufegesetz. Persos ist in 0 von 5 KI-/Listicle-SERPs vertreten.

**Die fünf Hebel zur Marktführerschaft:**
1. **Die Berufsbezeichnung besetzen**: H1, Title, URL und JobPosting auf „Pflegefachmann & Pflegefachfrau … Berlin", dazu alle Altbezeichnungen (GKP, examinierte Pflegekraft, Krankenpfleger/in) als Synonyme im Text und in der FAQ „Was ist der Unterschied …?".
2. **Google for Jobs**: Die Seite beschreibt genau eine Stelle mit Bewerbungsformular auf der Seite. Deshalb bekommt sie ein eigenes JobPosting mit `directApply: true`. Das ist Maßnahme M1 mit dem höchsten Score im War Room.
3. **Fachtiefe, die sonst keiner zeigt (E-E-A-T)**: vorbehaltene Tätigkeiten nach § 4 PflBG, Steuerfreiheit der Zuschläge nach § 3b EStG, TV GVP, Anerkennung beim LAGeSo. Alles belegt, nichts erfunden.
4. **Antwort in den ersten 100 Wörtern (AEO)** plus zehn faktische FAQs. Daraus werden Snippets, PAA-Treffer und Zitate in KI-Übersichten.
5. **Conversion ohne Umweg**: Das Formular steht auf der Seite (Form C). Dazu die Leiste mit den Häkchen „Ohne Anschreiben / Ohne Lebenslauf / Antwort in 24 h" und eine Bewerbungsleiste, die mobil am unteren Rand mitläuft.

**Qualitäts-Gate der Projekt-Docs (mindestens 5 von 8 Bausteinen):** eigener Intro-Text ✓ · lokale FAQ ✓ · echtes Testimonial (Google) ✓ · ÖPNV (BVG-Abo) ✓ · JobPosting + Hub-Links ✓ · Gehaltsband ✗ (keine €-Zahl, Owner-Entscheid) · namentliche Kliniken ✗ (keine belegten Partner) · Live-Stellenzahl ✗ → **5/8, bestanden.**

---

## 1. Befund, der das Konzept trägt (gemessen)

| Mockup-Platzhalter | Wahrheit (Quelle) | Im Konzept |
|---|---|---|
| 030 555 788 0 | +49 30 208 475 040 (Footer, KontaktPage.tsx:520) | echt |
| pflege@persos.de | bewerbung@persos-personal.de (KontaktPage) | echt |
| Friedrichstraße 125, 10117 | Joachimsthaler Str. 17, 10719 Berlin | echt |
| ab 26,00 €/Stunde | keine Zahl belegt; PERSOS_STANDARD.md:326-330 | „bis zu 60 % über Tariflohn*" |
| „Über 2.000 Pflegekräfte" + Avatare | nicht belegt, im Code widersprüchlich (150/150+/500+) | „4,9 ★ · 47 Google-Bewertungen" (reviewStats.ts) |
| Logos Charité, Vivantes, DRK, Helios, Sana, vitos | kein Partner belegt, bildherkunft.ts:171-175 „nicht eingebunden" | Leiste mit Einrichtungsarten |
| Zitate Sarah K., Lisa M., Markus S., Anna K. | erfunden | echte Google-Bewertungen (reviews.json) |
| „fair", „Wertschätzung", Gedankenstriche | verboten, PERSOS_STANDARD.md:315-321 | ersetzt (siehe Wortlaut) |
| Formularfeld „Nachricht (optional)" | Form C kennt kein freies `message`, dafür Pflichtfeld **Arbeitsmodell** | Arbeitsmodell als Pill-Auswahl |
| Mockup-Navigation | sitewide `Header.tsx` / `headerData.ts` | Header bleibt |

**Nebenbei gefundene Defekte der bestehenden Seite** (dieses Konzept übernimmt sie nicht, Korrektur der Altstellen ist eine Owner-Entscheidung):
- D1 `DreiWahrheiten.tsx:29` begründet die steuerfreien Zuschläge mit **§ 3 Nr. 31 EStG**. Das ist die Vorschrift für Berufskleidung. Richtig ist **§ 3b EStG**.
- D2 `FuerFachkraeftePage.tsx:430ff` verspricht „Volle Lohnfortzahlung ab Tag 1". Nach **§ 3 Abs. 3 EFZG** besteht der Anspruch erst nach vier Wochen Beschäftigung.
- D3 `KarriereBewerbung.tsx:281` nennt „Persos Personal GmbH", im Impressum steht „Persos Personal Services GmbH".
- D4 Widersprüche: Urlaubstage (28/30/32/35), „unbefristet ab Tag 1" gegen „möglich", Partnerzahl 100+ gegen 200+.
- D5 `jobsData.ts` GKP-Text enthält „exzellent" und „auf höchstem Niveau" (verbotene Wörter). `BerlinFAQ.tsx` nennt ein Monatsgehalt von 5.200 € (verboten).

---

## 2. SEO-Architektur

**URL:** `/pflegekraefte/pflegefachkraft/berlin` (Hub-Spoke-Architektur aus SEO_SEMANTIK_INTERN.md §2; kein Ads-Slug). Bis ein Hub `/pflegekraefte/pflegefachkraft` existiert, leitet dieser Pfad per 308 auf die Seite um (`vercel.json`).
**Index:** `index, follow` erst nach Freigabe. Bis dahin `noIndex` + Eintrag in `SITEMAP_EXCLUDE` (astro.config.mjs).

**Title (52 Zeichen, ≤ 60 per `seo.ts TITLE_MAX`):**
`Pflegefachmann & Pflegefachfrau Jobs Berlin | PERSOS`

**Meta-Description (149 Zeichen, ≤ 155):**
`Pflegefachfrau oder Pflegefachmann in Berlin: außertariflich bezahlt, Wunschdienstplan, jede Minute zählt. Bewirb dich in 2 Minuten ohne Anschreiben.`

**Überschriften-Gerüst (genau eine H1):**
```
H1 Pflegefachmann & Pflegefachfrau: Jobs in Berlin.
 H2 Alles, was vor deinem Start wichtig ist.
 H2 Mehr als nur ein Job. Ein Arbeitsumfeld, das zu dir passt.
   H3 Flexible Dienstplanung · Außertarifliche Vergütung · Vielfältige Einsatzbereiche · Persönliche Betreuung · Jede Minute zählt.
 H2 Außertarifliche Vergütung: transparent und planbar.
 H2 Dein Beruf. Deine Verantwortung. Unsere Unterstützung.
 H2 Vielfältige Einsatzbereiche in Berlin und Umgebung.
 H2 Arbeiten, wo Berlin lebt.
 H2 Das sagen Pflegekräfte über Persos.
 H2 So einfach geht's.
 H2 Das bringst du mit.
 H2 Häufige Fragen zum Job als Pflegefachkraft in Berlin.
 H2 Dein nächster Schritt wartet. Bewirb dich in 2 Minuten.
 H2 Noch Fragen? Wir sind für dich da.
 H2 Gemeinsam für eine starke Pflege. Werde Teil von Persos.
```

**Keyword-Landkarte** (Volumina sind im Repo nicht belegt, War Room: `[DATEN NOETIG]`; die Priorisierung folgt der Intent-Bewertung des War Room):

| Rolle | Begriffe | Ort auf der Seite |
|---|---|---|
| Haupt | pflegefachmann jobs berlin · pflegefachfrau jobs berlin | Title, H1, URL, Lead, JobPosting.title |
| Synonyme | pflegefachkraft berlin · examinierte pflegekraft berlin · gesundheits- und krankenpfleger berlin · krankenpfleger jobs berlin | Lead, H2 FAQ, Voraussetzungen, FAQ 2 |
| Anbieter | pflegefachkraft zeitarbeit berlin · pflege zeitarbeit berlin | FAQ 3, FAQ 5, Vergütungstext |
| Gehalt (informational) | pflegefachkraft gehalt berlin · zuschläge nacht sonntag steuerfrei | Vergütung + FAQ 1/3 |
| Entitäten | Pflegeberufegesetz · § 4 PflBG · TV GVP · § 3b EStG · LAGeSo · Berufserlaubnis · Wunschdienstplan · BVG-Abo · 12 Bezirksnamen | über die Sektionen verteilt |

**Strukturierte Daten** (in `src/data/pflegefachkraft-berlin.ts` erzeugt, als JSON-LD im Head):
- `JobPosting`: title „Pflegefachkraft (m/w/d), Pflegefachfrau / Pflegefachmann", description = Lead + Aufgaben + Voraussetzungen als HTML, `datePosted` = festes Veröffentlichungsdatum aus der Datendatei (nie Build-Zeit), `employmentType` [FULL_TIME, PART_TIME], `hiringOrganization` Persos Personal Services GmbH + sameAs + Logo, `jobLocation` Joachimsthaler Str. 17, 10719 Berlin, DE, `directApply: true`, **kein** `baseSalary` (keine belegte Zahl), kein `validThrough`. Muster wie `src/pages/jobs/[slug].astro`.
- `FAQPage` aus demselben FAQ-Array, das auch sichtbar rendert (eine Quelle). Hinweis: Google zeigt FAQ-Rich-Results seit 2023 kaum noch an. Das Markup lohnt sich trotzdem für KI-Antworten und als klare Struktur.
- `BreadcrumbList`: Start › Pflegekräfte › Pflegefachkraft in Berlin.
- Organization kommt global aus `BaseLayout.astro:104`. **Kein** AggregateRating auf dieser Seite, weil Google eigene Bewertungen nicht als Rich Result zeigt.

**Kannibalisierung, Plan in zwei Stufen:**
- Stufe 1 (mit diesem Bau): Die neue Seite verlinkt als Hub auf `/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp` („Stellendetails GKP") und umgekehrt. Die noindex-Ads-Seiten bleiben unberührt.
- Stufe 2 (nach Freigabe und 2 Wochen Indexierung, eigene Freigabe): Die GKP-Jobseite bekommt ein Canonical auf die neue Seite. Der Menüpunkt „Pflegefachmann/-frau" (`headerJobs.ts`) wird umgehängt. Die zwei GKP-Gehaltsartikel werden zusammengeführt.

**Interne Links, die auf die Seite zeigen:** `/pflegekraefte` (Berufsgruppen-Block), GKP-Jobseite, Blog `gehalt-gesundheits-krankenpfleger-berlin` und `gkp-gehalt-berlin-2025` (Ankertext „Jobs als Pflegefachkraft in Berlin"), Footer-Spalte „Für Pflegekräfte".
**Links von der Seite weg:** nur gemessene Ziele: `/pflegekraefte`, GKP-Jobseite, `/bildnachweis`, `/datenschutz`, `/kontakt`.

**Core Web Vitals:**
- Der Hero ist ein **statisches `.astro`**, das LCP-Bild steht im HTML (`fetchpriority="high"`, `<picture>` mit Hoch- und Querformat).
- Islands nur für das Formular (`client:visible`).
- Die FAQ läuft über `<details>` ohne JS. Die Schalter im Dienstplan-Widget laufen über CSS plus 20 Zeilen Vanilla-JS mit IntersectionObserver.
- Kein Karussell, kein Marquee. CLS 0 durch feste `aspect-ratio`.

---

## 3. Seitenablauf und Conversion

```
 Hero ─┬─ CTA „Jetzt bewerben" ─────────────────────────────┐
       └─ CTA „Vergütung ansehen" → #verguetung            │
 Leiste Einrichtungsarten                                   │
 Startkarten (4) ── Anker → #verguetung #dienstplan         │
                           #einsatzbereiche #kontakt        │
 Bento (5 Kacheln)                                          │
 Vergütung  ← Sternchen öffnet PayDisclaimer-Modal          │
 Aufgaben (§ 4 PflBG)                                       │
 Einsatzbereiche (4 Fotokarten)                             │
 Berlin-Banner ── CTA „Wunschbezirk angeben" ───────────────┤
 Google-Bewertungen                                          │
 4 Schritte                                                  │
 Voraussetzungen                                             │
 FAQ (10)                                                    │
 #bewerbung  Formular (Form C) ◄────────────────────────────┘
      └─ Erfolg → /bewerbung_gesendet (Conversion feuert dort, unverändert)
 Kontakt (3 Karten) · Schlussbanner → #bewerbung · Footer
 Mobil: Bewerbungsleiste unten, sichtbar ab Ende Hero, verschwindet an #bewerbung
```

---

## 4. Designsprache (Persos-CI, am Bento V2 ausgerichtet)

- **Flächenrhythmus:** weiß → weiß → `sky-50`-Rahmenfläche (Bento, gerundet 28 px, wie im Mockup) → weiß → weiß → weiß → Navy-Banner → weiß → weiß → `sky-50`-Karte (Voraussetzungen) → weiß → `sky-50`-Rahmen (Formular) → weiß → Navy-Schlussbanner → Footer.
- **Kacheln:** `persos-gradient-border` + `persos-gradient-border-inner` (global.css:381-411), Radius 20/18 px, `--shadow-skill-rest/hover`, Lift von −2 px nur bei Maus.
- **Navy-Kacheln:** Verlauf `hsl(213 72% 39%)` → `hsl(217 45% 16%)`, weiße Schrift, Handschrift in `orange-400`.
- **Typo:** Plus Jakarta Sans 700/800 für Überschriften (H1 56/40 px, H2 40/28 px, `tracking-[-0.02em]`). DM Sans 400/500 für Text (17/15 px). Caveat 600 für die Handschrift (`Handwriting.tsx`).
- **Eyebrow:** `SectionLabel.tsx` (3-px-Verlaufsbalken + Versalien 13 px). Das Mockup zeigt Pills. Die Seite nutzt bewusst das bestehende Label, damit sie zur übrigen Seite passt.
- **Buttons:** `GradientButton` `accent` (orange, `h-[52px] rounded-xl`) als Hauptaktion. `outline` bzw. weiß mit Blau-Rahmen als Nebenaktion. Pfeil-Glyph rechts.
- **Icons:** `TrustIcons.tsx`-Stil (viewBox 40, Strich 1,8, `currentColor`) in Icon-Kachel `w-11 h-11 rounded-2xl bg-sky-50 text-primary`. Neue Motive: `coins`, `calendar-week`, `map-pin`, `people`, `headset`, `clock-check`, `clipboard-pulse`, `route-plan`, `doc-check`, `quality-seal`, `hospital`, `care-home`, `home-visit`, `ecg`, `phone`, `mail`, `lock`.
- **Bewegung:** `AnimatedSection` (Fade-up, 80-ms-Staffel). Die Schalter im Dienstplan kippen nacheinander. Die Verbindungslinie der Schritte zeichnet sich. Alles über IntersectionObserver + rAF. `prefers-reduced-motion` → Endzustand ohne Animation.
- **Theme:** Die Persos-Seite hat heute nur ein helles Theme. Geprüft wird hell. Dunkel wird als „nicht vorhanden" benannt und nicht erfunden (im Bau verifizieren).

---

## 5. Sektionen: Zweck · Wortlaut · Wireframe · Bausteine

> Der Wortlaut ist final formuliert. Alles in „…" erscheint so auf der Seite. `*` = PayAsterisk (öffnet das bestehende Modal „Hinweis zur Gesamtvergütung", PayDisclaimerProvider.tsx:20-21).

### S1 Header · unverändert `Header.tsx`

### S2 Hero · `PfkHero.astro` (neu, statisch)
Zweck: Keyword, Versprechen, Aktion und Vertrauen im ersten Bildschirm.
- Brotkrumen (klein, `slate-500`, 13 px): „Start › Pflegekräfte › Pflegefachkraft in Berlin"
- Eyebrow: „Für examinierte Pflegekräfte in Berlin"
- H1: „Pflegefachmann & Pflegefachfrau: Jobs in Berlin."
- Lead (AEO, 49 Wörter): „Du bist Pflegefachfrau, Pflegefachmann oder examinierte/r Gesundheits- und Krankenpfleger/in? Bei Persos arbeitest du in Berliner Krankenhäusern, Pflegeheimen und ambulanten Diensten. Mit Wunschdienstplan, bis zu 60 % über Tariflohn* inklusive steuerfreier Zuschläge, und jede Minute wird bezahlt."
- Button 1 (orange): „Jetzt bewerben →" → `#bewerbung` · Button 2 (outline): „Vergütung ansehen" → `#verguetung`
- Häkchen-Zeile: „Ohne Anschreiben" · „Ohne Lebenslauf" · „In 2 Minuten" · „Antwort in 24 Stunden"
- Handschrift (links unten): „Pflege bewegt. / Wir auch." + daneben 13 px: „Gemeinsam für eine starke Pflege in Berlin."
- Foto-Chip oben rechts (weiß, 90 % Deckkraft): Icon Uhr + „Mehr Zeit für das, was zählt."
- Bewertungs-Badge unten rechts: 5 Sterne orange + „4,9 von 5" / „47 Google-Bewertungen" (Werte aus `reviewStats.ts`, nie getippt)
- KI-Hinweis unten links auf dem Foto (via `ResponsiveImg`).
```
DESKTOP 1440                                   MOBIL 390
┌───────────────────────────────────────────┐  ┌──────────────────────┐
│ Start › Pflegekräfte › Pflegefachkraft    │  │ Brotkrumen           │
│ ▬ FÜR EXAMINIERTE PFLEGEKRÄFTE   ┌───────┐│  │ ▬ EYEBROW            │
│ Pflegefachmann &                 │ ⏱Chip ││  │ Pflegefachmann &     │
│ Pflegefachfrau:                  │       ││  │ Pflegefachfrau:      │
│ Jobs in Berlin.        [FOTO A1  │       ││  │ Jobs in Berlin.      │
│ Lead 2–3 Zeilen         16:10,   │       ││  │ Lead                 │
│ [Jetzt bewerben →][Vergütung]    │ ★4,9  ││  │ [Jetzt bewerben →]   │
│ ✓Ohne Anschr ✓Ohne LL ✓2 Min ✓24h│ 47 G. ││  │ [Vergütung ansehen]  │
│ Pflege bewegt.   Gemeinsam für…  └───────┘│  │ ✓✓ / ✓✓ (2×2)        │
└───────────────────────────────────────────┘  │ ┌──────────────────┐ │
 Raster 12: Text 6 Sp. · Foto 6 Sp., rund 28px │ │FOTO A1 4:5  ★4,9 │ │
 Kasten sky-50→weiß, Foto randlos rechts       │ └──────────────────┘ │
                                               │ Pflege bewegt.       │
                                               └──────────────────────┘
```

### S3 Leiste Einrichtungsarten · `NetzwerkLeiste.astro`
Ersetzt die Klinik-Logos (nicht belegt). Gleiche Optik: eine ruhige, graue Reihe direkt unter dem Hero-Kasten.
- Label (Versalien 11 px): „Hier kannst du arbeiten"
- 5 Einträge (Icon + Wort, `slate-600`): „Krankenhäuser" · „Pflegeheime" · „Ambulante Dienste" · „Intensivpflege" · „Reha-Kliniken"
- Desktop: eine Zeile, gleichmäßig verteilt. Mobil: 2 Spalten, umbrechend, kein Querscrollen.

### S4 Startkarten · `StartKarten.astro`
- Eyebrow „Das Wichtigste zuerst" · H2 „Alles, was vor deinem Start wichtig ist." · Unterzeile „Transparent. Persönlich. Auf den Punkt."
- 4 Karten (Icon-Kachel, Titel 17 px bold, Text 14 px, ganze Karte klickbar):
  1. `coins` „Vergütung": „Bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge." → `#verguetung`
  2. `calendar-week` „Dienstplanung": „Du sagst, wann du arbeitest. Wir planen danach." → `#dienstplan`
  3. `map-pin` „Einsatzbereiche": „Krankenhaus, Pflegeheim, ambulant oder Intensiv." → `#einsatzbereiche`
  4. `people` „Persönliche Betreuung": „Eine feste Ansprechperson, rund um die Uhr erreichbar." → `#kontakt`
- Desktop 4 Spalten · Tablet 2 · Mobil 2×2 (kompakt, Text 13 px).

### S5 Bento „Mehr als nur ein Job" · `VorteileBento.astro` + `DienstplanWidget.astro` ★ Kernstück
Raster wie `StatsSectionV2.tsx`: `grid gap-5 sm:grid-cols-2 lg:grid-cols-4`, die ganze Sektion in einem `sky-50`-Rahmen (Radius 28 px, Innenabstand 40 px) wie im Mockup.
- Eyebrow „Deine Vorteile bei Persos" · H2 „Mehr als nur ein Job. / Ein Arbeitsumfeld, das zu dir passt."
```
DESKTOP (lg: 4 Spalten)                               MOBIL (1 Spalte)
┌─────────────────────────┬─────────────────────────┐  ┌──────────────┐
│ K1 Dienstplan  id=dienst│ K2 Vergütung      coins │  │ K1 Dienstplan│
│ (2 Sp. × 2 Zeilen)      │ bis zu 60 %* …   → Link │  │  Widget voll │
│ Mo Di Mi Do [Fr] Sa So  ├─────────────────────────┤  ├──────────────┤
│ ○ Frühdienst 06–14  [●━]│ K3 Einsatzbereiche  hsp │  │ K2 Vergütung │
│ ○ Spätdienst 14–22  [●━]│ Krankenhaus, …   → Link │  ├──────────────┤
│ ○ Nachtdienst 22–06 [━○]├─────────────────────────┤  │ K3 Einsatz   │
│ „Beispiel, keine Buchung"│                         │  ├──────────────┤
│ → So funktioniert …     │                         │  │ K4 Betreuung │
├─────────────────────────┼─────────────────────────┤  ├──────────────┤
│ K4 Betreuung   headset  │ K5 NAVY  Jede Minute    │  │ K5 Navy      │
│ Eine feste … → Link     │ zählt.  ⏱  Handschrift  │  └──────────────┘
└─────────────────────────┴─────────────────────────┘
```
- **K1 Flexible Dienstplanung** (`id="dienstplan"`), Label „Wunschdienstplan":
  - Widget (neu, `aria-hidden`, dekorativ):
    - Wochentags-Chips „Mo Di Mi Do Fr Sa So", „Fr" aktiv (blau gefüllt)
    - drei Zeilen: „Frühdienst · 06:00 – 14:00", „Spätdienst · 14:00 – 22:00", „Nachtdienst · 22:00 – 06:00" mit Schaltern (Früh an, Spät an, Nacht aus → zeigt eine echte Wahl)
    - Beim Einblenden kippen die Schalter nacheinander in 250-ms-Schritten.
  - Bildunterschrift „Beispiel, keine Dienstbuchung." (Regel aus WishRosterPreview.tsx).
  - Text: „Früh, Spät oder Nacht, Wochentage oder Wochenende, Vollzeit oder Teilzeit. Was nicht in deinem Wunschdienstplan steht, wird nicht von dir erwartet."
  - Link: „So funktioniert der Wunschdienstplan" → `#faq-wunschdienstplan`
- **K2 Außertarifliche Vergütung** (`coins`): „Bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge für Nacht-, Sonn- und Feiertagsdienste." Link „Vergütung im Detail" → `#verguetung`
- **K3 Vielfältige Einsatzbereiche** (`hospital`): „Krankenhaus, Pflegeheim, ambulante Pflege oder Intensivpflege. Wohnortnahe Einsätze haben Vorrang." Link „Einsatzbereiche entdecken" → `#einsatzbereiche`
- **K4 Persönliche Betreuung** (`headset`): „Eine feste Ansprechperson für alles, von der Einsatzplanung bis zur Krankmeldung. Du meldest dich bei uns, nicht bei der Einrichtung." Link „Kontakt aufnehmen" → `#kontakt`
- **K5 Navy „Jede Minute zählt."** (Icon `clock-check` in weißer 10-%-Kachel): „Bezahlt wird ab der ersten Minute, nach TV GVP. Auch die Übergabe." Handschrift orange: „Weil du so viel mehr / als ein Dienstplan bist."
  *Abweichung:* Das Mockup schreibt „Wertschätzung erleben". Das Wort ist verboten (PERSOS_STANDARD.md:315). Ersetzt durch die belegte Kernaussage (DreiWahrheiten.tsx:9-12).

### S6 Vergütung · `VerguetungSektion.astro` + `GehaltsBausteine.astro` (`id="verguetung"`)
- Eyebrow „Dein Einkommen" · H2 „Außertarifliche Vergütung: transparent und planbar."
- Unterzeile: „Dein Gehalt setzt sich aus drei Bausteinen zusammen. Die genaue Höhe hängt von Qualifikation, Einsatzbereich und Berufserfahrung ab. Vor der Unterschrift bekommst du eine klare Gehaltssimulation."
- **Navy-Karte links (7 Spalten):**
  - klein: „Vergütung Pflegefachkraft (m/w/d)"
  - groß (56 px, orange Verlaufstext): „bis zu 60 %" / 22 px weiß „über Tariflohn*" / 14 px „inklusive steuerfreier Zuschläge"
  - **Gehaltsbausteine-Grafik** (SVG, gestapelte Säule mit drei Segmenten, **ohne Zahlen**, Beschriftung „schematisch"):
    - ① „Grundlohn nach TV GVP"
    - ② „Außertarifliche Bestandteile"
    - ③ „Steuerfreie Zuschläge (§ 3b EStG)"
  - Liste mit „+": „Jede gearbeitete Minute wird bezahlt" · „Urlaubs- und Weihnachtsgeld" · „BVG-Abo bei Vollzeit komplett übernommen" · „Betriebliche Altersvorsorge" · „Kita-Zuschuss möglich"
  - Quellen: jobsData.ts expandableBenefits, recruitingData.ts:104
- **Foto-Karte rechts (5 Spalten):** Foto A4, darauf eine weiße Zitatkarte: „„Ein tolles Team und eine sehr gute Betreuung."" / „Zeinab E. · Google-Bewertung · Juli 2026" (wörtlich aus reviews.json).
- Mobil: Navy-Karte, dann Foto-Karte, gestapelt. Die Säulengrafik steht dort quer.

### S7 Aufgaben · `AufgabenReihe.astro`
- Eyebrow „Deine Aufgaben" · H2 „Dein Beruf. Deine Verantwortung. / Unsere Unterstützung."
- Unterzeile: „Als Pflegefachkraft steuerst du den Pflegeprozess, von der Einschätzung bis zur Evaluation. Wir sorgen dafür, dass du dich darauf konzentrieren kannst."
- 4 Einträge (Icon-Kachel, Titel, 1 Zeile):
  1. `clipboard-pulse` „Pflegebedarf einschätzen": „Du erhebst den individuellen Pflegebedarf."
  2. `route-plan` „Pflege planen und steuern": „Du organisierst und gestaltest den Pflegeprozess."
  3. `doc-check` „Durchführen und dokumentieren": „Grund- und Behandlungspflege, lückenlos dokumentiert."
  4. `quality-seal` „Qualität sichern": „Du evaluierst die Pflege und entwickelst sie weiter."
- Fußzeile 13 px: „Einschätzen, Steuern und Qualität sichern sind nach § 4 Pflegeberufegesetz Pflegefachkräften vorbehalten."
- Desktop 4 Spalten · Mobil 2×2.

### S8 Einsatzbereiche · `EinsatzKarten.astro` (`id="einsatzbereiche"`)
- Eyebrow „Deine Möglichkeiten" · H2 „Vielfältige Einsatzbereiche in Berlin und Umgebung."
- Unterzeile: „Ob Krankenhaus, Pflegeheim oder ambulante Pflege: Wir finden gemeinsam den Einsatz, der zu dir passt."
- 4 Fotokarten (Foto 4:3 oben, Titel + eine Zeile darunter):
  - „Krankenhaus": „Stationen, Notaufnahme, Funktionsbereiche"
  - „Pflegeheim": „Langzeitpflege mit festen Teams"
  - „Ambulante Pflege": „Versorgung zu Hause, planbare Touren"
  - „Intensiv & Fachbereiche": „ITS, Beatmung, OP, Onkologie"
- Fotos: `src/assets/extern/{krankenhaus-modern,pflegeheim-seniorenresidenz,ambulante-pflege,intensivpflege-beatmung}.jpg`, **falls** sie in `bildherkunft.ts` nicht auf `unklar` stehen. Sonst neu erzeugen (A6).
- Desktop 4 · Mobil 2×2.

### S9 Berlin-Banner · `BerlinBanner.astro`
- Navy-Fläche, Foto A5 (Skyline mit Fernsehturm zur blauen Stunde) rechts, links ein Verlauf nach Navy.
- Eyebrow (on-navy) „Berlin, deine Stadt" · H2 „Arbeiten, wo Berlin lebt."
- Text: „Du sagst uns, in welchem Bezirk du arbeiten möchtest und wo lieber nicht. Wohnortnahe Einsätze haben Vorrang."
- Bezirks-Chips (weiß 10 %, 13 px, ohne Links): Mitte · Friedrichshain-Kreuzberg · Pankow · Charlottenburg-Wilmersdorf · Spandau · Steglitz-Zehlendorf · Tempelhof-Schöneberg · Neukölln · Treptow-Köpenick · Marzahn-Hellersdorf · Lichtenberg · Reinickendorf. Lokale Entitäten für SEO; später Links auf die Bezirks-Hubs.
- Button weiß: „Wunschbezirk angeben →" → `#bewerbung`
- Mobil: Foto oben 16:9, darunter Navy mit Text; die Chips brechen um.

### S10 Stimmen · bestehendes `GoogleReviews.astro`
- Eyebrow „Echte Erfahrungen" · H2 „Das sagen Pflegekräfte über Persos." · Unterzeile „4,9 von 5 Sternen aus 47 Google-Bewertungen." (dynamisch)
- 3 Karten im Kartenstil des Mockups (Anführungszeichen-Glyph, Zitat, Name gekürzt, „Google-Bewertung"). Transparenzangabe bleibt, kein Sterne-Filter (REVIEWS.md, § 5b UWG). Rendert nichts, solange `placeholder` gesetzt ist.

### S11 So einfach geht's · `ProzessSchritte.astro`
- Eyebrow „Dein Weg zu Persos" · H2 „So einfach geht's." · Unterzeile „In vier Schritten zu deinem neuen Einsatz."
- 4 Karten mit blauem Nummernkreis, dazwischen eine gestrichelte Linie mit Pfeil, die sich beim Einblenden zeichnet:
  1. „Bewerbung": „In 2 Minuten online, ohne Anschreiben."
  2. „Persönliches Gespräch": „Wir melden uns innerhalb von 24 Stunden."
  3. „Passender Einsatz": „Gemeinsam finden wir Einrichtung und Dienste, die zu dir passen."
  4. „Start": „Viele starten innerhalb von 48 Stunden."
  - Quelle der Zeitangaben: adsFaqs in pflege-jobs-berlin.astro:27
- Mobil: senkrechte Zeitleiste links.

### S12 Voraussetzungen · `Voraussetzungen.astro`
- `sky-50`-Karte, rechts Foto A2 (Pfleger, Arme verschränkt), freigestellt, ragt oben über den Kartenrand.
- Eyebrow „Qualifikation" · H2 „Das bringst du mit." · Unterzeile „Damit wir dich passend einsetzen können, brauchen wir:"
- Checkliste:
  - „Abgeschlossene Ausbildung als Pflegefachfrau oder Pflegefachmann nach Pflegeberufegesetz oder als Gesundheits- und Krankenpfleger/in, Gesundheits- und Kinderkrankenpfleger/in oder Altenpfleger/in"
  - „Gültige Berufserlaubnis. Bei einem Abschluss aus dem Ausland: Anerkennung durch das LAGeSo Berlin"
  - „Deutschkenntnisse für den Stationsalltag"
  - „Berufserfahrung von Vorteil, je nach Einsatzbereich"
  - „Fachweiterbildung, z. B. Intensiv, Anästhesie oder OP, ist ein Plus"
- Handschrift (am Foto): „Dein Wissen / macht den Unterschied."
- Mobil: Foto oben (4:5, gekappt auf 320 px Höhe), dann die Liste.

### S13 FAQ · `PfkFaq.astro` (`id="faq"`, `<details>`, erstes offen)
- Eyebrow „FAQ" · H2 „Häufige Fragen zum Job als Pflegefachkraft in Berlin." · Unterzeile „Direkte Antworten auf das, was Pflegefachkräfte uns am häufigsten fragen."
1. **„Wie viel verdiene ich als Pflegefachkraft bei Persos?"**
   „Du bekommst bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge. Dein Gehalt besteht aus einem Grundlohn nach TV GVP, außertariflichen Bestandteilen und Zuschlägen für Nacht-, Sonn- und Feiertagsarbeit. Die genaue Höhe hängt von Qualifikation, Einsatzbereich und Erfahrung ab. Vor der Unterschrift bekommst du eine klare Gehaltssimulation."
2. **„Was ist der Unterschied zwischen Pflegefachfrau/-mann und Gesundheits- und Krankenpfleger/in?"**
   „Seit 2020 heißt der Abschluss der generalistischen Pflegeausbildung Pflegefachfrau oder Pflegefachmann (Pflegeberufegesetz). Frühere Abschlüsse wie Gesundheits- und Krankenpfleger/in oder Altenpfleger/in bleiben voll gültig. Bei Persos zählen alle gleich."
3. **„Welche Zuschläge werden bezahlt?"**
   „Für Nacht-, Sonn- und Feiertagsdienste bekommst du Zuschläge zusätzlich zur Grundvergütung. Im gesetzlichen Rahmen sind sie steuerfrei (§ 3b EStG). Dazu kommen Urlaubs- und Weihnachtsgeld."
4. **„Bin ich bei Persos fest angestellt?"**
   „Ja. Du bist bei Persos sozialversicherungspflichtig angestellt, mit Renten-, Kranken- und Arbeitslosenversicherung. Persos bleibt dein Arbeitgeber, auch wenn du in verschiedenen Einrichtungen arbeitest."
   (Zusatz „unbefristet ab dem ersten Tag" nur nach Owner-Bestätigung, siehe O4)
5. **„Kann ich meine Dienstzeiten selbst bestimmen?"** (`id="faq-wunschdienstplan"`)
   „Ja. Du sagst uns, ob du früh, spät oder nachts arbeiten möchtest, an Wochentagen oder am Wochenende, in Vollzeit oder Teilzeit. Wir planen danach. Einsätze, die dir nicht passen, lehnst du ohne Begründung ab. Kein Einspringen ohne deine ausdrückliche Zustimmung."
6. **„In welchen Einrichtungen arbeite ich?"**
   „In Berliner Krankenhäusern, Pflegeheimen, ambulanten Diensten und in der Intensivpflege. Wohnortnahe Einsätze haben Vorrang. Wenn du ein festes Team möchtest, sind auch Dauereinsätze über mehrere Monate möglich."
7. **„Was passiert, wenn ich krank bin oder Urlaub möchte?"**
   „Du meldest dich bei uns, nicht bei der Einrichtung. Wir organisieren den Rest. Die Lohnfortzahlung im Krankheitsfall gilt nach dem Entgeltfortzahlungsgesetz, wie bei jedem Arbeitgeber. Deinen Urlaub planst du direkt mit uns."
8. **„Ich habe meinen Abschluss im Ausland gemacht. Kann ich mich bewerben?"**
   „Ja, sobald du eine Berufserlaubnis für Deutschland hast. In Berlin ist dafür das Landesamt für Gesundheit und Soziales (LAGeSo) zuständig. Außerdem brauchst du Deutschkenntnisse für den Stationsalltag."
9. **„Kostet mich die Vermittlung etwas?"**
   „Nein. Für dich ist alles kostenlos. Wir werden von den Einrichtungen bezahlt."
10. **„Wie schnell bekomme ich eine Rückmeldung?"**
   „Innerhalb von 24 Stunden meldet sich dein Persos-Team. Viele Pflegekräfte haben ihren ersten Einsatz innerhalb von 48 Stunden nach dem Gespräch."

- Optik: weiße Zeilen mit 1-px-Rahmen `slate-200`, Radius 14, „+" dreht sich zu „×", Frage 16 px semibold.

### S14 Bewerbung · `BewerbungBlock.astro` + `KarriereBewerbung` Variante `layout="landing"` (`id="bewerbung"`)
- `sky-50`-Rahmen. Links: Eyebrow „Jetzt bewerben", H2 „Dein nächster Schritt wartet. / Bewirb dich in 2 Minuten.", Text „Ohne Anschreiben. Ohne Lebenslauf. Wir melden uns innerhalb von 24 Stunden.", Foto A3, darunter eine weiße Chipkarte mit ⏱ „In 2 Minuten" · ✓ „Ohne Anschreiben" · 🔒 „Vertraulich behandelt". Rechts eine weiße Formularkarte.
- **Felder** (Payload und Feldnamen exakt wie heute an Form C):

| Label | Feld | Pflicht | Vorbelegung / Platzhalter | Fehlertext (bestehend) |
|---|---|---|---|---|
| „Vorname *" | firstname | ja | „Dein Vorname" | „Vorname ist erforderlich" |
| „Nachname *" | lastname | ja | „Dein Nachname" | „Nachname ist erforderlich" |
| „E-Mail *" | email | ja | „deine@email.de" | „Bitte gültige E-Mail eingeben" |
| „Telefon *" | phone | ja | „+49 ..." | „Telefonnummer ist erforderlich" |
| „Berufsgruppe *" | berufsgruppe | ja | **„Pflegefachkraft (3-jährig)"** (`defaultBerufsgruppe`) | „Bitte Berufsgruppe wählen" |
| „Arbeitsmodell *" | → message | ja | Pills „Zeitarbeit" · „Vermittlung" · „Beides", Zeitarbeit aktiv | – |
| Checkbox | – | ja | „Ich habe die Datenschutzerklärung gelesen und akzeptiere sie. *" | „Bitte Datenschutz akzeptieren" |

  - Hinweis unter E-Mail: „Deutschkenntnisse erforderlich / German language required"
  - Button (orange, volle Breite): „Bewerbung jetzt absenden →"
  - Unter dem Button: 🔒 „Deine Daten werden vertraulich behandelt."
  - *Abweichung:* „Nachricht (optional)" entfällt, weil Form C kein freies Feld kennt (`message` wird aus Berufsgruppe + Arbeitsmodell gebaut). An seiner Stelle steht das Pflichtfeld Arbeitsmodell.
- **Zustände:** leer → Fokus (blauer Ring 3 px `sky-200`) → Fehler (roter Rahmen + Text unter dem Feld, Fokus springt aufs erste fehlerhafte Feld) → Senden (Button deaktiviert, Spinner, „Wird gesendet …") → Erfolg (Weiterleitung `/bewerbung_gesendet`, unverändert) → Sendefehler (bestehende Fehlerbehandlung der Komponente; im Bau nachsehen und wörtlich übernehmen).
- **Umsetzung:** Das Mockup zeigt eine Seite statt drei Schritten. `layout="landing"` rendert dieselben Felder, dieselbe Validierung und denselben Sendeweg einseitig. Der Prüfstand bekommt einen **eigenen Weg** (Deckungs-Gate).
- Mobil: Text → Formular → Foto mit Chips (die Form kommt vor dem Foto).

### S15 Kontakt · `KontaktKarten.astro` (`id="kontakt"`)
- Eyebrow „Direkt erreichbar" · H2 „Noch Fragen? Wir sind für dich da."
- 3 Karten:
  - `phone` „Telefon": „+49 30 208 475 040" / „Mo – Fr, 9 – 17 Uhr" / Textlink „oder per WhatsApp schreiben" → `wa.me/4930208475040`
  - `mail` „E-Mail": „bewerbung@persos-personal.de" / „Antwort innerhalb von 24 Stunden"
  - `map-pin` „Standort": „Joachimsthaler Str. 17, 10719 Berlin" / „Wilmersdorf, direkt am Ku'damm"
- Desktop 3 Spalten · Mobil gestapelt, die ganze Karte ist klickbar (`tel:`, `mailto:`, Maps-Link).

### S16 Schlussbanner · `SchlussBanner.astro` (Muster `FinalCTA.tsx`)
- Navy, Foto A5 als Hintergrund rechts. H2 „Gemeinsam für eine starke Pflege. / Werde Teil von Persos."
- Button orange „Jetzt bewerben →" → `#bewerbung` · darunter weiß 80 %: „oder ruf uns an: +49 30 208 475 040"
- Handschrift rechts unten, orange: „Pflege bewegt. / Wir auch."

### S17 Footer · unverändert `Footer.astro`

### Mobile Bewerbungsleiste
Bestehendes `FloatingCTA` prüfen und wiederverwenden. Wenn es nicht passt: `BewerbenLeiste.astro`, fest unten, 64 px, weiß mit Schatten, `[📞]` + `[Jetzt bewerben →]`. Sichtbar ab dem Ende des Heros, ausgeblendet, solange `#bewerbung` im Bild ist (IntersectionObserver). `padding-bottom: env(safe-area-inset-bottom)`.

---

## 6. Bilder (KI, Higgsfield) · Briefings

Alle Bilder: fotorealistisch, Tageslicht, Kasack in Persos-Blau (~#2169C2), keine Logos, keine Schrift, keine Namensschilder. Jedes bekommt einen Eintrag `ki-foto` in `src/data/bildherkunft.ts` und wird über `ResponsiveImg` bzw. `<picture>` mit Varianten ausgeliefert, dadurch erscheint der KI-Hinweis automatisch. Vor dem Erzeugen `models_explore(recommend)` fragen. Eine Probe je Motiv, der Owner sieht sie in der Freigabe.

| ID | Motiv | Formate | Einsatz |
|---|---|---|---|
| A1 | Pflegerin, ca. 30, braunes Haar im Zopf, Stethoskop, offenes Lächeln, heller unscharfer Stationsflur; Person im rechten Drittel, links Freiraum | 16:10 2400×1500 + 4:5 1080×1350 | Hero |
| A2 | Pfleger, ca. 35, kurzer Bart, Arme verschränkt, selbstbewusst, heller Flur, sauber freistellbar | 4:5 1200×1500 (+ freigestellte WebP) | Voraussetzungen |
| A3 | Pflegerin, ca. 40, andere Typ-Richtung als A1, warmes Lächeln, Brustbild, Hintergrund zartes Hellblau passend zu `sky-50` | 3:4 1200×1600 | Bewerbung |
| A4 | Pflegerin, ca. 25, Brustbild, Blick in die Kamera, Stationsumgebung | 4:5 1200×1500 | Vergütung (Zitat) |
| A5 | Berliner Skyline mit Fernsehturm zur blauen Stunde, warme Lichter, Himmel mit Navy-Anteil links für Text | 21:9 2800×1200 + 16:9 1600×900 | Berlin-Banner, Schlussbanner (zwei Ausschnitte) |
| A6 | nur falls `extern/*` unklar: Krankenhausflur, Pflegeheim-Gemeinschaftsraum, ambulante Pflege an der Haustür, Intensivplatz | je 4:3 1200×900 | Einsatzbereiche |

Vorher: die Auflösung von `berlin-skyline.webp` und `hero-nurse.webp` messen. Reicht sie, wird das Bild wiederverwendet und nicht neu erzeugt.

---

## 7. Dateien

| Pfad | Rolle |
|---|---|
| `src/pages/pflegekraefte/pflegefachkraft/berlin.astro` | Seite, `noIndex` bis zur Freigabe, JSON-LD |
| `src/data/pflegefachkraft-berlin.ts` | **eine Quelle**: alle Texte, FAQ, Aufgaben, Checkliste, Schema-Eingaben, `datePosted` |
| `src/components/pflegefachkraft/*.astro` | S2–S16 wie oben benannt, Präfix-CSS `pfk-*` in `pflegefachkraft.css` |
| `src/components/trust/TrustIcons.tsx` | um die neuen Motive erweitert (gleicher Stil) |
| `src/components/karriere/KarriereBewerbung.tsx` | Prop `layout?: 'schritte' \| 'landing'` (Standard unverändert) + Firmenname-Fix D3 nur nach O7 |
| `src/assets/pflegefachkraft/*.webp` | A1–A6 |
| `src/data/bildherkunft.ts` | Einträge A1–A6 |
| `scripts/verify-quiz-flows.mjs` (Prüfstand) | neuer Weg „Pflegefachkraft-Landing → Form C" |
| `astro.config.mjs` | `SITEMAP_EXCLUDE` + Pfad (bis zur Freigabe) |
| `vercel.json` | 308 `/pflegekraefte/pflegefachkraft` → `/pflegekraefte/pflegefachkraft/berlin` |
| `scripts/sicht-pflegefachkraft.mjs` | Screenshots + Inhaltsprüfung |
| `docs/KONZEPT-2026-09-26-pflegefachkraft-berlin.md` | dieses Konzept, ins Repo gerettet |
| `docs/FREIGABE-2026-09-26-pflegefachkraft-berlin.html` | Mockup-Ausschnitt ↔ Render je Sektion, Desktop + Handy, Entscheidungen |
| `docs/mockups/2026-09-26-pflegefachkraft-berlin.png` | Owner-Mockup |

Wiederverwendet ohne Änderung: `BaseLayout.astro`, `Header.tsx`, `Footer.astro`, `SectionLabel.tsx`, `GradientButton.tsx`, `Handwriting.tsx`, `AnimatedSection`, `GoogleReviews.astro`, `reviewStats.ts`, `PayDisclaimerProvider`/`PayAsterisk`, `ResponsiveImg`/`ImageVariants`, `berufsgruppen.ts`.

## 8. Bauablauf (nach Freigabe dieses Konzepts)

1. **Worktree:** `git -C ~/dev/persos worktree add ../persos-pflegefachkraft -b feat/pflegefachkraft-berlin feat/trust-sektionen` → `npm ci`. Die fremden uncommitteten Änderungen im Haupt-Checkout werden nicht angefasst.
2. Konzept + Mockup ins Repo (erster Commit, nur Doku).
3. Daten-Datei + Icons.
4. Bilder erzeugen (A1–A5, A6 nur falls nötig), bildherkunft.ts.
5. Sektionen S2–S16 bauen, Seite zusammensetzen. Dev-Server auf freiem Port, Port aus der Ausgabe lesen, PID festhalten.
6. Formular-Variante + Prüfstands-Weg.
7. Sicht-Skript, Screenshots, Freigabe-HTML.
8. Atomare Commits (`git commit -- <pfade>`, vorher `git diff --cached --name-status`). **Kein Push.** Dev-Server stoppen, Worktree bleibt bis zur Freigabe bestehen (im Handoff vermerkt).

## 9. Verifikation

- Maschine prüfen (`uptime`, CPU-Idle, Swap) vor jedem Prüflauf.
- `sicht-pflegefachkraft.mjs` läuft **zuerst rot** gegen eine Fassung mit Mockup-Platzhaltern. Sie prüft:
  - dass `555 788`, `26,00`, `Friedrichstr`, `2.000`, `fair`, `Wertschätzung`, `—` nicht vorkommen
  - dass jedes `*` den PayAsterisk trägt
  - dass jedes Bild eine Herkunft hat
  - dass es genau eine H1 gibt
  - Title ≤ 60 und Description ≤ 155 Zeichen
  - dass das JSON-LD parsebar ist und Pflichtfelder hat
  - dass jeder Anker ein Ziel auf der Seite hat

  Danach grün.
- `npm run vorflug` (die zehn Prüfer des Projekts, eine Tabelle): Typen, Build, Bildherkunft, Deckung inkl. neuem Formularweg, HubSpot-Felder.
- Screenshots 1440 und 390×844 je Sektion + ganze Seite, **angesehen** und neben den Mockup-Ausschnitt gelegt. Tastatur-Durchlauf (Tab-Reihenfolge, FAQ, Formular). `prefers-reduced-motion`.
- Lighthouse mobil (gedrosselt): LCP-Element = Hero-Bild, CLS 0.
- Die Formular-Zeit „2 Minuten" wird einmal gestoppt, bevor die Seite das behauptet.

## 10. Offene Owner-Entscheidungen (mit Empfehlung, in der Freigabe-HTML mit Bild am Ort)

- **O1 URL** `/pflegekraefte/pflegefachkraft/berlin`. *Empfehlung: ja*, folgt der dokumentierten Hub-Architektur.
- **O2 Zitat auf dem Vergütungsfoto:** Zeinab E. „Ein tolles Team und eine sehr gute Betreuung." *Empfehlung: ja.* Die Bewertung „Bezahlung stimmt auch" stammt vom Owner selbst (2022), deshalb nicht verwenden.
- **O3 Arbeitsmodell statt Nachricht-Feld.** *Empfehlung: ja* (Pflichtfeld von Form C; ein Freitext würde still verworfen).
- **O4 „Unbefristet ab dem ersten Tag"** bestätigen? Bis dahin steht nur „sozialversicherungspflichtig angestellt".
- **O5 Ansprechperson namentlich** („Lara", BerlinFAQ.tsx:21) mit Foto in der Betreuungs-Kachel? Das stärkt E-E-A-T. Nur wenn sie aktuell zuständig ist und ihr Foto freigegeben ist.
- **O6 Stufe 2 Kannibalisierung** (Canonical GKP-Jobseite, Menüpunkt umhängen, Gehaltsartikel zusammenführen) nach 2 Wochen. *Empfehlung: ja.*
- **O7 Rechtsfehler D1–D3 auf der Bestandsseite** in einem eigenen kleinen Commit korrigieren. *Empfehlung: ja, sofort.* § 3b EStG und das EFZG sind keine Stilfragen.

---

## Runde 2 (26.09.2026, nach Owner-Beanstandung) · gebaut, nicht live

**Beanstandet:** Mobil seitlich verschiebbar · Hierarchie Foto/Titel missachtet · § 4-Satz überflüssig · „So einfach geht's" kahl · Links, die aus dem Funnel führen.

| Befund (gemessen) | Behoben durch |
|---|---|
| Seitlich wischbar war die Bewertungs-Sektion (`GoogleReviews` = Karussell, Karten bis 947 px in WebKit/iPhone 13); die Seite selbst hatte scrollX 0 | `GoogleReviews variante="landing"`: gestapelt, 3 sichtbar, Rest per Schalter im DOM (Transparenzzusage bleibt wahr), ohne Google-Links. Prüfung „seitlich scrollbare Behälter": Startseite rot (rv-track 3126/358), neue Seite 0 |
| Mobil erster Bildschirm = Textwand, Foto erst ab ~780 px; Hero-Text nicht im Seitenstil (Skill `mockup-hero` Regel 1 nicht angewendet) | Hero nach Seitenmuster: Foto trägt den Titel, CTA im ersten Bildschirm bei 360×640, 375×553, 390×664, 430×740 (WebKit + Chrome). Textwerte per `getComputedStyle` von `FachkraefteHero.tsx` übernommen (H1 28/48/56 · 1,1 · −0,03em; Lead Jakarta 500 15/18; CTA 15 px, Radius 16) |
| § 4 PflBG-Fußnote | entfernt |
| Prozess ohne Bildsprache | 4 eigene Duoton-Icons mit Mikro-Animation, Zeit-Badges, Verlaufslinie (Desktop einmaliger Ablauf, Handy aus der Scroll-Lage nach LESELINIE.md), Abschluss-CTA |
| Header-CTA führte nach `/pflegekraefte#bewerbung`; 7 Nav-, 16 Footer-, 2 Google-, 1 Maps-Link | Landing-Kopf/-Fuß (`OHNE_SEITENRAHMEN`), kein schwebender Knopf, kein Loader, Adresse als Text. Link-Inventur: 28 Links, 0 führen weg (außer tel/WhatsApp/mailto/Pflichtangaben) |

**Hierarchie-Regel dieser Seite (mobil):** Hero: Foto trägt den Titel. Sektionen: Titel → Inhalt → Foto. Banner: Foto als Fläche, Text darauf. Karten: Bild oben.

**Bewusst in Kauf genommen:** Ohne Navigation verlinkt die Seite nicht mehr intern weiter; eingehende Links bleiben.

**Nebenbefund:** Klassenname `.pfk-kopf` doppelt belegt (Sektionskopf und Landing-Kopf) → Landing-Kopf heißt `pfk-lkopf`.

**Prüfskripte:** `scripts/pflegefachkraft-pruefung/` (Playwright aus dem Skill `playwright-skill`, gegen den Vorschau-Server auf Port 4461).

---

## Runde 3 (26.09.2026, Owner-Auftrag „ein Funnel, Banger-Vergütung") · gebaut, nicht live

Worktree `~/dev/persos-pflegefachkraft`, Branch `feat/pflegefachkraft-berlin`. **Nichts geht live.** Seite bleibt noindex.
Beim Bau wandert dieses Konzept als Abschnitt „Runde 3" in `docs/KONZEPT-2026-09-26-pflegefachkraft-berlin.md`.

---

### 0 · Sofort: Bento-Grid öffnen (vor dem Bau)

Mit dem „Bento-Grid aus einer früheren Sitzung" ist gemessen **StatsSectionV2** gemeint: die Zahlen-Kacheln mit großer Foto-Karte vom 20.09., Commit `61a1dc2`, in `src/components/sections/home/`. Sie ist noch nicht eingebaut. Sie läuft auf einem **eigenen Server**, damit die Vorschau auf 4461 unberührt bleibt:

1. `node scripts/vorschau-trust.mjs --nur-kopieren` hängt die Vorschauseite ein.
2. `npx astro build --outDir <scratchpad>/dist-trust` baut sie. Kennt `astro build` den Schalter `--outDir` nicht, dann erst normal bauen und `dist` kopieren.
3. `rm src/pages/vorschau-trust.astro` nimmt die Vorschauseite wieder heraus. Danach sieht `git status` wieder sauber aus.
4. `python3 -m http.server 4462 -d <scratchpad>/dist-trust` startet den Server im Hintergrund. PID notieren und den Port aus der Ausgabe lesen.
5. Geöffnet werden `http://localhost:4462/vorschau-trust/#zahlen` (Bento) und zum Vergleich `http://localhost:4461/pflegekraefte/pflegefachkraft/berlin#dienstplan` (das Bento dieser Seite). Dazu kommt `docs/FREIGABE-2026-09-20-trust-sektionen.html`.

---

### 1 · Warum (Befund)

| Owner sagt | Gemessen | Folge |
|---|---|---|
| Unter dem Titel mobil „geklatscht und überladen" (Screenshot 18:00) | Unter dem Hero-Foto stehen 4 Blöcke hintereinander: Sterne, 4 Häkchen (2×2), Handschrift mit Zusatz und „Hier kannst du arbeiten" mit 5 kleinen Icons (26 px, blass sky-400/.85). Die Häkchen wiederholen, was schon auf dem Foto steht: CTA „in 2 Minuten" und die Mikrozeile „Ohne Lebenslauf. Ohne Anschreiben." | Aufräumen und die Einsatzorte zur eigenen, animierten Leiste machen |
| Bento-CTAs „klauen Conversion" | 4 Textlinks: „So funktioniert der Wunschdienstplan" → FAQ, „Vergütung im Detail" → #verguetung, „Einsatzbereiche entdecken" → #einsatzbereiche, „Kontakt aufnehmen" → #kontakt. Dasselbe Muster haben die 4 Start-Karten („Alles, was vor deinem Start wichtig ist") und der Zweitknopf im Desktop-Hero „Konditionen ansehen" | Auf einem Direkt-Funnel gilt **eine Handlung**. Jeder Seitensprung ist ein Abzweig vom Weg zum Formular |
| „Bis zu 60 %" muss ein Banger werden | Heute: eine statische Navy-Karte mit schematischer Säule und daneben ein Foto | Scroll-Bühne nach der Bauart von Immo Homies `/denkmal` (Leselinie) |
| „Noch Fragen? Wir sind für dich da" mit Standort muss weg | `PfkKontakt` zeigt Telefon, E-Mail und die Adresse Joachimsthaler Str. | Sektion raus. Telefon und WhatsApp bleiben im festen Kopf und in der Schluss-Sektion |

**Leitlinie für die ganze Seite:** Die Seite hat **ein** Ziel, die Bewerbung. Jede Sektion endet entweder ohne Link oder mit dem Knopf zu `#bewerbung`. Anrufen und WhatsApp bleiben als zweiter Weg, weil auch sie Bewerbungen bringen. Es gibt keinen Anker mehr, der innerhalb der Seite zurück- oder vorspringt.

---

### 2 · Seitenfluss neu

```
 Kopf (fest: Logo · Tel · WhatsApp · [Jetzt bewerben])
 1  Hero (Foto trägt Titel, 1 CTA)
 2  ★ 4,9 · 47 Google-Bewertungen      ← nur noch diese eine Zeile unter dem Foto (mobil)
 3  EINSATZORTE-LEISTE  (neu, animiert, große Icons)
 4  Alles, was vor deinem Start wichtig ist (Karten OHNE Links)
 5  Bento „Mehr als nur ein Job" (OHNE 4 Textlinks, 1 CTA bleibt)
 6  VERGÜTUNGS-BÜHNE „bis zu 60 %" (neu, Scrollytelling, endet mit CTA)
 7  Aufgaben · 8 Einsatzbereiche · 9 Berlin-Banner · 10 Bewertungen
 11 So einfach geht's · 12 Voraussetzungen · 13 FAQ · 14 Bewerbung
 ✗  Kontakt „Noch Fragen?"   → entfällt
 15 Schluss (Tel-Zeile bleibt) · Fuß (nur Pflichtangaben)
```

---

### 3 · Hero mobil: unter dem Foto entrümpeln

**Vorher (Screenshot):** Sterne · 4 Häkchen · Handschrift · Einsatzorte = 4 Blöcke, 330 px Text.
**Nachher:**

```
 ┌──────────────── 390 ────────────────┐
 │  [FOTO, trägt Titel + CTA]          │
 │   Jetzt in 2 Minuten bewerben →     │
 │   Unverbindlich. Ohne Lebenslauf.   │
 │   Ohne Anschreiben.                 │
 ├─────────────────────────────────────┤
 │  ★★★★★ 4,9 von 5 · 47 Google-Bew.   │   ← eine Zeile, zentriert
 ├─────────────────────────────────────┤
 │  → Einsatzorte-Leiste (Abschnitt 4) │
```

- Die **4 Häkchen** entfallen mobil. „2 Minuten" steht im CTA, „Ohne Lebenslauf/Anschreiben" in der Mikrozeile, „Antwort in 24 Stunden" im Badge von Schritt 2 bei „So einfach geht's". Vor dem Bau wird geprüft, dass die Mikrozeile im Foto diesen Wortlaut wirklich trägt. Fehlt er, rückt er dorthin.
- Die **Handschrift „Pflege bewegt. Wir auch."** entfällt mobil unter dem Hero. Sie steht schon in der Schluss-Sektion, doppelt wirkt sie verbraucht.
- Der **Desktop-Hero bleibt** wie im Mockup, mit Häkchenzeile und Handschrift. Einzige Änderung: Der Zweitknopf „Konditionen ansehen" entfällt nach der Ein-Ziel-Regel.

Umsetzung: `PfkHero.astro` blendet `.pfk-hero__extra` Häkchen und Handschrift unter 1024 px aus (per CSS, das Markup bleibt für Desktop). Der sekundäre Knopf fliegt aus `HERO` und dem Markup.

---

### 4 · Einsatzorte-Leiste (neu): „Hier kannst du arbeiten"

**Idee:** Fünf Orte, fünf eigene Duoton-Icons in der Bildsprache der Prozess-Icons von „So einfach geht's". Die Icons sind groß (56 px in 76-px-Kacheln), jedes mit einer eigenen Mikro-Animation, einmal beim Hereinscrollen. Die Leiste wirkt wie ein Beweisband und nicht mehr wie eine Fußnote.

**Handy (390):**
```
            HIER KANNST DU ARBEITEN
 ┌─────────┐ ┌─────────┐ ┌─────────┐
 │ ╔═╗ +   │ │  ⌂ ♥    │ │  ⌂ 🚗   │
 │ Kranken-│ │ Pflege- │ │Ambulante│
 │ häuser  │ │ heime   │ │ Dienste │
 └─────────┘ └─────────┘ └─────────┘
       ┌─────────┐ ┌─────────┐
       │ ─╮╭─╮── │ │  🚶 ↗   │
       │ Intensiv│ │  Reha-  │
       │ pflege  │ │ Kliniken│
       └─────────┘ └─────────┘
```
- Raster 3 + 2, die zweite Reihe zentriert. **Kein Querwischen**, alles steht im Bild. Kacheln weiß mit feinem Rand (sky-100) und Radius 20, Icon oben, Wort darunter in 14/600 slate-700 und höchstens 2 Zeilen.
- Ab 768 px stehen alle 5 in einer Reihe, Icon 64 px, Wort 16 px.

**Bewegung (IntersectionObserver, einmalig, gestaffelt um 110 ms):**

| Ort | Icon (eigenes SVG, viewBox 64) | Mikro-Animation |
|---|---|---|
| Krankenhäuser | Klinikbau mit Kreuz | Kontur zeichnet sich, dann leuchtet das Kreuz orange auf |
| Pflegeheime | Haus mit Herz | Haus zeichnet sich, das Herz schlägt zweimal |
| Ambulante Dienste | Auto vor Haus | Das Auto fährt von links an die Tür |
| Intensivpflege | Monitor mit EKG | Die EKG-Linie läuft einmal durch (`stroke-dashoffset`, `pathLength=1`) |
| Reha-Kliniken | Figur mit Pfeil nach oben | Die Figur richtet sich auf, der Pfeil steigt |

- Die Kachel hebt sich um 12 px und blendet ein (nur `transform` und `opacity`). Danach steht alles still, es gibt keine Dauerbewegung.
- Bei `prefers-reduced-motion` und ohne JS ist alles sofort im Endzustand.

**Umsetzung:**
- Neu `src/components/pflegefachkraft/PfkOrtIcon.astro`, gebaut nach dem Muster von `PfkProzessIcon.astro` (Duoton: Linie sky-500, Fläche sky-50, Akzent orange).
- `PfkNetzwerk.astro` wird neu geschrieben, die Daten `NETZWERK` bekommen die neuen Icon-Namen.
- Das Einblenden hängt am bestehenden Reveal-Beobachter `[data-pfk-reveal]` in `pflegefachkraft-seite.ts`, dazu kommen CSS-Zustände unter `.is-sichtbar`.

---

### 5 · Ein Ziel: Seitensprünge entfernen

| Stelle | Heute | Neu |
|---|---|---|
| Bento, Dienstplan-Kachel | „So funktioniert der Wunschdienstplan →" | weg |
| Bento, Vergütungs-Kachel | „Vergütung im Detail →", dazu die Kette 1-2-3 | beides weg (die Kette lebt jetzt in der Bühne), bleibt: „Bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge …" |
| Bento, Einsatz-Kachel | „Einsatzbereiche entdecken →" | weg |
| Bento, Betreuung | „Kontakt aufnehmen →" | weg, die Box „Disposition 24/7 erreichbar" bleibt als Aussage |
| Bento, unten | „Jetzt bewerben" | **bleibt** (einziger Knopf) |
| Start-Karten (4) | Links auf #verguetung, #dienstplan, #einsatzbereiche, #kontakt | ruhige Karten ohne Link und ohne Pfeil |
| Desktop-Hero | Zweitknopf „Konditionen ansehen" | weg |

Dadurch wird die Bento-Sektion mobil etwa 200 px kürzer.
Umsetzung: `link`-Felder in `BENTO` und `START` sowie das Markup in `PfkBento.astro` und `PfkStart.astro` entfernen. `id="dienstplan"` und `id="verguetung"` bleiben als Sprungziele für die Kampagnen.

---

### 6 · Vergütungs-Bühne (neu): „bis zu 60 % über Tariflohn"

**Die Geschichte in einem Satz:** Die Zahl wird nicht behauptet, man sieht sie **entstehen**. Stein für Stein baut sich eine Säule auf, bis die Marke „bis zu +60 %" erreicht ist. Dann dreht sich die Bühne und zeigt den Menschen dahinter.

Bauart wie Immo Homies `/denkmal` (Kaufpreis-Stab, Prozess-Höhe, Jahr13-Finale): Die Bühne klebt, der Text scrollt, und der Absatz an der Leselinie schaltet den Zustand.

### 6.1 Scroll-Zeitachse

```
 Scroll ▼   Takt  Bühne (klebt)                                    Text (scrollt)
 ────────   ────  ───────────────────────────────────────────────  ─────────────────────
  30svh     -1    leere Achse, gestrichelte Marke „Tariflohn"       (Anlauf)
  80svh      0    Block 1 wächst von unten: GRUNDLOHN TV GVP       „Das Fundament"
  80svh      1    Block 2 setzt auf: AUSSERTARIFLICH               „Obendrauf"
  80svh      2    Block 3 orange, Mond/Sonne: ZUSCHLÄGE § 3b       „Steuerfrei"
  90svh      3    Säule erreicht die Marke; ZAHL zählt 0 → 60 %    „Zusammen"
                  Marke leuchtet, Glühen um die Säule
  80svh      4    5 Chips fliegen um die Säule („Obendrauf")        „Und dazu"
  90svh      5    FINALE: Überblendung zu Foto + Zitat + CTA        CTA-Absatz
 ≈ 560svh Desktop · ≈ 430svh Handy (Schritte 62svh)
```

### 6.2 Wortlaut am Platz (alles belegt, ohne „fair" und ohne Gedankenstriche)

- **Eyebrow:** Dein Einkommen
- **H2:** Dein Gehalt. Baustein für Baustein.
- **Takt 0, Das Fundament:** Du startest auf dem Grundlohn nach TV GVP. Qualifikation, Einsatzbereich und Berufserfahrung bestimmen die Stufe.
- **Takt 1, Obendrauf:** Als examinierte Pflegefachkraft bekommst du außertarifliche Bestandteile zusätzlich zum Tariflohn. *(Beleg: PERSOS_STANDARD.md 6.1, „außertariflich nur Fachkräfte")*
- **Takt 2, Steuerfrei:** Für Nacht-, Sonn- und Feiertagsdienste gibt es Zuschläge, im gesetzlichen Rahmen steuerfrei nach § 3b EStG.
- **Takt 3, Zusammen:** **bis zu 60 %** über Tariflohn\*, inklusive steuerfreier Zuschläge. *(Das Sternchen öffnet wie bisher den Hinweis zur Gesamtvergütung.)*
- **Takt 4, Und dazu:** Jede gearbeitete Minute wird bezahlt. Chips: Urlaubs- und Weihnachtsgeld · BVG-Abo bei Vollzeit übernommen · Betriebliche Altersvorsorge · Kita-Zuschuss möglich · Jede Minute bezahlt.
- **Takt 5, Finale:** Foto `pfk-verguetung` mit Zitatkarte „Ein tolles Team und eine sehr gute Betreuung." (Zeinab E. · Google-Bewertung · Juli 2026). Darunter: „Vor der Unterschrift bekommst du deine persönliche Gehaltssimulation." und der Knopf **[Jetzt bewerben →]**, der nach #bewerbung führt.
- **Hinweis unter der Säule, immer sichtbar:** „Schematische Darstellung". Die Blöcke tragen keine Eurobeträge und keine Anteile.

### 6.3 Wireframes

**Desktop 1440, Takt 3 (Höhepunkt):**
```
┌──────────────────────────── Navy-Bühne (sticky, 100svh − Kopf) ─────────────────────────────┐
│  DEIN EINKOMMEN                                                                              │
│  Dein Gehalt. Baustein für Baustein.            ┌──────────── Bühne 680fr ───────────────┐  │
│                                                 │   bis zu                   ┊ +60 % ◄── │  │
│  ┌ Text 500fr (scrollt) ─────────┐              │   ██ 60 %                  ┊▓▓▓▓▓▓▓▓▓  │  │
│  │ ZUSAMMEN                      │  ◄ Leselinie │   über Tariflohn*        ┌─┤ 3 Zuschl.│  │
│  │ bis zu 60 % über Tariflohn*,  │              │   inkl. steuerfreier     │ ├───────── │  │
│  │ inklusive steuerfreier        │              │   Zuschläge              │ │ 2 außert.│  │
│  │ Zuschläge.                    │              │                          │ ├───────── │  │
│  └───────────────────────────────┘              │                          │ │ 1 Grund- │  │
│                                                 │  Schematische Darstellung│ │  lohn    │  │
│                                                 └──────────────────────────┴─┴──────────┘  │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```
**Desktop, Takt 5 (Finale):** Die Säule blendet aus, das Foto blendet über die ganze Bühne ein (zwei deckende Ebenen, kein Skalieren). Die Zitatkarte steigt unten links auf, links im Text stehen der CTA-Absatz und der orange Knopf.

**Handy 390×664, Takt 2:**
```
┌──────────── 390 ────────────┐
│ Kopf (fest)                 │
├─ Bühne klebt (≈42svh) ──────┤
│  bis zu  ┊ +60 %            │
│  ░░ %    ┊ ▓ 3 Zuschläge ☾  │
│          │ ▓ 2 außertarifl. │
│          │ ▓ 1 Grundlohn    │
├─ Verlauf navy → navy ───────┤
│ STEUERFREI                  │  ◄ Leselinie (Mitte des freien Felds)
│ Für Nacht-, Sonn- und       │
│ Feiertagsdienste gibt es    │
│ Zuschläge, … § 3b EStG.     │
└─────────────────────────────┘
```
- Mobil liegt die Zahl links, die Säule rechts, beide klein in der Bühne. Titel und Absatz stehen darunter.
- Im Finale wird die Bühne zum Foto mit Zitat. Der Knopf steht im Text, volle Breite.
- Bei 375×553 wird die Bühne 36svh hoch.
- Im Querformat unter 480 px Höhe klebt nichts.

### 6.4 Zustandstabelle

| Element | -1 | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|---|
| Block 1 Grundlohn | 0 | wächst (scaleY) | ● | ● | ● | ● | aus |
| Block 2 außertariflich | 0 | 0 | wächst | ● | ● | ● | aus |
| Block 3 Zuschläge (orange, ☾☀) | 0 | 0 | 0 | wächst | ● glüht | ● | aus |
| Marke „+60 %" | gestrichelt | · | · | · | leuchtet | ● | aus |
| Zahl | „bis zu" + 0 % | 0 | 0 | 0 | zählt 0→60 (900 ms) | 60 | 60 (bleibt im Text) |
| Chips (5) | aus | | | | | nacheinander, 90 ms | aus |
| Foto + Zitat | aus | | | | | | blendet ein |

Einzige Dauerbewegung: ein weiches Glühen um Block 3 ab Takt 3. Bei reduzierter Bewegung entfällt es.

### 6.5 Technik

- **Treiber:** `leselinie()` wird aus Immo Homies `src/components/neubau/leselinie.ts` übernommen, als `src/components/pflegefachkraft/leselinie.ts` mit Herkunftskommentar. Er setzt `data-takt` und `.ist-an`. Das CSS schaltet kumulativ über `.ist-js:is([data-takt="2"],…)`.
- **Zähler:** Im Callback `wechsel(takt)` in `pflegefachkraft-seite.ts` zählt ein rAF die Zahl mit ease-out von der aktuellen auf den Zielwert (Takt < 3 → 0, sonst 60) und auch wieder zurück. Die Ziffer ist `aria-hidden`. Der ganze Satz „bis zu 60 % über Tariflohn" steht statisch im DOM, für Screenreader und für SEO.
- **Ohne JS oder bei reduzierter Bewegung:** Der Server rendert das Finale (Säule voll, 60 %, Chips sichtbar) und die Absätze dicht untereinander, ohne Kleben.
- **Nur `transform` und `opacity`**, jede Ebene ein eigener HTML-Kasten. Kein `animation-timeline`, damit Safari und Firefox mitkommen. `overflow-x: clip` sitzt schon auf `.pfk-seite` (nicht `hidden`, weil das sticky bricht).
- **Dateien:**
  - `PfkVerguetung.astro` wird neu geschrieben, `VERGUETUNG` in der Datendatei bekommt `takte[]`, `chips[]` und `finale`.
  - Die Stile kommen in eine eigene Datei `pfk-verguetung.css`, damit `pflegefachkraft.css` übersichtlich bleibt.
  - Die Icons Mond und Sonne kommen als Inline-SVG dazu.
- **Nachbarschaft:** Die Bühne ist Navy, direkt davor endet das Bento mit hellem Rahmen. Das Berlin-Banner, die nächste dunkle Fläche, kommt erst 2 Sektionen später. Damit stehen nicht zwei dunkle Bühnen hintereinander.

---

### 7 · Kontakt-Sektion entfernen

- `<PfkKontakt />` aus `berlin.astro` entfernen, `PfkKontakt.astro` löschen, `KONTAKT_SEKTION` und die zugehörigen CSS-Blöcke entfernen.
- `KONTAKT` (Telefon/WhatsApp) **bleibt** für Kopf und Schluss. Die Adresse bleibt nur im JobPosting-Schema (`jobLocation` ist dort Pflicht) und im Impressum.
- Vorher mit `grep '#kontakt'` prüfen, dass kein Anker mehr ins Leere zeigt.

---

### 8 · Reihenfolge des Baus (atomare Commits, jeweils `git commit -- <pfade>`)

1. Abschnitt 0: Bento öffnen (kein Commit).
2. Seitensprünge entfernen und Kontakt-Sektion raus (§ 5 + § 7): Daten, Bento, Start, Hero-Zweitknopf, berlin.astro.
3. Hero mobil entrümpeln (§ 3).
4. Einsatzorte-Leiste mit Icons und Animation (§ 4).
5. Vergütungs-Bühne (§ 6), dazu `leselinie.ts`.
6. Konzept-Abschnitt „Runde 3", Screenshots, neues Aufnahmeskript `scripts/pflegefachkraft-pruefung/aufnehmen-verguetung-takte.cjs`.

Nach jedem Schritt: `npx astro build`, ohne Pipe, damit der Exit-Code sichtbar bleibt. Der Vorschau-Server 4461 liefert danach den neuen Stand.

---

### 9 · Prüfung (schlank, aber sichtbar)

- **Maschine prüfen**, bevor gemessen wird: `uptime`, CPU-Idle, Swap.
- **`pruefen-mobil-und-links.cjs`:** CTA im ersten Bildschirm bei 4 Telefonhöhen. Die Link-Inventur muss zeigen, dass außer `#bewerbung`, tel, WhatsApp und den Pflichtangaben **kein** Link mehr übrig ist. Der Zähler muss gegenüber heute (28) fallen.
- **`pruefen-querwischen.cjs`:** Die Seite hat 0 seitlich scrollbare Behälter, auch mit der neuen Leiste und der Bühne.
- **Neues `aufnehmen-verguetung-takte.cjs`:**
  - fährt jeden Takt an und druckt `takt` und die Zahl
  - 1440×900, 390×664 und 375×553, jeweils WebKit und Chrome
  - dazu: Neuladen mitten in der Sektion, eine Aufnahme ohne JS, eine mit reduzierter Bewegung
- **Einsatzorte:** Einzelbilder vor, während und nach der Animation, Handy und Desktop.
- **Ansehen:** Alle Bilder sehe ich selbst an und lege sie unter `docs/screenshots/pfk-r3-*` ab. Danach öffne ich die Seite auf 4461 im Browser.
- **Aufräumen:** Den Server auf 4462 beende ich am Ende. 4461 läuft auf Owner-Wunsch weiter.

### 10 · Was bewusst NICHT passiert

- Kein Push, kein Merge, kein Deploy, noindex bleibt.
- Kein Eurobetrag, keine erfundene Zahl, kein „brutto = netto". PERSOS_STANDARD.md:337 nennt dafür die falsche Norm (§ 3 Nr. 31); das kommt zu Owner-Entscheidung O7.
- Die fremden Änderungen im Haupt-Checkout `~/dev/persos` fasse ich nicht an.

### Ergebnis Runde 3 (gemessen, 26.09.2026)

| Punkt | Stand | Beleg |
|---|---|---|
| Seitensprünge | Bento ohne 4 Textlinks, Start-Karten ohne Links, Hero ohne Zweitknopf, Kontakt-Sektion entfernt | `pruefen-mobil-und-links.cjs`: **17 Links (vorher 28), 0 führen weg, 0 Anker ohne Ziel** |
| Hero mobil | unter dem Foto nur die Bewertungszeile; CTA im 1. Bildschirm bei 360×640, 375×553, 390×664, 430×740 (WebKit + Chrome) | `pfk-r3-orte-handy-3200ms.jpg` |
| Einsatzorte-Leiste | 5 eigene Icons (`PfkOrtIcon.astro`), Einmal-Animation, 3 + 2 mobil | In-Page-Messung WebKit/Chrome: Kacheln blenden bei ~0,5–0,8 s ein, EKG zeichnet über 1,4 s; `pfk-r3-orte-*` |
| Vergütungs-Bühne | 6 Takte + Anlauf, Zahl zählt ab Takt 3 auf 60, Finale mit Foto + Zeinab E. | `aufnehmen-verguetung-takte.cjs` **GRÜN**: alle Takte in Chrome 1440×900, WebKit 390×664 und 375×553; ohne JS und reduzierte Bewegung aufgenommen; `pfk-r3-verg-*` |
| Querwischen | 0 seitlich scrollbare Behälter | `pruefen-querwischen.cjs` |

**Abweichung vom Konzept (beim Ansehen entschieden):** Vor Takt 3 zeigt die Bühne nicht „bis zu 0 %" (liest sich wie eine Nullaussage), sondern groß den Namen des Bausteins, der gerade wächst. Die Zahl erscheint erst in Takt 3 und zählt dann hoch. Auf dem Handy liegen die Chips in Takt 4 über der ganzen Bühnenbreite, die Säule tritt zurück (in der schmalen Spalte wären sie höher als die Bühne gewesen, gemessen 219 px bei 210 px Bühne).

**Offen:** WebKit meldet nach Neuladen mitten in der Bühne auf dem Handy Takt 5 statt 2 (Desktop korrekt). Der Treiber rechnet aus der tatsächlichen Lage; vermutlich stellt WebKit die Scrollposition vor dem Umbau der Höhen wieder her. Auf einem echten iPhone prüfen. Echte Geräte generell ungeprüft (nur WebKit-Emulation).

---

## Runde 4 (26.09.2026, Owner: „Extras kein Banger", „KI-Foto plus echte Bewertung, wir sind keine Betrüger") · gebaut, nicht live

Worktree `~/dev/persos-pflegefachkraft`, Branch `feat/pflegefachkraft-berlin`. **Nichts geht live**, die Seite bleibt noindex.
Runde 3 (Säule, Zahl 0 → 60) bleibt unverändert. Neu gebaut werden nur **Takt 4** („Und dazu") und **Takt 5** (Finale).

---

### 1 · Warum

| Owner sagt | Befund | Folge |
|---|---|---|
| Die vorletzte Bühne mit „Jede Minute bezahlt, Urlaubs- und Weihnachtsgeld …" ist kein Banger | Heute: 5 graue Pillen, alle gleichzeitig. Kein Moment, kein Bild, kein Grund zum Weiterscrollen | Jedes Extra bekommt **seinen eigenen Moment** auf der Bühne |
| KI-Foto plus echte Bewertung: „wir sind keine Betrüger" | Im Finale steht das Zitat von **Zeinab E.** (echt, Google) auf einem **KI-Foto**. Das liest sich, als wäre sie die Frau im Bild. Gemessen: Das ist die **einzige** Stelle der Seite mit dieser Paarung. Die Sternezeile im Hero ist eine Gesamtbewertung ohne Person und bleibt | **Foto und Zitat fliegen aus der Bühne.** Echte Bewertungen stehen weiter nur in der Bewertungs-Sektion, dort ohne Fotos |
| Danach soll „Dein nächster Schritt: Bewirb dich jetzt" kommen, „richtig geil" | Heute ist das ein Absatz mit Knopf im Text | Das Finale wird selbst die **Bewerbung**: Das Paket wird zur Bewerbungskarte, und der Knopf steht auf der Bühne |

**Die Geschichte der Bühne danach:** Erst entsteht dein Gehalt (Säule, 60 %). Dann packst du Extra für Extra dein Paket. Dann schließt sich das Paket zu deiner Bewerbung. Am Ende jedes Bogens steht **eine** Handlung.

---

### 2 · Scroll-Zeitachse (neu ab Takt 4)

```
 Takt  Punkt  Bühne (klebt)                                         Text (scrollt)
 ────  ─────  ────────────────────────────────────────────────────  ────────────────────────────
  0–3    –    wie Runde 3: Säule baut sich auf, Zahl zählt auf 60   Fundament … Zusammen
  4      0    Säule tritt zurück; Karte 1 „Jede Minute bezahlt"     UND DAZU · Liste, Zeile 1 hell
              fährt von unten in die Mitte, Uhr-Zeiger dreht einmal
  4      1    Karte 1 rutscht nach hinten; Karte 2 „Urlaubs- und    Zeile 2 hell
              Weihnachtsgeld" nach vorn, Sonne + Stern funkeln
  4      2    Karte 3 „BVG-Abo": Ticket wird abgestempelt           Zeile 3 hell
  4      3    Karte 4 „Altersvorsorge": Pflanze wächst aus dem Topf  Zeile 4 hell
  4      4    Karte 5 „Kita-Zuschuss": Bauklötze fallen aufeinander  Zeile 5 hell
              Zähler „5 von 5", der Stapel steht als Fächer
  5      –    FINALE: Die 5 Karten ziehen sich zusammen und werden   DEIN NÄCHSTER SCHRITT
              zur Bewerbungskarte. 3 Häkchen setzen sich, der        „Bewirb dich jetzt."
              Fortschritt läuft auf 100 %, orange Glut, Knopf        + Knopf + Mikrozeile
              [Jetzt bewerben →] auf der Bühne
```
Der Treiber bleibt `leselinie()`. Takt 4 nutzt seine **Punkte** (`data-punkt`): Jede Listenzeile im Text ist ein Punkt, und die Zeile an der Leselinie bestimmt die vordere Karte. Scrollweg in Takt 4: 5 × 34svh auf dem Desktop, 5 × 28svh auf dem Handy.

---

### 3 · Wortlaut am Platz (belegt, ohne „fair", ohne Gedankenstriche)

**Takt 4, Text**
- Kicker: **Und dazu**
- Satz: **Mehr als Gehalt. Fünf Extras, die mit dir unterschreiben.**
- Liste (= die 5 Punkte, jede Zeile mit kleinem Icon):

| # | Karte / Zeile | Unterzeile auf der Karte | Beleg |
|---|---|---|---|
| 1 | Jede Minute bezahlt | Minutengenau nach TV GVP. Auch die Übergabe. | `BENTO.navy` („ab der ersten Minute, nach TV GVP. Auch die Übergabe"), PERSOS_STANDARD.md:335 |
| 2 | Urlaubs- und Weihnachtsgeld | Zusätzlich zum Monatsgehalt. | jobsData.ts expandableBenefits (GKP) |
| 3 | BVG-Abo bei Vollzeit | Bus und Bahn in Berlin, bei Vollzeit komplett übernommen. | recruitingData.ts:104 |
| 4 | Betriebliche Altersvorsorge | Vorsorge fürs Alter, direkt über deinen Arbeitgeber. | jobsData.ts expandableBenefits |
| 5 | Kita-Zuschuss möglich | Für Eltern: Zuschuss zu den Betreuungskosten möglich. | jobsData.ts expandableBenefits |

Die Karten nennen **keine Beträge**.

**Takt 5, Text**
- Kicker: **Dein nächster Schritt**
- Groß: **Bewirb dich jetzt.**
- Absatz: Alles, was du hier gesehen hast, beginnt mit einer Bewerbung von 2 Minuten. Vor der Unterschrift bekommst du deine persönliche Gehaltssimulation.
- Knopf **[Jetzt bewerben →]** führt zu `#bewerbung`, darunter: Ohne Lebenslauf · Ohne Anschreiben · Antwort in 24 Stunden

**Takt 5, Bewerbungskarte auf der Bühne**
- Kopf „Deine Bewerbung", Marke „ca. 2 Minuten"
- Zeilen mit Häkchen:
  - Kontaktdaten
  - Qualifikation: Pflegefachkraft
  - Wunschdienste
- Fortschrittsbalken bis 100 %, darunter der Knopf **[Jetzt bewerben →]**
- **Keine Namen, keine Beispieldaten**, nur Feldnamen. Die Karte zeigt, was man ausfüllt, und behauptet nichts über andere.

---

### 4 · Wireframes

**Desktop 1440, Takt 4 · Punkt 2 (Karte 3 vorn)**
```
┌ Text (scrollt) ─────────────────┐  ┌──────────── Bühne (klebt, navy) ─────────────────────┐
│ 05 UND DAZU                     │  │  DEIN PAKET                         Extra 3 von 5    │
│ Mehr als Gehalt. Fünf Extras,   │  │                                      ● ● ● ○ ○       │
│ die mit dir unterschreiben.     │  │          ┌───────────────────────┐ ← Karte 2 (hinten)│
│                                 │  │        ┌─┴─────────────────────┐ │ ← Karte 1          │
│ ◷ Jede Minute bezahlt   (matt)  │  │      ┌─┴───────────────────────┴─┴┐                   │
│ ☀ Urlaubs- und Weihn.   (matt)  │  │      │  [Ticket-Icon 72px]         │  ▌ Säule matt     │
│ ▣ BVG-Abo bei Vollzeit  ◄ hell  │  │      │  BVG-Abo bei Vollzeit       │  ▌ (25 %) rechts  │
│ ♣ Altersvorsorge        (matt)  │  │      │  Bus und Bahn in Berlin,    │  ▌                │
│ ▦ Kita-Zuschuss         (matt)  │  │      │  bei Vollzeit komplett …    │                   │
└─────────────────────────────────┘  │      └─────────────────────────────┘                   │
                                     └──────────────────────────────────────────────────────┘
```
**Desktop, Takt 5 (Finale)**
```
┌ Text ───────────────────────────┐  ┌──────────── Bühne ───────────────────────────────────┐
│ 06 DEIN NÄCHSTER SCHRITT        │  │                ░░ orange Glut ░░                     │
│ Bewirb dich jetzt.     (44 px)  │  │        ┌─────────────────────────────────┐           │
│ Alles, was du hier gesehen …    │  │        │ Deine Bewerbung     ca. 2 Minuten│           │
│ [ Jetzt bewerben → ]            │  │        │ ✓ Kontaktdaten                   │           │
│ Ohne Lebenslauf · Ohne          │  │        │ ✓ Qualifikation: Pflegefachkraft │           │
│ Anschreiben · Antwort in 24 h   │  │        │ ✓ Wunschdienste                  │           │
└─────────────────────────────────┘  │        │ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 100 %     │           │
                                     │        │ [      Jetzt bewerben  →      ]  │ ← echter  │
                                     │        └─────────────────────────────────┘   Link    │
                                     └──────────────────────────────────────────────────────┘
```
**Handy 390×664, Takt 4 · Punkt 1**
```
┌──────────── 390 ────────────┐
│ Kopf (fest)                 │
├─ Bühne klebt (≈42svh) ──────┤
│ DEIN PAKET     Extra 2 von 5│
│   ┌─────────────────────┐   │  Säule ausgeblendet,
│  ┌┴────────────────────┐│   │  die Karte nimmt die
│  │ ☀ 56px               │   │  ganze Bühnenbreite
│  │ Urlaubs- und         │   │
│  │ Weihnachtsgeld       │   │
│  └─────────────────────┘    │
├─────────────────────────────┤
│ ◷ Jede Minute bezahlt (matt)│
│ ☀ Urlaubs- und Weihnachts-  │ ◄ Leselinie, hell
│   geld                      │
│ ▣ BVG-Abo …          (matt) │
└─────────────────────────────┘
```
**Handy, Takt 5:** Die Bewerbungskarte füllt die Bühne und zeigt die 3 Häkchen und den Balken. Der Knopf steht **im Text** in voller Breite, auf der kleinen Bühne wäre er doppelt. Bei 375×553 fallen die Marke „ca. 2 Minuten" und der Balken weg.

---

### 5 · Zustandstabelle (Takt 4 und 5)

| Element | T3 | T4 · Punkt j | T5 |
|---|---|---|---|
| Säule + Zahl | voll | Desktop: Säule matt (25 %) rechts, Zahl aus · Handy: beides aus | aus |
| Karte k < j | – | liegt hinten: `translateY(-14px·(j−k)) scale(1−0,05·(j−k))`, abgedunkelt | zieht zur Mitte, schrumpft, blendet aus |
| Karte k = j | – | vorn, volle Größe, Icon spielt seine Mikro-Animation | wie oben |
| Karte k > j | – | wartet unten: `translateY(48px)`, unsichtbar | aus |
| Zähler „Extra j+1 von 5" + 5 Punkte | – | läuft mit | aus |
| Textzeile j | – | hell, die anderen matt | – |
| Bewerbungskarte | aus | aus | steigt aus 0,92 auf, dann 3 Häkchen nacheinander (180 ms), Balken 0 → 100 % in 1,2 s |
| Glut hinter der Karte | aus | aus | blendet ein, **einzige Dauerbewegung**: langsames Atmen, entfällt bei reduzierter Bewegung |

**Die Icons** (eigene Duoton-SVGs wie `PfkOrtIcon`, viewBox 64): Uhr (Zeiger dreht einmal um 360°), Sonne + Stern (Strahlen ziehen, der Stern funkelt), Ticket (Stempel fällt mit „✓"), Topf mit Pflanze (der Stiel zeichnet sich, zwei Blätter öffnen sich), drei Bauklötze (fallen nacheinander aufeinander).

**Kartenfarben:** weiß mit farbigem Icon-Feld (sky, orange, sky, orange, sky). Auf der Navy-Bühne wirken helle Karten wie echte Karten in der Hand.

---

### 6 · Technik

- **Markup:** `PfkVerguetung.astro`
  - Das Finale-Foto, beide Zitate (`.pfk-vb__zitat`, `.pfk-vb__zitat-text`) und die Chips entfallen.
  - Neu kommen `.pfk-vb__paket` (Deck mit 5 `.pfk-vb__karte[data-karte=k]`, Zähler, Punkte), `.pfk-vb__bewerbung` (Karte mit Knopf) und in Takt 4 im Text `ol.pfk-vb__extras > li.pfk-vb__extra[data-punkt=k]`.
- **Icons:** neu `PfkExtraIcon.astro` nach dem Muster von `PfkOrtIcon.astro`; den Typ `ExtraIconName` in `pfk-icon-namen.ts`.
- **Daten:** In `VERGUETUNG` fallen `zitat` und `bildAlt` weg. `liste` wird zu `extras[] {icon, titel, text}`. Neu sind `finale {kicker, gross, text, karte {kopf, dauer, zeilen[]}, mikro}`.
  - Das JobPosting (`jobBenefits`) liest danach `extras.map(e => e.titel)`.
- **Treiber:** in `pflegefachkraft-seite.ts` bei `leselinie()` `punkt: '.pfk-vb__extra'` setzen, statt eines Platzhalters.
  - Das CSS schaltet Karten über `[data-takt="4"][data-punkt="j"]`. Die Stapellage kommt aus `--k` und `--j` per `calc()`.
  - Dafür setzt `wechsel(takt, punkt)` die Variable `--j` auf der Sektion (Punkt oder 4 in Takt 5).
- **CSS:** in `pfk-verguetung.css`
  - Chip-, Zitat- und Finale-Foto-Regeln raus, Paket- und Bewerbungs-Regeln rein.
  - Die Bewerbungskarte ist ein eigener Kasten.
  - Die Häkchen zeichnen per `stroke-dashoffset` mit `pathLength=1`.
  - Der Balken läuft per `transform: scaleX()`.
  - Nur `transform` und `opacity`, kein `animation-timeline`.
- **Knopf auf der Bühne:** ein echter `<a href="#bewerbung">`, `pointer-events` nur in Takt 5 an. Mobil ausgeblendet, dort gilt der Knopf im Text.
- **Ohne JS:** Die Liste der 5 Extras steht als Text, dazu Absatz und Knopf von Takt 5. Auf der Bühne steht die volle Säule mit 60 %. Deck und Bewerbungskarte sind ausgeblendet.
- **Aufräumen:** Das Foto `pfk-verguetung.webp` wird auf der Seite nicht mehr benutzt.
  - Import raus. Die Datei und ihr Eintrag in `bildherkunft.ts` bleiben (Herkunftsnachweis).
  - Hinweis im Konzept: Owner-Entscheidung O2 (Zitat auf dem Foto) ist damit erledigt, das Zitat entfällt.

---

### 7 · Bau-Reihenfolge (atomare Commits mit `git commit -- <pfade>`)

1. Daten und Icons (`PfkExtraIcon.astro`, `pfk-icon-namen.ts`, `VERGUETUNG`).
2. Takt 4 „Dein Paket": Markup, CSS, Punkt-Treiber.
3. Takt 5 „Bewirb dich jetzt": Bewerbungskarte, Foto und Zitat raus.
4. Prüfskript `aufnehmen-verguetung-takte.cjs` erweitern: Takt 4 fährt jeden Punkt 0–4 an und prüft `data-punkt`. Takt 5 prüft, dass der Bühnenknopf nach `#bewerbung` zeigt und auf dem Desktop klickbar ist. Neue Aufnahmen `pfk-r4-*`.
5. Konzept-Abschnitt „Runde 4" in `docs/KONZEPT-2026-09-26-pflegefachkraft-berlin.md`, Nachtrag im Handoff.

### 8 · Prüfung

- **Maschine prüfen**, danach `npx astro build` ohne Pipe, Exit 0.
- **`aufnehmen-verguetung-takte.cjs` muss grün sein:** alle Takte und alle 5 Punkte, in Chrome 1440×900 und in WebKit 390×664 und 375×553. Dazu ohne JS, reduzierte Bewegung und 1280×720 / 1920×1080.
- **`pruefen-mobil-und-links.cjs`:** 0 Links führen weg. Der Link-Zähler steigt um genau 1 (Bühnenknopf).
- **`pruefen-querwischen.cjs`:** 0 seitlich scrollbare Behälter. Der Fächer darf nicht über den Rand stehen.
- **Gegenprobe gegen den Owner-Einwand:** `grep` auf `zitat` in Bühne und Daten ergibt 0 Treffer, und die Bühne enthält kein `<picture>`.
- **Ansehen:** Jeden Punkt und das Finale sehe ich mir selbst an, Desktop und Handy. Danach öffne ich die Seite im Browser.

### 9 · Nicht Teil dieser Runde

- Kein Push, kein Merge, kein Deploy.
- Die Säule mit der 60 % (Takte 0–3) bleibt, wie sie ist.
- Die Bewertungs-Sektion weiter unten bleibt, dort stehen echte Bewertungen ohne Fotos.

### Ergebnis Runde 4 (gemessen, 26.09.2026)

| Punkt | Stand | Beleg |
|---|---|---|
| Takt 4 „Dein Paket" | 5 Karten, je Listenzeile eine; Stapel dahinter; Ablage „Im Paket" leuchtet mit | `aufnehmen-verguetung-takte.cjs`: Punkt 0–4 je `data-punkt` = vordere Karte, Chrome 1440×900, WebKit 390×664 und 375×553 |
| Takt 5 „Bewirb dich jetzt" | Bewerbungskarte mit 3 Häkchen, Balken, echtem Knopf (Desktop), Knopf im Text (alle) | Bühnenknopf: href `#bewerbung`, Desktop sichtbar und klickbar (`elementFromPoint`), Handy ausgeblendet |
| KI-Foto + echte Bewertung | aus der Bühne entfernt | Gegenprobe im Skript: 0 Bilder, kein „Zeinab"/„Google-Bewertung" in der Bühne; `grep` auf `zitat` in Bühne und Daten: 0 |
| Links | 18 (vorher 17, +1 Bühnenknopf), 0 führen weg | `pruefen-mobil-und-links.cjs` |
| Querwischen | 0 seitlich scrollbare Behälter | `pruefen-querwischen.cjs` |

**Beim Ansehen nachgebessert:** Die erste Fassung von Takt 4 setzte die Karte klein an den unteren Rand, darüber blieb die Bühne leer, und die abgeblendete Säule stand angeschnitten rechts. Deshalb:
- Die Karte steht jetzt groß in der Mitte, dahinter ein Lichthof.
- Die Säule ist ganz ausgeblendet.
- Neu ist die Ablage „Im Paket" mit 5 Plätzen.

**Aufnahmen:** `docs/screenshots/pfk-r4-verg-*`. Die `pfk-r3-verg-*-takt5` zeigen die verworfene Fassung mit Foto und Zitat und bleiben nur als Verlauf.

**Owner-Entscheidung O2** (Zitat auf dem Vergütungsfoto) ist damit erledigt, das Zitat entfällt.

---

## Runde 5 (26.09.2026, Owner: „keine Doppelung Karte + Liste", „Bühne weg, Logo, Knopf zentriert") · gebaut, nicht live

Worktree `~/dev/persos-pflegefachkraft`, Branch `feat/pflegefachkraft-berlin`. **Nichts geht live**, die Seite bleibt noindex.
Takte 0–3 (Säule, 60 %) bleiben. Neu: wie Takt 4 und 5 im **Text** laufen, dazu ein eigenes **Finale** nach der Bühne.

---

### 1 · Was der Owner beanstandet, und warum er recht hat

| Beanstandung | Befund | Regel daraus |
|---|---|---|
| „BVG-Abo bei Vollzeit" steht auf der Karte **und** darunter noch mal | Takt 4 zeigt jedes Extra zweimal: groß auf der Bühne, dazu die Liste im Text, die man zum Scrollen braucht | **Die Bühne erzählt, der Text wiederholt nicht.** In Takt 4 bleibt nur der Satz „05 Und dazu · Mehr als Gehalt …" stehen (klebt), und nur die Karten bewegen sich |
| Nach „Deine Bewerbung" kommt darunter noch mal „Dein nächster Schritt" | Finale-Text und Bewerbungskarte stehen nebeneinander, die Bühne bleibt dabei stehen | **Die Bühne verabschiedet sich.** Nach der Bewerbungskarte blendet sie aus, danach steht ein eigenes, zentriertes Finale |
| Oben das ausgeschriebene Persos-Logo, der Knopf zentriert | Das Finale steht heute links im Text, ohne Marke | Finale = **Logo → Kicker → „Bewirb dich jetzt." → Satz → Knopf in der Mitte** |

Nebenbefund: Die Bewerbungskarte zeigt „Wunschdienste". Das echte Formular (`KarriereBewerbung.tsx:48-50`) hat drei Schritte: **Basis · Beruf · Wünsche**. Die Karte übernimmt genau diese drei, damit sie nichts verspricht, was das Formular nicht abfragt.

---

### 2 · Scroll-Zeitachse neu

```
 Takt  Bühne (klebt)                              Text (scrollt bzw. klebt)
 ────  ─────────────────────────────────────────  ─────────────────────────────────────────
 0–3   unverändert: Säule, 60 %                    01 Fundament … 04 Zusammen
  4    Punkt 0–4: Karte für Karte nach vorn,       05 UND DAZU
       Ablage „Im Paket" leuchtet mit              „Mehr als Gehalt. Fünf Extras, …"
                                                   ► KLEBT, bis Karte 5 durch ist.
                                                     Darunter nur unsichtbarer Scrollweg
                                                     (5 × 30svh), keine Liste
  5    Bewerbungskarte: Basis ✓ Beruf ✓ Wünsche ✓  06 DEINE BEWERBUNG
       Balken läuft voll (KEIN Knopf mehr hier)    „In 2 Minuten erledigt. Ohne Lebens-
                                                   lauf, ohne Anschreiben."
  6    Ausklang: die ganze Bühne blendet aus       (leerer Scrollweg 40svh)
       (Handy: der klebende Rahmen samt Verlauf)
 ────  ─────────────────────────────────────────  ─────────────────────────────────────────
       FINALE (eigener Block, volle Breite, zentriert, KEINE Bühne mehr daneben)
         [ Persos Personal – Wortmarke, weiß ]
         DEIN NÄCHSTER SCHRITT
         Bewirb dich jetzt.
         Alles, was du hier gesehen hast, beginnt mit einer Bewerbung von 2 Minuten.
         Vor der Unterschrift bekommst du deine persönliche Gehaltssimulation.
                 [  Jetzt bewerben  →  ]        ← zentriert, groß
         ✓ Ohne Lebenslauf  ✓ Ohne Anschreiben  ✓ Antwort in 24 Stunden
```

---

### 3 · Wireframes

**Handy 390, Takt 4 (Punkt 2).** Der Satz klebt unter der Bühne, keine zweite Liste:
```
┌──────────── 390 ────────────┐
│ Kopf (fest)                 │
├─ Bühne klebt ───────────────┤
│ DEIN PAKET     Extra 3 von 5│
│  ┌ BVG-Abo bei Vollzeit ─┐  │
│  └───────────────────────┘  │
│   ◷ ☀ ▣ ♣ ▦  (Ablage)       │
├─ Satz klebt ────────────────┤
│ 05 UND DAZU                 │
│ Mehr als Gehalt. Fünf       │
│ Extras, die mit dir         │
│ unterschreiben.             │
│                             │  ← darunter nur Scrollweg
└─────────────────────────────┘
```
**Finale Desktop 1440 und Handy 390.** Beide zentriert:
```
┌─────────────────────────── navy, volle Breite ────────────────────────────┐
│                        ░░░ orange Glut ░░░                                │
│                   ⚕ Persos Personal   (Wortmarke weiß, 280 px)            │
│                        DEIN NÄCHSTER SCHRITT                              │
│                        Bewirb dich jetzt.        (64 px / Handy 40 px)    │
│         Alles, was du hier gesehen hast, beginnt mit einer Bewerbung …    │
│                     [      Jetzt bewerben   →      ]   (Handy: volle Breite)│
│           ✓ Ohne Lebenslauf   ✓ Ohne Anschreiben   ✓ Antwort in 24 Stunden │
└───────────────────────────────────────────────────────────────────────────┘
```
**Bewegung Finale** (einmal beim Hereinscrollen, am bestehenden Reveal-Beobachter `[data-pfk-reveal]`):
1. Die Glut blendet auf.
2. Das Logo steigt 16 px auf und wird scharf, per `opacity` und `transform`.
3. Kicker, Titel, Satz und Knopf folgen gestaffelt im Abstand von 90 ms.
4. Der Knopf bekommt **einmal** einen weichen Lichtimpuls, keine Dauerbewegung.

---

### 4 · Logo

- Vorhanden sind:
  - `src/assets/persos-logo.webp` (Wortmarke mit Emblem, **300 × 125 px**, freigestellt)
  - `logo-persos.png` (nur das Emblem, 1500 px, 3D)
- Eine Vektorfassung der Wortmarke gibt es **nicht** (gesucht in beiden Checkouts und im Repo).
- **Bau jetzt:** Die Wortmarke steht **weiß** auf navy (`filter: brightness(0) invert(1)`), 260 px breit auf dem Desktop und 220 px auf dem Handy. Auf Retina-Bildschirmen ist das leicht weich. Größer wird sie nicht, sonst verschwimmt sie.
- **Material angefordert:** Die Wortmarke als SVG, oder als PNG mit mindestens 1200 px Breite. Kommt sie, wird nur die Bilddatei getauscht.
- Das Logo ist **kein Link**, genau wie im Landing-Kopf, damit es nicht aus dem Funnel führt.

---

### 5 · Technik

- **Takt 4 im Text:** `PfkVerguetung.astro`
  - Kicker und Satz liegen in `.pfk-vb__klebt`, mit `position: sticky`.
    - Handy: `top` = Kopf + Rahmenhöhe (`calc(var(--kopf) + 42svh + 24px)`).
    - Desktop: `top: 40svh`.
  - Darunter folgen 5 `div.pfk-vb__extra[data-punkt]` mit `aria-hidden`, als reiner Scrollweg (Punkte der Leselinie), ohne Inhalt.
  - Die 5 Extras stehen als `ol.sr-only` für Screenreader und SEO. **Ohne JS** ist diese Liste sichtbar, weil dann nichts klebt.
- **Takt 5:** Den Knopf auf der Bühne (`.pfk-vb__bknopf`) entferne ich. Die Zeilen der Karte werden `Basis: Name und Kontakt`, `Beruf: Pflegefachkraft` und `Deine Wünsche`. Der Text von Takt 5 wird kurz: Kicker „Deine Bewerbung" plus „In 2 Minuten erledigt. Ohne Lebenslauf, ohne Anschreiben."
- **Takt 6:** ein leerer Schritt `article.pfk-vb__schritt--aus` (40svh) mit `aria-hidden`. Das CSS blendet bei `[data-takt="6"]` den `.pfk-vb__rahmen` samt Hintergrund aus (`opacity 0`, `scale .96`).
- **Finale:** neuer Block `.pfk-vb__finale` **nach** `.pfk-vb__raster`, noch in derselben Navy-Sektion, zentriert, `max-width 760px`.
  - Die Daten stehen in `VERGUETUNG.finale` (plus `logoAlt`).
  - Der Titel wird eine `h3`, der Knopf ist der bestehende `pfk-btn pfk-btn--orange`, groß (`min-height 60px`, Innenabstand 40).
  - Mikrozeile mit drei Häkchen.
- **Daten:** In `VERGUETUNG.takte` werden Takt 5 zu „Deine Bewerbung" und Takt 6 zum leeren Ausklang. `finale.karte.zeilen` werden an die Formularschritte angepasst.
- **Links:** Mit dem entfernten Bühnenknopf sinkt der Zähler wieder auf 17. Der Knopf im Finale ersetzt den Knopf aus Takt 5, 0 Links führen weg.

### 6 · Bau-Reihenfolge (atomare Commits mit `git commit -- <pfade>`)

1. Takt 4: Satz klebt, Liste raus, Scrollweg und Screenreader-Liste rein.
2. Takt 5 und 6: Bühnenknopf raus, Kartenzeilen nach Formular, Ausklang.
3. Finale mit Logo, zentriertem Knopf und Bewegung.
4. Prüfskript anpassen:
   - Takt 6 muss erreicht werden, und die Bühne hat dort Deckkraft 0.
   - Das Finale ist zentriert: Knopfmitte gleich Seitenmitte, auf ±2 px genau.
   - In Takt 4 sind die Extra-Titel **nicht** sichtbar im Text. Gegenprobe: `innerText` des Textschritts enthält „BVG" nicht.
5. Konzept „Runde 5", Aufnahmen `pfk-r5-*`, Nachtrag im Handoff.

### 7 · Prüfung

- **Build:** Maschine prüfen, dann `npx astro build` ohne Pipe, Exit 0.
- **Prüfskript:** `aufnehmen-verguetung-takte.cjs` muss grün sein: alle Takte 0–6 und alle Punkte, in Chrome 1440×900 und WebKit 390×664 und 375×553, dazu ohne JS und mit reduzierter Bewegung.
- **Telefonhöhen und Links:** `pruefen-mobil-und-links.cjs` muss grün sein, mit 0 Links, die wegführen.
- **Querwischen:** `pruefen-querwischen.cjs` muss 0 Treffer liefern.
- **Ansehen:**
  - Takt 4 auf dem Handy: Satz klebt, keine zweite Liste.
  - Takt 5: Karte ohne Knopf.
  - Takt 6: Bühne weg.
  - Finale: Logo scharf genug, Knopf mittig, bei 1440 / 1280 / 390 / 375.
  - Danach die Seite im Browser öffnen.

### 8 · Nicht Teil dieser Runde

- Kein Push, kein Merge, kein Deploy.
- Takte 0–3 bleiben unverändert.
- Ein Nachbau der Wortmarke in einer Schrift ist ausgeschlossen, das wäre eine gefälschte Marke.

### Ergebnis Runde 5 (gemessen, 26.09.2026)

| Punkt | Stand | Beleg |
|---|---|---|
| Takt 4 ohne Doppelung | Nur „05 Und dazu" klebt; die Liste ist mit JS nur für Screenreader da (1×1 px) | Skript: Liste im Text 1×1 in allen drei Größen |
| Takt 5 | Karte ohne Knopf, Zeilen Basis · Beruf · Wünsche (= Formularschritte) | Aufnahmen `pfk-r5-verg-*-takt5` |
| Takt 6 | Bühne blendet aus | Skript: Deckkraft des Rahmens 0,00 |
| Finale | Wortmarke weiß, „Bewirb dich jetzt.", Knopf mittig | Skript: Knopf- und Logomitte = Fenstermitte (720/195/188) |
| Links | 17, 0 führen weg | `pruefen-mobil-und-links.cjs` |
| Querwischen | 0 | `pruefen-querwischen.cjs` |

**Prüfer nachgeschärft:** Die Gegenprobe „keine Bilder in der Bühne" wurde durch die Wortmarke rot. Die Wortmarke ist kein Foto. Die Gegenprobe zählt jetzt `picture, img:not(.pfk-vb__logo)`.
**Material offen:** Die Wortmarke als SVG oder als PNG mit mindestens 1200 px Breite. Die Quelle ist heute 300 px breit und auf Retina leicht weich.
