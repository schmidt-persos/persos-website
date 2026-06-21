# SEO War Room: persos-personal.de

Aggressive, datengestuetzte Wettbewerbsanalyse fuer Persos Personal Services (Pflege-Zeitarbeit Berlin).

- **Erstellt:** 2026-06-17
- **Eigene Domain:** persos-personal.de
- **Markt:** Berlin und Bezirke, sekundaer DACH
- **Datenbasis:** Live-SERP-Recherche (google.de-Index, abgerufen 2026-06-17) + Codebase-Audit. Keine Search-Console- oder Ahrefs/Sistrix-Exporte. Alle Suchvolumina und exakten Rankingpositionen sind daher mit `[DATEN NOETIG]` markiert.

**Lesehinweis zur Methode.** Fakt = live verifiziert mit Quelle und Datum. Hypothese = Schlussfolgerung mit Begruendung. SERP-Positionen, SERP-Features (Local Pack, Google for Jobs, KI-Uebersicht) und Suchvolumina waren mit dem eingesetzten Such-Tool nicht aus Berliner Perspektive verifizierbar und sind durchgaengig als `[DATEN NOETIG]` gekennzeichnet. Die strukturellen Aussagen (wer besetzt welchen Cluster, welche Seitentypen, welche Schema-Nutzung) sind belastbar, weil sie aus URL-Strukturen und Live-HTML abgeleitet sind, nicht aus Rankingpositionen.

---

## 1. Executive Summary

1. Persos hat die **beste On-Page-Substanz im Feld** (FAQPage- und JobPosting-Schema, echte Gehaltstabelle, 10er-FAQ auf der Berlin-Seite), rankt aber bei keiner einzigen getesteten generischen Suche organisch sichtbar. Das Problem ist nicht der Content, sondern Autoritaet, Indexabdeckung und fehlende dedizierte Zielseiten.
2. Die **Beruf-mal-Bezirk-Ebene ist praktisch unbesetzt**: in sieben Bezirks-Stichproben tauchte keine programmatische Bezirksseite eines Zeitarbeits-Wettbewerbers auf, nur Aggregator-Filter und Berlin-Generik. Groesster Hebel, aber mit Doorway-Page-Risiko, deshalb mit Qualitaets-Gate.
3. Die SERP zerfaellt in **zwei getrennte Welten**: "zeitarbeit/leasing"-Keywords gehoeren echten Personaldienstleistern (hier ist Persos platzierbar), "jobs/stellen"-Keywords gehoeren Jobportalen plus Google for Jobs (hier gewinnt nur strukturierte JobPosting-Auszeichnung, keine klassische Landingpage).
4. In **KI-Antworten und "beste/seriose"-Listicles ist Persos komplett unsichtbar**; die neutrale Zitierquelle des Marktes ist medwing.com. Persos fehlt in allen drei gefundenen Vergleichsartikeln und auf der Vergleichsplattform provenservice.de.
5. Die **Kundenseite (B2B) hat keine rankende Zielseite**: Persos rankt fuer Bewerber-Begriffe, aber fuer "Leasing", "Arbeitnehmerueberlassung" und "Personaldienstleister Pflege Berlin" gewinnen Wettbewerber mit eigenen "Fuer Kunden"- und "Leasing"-Unterseiten (medical-care-personalservice, heidacare, op-med).

---

## 2. Eigen-Audit

Quelle der Codebase-Fakten: Repository persos-personal.de, geprueft 2026-06-17.

### Staerken (Fakt)

- **Strukturierte Daten ueber dem Marktniveau.** Vorhanden: Organization mit AggregateRating (4.9, 37 Bewertungen), LocalBusiness, JobPosting auf Jobseiten, FAQPage auf Job-/Recruiting-/Berlin-Seiten, BreadcrumbList, Article auf Blog, Service auf B2B-Seiten. Belege: `src/layouts/BaseLayout.astro`, `src/pages/jobs/[slug].astro`, `src/pages/berlin/pflege-zeitarbeit.astro`. Die meisten Wettbewerber haben kein FAQPage- und kein JobPosting-Markup (siehe Abschnitt 4).
- **Technisch sauber.** Astro `output: 'static'`, HSTS und strikte CSP in `vercel.json`, LCP-Preloads in `BaseLayout.astro`. `PERSOS_STANDARD.md` nennt Desktop-Lighthouse 100, 0 CLS.
- **Zitierfaehige Berlin-Landingpage.** `/berlin/pflege-zeitarbeit/` hat 10er-FAQ im Q&A-Format, Gehaltsvergleichstabelle, konkrete Zahlen (200+ Einrichtungen, 120.000+ Schichten laut Live-Seite, abgerufen 2026-06-17). Genau das Format, aus dem KI-Engines zitieren.
- **Saubere Zielgruppentrennung im Seitenbaum.** Kandidaten: `/pflegekraefte`, `/jobs/*`, `/recruiting/*`, `/berlin/*`. Kunden: `/einrichtungen`, `/einrichtungen/*`.
- **Programmatisches Fundament steht.** 35 Jobseiten aus `src/data/jobsData.ts`, Geo-Template `/berlin/pflege-zeitarbeit` mit BezirkGrid-Komponente bereits vorhanden. Die Maschine fuer Skalierung existiert, sie wird nur nicht ausgefahren.

