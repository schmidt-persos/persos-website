# PLAN 28.09.2026 (Neufassung 2) — Ratgeber „Pflegereform 2026“: echter Blogbeitrag, der rankt

## 0. Context

**Warum neu:** Der Prototyp vom Vormittag (`1c07a71`, `1dc3af1`, Worktree `~/dev/persos-ratgeber`) ist eine eigene Landingpage mit
Blog-URL, kein Blogbeitrag. Ich bin vom Owner-Dossier (`~/Downloads/PERSOS_Pflegereform_Masterdossier.html`, „Umsetzung & QA“) abgewichen,
ohne es vorzulegen. Gemessen: nicht in Collection/Übersicht, kein `<article>`, keine sichtbare Breadcrumb, kein `<time>`, Text mit
`opacity:0`, 14 tote Anker, keine FAQ/Quellen, Schema ohne `image`/`author`, `noindex`, keine interne Verlinkung.

**Owner-Auftrag (28.09.):** Das Ding muss ranken. Semantisch vollständig, alle SEO/AEO-Regeln, Wording auf Experten-Niveau
(SEO + Marketing), **keine einzige Annahme über PERSOS**. Dossier ist verbindlich; Abweichungen nur offen vorgelegt.

**Owner-Entscheidungen:** Bühne bleibt **nur als Grafik neben immer sichtbarem Text** · Zusätze freigegeben: Stundenlohn-Check,
Fragen abhaken + Gesprächszettel, Formular im Artikel · alles andere exakt nach Dossier. Deploy-Sperre. Alles per du.

**Arbeitsgrundlage (Skills + Regeln):** Es gibt keinen eigenen SEO-Skill (weder global noch im Projekt). Verbindlich sind deshalb:
Skills `copywriting`, `copy-editing`, `cro`, `marketing-psychology` + Projektregeln `docs/SEO_STRATEGY.md`, `docs/SEO_SEMANTIK_INTERN.md`,
`docs/SEO_WAR_ROOM.md`, `docs/CONTENT_STRATEGY.md`, `PERSOS_STANDARD.md` + Dossier. Die 59-Punkte-Checkliste daraus (mit Fundstellen)
wird als `docs/ratgeber/SEO-CHECKLISTE-ratgeber.md` ins Repo gerettet und ist Abnahmekriterium.

---

## 1. SEO-Strategie (gemessen, nicht angenommen)

**SERP-Befund 28.09.** (Websuche, Näherung an google.de, keine Suchvolumina verfügbar → keine genannt):
- „Pflegereform 2026“, „Pflegeneuordnungsgesetz“: Angehörigen-Ratgeber, Kassen, BMG → Absicht passt nicht zu PERSOS, kein Primärziel.
- **Realistische Ziele:** „PNOG Tariftreue (ausgesetzt)“, „Tariftreue Pflege 2027“, „Pflegereform Pflegekräfte / Gehalt“.
  Dort gibt es genau einen Ratgeber aus Pflegekräfte-Sicht (pflegia.de, Stand 08.08., ohne Ministerwechsel, ohne Kabinettsstand).
  Kein Ergebnis erklärt die zwei Fristen korrekt (AOK schreibt „bis 2029“) → unser Differenzierungsmerkmal.
- Mitlaufend: „Pflegemindestlohn 2026/2027 Pflegefachkraft“ (Spezialseiten dominieren).