### Schwaechen (Fakt)

- **Generische Unsichtbarkeit.** Bei keiner der getesteten Money- oder Discovery-Suchen erscheint persos-personal.de organisch (Quelle: WebSearch 2026-06-17). Persos rankt nur bei markenhaltiger Suche. Hypothese: zu wenig Off-Page-Autoritaet plus fehlende dedizierte Zielseiten je Cluster.
- **Blog massiv unterentwickelt.** Nur 3 Posts (`src/content/blog/`), kein Redaktionsplan. medwing.com bespielt denselben Markt mit hunderten Ratgeber-Artikeln und einem Gehaltsatlas.
- **Recruiting-Funnel halb ausgebaut.** `src/data/recruitingData.ts` definiert 5 Berufe, aber nur 3 stehen in Sitemap und Footer. 2 Berufsseiten sind potenziell verwaist (kein interner Link, nicht in Sitemap).
- **Keine Beruf-mal-Bezirk-Seiten** trotz vorhandenem BezirkGrid und 12-Bezirk-Idee in `PERSOS_STANDARD.md`. Das groesste offene Feld bleibt ungenutzt.
- **E-E-A-T-Luecken.** Blog-Autor ist die Organisation, keine namentlichen Autoren. Die statisch gezeigten Google-Reviews sind nicht als Review-Schema ausgezeichnet. Keine Case Studies.

### Quick Wins (sofort, geringer Aufwand)

| # | Massnahme | Beleg / Ort | Erfolgsmessung |
|---|---|---|---|
| QW1 | **Host-Kanonisierung pruefen.** Code nutzt durchgaengig non-www (`astro.config.mjs`, `public/sitemap.xml`, `public/robots.txt`), aber Google zeigt `www.persos-personal.de`-URLs (Quelle: WebSearch 2026-06-17). Sicherstellen, dass www per 301 auf non-www geht und Canonicals greifen. | `vercel.json` Redirects, `BaseLayout.astro` Canonical | In GSC nur eine Host-Variante indexiert |
| QW2 | **Sitemap vervollstaendigen.** Sitemap listet 51 URLs, davon 33 Jobseiten, obwohl 35 Jobs existieren. 2 Jobseiten fehlen, ebenso 2 der 5 Recruiting-Seiten. | `public/sitemap.xml` vs. `src/data/*` | Alle indexierbaren Seiten in Sitemap, lastmod aktuell |
| QW3 | **Sitemap automatisieren.** Aktuell manuell gepflegt, lastmod pauschal 2026-04-11. `@astrojs/sitemap` ist installiert, aber die statische Datei ueberschreibt den Nutzen. | `astro.config.mjs`, `public/sitemap.xml` | Sitemap baut automatisch, echte lastmod |
| QW4 | **Review-Schema ergaenzen.** Die vorhandenen Google-Reviews als `Review`/`AggregateRating` auf der relevanten Seite auszeichnen. | `src/components/shared/GoogleReviewsSection.tsx` | Rich-Result fuer Bewertungen im Rich-Results-Test |
| QW5 | **Selbsteintrag in Verzeichnissen/Listicles.** provenservice.de bietet kostenlosen Selbsteintrag; wlw.de rankt fuer Arbeitnehmerueberlassung. | Extern | Eintrag live, Verweis-Link gesetzt |

### Schaerfung: Kannibalisierungs- und Index-Hygiene-Karte

Risiko der Selbstkonkurrenz zwischen den noindex-Ads-Seiten und organischen Seiten. Fakt aus Codebase: 5 Ads-Seiten stehen auf noindex (`/pflege-jobs-berlin`, `/zeitarbeit-pflege-berlin`, `/pflegeleasing-berlin`, `/krankenschwester-berlin`, `/krankenpfleger-berlin`), Disallow-Liste in `robots.txt` umfasst Quiz und interne Seiten.

| Keyword-Intent | Soll-Zielseite (organisch) | Kollidiert mit | Status |
|---|---|---|---|
| zeitarbeit pflege berlin | `/berlin/pflege-zeitarbeit` | `/zeitarbeit-pflege-berlin` (Ads, noindex) | OK, solange Ads-Seite noindex bleibt. Pruefen, dass sie nicht doch in Sitemap steht. |
| pflege jobs berlin | `/pflegekraefte` | `/pflege-jobs-berlin` (Ads, noindex) | OK, gleiche Bedingung |
| krankenpfleger berlin | organisch keine dedizierte Seite | `/krankenpfleger-berlin` (Ads, noindex) | **Luecke**: kein indexierbares organisches Pendant |
| pflegeleasing berlin (B2B) | keine rankende B2B-Seite | `/pflegeleasing-berlin` (Ads, noindex) | **Luecke**: B2B-Intent ohne organische Zielseite |

Hypothese: Es gibt aktuell keine echte Kannibalisierung, weil die Konkurrenzseiten auf noindex stehen. Das Risiko entsteht erst, wenn organische Beruf-Berlin-Seiten gebaut werden und versehentlich denselben Slug-Raum wie die Ads-Seiten treffen. Regel: organische Beruf-x-Bezirk-Seiten bekommen einen eigenen Pfad (z.B. `/pflege-jobs/{bezirk}` oder `/berlin/{bezirk}/{beruf}`), niemals den Ads-Slug.

`[DATEN NOETIG]`: tatsaechliche Index-Abdeckung und Doppel-Indexierung (www vs. non-www) ueber Google Search Console, Bericht "Seiten" und "Leistung".

### Schaerfung: Woche-0-Baseline (vor Start erheben)

Ohne Startwerte ist spaeter kein Fortschritt beweisbar. Diese Werte einmalig erfassen und datieren.

| Metrik | Wie erheben | Wert am 2026-06-17 |
|---|---|---|
| Indexierte Seiten | `site:persos-personal.de` in Google, plus GSC Indexabdeckung | `[DATEN NOETIG]` |
| Host-Variante im Index | `site:` Stichprobe www vs. non-www | www sichtbar in SERP, Code non-www → Konflikt-Verdacht |
| Brand-SERP | Suche "persos personal" | Persos rankt #1 (Fakt, 2026-06-17) |
| Generische Sichtbarkeit | 6 Money-Keywords manuell, Position notieren | nicht in Top-Sicht (Fakt), exakt `[DATEN NOETIG]` |
| Google for Jobs Praesenz | mobil/logged-out je "jobs/stellen"-Keyword | `[DATEN NOETIG]` |
| Google Business Profile | GBP-Status, Reviewzahl, Kategorien | `[DATEN NOETIG]` |
| KI-Sichtbarkeit | 5 Discovery-Fragen in ChatGPT/Perplexity/Gemini, Zitate zaehlen | Persos in 0 von 5 generischen Google-SERPs (Fakt), KI-Engines `[DATEN NOETIG]` |

### Schaerfung: Interner Link-Graph (aus Codebase, nicht geraten)

- **Autoritaets-Hubs:** `/pflegekraefte` (Header, Footer, viele CTAs), `/einrichtungen`, `/blog`. Hier sammelt sich interne Linkkraft.
- **Verwaiste Kandidaten:** 2 der 5 Recruiting-Seiten in `recruitingData.ts` ohne Footer-/Sitemap-Link. 2 Jobseiten fehlen in der Sitemap.
- **Schwache Linkfuehrung:** Jobseiten verlinken auf Recruiting-Seiten, aber kaum zurueck in thematische Job-Listen. Blogposts verlinken pauschal auf `/pflegekraefte`, nicht auf thematisch passende Jobs (z.B. GKP-Gehaltsartikel → GKP-Jobseite). Keyword-arme Ankertexte ("Ratgeber & Blog", "Personal anfragen").
- **Empfehlung:** thematische interne Verlinkung Blog → passende Job-/Recruiting-Seite mit keyword-reichem Ankertext; Job-Detail → Bezirks-Hub und Berufs-Cluster.

---

## 3. Keyword-Universum

Matrix nach Cluster, Intent und Zielgruppe. Volumina durchgaengig `[DATEN NOETIG]` (kein Tool-Zugang); SERP-Features als Hypothese aus den Live-Beobachtungen, exakte Bestaetigung `[DATEN NOETIG]`. Geschaeftswert nach kalibrierter Skala aus Abschnitt 7.

### Kandidaten (Zielgruppe A)