**Keyword-Karte** (Primär → Platz):
| Begriff | Title | H1 | 1. Absatz | H2 | Meta | Alt/OG |
|---|---|---|---|---|---|---|
| Pflegereform 2026 | ✓ | ✓ | ✓ | – | ✓ | ✓ |
| PNOG / Pflegeneuordnungsgesetz | ✓ (PNOG) | ✓ (PNOG) | ✓ (ausgeschrieben) | S04 | ✓ | – |
| Tariftreue (Pflege) / ab 2027 | ✓ | ✓ | ✓ | S04 | ✓ | – |
| Gehalt / Pflegekräfte | ✓ | ✓ | ✓ | S05 | ✓ | – |
| Pflegemindestlohn 2026/2027 | – | – | – | S05 (H2-Frage) | – | – |
Entitäten (je einmal erklärt, dann konsistent): Pflegeneuordnungsgesetz (PNOG), Referentenentwurf 05.06.2026, § 72 Abs. 3g SGB XI (Entwurf),
§ 72 Abs. 3a/3b SGB XI, § 82c SGB XI, GVWG/Tariftreue seit 2022, regional übliches Entlohnungsniveau, Veränderungsrate § 71 Abs. 3 SGB V,
7. PflegeArbbV, Pflegekommission, § 611a BGB, TVG, § 3b EStG, BMG, Carsten Linnemann (Minister seit 29.07.2026), Nina Warken (Entwurf),
DBfK, Strukturkommission. Jede mit Quelle.

**Title / H1 / Meta — Vorschläge (Copy des Owners wird geändert → Freigabe):**
- Title (≤ 60 inkl. „ | PERSOS“): **„Pflegereform 2026 (PNOG): Tariftreue & Gehalt | PERSOS“** (55)
- H1: **„Pflegereform 2026 (PNOG): Was die Tariftreue-Aussetzung für dein Gehalt bedeutet“**
  (bisher „Was der Streit für deinen Pflegejob bedeutet“ — „Streit“ trägt keine Suchabsicht; alte H1 bleibt als OG-Titel-Variante)
- Meta (150–155, mit Handlungsaufruf): „PNOG-Entwurf: Tariftreue ab 2027 ausgesetzt? Was für dein Gehalt gilt, welche Fristen wirklich
  drinstehen und welche 7 Fragen du Arbeitgebern stellst.“ (Länge beim Bau gemessen)
- Erster Absatz nennt „Pflegeneuordnungsgesetz (PNOG)“, „Tariftreue“, „ab 2027“ und die Kernantwort (≤ 100 Wörter, SEO_STRATEGY.md:60).

**Inhaltslücken, priorisiert (jeder Satz mit Primärquelle, als Copy-Vorschlag zur Freigabe):**
| # | Ergänzung | Sektion | ≈ Wörter | Quelle |
|---|---|---|---|---|
| 1 | **Gehaltsschutz:** Entwurf verbietet, die am 1.1.2027 gezahlte Entlohnung wegen der Nichtanwendung zu unterschreiten (§ 72 Abs. 3g S. 5 Entwurf) + neue FAQ „Kann mein Gehalt ab 2027 sinken?“ | S04, S09 | 140 | RefE S. 48, Begründung S. 192 f. |
| 2 | Deckel für Vergütungssteigerungen (Veränderungsrate § 71 Abs. 3 SGB V), Bericht an den Bundestag bis 31.12.2029, Wiederanwendung ab 2031 bzw. 2030 je Regel | S04 | 110 | RefE |
| 3 | Hintergrund Tariftreue: seit 2022 (GVWG), Zulassung nur mit Tarifbindung oder Tarifniveau (§ 72 Abs. 3a/3b), Refinanzierung § 82c, „regional übliches Entlohnungsniveau“ | S05 Begriffstabelle | 110 | Q05, gesetze-im-internet |
| 4 | Stand & Akteure: Entwurf unter Warken, Minister Linnemann seit 29.07., mehrfach verschobene Kabinettstermine, SPD-Position; geplantes Inkrafttreten 01.01.2027 | S03 | 110 | BMG, Ärzteblatt, Reuters/onvista 28.09., AOK |
| 5 | Pflegemindestlohn ab 01.07.2027 (16,95 / 18,26 / 21,58 €), Verordnung bis 30.09.2028, zusätzliche Urlaubstage, Pflegekommission; H2 „Wie hoch ist der Pflegemindestlohn 2026 und 2027?“ | S05 | 80 | BMG-PM 25.11.2025, BGBl. 2026 Nr. 58 |
| 6 | Begründung BMG vs. Gegenpositionen (DBfK, Diakonie, AOK), Zusammenhang GKV-Beitragssatzstabilisierungsgesetz | S03/S04 | 90 | BMG-FAQ, Verbände |
| 7 | FAQ neu: „Wann tritt die Pflegereform in Kraft?“, „Gilt die Tariftreue ab 2031 wieder?“, „Wie hoch ist der Pflegemindestlohn 2027?“, „Gilt der Pflegemindestlohn im Krankenhaus?“ | S09 | 180 | wie oben |
| – | **Nicht aufgenommen** (nicht belegt): Wirkung auf Leiharbeitskräfte (§ 72 Abs. 3a), allgemeiner Mindestlohn 13,90 € (ungeprüft), Gehaltsspannen Berlin (keine belastbare Quelle) | | | |
Umfang: Copy 1.630 Wörter + ≈ 820 → **≈ 2.450 Wörter** (Wettbewerber 2.500–3.000). Kein Füllen: jede Ergänzung beantwortet eine gesammelte Suchfrage.