| Cluster | Beispiel-Keywords | Intent | SERP-Feature (Hypothese) | Geschaeftswert | Volumen |
|---|---|---|---|---|---|
| Zeitarbeit-Marke | pflege zeitarbeit berlin, zeitarbeit pflege berlin | transaktional, Anbieter | Local Pack, KI-Uebersicht | 5 | `[DATEN NOETIG]` |
| Job generisch | pflege jobs berlin, krankenpfleger jobs berlin | transaktional, Stelle | Google for Jobs | 4 | `[DATEN NOETIG]` |
| Beruf-spezifisch | altenpfleger berlin stellen, intensivpflege stellen berlin, GKP berlin | transaktional, Stelle | Google for Jobs | 5 | `[DATEN NOETIG]` |
| Beruf x Bezirk | pflege jobs charlottenburg, altenpflege neukoelln, krankenpfleger mitte | transaktional, lokal | Google for Jobs, Local Pack | 4 | `[DATEN NOETIG]` |
| Gehalt/Ratgeber | gehalt pflegekraft berlin, wo am meisten verdienen pflege | informational | Featured Snippet, KI-Uebersicht, PAA | 3 | `[DATEN NOETIG]` |
| Vertrauen/Wahl | seriose zeitarbeit pflege, wunschdienstplan pflege | kommerziell-informational | KI-Uebersicht, PAA | 4 | `[DATEN NOETIG]` |

### Kunden (Zielgruppe B)

| Cluster | Beispiel-Keywords | Intent | SERP-Feature (Hypothese) | Geschaeftswert | Volumen |
|---|---|---|---|---|---|
| Leasing | pflegeleasing berlin, leasing pflegekraefte berlin | transaktional B2B | Local Pack | 5 | `[DATEN NOETIG]` |
| Arbeitnehmerueberlassung | arbeitnehmerueberlassung pflege berlin | transaktional/informational B2B | KI-Uebersicht, PAA | 4 | `[DATEN NOETIG]` |
| Personaldienstleister | personaldienstleister pflege berlin, zeitarbeitsfirma pflege berlin | kommerziell B2B | Verzeichnis (wlw), Local Pack | 5 | `[DATEN NOETIG]` |
| Vermittlung | pflegepersonal berlin vermittlung | gemischt (B2B + B2C-Stoerung) | Local Pack | 3 | `[DATEN NOETIG]` |

**Wichtig (Fakt aus Recherche):** "pflegekraefte fuer klinik finden berlin" ist als B2B-Ziel-Keyword ungeeignet. Die SERP wird von Jobboersen und Privatpflege dominiert, Google liest "finden" als Jobsuche. Nicht darauf optimieren.

---

## 4. Wettbewerber-Mapping

Wer besitzt welchen Cluster, mit Moat-Einschaetzung. Alle Domains live gesehen 2026-06-17 (Quelle: WebSearch/WebFetch); Positionen `[DATEN NOETIG]`.

### Besitz-Tabelle nach Cluster

| Cluster | Wer besitzt ihn | Seitentyp | Warum | Moat |
|---|---|---|---|---|
| Zeitarbeit (Kandidat) | vitago-personal.de, jobsintime-medical.de, tricuraflex.de, maskemed.de, alpha-med.org, care-by-call.de, connect-medical.de, nora-zeitarbeit.de, pflegeagenten.de | Anbieter-Startseiten + Keyword-Landingpages | Anbieter-Intent, Aggregatoren fast abwesend | Niedrig: duenne On-Page, kein FAQPage-Schema. In 1 Woche einholbar |
| Jobs/Stellen (Kandidat) | Indeed, Stepstone, meinestadt, kimeta, jooble, pflegernetz, workbee, medi-karriere | Aggregator-Listen + Google for Jobs | Domain-Autoritaet + strukturierte Stellen | Hoch (Autoritaet), aber via Google for Jobs umspielbar |
| Direkte Arbeitgeber (Kandidat) | drk-kliniken-berlin.de, vivantes.de, gip-intensivpflege.de, johannesstift-diakonie.de | Karriereseiten | Markenrelevanz + lokale Stellen | Strukturell (eigene Stellen), nicht direkt angreifbar |
| Beruf x Bezirk | praktisch niemand; nur Aggregator-Filter (stellenangebote.info-Muster) | programmatische Filter-URLs | kein echter Bezirks-Content im Markt | **Offen.** Kein Anbieter besetzt es |
| Leasing/B2B | maskemed.de, medical-care-personalservice.de (`/fuer-kunden/berlin`), heidacare.de (`/leasing-pflegekraefte`), op-med.de, komorebi-pflegeleasing.de, medstar-leasing.de | dedizierte B2B-/Leasing-Seiten + Exact-Match-Domains | eigene Kundenseiten matchen den Intent | Niedrig bis mittel: meist duenner Content |
| Verzeichnis (B2B) | wlw.de | B2B-Lieferantenverzeichnis | Verzeichnis-Autoritaet | Mittel: per Eintrag nutzbar |
| KI-/Ratgeber-Zitate | medwing.com | Magazin + Gehaltsatlas + programmatische Jobs | redaktionelle Autoritaet, Datenasset | **Hoch, strukturell.** Nicht frontal angreifbar |
| Listicles "beste/seriose" | social-media-recruiting.net, care-trust.de, provenservice.de | Vergleichsartikel/Plattform | ranken fuer Empfehlungsfragen | Niedrig: per Outreach/Eintrag adressierbar |

### Wettbewerber-Dossiers (Kurzform, Fakt 2026-06-17)

- **vitago-personal.de** - Allrounder, rankt in mehreren Clustern. Eigene "Fuer Kunden"-Seite, aber duenn, keine Gehaltszahlen, keine Bezirksseiten. Schema nur WebSite. Moat: vermutlich Backlinks (`[DATEN NOETIG]`), On-Page kopierbar.
- **maskemed.de** - breiteste B2B-Sichtbarkeit. Stark: 12 namentliche Mitarbeiter-Testimonials mit `schema.org/Person` (echtes E-E-A-T-Signal). Kein JobPosting, kein LocalBusiness. Moat: die echten Stimmen sind schwerer kopierbar als Text.
- **medwing.com** - der einzige strukturell uneinholbare Gegner. Programmatisches Beruf-x-Stadt-Raster ("2.762 Pflege Jobs in Berlin"), Gehaltsatlas 2025 als Datenasset, grosser Magazin-Bestand. Moat: Domain-Autoritaet + Inhaltsbestand. Strategie: nicht frontal, sondern ueber lokale Transaktions-Intents umgehen.
- **heidacare.de** - dedizierte Leasing-Landingpage, aber sehr duenn (6 Punkte, keine FAQ, keine Gehaltsdaten, Standort Brandenburg). In 1 Woche ueberholbar.
- **tricuraflex.de** - Multi-Stadt-Template (`/zeitarbeit-pflegekraefte-{stadt}`), MedicalBusiness-Schema als Mini-Vorteil. Aber: keine Bezirke, keine FAQ, keine Gehaltstabellen. Bezirksebene bleibt offen.

**Querschnitt-Lerneffekt (Hypothese, gut belegt):** Alle vier reinen Personaldienstleister haben duenne On-Page-Substanz ohne FAQPage-Schema, ohne echte Gehaltstabellen, ohne Berliner Bezirksseiten. Genau diese drei Dinge hat Persos schon oder kann sie schnell bauen. Der Vorsprung der Wettbewerber liegt in Autoritaet und Indexpraesenz, nicht in Seitenqualitaet.

---

## 5. Gap-Analyse (sortiert nach Hebel)

Sechs Dimensionen, mit Beleg, Zielgruppe und Moat-Einschaetzung.

### G1 - Programmatische Luecke: Beruf x Bezirk (groesster Hebel)
- **Beleg (Fakt):** In 7 Bezirks-Stichproben (Charlottenburg, Neukoelln, Mitte, Spandau, Pankow, Friedrichshain) keine programmatische Bezirksseite eines Wettbewerbers. Nur Aggregator-Filter und Berlin-Generik. Persos rankt bei "pflege zeitarbeit spandau" nur mit der `/berlin/`-Seite, ohne Spandau-Pfad.
- **Zielgruppe:** primaer Kandidaten, sekundaer Kunden.
- **Moat:** strukturell aufbaubar. Wer zuerst echte Bezirksseiten mit lokalem Inhalt baut, besetzt ein leeres Feld. Aber: Aggregatoren haben hohe Autoritaet, also Qualitaets-Gate noetig (siehe Abschnitt 7).

### G2 - SERP-Feature-Luecke: Google for Jobs
- **Beleg:** JobPosting-Schema ist vorhanden (`src/pages/jobs/[slug].astro`), aber Persos taucht bei "jobs/stellen"-Suchen nicht auf, wo Google for Jobs vermutlich aktiv ist (`[DATEN NOETIG]` zur Box-Bestaetigung). Pruefen, ob die Jobs valide in Google for Jobs erscheinen (gueltige `datePosted`, `validThrough`, `hiringOrganization`, `jobLocation`).
- **Zielgruppe:** Kandidaten.
- **Moat:** kopierbar (jeder kann JobPosting setzen), aber Persos ist hier schon weiter als die meisten Anbieter. Vorsprung ist Disziplin: frische, vollstaendige Stellen.

### G3 - Content-/Autoritaets-Luecke: Ratgeber gegen medwing
- **Beleg:** 3 Blogposts vs. medwings hunderte Artikel und Gehaltsatlas. Persos fehlt in allen Gehalts- und Empfehlungs-SERPs (Fakt).
- **Zielgruppe:** Kandidaten (Top-Funnel), zahlt auf KI-Zitate ein.
- **Moat:** medwings Bestand ist strukturell. Persos kann nicht den ganzen Markt schlagen, aber lokale Nischen ("Gehalt Pflege Zeitarbeit Berlin 2026", "Schichtzulagen steuerfrei Berlin") besetzen.