**Stilregeln aus CONTENT_STRATEGY.md, die Copy-Stellen betreffen (Vorschlag zur Freigabe):** „Kein X, sondern Y“ verboten (CS:48) →
Copy-Zeilen 55, 69, 152, 174, 222 umformulieren; Weichmacher „mögliche/möglicher“ (158, 222) prüfen; § 3b EStG bleibt (Copy ist richtig,
PERSOS_STANDARD.md:337 „§ 3 Nr. 31“ ist falsch → als Defekt der alten Artikel gemeldet, nicht hier übernommen).

**Aktualität als Rankingvorteil:** Kabinett 30.09. war am 28.09. geplant, nicht gesichert. Nach dem Termin Status-Block + betroffene
Absätze aktualisieren, `updatedDate` setzen, Änderungsprotokoll füllen, Indexierung in der www-Property neu beantragen (Owner).

---

## 2. Keine Annahme über PERSOS — Beleg-Register

Alle 23 PERSOS-Aussagen der Copy sind im Repo geprüft (Datei:Zeile). Ergebnis:
- **Belegt (bleibt):** Pflegejob in Berlin · Qualifikation · Wünsche/Schichten/Einsatzplanung · Lara Recruiting-Beraterin · ohne Lebenslauf/
  Anschreiben (auch am Formular belegt) · kostenlos und unverbindlich · Herausgeber-Name · Personaldienstleistungen · Linkziele.
- **Geht über den Beleg hinaus → Owner/GF (Ben) bestätigt oder der Satz wird entschärft:**
  1. „…und die Vergütung persönlich besprechen“ (Copy 170) und „mit Lara … über die Vergütung“ (280) — steht nirgends.
     Fallback ohne Bestätigung: „…deine Einsatzwünsche und deine Arbeitszeiten persönlich besprechen“.
  2. „Weitere Leistungen richten sich nach Qualifikation, Berufserfahrung, Einsatzbereich und persönlicher Situation“ (174) — R06
     trennt: Zusatzleistungen „je nach Einsatz und persönlicher Situation“, Höhe der Gesamtvergütung „nach Qualifikation, Einsatzbereich
     und Berufserfahrung“. Fallback: beide Sätze getrennt, wörtlich nach `PayDisclaimerProvider.tsx:21`.
  3. Vergütungsmodell „Grundlohn und außertarifliche Bestandteile“ — Dossier verlangt ohnehin GF-Freigabe; gilt es für alle Berufsgruppen?
  4. Lara: noch zuständig? Foto für einen redaktionellen Artikel freigegeben (`bildherkunft.ts` sagt nur „eigenes Foto“)?