### G4 - Keyword-/Zielseiten-Luecke: B2B
- **Beleg (Fakt):** Persos rankt fuer Bewerber-Begriffe, hat aber keine rankende dedizierte B2B-Zielseite. Wettbewerber gewinnen mit `/fuer-kunden/berlin` (medical-care) und `/leasing-pflegekraefte` (heidacare).
- **Zielgruppe:** Kunden.
- **Moat:** kopierbar, schnell. Die B2B-Seiten der Wettbewerber sind duenn.

### G5 - AEO/GEO-Luecke: KI-Zitate und Listicles
- **Beleg (Fakt):** Persos in 0 von 5 generischen Discovery-SERPs, in keinem der 3 Listicles, nicht auf provenservice.de.
- **Zielgruppe:** beide.
- **Moat:** Verzeichnis-/Listicle-Eintraege sind schnell. KI-Zitierfaehigkeit waechst mit Autoritaet, also mittelfristig.

### G6 - Autoritaets-/E-E-A-T-Luecke
- **Beleg:** Blog ohne namentliche Autoren, Reviews ohne Schema, keine Case Studies, Host-/Index-Hygiene unklar.
- **Zielgruppe:** beide.
- **Moat:** teils schnell (Schema, Autorenboxen), teils strukturell (Backlinks, echte Bewertungen).

---

## 6. AEO und GEO

Ziel: die zitierte Quelle fuer Pflege-Zeitarbeit-Berlin-Fragen in KI-Antworten werden.

### KI-Zitations-Tabelle (Fakt, beobachtet 2026-06-17 im Google-Index)

| Nutzerfrage | Wer rankt / wird zitierfaehig | Persos dabei? |
|---|---|---|
| beste pflege zeitarbeit berlin | vitago, jobsintime-medical, tricuraflex, maskemed, alpha-med, care-by-call, connect-medical | Nein |
| welche zeitarbeitsfirma pflege berlin empfehlenswert | tricuraflex, vitago, alpha-med, connect-medical, medwing (Ratgeber), pflegeagenten | Nein |
| wo als pflegekraft berlin am meisten verdienen | medwing, jobvector, stepstone, care-by-call, indeed, johannesstift-diakonie | Nein |
| pflegepersonal fuer klinik berlin finden | jobsintime-medical, per4med, maskemed, vitago, provenservice, anbosa, unique-med | Nein |
| seriose personalvermittlung pflege berlin | pflegeagenten, care-by-call, connect-medical, sema-personal, anbosa, alpha-med, tricuraflex | Nein |
| Kontrolle: Brand-Suche "persos" | persos-personal.de rankt #1 | Ja (nur Brand) |

`[DATEN NOETIG]` zur Live-Beobachtung der KI-Engines: Jede der 5 Fragen in Google AI Overview (Berlin, logged-out, Desktop + Mobile), ChatGPT mit Websuche, Perplexity und Gemini stellen; zitierte Domains notieren; monatlich als Share-of-Voice-Tabelle (Marke x Engine) wiederholen.

### Konkrete GEO/AEO-Massnahmen

1. **Entitaet Persos konsistent definieren.** Ueberall identisch: Wer (Persos Personal Services GmbH), Wo (Berlin, Joachimsthaler Str. 17), Was (Pflege-Zeitarbeit, Arbeitnehmerueberlassung, Personalvermittlung im Gesundheitswesen), Fuer Wen (Pflegefachkraefte und Einrichtungen). In Organization-Schema, Footer, Ueber-uns, GBP gleichlautend.
2. **Frage-Antwort-Content fuer die echten Engine-Fragen.** Je Discovery-Frage ein abgegrenzter, zitierfaehiger Absatz mit klarer Aussage und Zahl plus Quelle. Format wie auf `/berlin/pflege-zeitarbeit` schon vorhanden, auf Gehalts- und Seriositaets-Fragen ausweiten.
3. **Listicle- und Verzeichnis-Praesenz.** Selbsteintrag provenservice.de, Eintrag wlw.de (B2B), Outreach an social-media-recruiting.net und care-trust.de fuer Aufnahme in "beste Zeitarbeitsfirma Pflege"-Artikel.
4. **Echte Testimonials/Bewertungen ergaenzen** und als Review-Schema auszeichnen. maskemed zeigt mit 12 `schema.org/Person`-Stimmen, dass das ein Zitier- und Vertrauenssignal ist.
5. **llms.txt bewerten.** Eine `llms.txt` mit konsolidierten Fakten (Standort, Leistungen, Berufsgruppen, Gehaltslogik, Kontakt) ist niedriger Aufwand und macht die Entitaet fuer LLMs sauber extrahierbar. Empfehlung: umsetzen, da die Faktenlage ohnehin in `src/lib/berufsgruppen.ts` und den Seiten strukturiert vorliegt.

---

## 7. Angriffsplan (30-60-90)

### Opportunity Score: kalibrierte Skalen