- **Nie übernehmen:** 24 h, 24/7, 48 h, 100 % vertraulich, bis 5.200 €, bis 60 %, „Persos Personal GmbH“ (falscher Name in LaraSection.tsx:46).
- **Bühne korrigiert** (meine Annahme war falsch; Repo: „Persos bleibt dein Arbeitgeber“, 5 Fundstellen). Neue Stationen, alle sachlich
  neutral, **NEU → Freigabe**: „Pflegekassen · Versorgungsvertrag und Vergütung“ → Ventil „Entwurf 2027–2030 / –2029“ →
  „Pflegeeinrichtung · Langzeitpflege“ → „Dein Arbeitgeber · die Einrichtung oder ein Personaldienstleister“ → Schloss „Dein Vertrag“ → „Du“.
  „Versicherte zahlen Beiträge“ entfällt (keine Quelle).

---

## 3. Aufbau (Dossier S01–S12) — technisch

Artikel = `src/content/blog/pflegereform-pflegekraefte.md` (Frontmatter + Markdown mit HTML-Blöcken), gerendert von
`src/pages/blog/[slug].astro` → Zweig `presentation: 'editorial'` → `src/components/blog/editorial/EditorialArtikel.astro`.

| ID | Wo | Inhalt |
|---|---|---|
| S01 | Layout | sichtbare Breadcrumb (`<nav aria-label="Breadcrumb">`), Eyebrow, H1, Intro, Meta: `<time datetime>` veröffentlicht/aktualisiert, Kategorie, Lesezeit (aus Wortzahl), Herausgeber, 2 Sprunglinks. Foto mobil ~52svh mit H1 darauf (Owner-Regel), Intro direkt darunter |
| S02 | MD `<div class="pe-status">` | Kernantwort + Status „Entwurf – noch nicht beschlossen“ + Inhaltsverzeichnis-Zeile |
| S03 | MD | H2 `#streit` + Ergänzung 4, 6 |
| S04 | MD + Bühne | H2 `#tarifregeln`, Absätze immer sichtbar, Bühne klebt darüber; Tabelle „geplant im Entwurf / heute“; Ergänzung 1, 2 |
| S05 | MD + Check | H2 `#gehalt`, Begriffstabelle (+3), Mindestlohn-Tabelle 2026 **und** 2027 (+5), Stundenlohn-Check |
| S06 | MD | H2 `#arbeitsalltag`, warmer Hinweis, Minister namentlich |
| S07 | MD + Zettel | H2 `#angebotscheck`, 7 × H3, Abhaken + Gesprächszettel, Druckansicht, weicher Link |
| S08 | MD `<div class="pe-angebot">` | „Arbeiten bei PERSOS“, H2 `#persos`, 4 Karten (nur belegte Sätze, §2), Zettel kehrt wieder |
| S09 | MD | H2 `#fragen`, 6 + 5 neue `<details>`; FAQPage-JSON-LD aus denselben Daten (kein Rich-Result-Versprechen) |
| S10 | MD + Layout | H2 `#quellen`, Copy-Text, Register Q01–Qnn aus Frontmatter `sources` (Anker `q-Q01`…), Änderungsprotokoll, Transparenzhinweis |
| S11 | Layout | 2 Karten + Themenlinks |
| S12 | Layout | Lara (nach Freigabe §2.4) + Qualifikation zuerst + `KarriereBewerbung` `client:visible` |
Sidebar ≥ 1200 px: serverseitiges Inhaltsverzeichnis aus `headings` + Sidebar-Mikrocopy der Copy. 768–1199: TOC vor dem Artikel.
< 768: `<details>` „Inhalt dieses Artikels“. Quellenkürzel → `<sup class="pe-q"><a href="#q-Q04">`, jedes Ziel existiert.

**Interne Verlinkung (Dossier §6 + PERSOS_STANDARD.md:302 + SEO_WAR_ROOM.md:88), Ziele mit `/` am Ende:**
raus: `/pflegekraefte/` („Pflegejobs bei PERSOS ansehen“), `/pflegekraefte/#bewerbung` nur als Ausweich (Formular steht im Artikel),
`/berlin/pflege-zeitarbeit/` (Pflicht laut Standard), `/recruiting/altenpfleger/` („Jobs in der Altenpflege“, Langzeitpflege = SGB XI),
`/jobs/job-als-examinierte-altenpfleger-in-ap/`, `/ueber-uns/`, `/kontakt/`. Nicht: noindex-Seiten, alte Artikel mit „60 %“/„§ 3 Nr. 31“.
rein: Blog-Übersicht (automatisch über Collection), Abschnitt auf `/pflegekraefte` mit Anker „Was die Pflegereform für Pflegekräfte
bedeutet“ (Dossier §6), Berlin-Seite.

**Strukturierte Daten:** Organization (global) · BlogPosting (headline, description, image ≥ 1200 px, author = Organization,
publisher mit Logo, datePublished = echtes Datum, dateModified, mainEntityOfPage, about/mentions für PNOG, SGB XI, PflegeArbbV) ·
BreadcrumbList · FAQPage. Kein JobPosting, kein Rating, kein erfundener Autor (Widerspruch SEO_SEMANTIK_INTERN „namentlicher Autor“
vs. Dossier → Dossier gilt: Organisation, Person erst nach realer Mitwirkung).
Meta: `og:type=article`, `article:published_time/modified_time`, eigenes `og:image` 1200×630, `max-image-preview:large`, Canonical www mit `/`,
Title mit „ | PERSOS“, in Sitemap, indexierbar beim Livegang.

**Bühne, Check, Zettel, Formular:** wie Neufassung 1 — Module in `<template>`, per Skript in Platzhalter unterhalb des ersten Bildschirms;
ohne JS ist der Artikel vollständig; Bühne `aria-hidden`, Text nie versteckt; Treiber `leselinie.ts`; Check ohne Senden, GA4 ohne Beträge;
Zettel `sessionStorage`; Formular `variante="landing"` + `persos:berufsgruppe` nur mit Werten aus `BERUFSGRUPPEN`; eine mobile Leiste ab S07;
FloatingCTA aus über Prop `hideFloatingCTA`.

**Dateien:** `src/content/config.ts` (presentation, heroAlt, relatedSlugs, sources nach Dossier §2; + `intro` optional — gemeldet) ·
`src/content/blog/pflegereform-pflegekraefte.md` · `src/pages/blog/[slug].astro` (Zweig + ogImage/dateModified für alle) ·
`src/components/blog/editorial/*` · `src/styles/persos-editorial.css` (Dossier-Datei liegt nicht vor → nach Spezifikation §2–§4) ·
`src/layouts/BaseLayout.astro` (Props `skipIntro`, `hideFloatingCTA`, `ogType`; Pfadlisten-Einträge zurücknehmen) · `src/lib/analytics.ts`
(`article_cta_click`, `rg_check`, `rg_zettel`) · `KarriereBewerbung.tsx` (Listener) · `src/pages/pflegekraefte.astro`-Linkabschnitt ·
`astro.config.mjs` (Sitemap-Ausschluss raus) · `scripts/gate-blog-semantik.mjs` (neu).
**Verworfen/gelöscht:** eigene Route `src/pages/blog/pflegereform-pflegekraefte.astro`, `src/data/ratgeber-pflegereform.ts`, `RgHero/RgWichtig/
RgStreit/RgText`, Status-Zeitleiste (war erfunden), Station „Versicherte“.

---

## 4. Reihenfolge

1. **Retten:** Plan → `docs/KONZEPT-2026-09-28-ratgeber-pflegereform.md` (ersetzt v1), Checkliste → `docs/ratgeber/SEO-CHECKLISTE-ratgeber.md`,
   SERP-/Beleg-Befunde → `docs/ratgeber/RESEARCH-2026-09-28-serp-und-belege.md`. Memory-Feedback „Owner-Plan hat Vorrang, Abweichungen
   vorab als Abweichung vorlegen; keine Annahmen über den Kunden“.