`Score = (Suchvolumen x Geschaeftswert x SERP-Feature-Chance) / Schwierigkeit`, jeder Faktor 1 bis 5.

- **Suchvolumen** (1 = Nische/Long-Tail, 5 = hoher generischer Traffic). Aktuell ueberall `[DATEN NOETIG]`, daher mit Annahme markiert.
- **Geschaeftswert** (5 = direkte Fachkraft-Bewerbung oder Kunden-Anfrage; 4 = hochwertige Berufsnische; 3 = Vergleich/Entscheidung; 2 = Top-Funnel-Info; 1 = reines Lesen ohne Conversion-Naehe).
- **SERP-Feature-Chance** (5 = Persos kann ein Feature realistisch holen, z.B. Google for Jobs via vorhandenes Schema; 1 = Feature von Autoritaets-Seiten blockiert).
- **Schwierigkeit** (1 = trivial/Tage; 5 = Monate, braucht Autoritaet).

Annahmen offengelegt: Da Volumina fehlen, ist der Score eine Prioritaets-Heuristik, kein Forecast. Sobald Search Console oder Sistrix vorliegt, Volumen-Faktor nachziehen.

### Priorisierte Massnahmen

| Massnahme | Zielgruppe | Vol (Annahme) | Wert | Feature | Schwierigkeit | Score |
|---|---|---|---|---|---|---|
| M1 Google for Jobs scharfstellen | Kandidat | 4 | 5 | 5 | 2 | 50 |
| M2 Index-/Host-Hygiene (QW1-3) | beide | 4 | 4 | 3 | 1 | 48 |
| M3 B2B-Zielseite Leasing/AUE | Kunde | 3 | 5 | 4 | 2 | 30 |
| M4 Beruf-x-Bezirk Pilot (3 Bezirke) | Kandidat | 3 | 4 | 4 | 3 | 16 |
| M5 Gehalts-/Ratgeber-Hub | Kandidat | 4 | 3 | 4 | 3 | 16 |
| M6 GEO: Listicles/Verzeichnisse/Reviews | beide | 3 | 4 | 3 | 2 | 18 |

### 30 Tage (Fundament und Quick Wins)

- **M2 Index-/Host-Hygiene.** www→non-www-301 verifizieren, Sitemap vervollstaendigen und automatisieren, fehlende Job-/Recruiting-Seiten aufnehmen. Erfolgsmessung: GSC zeigt eine Host-Variante, alle Seiten indexiert.
- **M1 Google for Jobs.** JobPosting-Felder auf Vollstaendigkeit pruefen (`datePosted`, `validThrough`, `employmentType`, `jobLocation`, `baseSalary`), im Rich-Results-Test validieren, Stellen frisch halten. Ziel-Keywords: "altenpfleger berlin stellen", "intensivpflege stellen berlin", "krankenpfleger jobs berlin". Schema: JobPosting. Interne Verlinkung: Job-Detail ↔ Berufs-Cluster ↔ Bezirks-Hub. Erfolgsmessung: Stellen erscheinen in Google for Jobs (`[DATEN NOETIG]`-Baseline aus QW), Klicks in GSC.
- **M6 erste GEO-Schritte.** Selbsteintrag provenservice.de und wlw.de, Review-Schema (QW4) live. Erfolgsmessung: Eintraege live, Rich-Result fuer Bewertungen.

### 60 Tage (Zielseiten bauen)

- **M3 B2B-Zielseite.** Dedizierte, indexierbare Kundenseite fuer Leasing und Arbeitnehmerueberlassung mit eigenem Pfad (z.B. `/einrichtungen/pflegeleasing-berlin`). Ziel-Keywords: "pflegeleasing berlin", "leasing pflegekraefte berlin", "arbeitnehmerueberlassung pflege berlin". Inhalt: Prozess, Vorteile, echte Zahlen, FAQ, Kunden-CTA. Schema: Service + FAQPage + LocalBusiness. Interne Verlinkung: aus `/einrichtungen` und Footer-B2B-Block. Achtung: nicht mit der noindex-Ads-Seite `/pflegeleasing-berlin` kollidieren, eigener Pfad. Erfolgsmessung: Ranking-Eintritt fuer die 3 Keywords (`[DATEN NOETIG]`-Baseline), B2B-Anfragen ueber Form D.
- **M5 Gehalts-/Ratgeber-Hub starten.** 4 bis 6 lokale, zitierfaehige Artikel gegen medwings Nischen: "Gehalt Pflege Zeitarbeit Berlin 2026", "Schichtzulagen steuerfrei erklaert", "seriose Zeitarbeitsfirma Pflege erkennen". Ziel-Intent: informational + Vertrauen. Schema: Article + FAQPage, namentlicher Autor (Person-Schema, schliesst G6). Interne Verlinkung: Artikel → passende Job-/Recruiting-Seite mit keyword-reichem Ankertext. Erfolgsmessung: Rankings fuer Gehalts-Keywords, Auftauchen in KI-Antworten (`[DATEN NOETIG]`-Tracking).