2. **Copy-Freigabeseite (vor dem Text-Bau):** `docs/ratgeber/FREIGABE-2026-09-28-copy.html` — je Änderung: Sektion, bisheriger Wortlaut,
   Vorschlag, Grund (Keyword/Frage/Regel), Quelle; dazu die 4 GF-Fragen aus §2 mit Fallback-Wortlaut und die neuen Bühnen-Beschriftungen.
   Per `open` zeigen. **Bau des Textes erst nach Owner-Antwort.**
3. Parallel (hängt nicht am Wortlaut): Gate zuerst (`gate-blog-semantik.mjs` muss auf `1dc3af1` **rot** sein), Aufräumen, Schema,
   Editorial-Layout, Quellenregister, Schema-Ausgabe, BaseLayout-Props.
4. Nach Freigabe: Markdown-Artikel → Gate grün, Aufnahmen → Module (Bühne, Check, Zettel, Formular) → Aufnahmen je Modul.
5. Owner-Vorschau. Push/Deploy nur auf Owner-Wort; davor Fakten an Primärquellen neu (Kabinett 30.09.), `pubDate` = echtes Datum.

## 5. Verifikation
- `gate-blog-semantik.mjs` gegen `dist/`: in `/blog/`-Übersicht · genau ein `<h1>` · `<article>` · sichtbare Breadcrumb · `<time datetime>` ·
  keine Überschriftensprünge · jeder `#anker` existiert · BlogPosting mit image/author/datePublished/dateModified · FAQPage = sichtbare FAQ ·
  Canonical www mit `/` · `og:image` ≠ Standard · `og:type=article` · robots index · in Sitemap · Title ≤ 60 mit Marke · Meta 150–160 ·
  Primärbegriffe in Title/H1/erstem Absatz · kein Artikeltext `hidden`/`opacity:0` im Ausgangs-HTML · keine verbotenen Aussagen
  (60 %, 24 h, 24/7, 5.200 €, „§ 3 Nr. 31“, „Persos Personal GmbH“) · keine „Kein X, sondern Y“-Muster · keine Em-Dashes.
  Strikt für editorial, alte Artikel als „Altlast“ gezählt. **Gegenprobe:** rot auf `1dc3af1`, grün nach dem Bau.
- `curl` Gliederung + Wortzahl (≈ 2.450) + JSON-LD durch den Rich-Results-Test-Validator des Projekts, falls vorhanden, sonst schema.org-Prüfung.
- Playwright Chrome + WebKit + Firefox: 1440 / 1024 / 768 / 390×844 / 375×553; Bühne je Takt; ohne JS; reduzierte Bewegung; Druck-PDF ansehen.
- `npm run vorflug` einmal auf dem Auslieferungsstand. Lighthouse erst bei gesunder Maschine.

## 6. Offene Owner-Punkte (EINE Nachricht, als Freigabeseite §4.2)
1. Copy-Änderungen (Title, H1, Meta, erster Absatz, Ergänzungen 1–7, Stil-Umformulierungen).
2. Ben bestätigt: Vergütung im Gespräch/mit Lara · Leistungssatz · Vergütungsmodell für alle Berufsgruppen · Lara zuständig + Foto freigegeben.
3. Neue Bühnen-Beschriftungen, Tabelle „geplant / heute“, Check-/Zettel-Texte.
4. `persos-editorial.css` vorhanden? · Search Console: Property-Menü + www-Exporte (Teil B).

---
Teil A (offen aus letztem Chat): Bericht `ads_kosten_je_conversion_eur`, `absender`/`empfaenger`, www-GSC-Export; Paket 1 erst nach Beauftragung.
Teil B (Search Console, gemessen): Website sauber auf www; Exporte stammen aus der Property ohne www; nur www/Domain-Export zeigt echte Zahlen.