### 90 Tage (Skalierung mit Qualitaets-Gate)

- **M4 Beruf-x-Bezirk Pilot.** Start mit 3 Bezirken, in denen die Luecke am groessten ist (Fakt aus Recherche): **Neukoelln, Pankow, Spandau**. Pro Bezirk eine Seite mit Top-Berufen. Ziel-Keywords: "pflege jobs {bezirk}", "altenpflege {bezirk}", "pflege zeitarbeit {bezirk}". Schema: LocalBusiness + FAQPage + JobPosting-Liste. Interne Verlinkung: BezirkGrid auf `/berlin/pflege-zeitarbeit` → Bezirksseiten, Bezirksseite → passende Jobs.
- **Qualitaets-Gate (verbindlich, gegen Doorway-Page-Abstrafung):** Eine Bezirksseite geht nur live, wenn sie echte lokale Substanz hat. Mindestens: konkrete Kliniken/Einrichtungen im Bezirk, bezirksspezifische Gehalts-/Schichtinfos, Anfahrt/OePNV, eigene FAQ. Kein reines Stadtnamen-Austauschen (das ist genau die kopierbare Schwaeche von tricuraflex). Nach 6 Wochen messen: bringen die 3 Pilotseiten Impressionen und Klicks? Erst dann auf weitere Bezirke skalieren.
- **Erfolgsmessung gesamt:** Pilotseiten indexiert und mit steigenden Impressionen (GSC), Bewerbungen je Bezirksseite ueber Form C, kein manueller Spam-/Thin-Content-Hinweis in GSC.

### Drei Kern-Hebel, explizit an Daten geprueft

- **Google for Jobs:** Schema existiert schon, Persos ist hier weiter als die meisten Wettbewerber. Hebel ist real, Aufwand niedrig. Bestaetigung der Box-Praesenz ist `[DATEN NOETIG]`.
- **Beruf x Bezirk:** an Live-SERPs als offenes Feld belegt, aber nur mit Qualitaets-Gate, weil Aggregatoren autoritaer sind und duenne Seiten riskant. Pilot vor Skalierung.
- **FAQ/Ratgeber:** Persos hat das Format schon (`/berlin/pflege-zeitarbeit`), muss es auf Gehalts-, Seriositaets- und Bezirks-Fragen ausweiten, um Local Pack, People Also Ask und KI-Uebersichten gleichzeitig zu bedienen.

---

## 8. Datenluecken

Alle `[DATEN NOETIG]`-Punkte und wie man sie schliesst.

| Luecke | Schliessen mit |
|---|---|
| Exakte Suchvolumina je Keyword/Cluster | Google Keyword Planner, Sistrix oder Ahrefs, Geo Berlin |
| Exakte organische Positionen von Persos und Wettbewerbern | Search Console (Leistung, Suchanfragen) + Sistrix/Ahrefs Domain-Keywords |
| Google for Jobs Box je "jobs/stellen"-Keyword | Mobil und logged-out auf google.de aus Berlin, je Keyword pruefen; Rich-Results-Test fuer die eigenen Jobseiten |
| Local Pack / Maps Praesenz | Logged-out Berlin-Suche je lokal-kommerziellem Keyword |
| Google AI Overview Quellen | 5 Discovery-Fragen live in Google (Berlin, logged-out, Desktop + Mobile), verlinkte Domains notieren |
| ChatGPT / Perplexity / Gemini Zitate | Je Frage in jeder Engine mit Websuche stellen, Quellenliste abschreiben, monatlich wiederholen |
| Doppel-Indexierung www vs. non-www | Search Console Indexabdeckung, `site:`-Stichprobe |
| Backlink-Profil und Domain-Autoritaet (Persos vs. vitago, maskemed, medwing) | Ahrefs oder Sistrix oder Moz |
| Tatsaechliche Index-Abdeckung der 35 Jobseiten | Search Console Bericht "Seiten" |
| Google Business Profile Status, Reviewzahl, Kategorien | GBP-Konto pruefen |
| Veroeffentlichungsfrequenz medwing (exakt) | Sitemap-Datumsanalyse von medwing.com |
| Suchvolumen je Beruf-x-Bezirk-Kombination | Keyword Planner / Sistrix, entscheidet welche der rund 96 Kombinationen Volumen tragen |

---

*Quellenstand der Live-Recherche: 2026-06-17, google.de-Index via WebSearch und WebFetch. Codebase-Stand: Repository persos-personal.de, 2026-06-17. Keine Search-Console-, Ahrefs- oder Sistrix-Daten verfuegbar; alle damit verbundenen Zahlen sind als Datenluecke markiert.*
