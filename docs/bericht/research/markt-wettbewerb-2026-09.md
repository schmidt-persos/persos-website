# Markt und Wettbewerb Pflege-Personaldienstleister Berlin, Stand 27.09.2026

Fokus: Ansprache von Pflegefachkräften (Pflegefachmann/-frau, GKP, Altenpflegefachkraft, Fachpflege ITS/OP/Anästhesie, OTA/ATA) und B2B-Leasing in Berlin.
Vergleichsbasis: `competitor-profiles/*` (Stand 04.07.2026) und `docs/SEO_WAR_ROOM.md` Abschnitte 4 und 6 (Stand 17.06.2026).

**Methode und Grenzen**

- Suchergebnisse: WebSearch am 27.09.2026. Das Werkzeug liefert eine Trefferliste, **keine exakte Google-Rangfolge für Berlin**. Deshalb steht in Abschnitt 4 „in den Suchergebnissen gesehen“, nie „Platz X“.
- Seitenumfang: Sitemaps per `curl` vollständig aufgelöst und nach Pfad gezählt. `lastmod` ist die Angabe des Betreibers; ein `lastmod` beweist eine Änderung, nicht ein Erstelldatum.
- Wortzahl, Schema, FAQ, Gehaltsnennung: eigenes Skript (HTML ohne `script/style/nav/header/footer`, Wörter gezählt, JSON-LD `@type` ausgelesen, Euro-Beträge per Muster). Wortzahlen sind **grob** (Cookie-Banner und Seitenleisten zählen teils mit).
- Qualitative Versprechen: WebFetch der Seite, Aussagen dort wörtlich oder sinngemäß übernommen.
- Nicht abrufbar: `care-by-call.de` (Server beendet jede automatisierte Verbindung), `medwing.com` (HTTP 403). Für beide nur Suchtreffer-Titel und -Auszüge.
- Keine Ahrefs-/Sistrix-/Search-Console-Daten. Suchvolumen, Traffic und echte Positionen: [DATEN NOETIG].

---

## 1. Kurzfassung

1. **Neuer, stärkster Fachkraft-Gegner: BREKSTAR** (Sitz Eschborn, nicht Berlin). In der Juli-Recherche nicht erfasst. Taucht in 6 der 20 Trefferlisten auf, hat 6 Berufsseiten (Pflegefachkraft, Krankenpfleger, Kinderkrankenpfleger, Altenpfleger, Intensivpflege, OTA) und 7 Stadtseiten mit je ca. 1.400 bis 1.900 Wörtern, FAQPage-Schema, €/h im Seitentitel („OTA Zeitarbeit: bis zu 35 €/h + Dienstwagen“), Expressbewerbung ohne Lebenslauf. 252 Blogartikel mit `lastmod` seit Juli.
2. **Die nationalen Verleiher haben seit Juli Berufsseiten gebaut oder ausgebaut**: Pacura med hat 7 Fachbereichsseiten (u. a. Fachkrankenpfleger bis 5.612 €, OTA bis 5.460 €) plus Lohnrechner und „Einkommensgarantie“, alle mit `lastmod` September 2026, aber **ohne Berlin-Bezug und ohne Berliner Niederlassung**. Medical Care Personalservice hat rund 90 Stadt-, Kunden- und Beruf×Stadt-Seiten, viele mit `lastmod` August/September.
3. **Die Berliner Anbieter bleiben dünn und nennen fast nie Zahlen.** MASKEmed, vitago, pflegeagenten, Connect Medical, op-med: keine Gehaltsangabe in Euro. op-med hat den Seitentitel „Home neu -“. Nur anbosa (ab 27 €/h GKP/Altenpflege) und MedStar (3.770 € bei 5 Jahren) nennen Berliner Zahlen.
4. **Die Spezialisierungs-Suchen (Intensiv, Anästhesie, OP/OTA, Fachkrankenpfleger) gehören in Berlin keinem Personaldienstleister.** Gesehen wurden dort Jobbörsen, Klinik-Karriereseiten und generische Berlin-Seiten (BREKSTAR, tricuraflex, Persos). Eine eigene Seite „Intensivpflege/Anästhesie/OTA Zeitarbeit **Berlin**“ mit Gehalt je Qualifikation wurde bei keinem Anbieter gefunden.
5. **Persos rankt bereits sichtbar mit `/berlin/pflege-zeitarbeit/`** (gesehen bei „intensivpflege zeitarbeit berlin“, „op pflege zeitarbeit berlin“, „gkp zeitarbeit berlin“), hat aber keine einzige Fachpflege-/OTA-Seite und widerspricht sich selbst: Startseite „Bis zu 60% über Tarif“, Berlin-Seite „38% über Tarif“. Das ist vor jedem Ausbau zu klären.

---

## 2. Veränderungen seit Juli 2026

Zeichenerklärung: „Juli“ = Befund aus `competitor-profiles/` bzw. `SEO_WAR_ROOM.md`. „Heute“ = Messung 27.09.2026.

### 2.1 Direkte Berliner Gegner

| Anbieter | Juli | Heute (27.09.2026) | Veränderung | Quelle |
|---|---|---|---|---|
| **vitago-personal.de** | Wix, dünn, kein Schema außer WebSite, kein Blog | Sitemap 12 URLs (identisch: Start, FAQ, Für Bewerber, Für Kunden, Stellenangebote, Über uns, Recht). Startseite Schema nur `WebSite`, Unterseiten ohne JSON-LD. Für Bewerber: 839 Wörter, kein Euro-Betrag („sehr guter Stundenlohn“). Alle `lastmod` 14.09.2026 (Wix setzt das pauschal, keine inhaltliche Änderung erkennbar) | **keine** | S1, S2 |
| **tricuraflex.de** | Multi-Stadt-Template, MedicalBusiness-Schema | 30 URLs: 5 Stadtseiten (Berlin, Chemnitz, Düsseldorf, Nürnberg, Stuttgart), 14 Blogartikel, `/fuer-pflegefachkraefte`. Berlin-Seite 1.575 Wörter, Schema Article/Person/WebPage, **MedicalBusiness auf der Berlin-Seite nicht mehr gefunden**, keine FAQ. Nur Zuschläge in % und Prämien (2.400 € Empfehlung, bis 500 €/Monat Mobilitätsprämie), kein Stundenlohn. `/fuer-unternehmen` 130 Wörter. Einzige `lastmod` seit Juli: `/unser-team` (27.07.) | kaum | S3, S4 |
| **maskemed.de** | 12 namentliche Testimonials mit Person-Schema, kein JobPosting | Sitemap 52 URLs, davon ca. 40 Bild-Anhangseiten (`/home/attachment/…`, `/home/cheese/`). Startseite 1.090 Wörter, 13 Testimonials (Vorname + Initial), Fachbereiche IMC, Intensiv, Neonatologie, OP, Anästhesie. **Kein Euro-Betrag.** FAQ nur auf `/dienstleistungen/` (379 Wörter) | Testimonials 12 → 13; sonst keine | S5, S6 |
| **anbosa.de** | reichstes Schema im direkten Feld, keine Stadtseiten | 368 URLs, überwiegend Blog. Neu/geändert seit Juli: Freiberufler-Cluster (`/vermittlungsagentur-fuer-freiberufliche-pflegekraefte/`, `/arbeiten-als-freiberufliche-pflegekraft/`, `/bewerber-freiberufler/`, `lastmod` 22.07.2026), Artikel Betriebsprüfung ANÜ (29.07.). `/zeitarbeit-pflegepersonal/` 4.379 Wörter, „ab 27,00 € brutto/Stunde“ GKP und Altenpflege, „ca. 30 % mehr“, 53 Formularfelder auf der Seite. Weiter **keine** Stadt- oder Fachpflegeseiten | Ausbau Freiberufler-Schiene | S7, S8 |
| **medical-care-personalservice.de** | im War Room nur mit `/fuer-kunden/berlin` | 124 URLs: 23 Standortseiten, 24 Kunden-Stadtseiten, je ca. 22 `altenpflege-jobs-{stadt}` und `krankenpflege-jobs-{stadt}`. Viele `lastmod` 26.08. bis 24.09.2026. Krankenpflege Berlin 2.655 Wörter, keine FAQ, „1.000 € Willkommensprämie (nur Fachkräfte)“, Dienstwagen, „Wunschfrei bleibt Wunschfrei“. `/fuer-kunden/kunden-berlin/` 444 Wörter, Schema Service/BusinessAudience, Formular 16 Felder | **deutlicher Ausbau programmatischer Seiten** | S9, S10, S11 |
| **heidacare.de** | Leasing-Seite sehr dünn, 6 Punkte, Brandenburg | `/leasing-pflegekraefte/` 372 Wörter, weiter 6 Vorteile, keine FAQ, Sitz Mittenwalde, kein Berlin-Bezug. `lastmod` 10.09.2026 | nur Pflege, kein Ausbau | S12 |
| **op-med.de** | im War Room als B2B-Leasing gelistet | 9 URLs. Startseite 387 Wörter, Seitentitel **„Home neu -“**. `/brutto-netto-rechner/` liefert dieselbe Seite wie `/karriere/` (Titel „Karriere -“, 215 Wörter). `/blog/` ohne Artikel. Kein Euro-Betrag | keine; SEO-Basisfehler | S13, S14 |
| **pflegeagenten.de** | schlanke Landingpage, Google-Ads-Signal | 12 URLs. Startseite 1.177 Wörter, **kein JSON-LD**, 8 FAQ-Themen, „In nur 60 Sekunden bewerben“, Lebenslauf „nicht zwingend erforderlich“, WhatsApp. Zielgruppe ausdrücklich Fachkräfte inkl. OTA, ATA, MTRA. Kein Euro-Betrag. GVP-Mitgliedschaft sichtbar. `lastmod` Startseite 24.09.2026 | Startseite überarbeitet; Fachkraft-Fokus | S15 |
| **care-by-call.de** | im War Room als Kandidaten-Zeitarbeit gesehen | Automatisierter Abruf abgewiesen. Suchtreffer zeigen Blog-URLs als Stadt/Beruf-Landingpages: `Zeitarbeit-Pflege-Berlin`, `Zeitarbeit-Medizin-Berlin`, `Altenpfleger-Jobs-Berlin` („Top Gehalt bis 4.500 €“), `Pflegehelfer-Berlin-Gehalt`, `Zeitarbeitsfirma-Medizin`. Umfang, Schema, FAQ: [DATEN NOETIG] | [DATEN NOETIG] | S16 |
| **connect-medical.de** | im War Room als Kandidaten-Zeitarbeit gesehen | 350 URLs: 32 Seiten `zeitarbeitsfirma-pflege-{stadt}`, 9 Berufsbild-Seiten (u. a. Pflegefachkraft, OP-Schwester, OTA, Anästhesiepfleger), 16 Bundesland-Archive, 201 Stellen. Berlin-Seite 1.192 Wörter, **kein JSON-LD**, kein Euro-Betrag, Dienstwagen „auf Anfrage“. Text laut Abruf austauschbar (Stadtname ersetzbar) | Juli-Stand unbekannt, Umfang jetzt belegt | S17, S18, S19 |

### 2.2 Benchmarks und neu erfasste Anbieter

| Anbieter | Juli | Heute | Veränderung | Quelle |
|---|---|---|---|---|
| **BREKSTAR (brekstar.de)** | nicht erfasst | Sitz Eschborn (Helfmann-Park 7). 2.328 Sitemap-URLs: 579 Blog, 1.721 Tag-Seiten, 7 Stadtseiten (Berlin, Düsseldorf, Frankfurt, Hamburg, Hannover, Köln, München), 6 Berufsseiten, `/fuer-unternehmen/`, `/sea/` und `/sea-expressbewerbung/` (Anzeigen-Landingpages, `lastmod` 16.08.). Berufs- und Stadtseiten `lastmod` 18.07. bis 03.08.2026; 252 Blogartikel mit `lastmod` Juli bis September. WordPress + Elementor | **neuer Hauptgegner im Fachkraft-Segment** | S20 bis S25 |
| **jobs in time medical** | im War Room gelistet, nicht profiliert | 713 URLs: 561 Stellen, 31 `/beruf/`-Seiten (u. a. Pflegefachkraft 358 Wörter, OTA 365, Intensivpflege 163), 6 Standortseiten. Berlin-Seite 1.191 Wörter, kein JSON-LD, kein Euro-Betrag. Eigenangabe „über 1.100 Mitarbeiter“ in der Hauptstadtregion | Berufsseiten existieren, sind aber dünn | S26, S27, S28 |
| **MedStar Leasing** | WordPress + Divi, Magazin, keine FAQ | **Neu gebaut**: keine WordPress/Divi-Signatur mehr im Quelltext (Stack [DATEN NOETIG]). 10 URLs: `/pflegekraefte` („Jobs für Pflegekräfte Berlin“, 840 Wörter, FAQPage), `/einrichtungen` („Pflegepersonal mieten Berlin“, 742 Wörter, FAQPage), Magazin mit 3 Artikeln (zuletzt 09.09.2026). Versprechen: 3.770 € bei 5 Jahren Vollzeit, 1.000 € Signing Bonus, 32 Urlaubstage, Dienstwagen, Unterlagen optional | **Relaunch mit Berlin-Titeln und FAQ** | S29, S30 |
| **Pacura med** | WordPress, SEO-dünn, kein Rechner | 157 URLs. **Neu/geändert:** 7 Fachbereichsseiten (`/fachbereiche/pflegefachkraft/` 1.697 Wörter, `/fachkrankenpfleger/` 1.883, `/operationstechnischer-assistent/` 2.053, dazu ATA, GKiKP, GuK, Altenpfleger; `lastmod` 01.09.2026), Lohnrechner (01.09.), Einkommensgarantie (22.09.), `/einrichtungen/zeitarbeit/` mit FAQ (24.09.). Niederlassungen: Düsseldorf, Hamburg, Heidelberg, Leipzig, Nürnberg, **kein Berlin**. Seite „Marktrückzug Österreich“. 109 Magazin-URLs | **stärkster Ausbau bei Berufsseiten + Gehalt** | S31 bis S35 |
| **promedis24.de** | Next.js, ca. 18 Standorte, Quiz | 1.975 URLs, davon 1.597 unter `/wissenswelt/` (Beruf×Stadt, z. B. `operationstechnischer-assistent-jobs-berlin`, 51 Berlin-Seiten). OTA Berlin 723 Wörter, **kein JSON-LD, kein Euro-Betrag**. Keine Seite Fachkrankenpflege Intensiv/Anästhesie Berlin (Intensivpflege nur Potsdam, Stuttgart). 14 Standortseiten in der Sitemap. Empfehlung „1 € Bonus pro geleisteter Stunde“, bis 2.500 € Fortbildung | Beruf×Stadt-Masse belegt; Standorte 14 statt ca. 18 | S36, S37, S38 |
| **pflegia.de** | programmatisch, Gehaltsrechner | 92.178 URLs (33.488 `/jobs/`, 30.099 `/gehalt/`, 27.854 `/job-details/`, 675 Magazin). Gehaltsrechner ohne Zeitarbeit, ohne Berlin. `/stellenangebote/zeitarbeit/` 319 Wörter | Masse, kein Verleih-Fokus | S39, S40, S41 |
| **medwing.com** | Autorität, Gehaltsatlas | Abruf 403. Suchtreffer: „651 Pflegefachkraft Stellenangebote … Berlin“, „Über 2.762 Pflege Jobs in Berlin“, Anzeige „MEDWING Now Berlin … bis zu 27€/h“, Seite `/de/de/fuer-pflegekraefte/zeitarbeit` | Umfang [DATEN NOETIG] | S42 |
| **medi-karriere.de** | Beruf×Stadt in Masse | `/pflegefachmann-frau-jobs/berlin/` 668 Wörter, FAQPage-Schema, 413 Stellen, kein Zeitarbeitsfilter sichtbar, Gehalt nur in 1 Anzeige | unverändert stark | S43 |

### 2.3 Persos selbst (zum Vergleich)

- Sitemap 51 URLs. Für Fachkräfte nur `/recruiting/gesundheits-und-krankenpfleger/`, `/recruiting/altenpfleger/` und `/berlin/pflege-zeitarbeit/`. **Keine** Seite für Pflegefachmann/-frau, Fachkrankenpflege Intensiv/Anästhesie, OP, OTA, ATA. (S44)
- `/berlin/pflege-zeitarbeit/`: 1.218 Wörter, FAQPage + LocalBusiness + City, „bis zu 5.200 € brutto“, „38% über Tarif“. (S45)
- Startseite: Titel „Pflegejobs Berlin | Bis zu 60% über Tarif“. **Widerspruch zu 38 % auf der Berlin-Seite.** (S46)

---

## 3. Fachkraft-Ansprache im Vergleich

„Beruf-Seiten“ = eigene indexierbare Seite je Beruf oder Spezialisierung. „Hürde“ = kürzester Bewerbungsweg laut Seite.

| Anbieter | Berlin-Bezug | Gehalt konkret | Weitere Versprechen | Beruf-/Spezialisierungsseiten | Rechner | Bewerbungshürde | Quelle |
|---|---|---|---|---|---|---|---|
| **BREKSTAR** | Stadtseite Berlin, Einzugsgebiet Potsdam bis Königs Wusterhausen; Sitz Eschborn | Pflegefachkraft bis 27 €/h, GuK bis 28 €/h, OTA bis 35 €/h, Intensiv/Anästhesie bis 35 €/h; „5.000 bis 7.000 € brutto“ | Dienstwagen mit Tankkarte ab Tag 1, Urlaubs- und Weihnachtsgeld, bis 2.000 € Empfehlung, 30 Urlaubstage, Kinderbetreuungszuschuss | ja, 6 Berufsseiten (bundesweit, nicht Berlin) | Wortfund „Rechner“, Funktion [DATEN NOETIG] | Expressbewerbung unter 1 Min., ohne Lebenslauf, Antwort in 24 h, WhatsApp | S20 bis S24 |
| **Pacura med** | keiner (keine Berliner Niederlassung) | Pflegefachperson bis 4.398 €, Fachkrankenpfleger bis 5.612 €, OTA bis 5.460 € brutto | „Einkommensgarantie“: voller Stundenlohn inkl. übertariflicher Zulage bei Nicht-Einsatz; Dienstwagen; bis 4.800 € Empfehlung (5.300 € bei Einsatzmitnahme); bis 30 Urlaubstage | ja, 7 Fachbereiche inkl. ATA, OTA, Fachkrankenpfleger | ja, Lohnrechner (13 Felder) | Expressbewerbung, WhatsApp | S31 bis S34 |
| **MedStar Leasing** | Sitz Berlin, Titel „Berlin“ | 3.770 € brutto bei 5 Jahren Vollzeit, „10.440 € jährlich über TVöD“ | 1.000 € Signing Bonus, Dienstwagen oder Fahrtkosten, 32 Urlaubstage, EGYM Wellpass, Einsatz ablehnbar | nein (nur Liste: GuK, Fachkrankenpfleger, Altenpflege, OP/OTA, Kinderkrankenpflege) | Wortfund, Funktion [DATEN NOETIG] | Formular 9 Felder oder Telefon/WhatsApp, Unterlagen optional | S29 |
| **Medical Care Personalservice** | Standort- und Kundenseite Berlin | nur Zuschläge in % | 1.000 € Willkommensprämie (nur Fachkräfte), Dienstwagen, 30 Tage + Geburtstag frei, „Wunschfrei bleibt Wunschfrei“ | Beruf×Stadt nur Krankenpflege und Altenpflege, keine Fachpflege | nein | [DATEN NOETIG] (Seite nennt keinen Weg) | S9, S11 |
| **anbosa** | Sitz Berlin | GKP und Altenpflege ab 27,00 €/h, „ca. 30 % mehr“ | 2 Sonderzahlungen, 40 €/Monat Sachbezugskarte, bis 30 Urlaubstage, Einspringprämie | nein | nein | Online-Formular, Seite mit 53 Feldern (mehrere Formulare) | S8 |
| **tricuraflex** | Stadtseite Berlin, Berliner Ansprechpartnerin namentlich | kein Stundenlohn; Zuschläge 25/50/100 % | 2.400 € Empfehlung, bis 500 €/Monat Mobilitätsprämie, 15 % bAV-Zuschuss, bis 150 € Kita-Zuschuss | nein (Seite „für Pflegefachkräfte“, 804 Wörter) | nein | Formular 6 Felder | S3, S4 |
| **MASKEmed** | Sitz Berlin Mitte | keiner | unbefristet, flexible Dienstplanung, Fortbildung | nein (Fachbereiche nur als Liste: IMC, ITS, Neo, OP, Anästhesie) | nein | E-Mail/Telefon | S5 |
| **pflegeagenten** | Sitz Berlin | keiner („überdurchschnittlich“) | „Du bestimmst deine Dienste mit“ | nein | nein | 60 Sekunden, Lebenslauf nicht nötig, WhatsApp, Antwort in 24 h | S15 |
| **Connect Medical** | generische Stadtseite | keiner | Dienstwagen „auf Anfrage“, übertariflich ohne Zahl, E-Bike, bAV | ja, 9 Berufsbild-Seiten (OTA, Anästhesiepfleger, OP-Schwester …), bundesweit | nein | Bewerbungsportal, 9 Formularfelder, Lebenslauf nötig | S17, S18 |
| **vitago** | Sitz Berlin | keiner | Zuschläge, Stundenkonto, wohnortnahe Einsätze | nein | nein | Stellenanzeige wählen oder Telefon/E-Mail | S2 |
| **op-med** | Sitz Berlin | keiner | Einsatzort und Stunden frei wählbar | nein | Seite verlinkt, liefert aber Karriere-Seite | E-Mail, Telefon, WhatsApp | S13, S14 |
| **jobs in time medical** | Standortseite Berlin | keiner | Dienstplan-Mitsprache | ja, 31 Berufsseiten, aber 163 bis 365 Wörter | nein | [DATEN NOETIG] | S26 bis S28 |
| **promedis24** | Standortseite + 51 Beruf×Berlin-Seiten | keiner auf Berlin-Seiten | 1 €/h Empfehlungsbonus, bis 2.500 € Fortbildung, Perfect-Match-Tool | ja, Beruf×Stadt inkl. OTA Berlin; keine Fachkrankenpflege-Berlin-Seite | Match-Tool mit Reglern | Bewerbung „in 1 Min.“, 6 Felder + Upload | S36 bis S38 |
| **pflegia** | Stadtseiten | Gehaltsrechner Festanstellung (Ø ca. 3.800 € brutto) | Karriereberater | Masse (Beruf×Stadt, Gehalt×Stadt) | ja, ohne Zeitarbeit | 1-Klick laut Juli-Profil | S39, S40 |
| **MEDWING Now** | Berlin-Stellen | Anzeige „bis zu 27€/h“ | übertariflich, Zuschläge auf vollen Lohn (laut Suchauszug) | [DATEN NOETIG] | [DATEN NOETIG] | [DATEN NOETIG] | S42 |
| **biac** (über MEDWING-Anzeigen) | Berlin | OTA „bis 37€ pro Stunde“, Altenpfleger/Pflegefachkraft „bis 29€ pro Stunde“ | [DATEN NOETIG] | [DATEN NOETIG] | [DATEN NOETIG] | [DATEN NOETIG] | S47, S48 |
| **aretia** | Sitz Berlin | „bis 35€“ | übertariflich | nein | nein | Formular 4 Felder | S49 |
| **Persos** (Vergleich) | Berlin-Seite | bis 5.200 € brutto (GKP 3 bis 5 J.); 38 % bzw. 60 % über Tarif | Wunschdienstplan, Prämie, WhatsApp | nein (nur GuK, Altenpfleger) | [DATEN NOETIG] | 5 Felder, ohne Lebenslauf, 60 Sek. | S44 bis S46 |

**Befunde aus der Tabelle**

- **€/h je Spezialisierung im Seitentitel** macht nur BREKSTAR. Berliner Anbieter mit Sitz in Berlin nennen entweder keine Zahl (MASKEmed, pflegeagenten, vitago, op-med, Connect Medical) oder eine Zahl ohne Spezialisierung (anbosa 27 €/h, MedStar 3.770 €, aretia 35 €).
- **„Ohne Lebenslauf, unter 1 Minute, WhatsApp“ ist Standard geworden** (BREKSTAR, pflegeagenten, MedStar, Persos, promedis24). Das unterscheidet niemanden mehr.
- **Dienstwagen** ist ebenfalls verbreitet (BREKSTAR, Pacura, MedStar, Medical Care, Connect Medical auf Anfrage).
- **Garantie statt Prämie** bietet nur Pacura („Einkommensgarantie“, Lohn bei Nicht-Einsatz).
- **Gehaltsrechner mit Zeitarbeitslogik** hat nur Pacura. Pflegias Rechner kennt keine Zeitarbeit.

---

## 4. Suchbegriffe mit Berlin-Bezug

Alle Suchen am 27.09.2026 mit WebSearch. Reihenfolge der Domains = Reihenfolge der Trefferliste des Werkzeugs, **keine gesicherte Google-Position**. „W“ = grobe Wortzahl (eigene Messung), „FAQ“ = FAQ-Block oder FAQPage-Schema, „€“ = konkreter Eurobetrag auf der Seite.

| # | Suchbegriff | In den Suchergebnissen gesehen | Vorherrschender Seitentyp | Inhalt der Anbieter-Seiten | Persos gesehen? |
|---|---|---|---|---|---|
| 1 | pflegefachkraft zeitarbeit berlin | indeed, care-by-call (2 Blog-Seiten), jobsintime-medical Berlin, tricuraflex Berlin, manpower-medical Berlin, pflegeagenten, brekstar Berlin, jooble | Anbieter-Stadtseiten | brekstar 1.552 W, FAQ ja, € ja · tricuraflex 1.575 W, FAQ nein, € nur Prämien · jobsintime 1.191 W, FAQ nein, € nein · pflegeagenten 1.177 W, FAQ ja, € nein | nein |
| 2 | pflegefachmann jobs berlin | indeed (3), medwing, medi-karriere, heyjobs, mein-pflegejob, berliner-jobmarkt, meinestadt | nur Jobbörsen | medi-karriere 668 W, FAQ ja, € nur in 1 Anzeige | nein |
| 3 | pflegefachfrau berlin | berlin.de (LAGeSo, BA Lichtenberg, Pflege-deine-Zukunft), ausbildung.de, DRK Kliniken, Johannesstift, Vivantes, Bildungscampus, stepstone | Ausbildung/Behörde | kein Personaldienstleister | nein |
| 4 | intensivpflege zeitarbeit berlin | arbeitsagentur (2 Anzeigen WS Personaldienstleistungen), indeed (2), kleinanzeigen, care-by-call, brekstar Berlin, **persos Berlin**, maskemed, jooble | Anzeigen + generische Stadtseiten | keine intensivspezifische Berlin-Seite gesehen; brekstar hat `/intensivpflege-zeitarbeit/` (1.703 W, FAQ, bis 35 €/h), die aber nicht gelistet war | **ja** (`/berlin/pflege-zeitarbeit/`, 1.218 W, FAQ, €) |
| 5 | op pflege zeitarbeit berlin | indeed (2), care-by-call (2), jobsintime Berlin, brekstar Berlin, tricuraflex Berlin, maskemed, **persos Berlin** | generische Stadtseiten | keine OP-spezifische Berlin-Seite gesehen | **ja** |
| 6 | ota jobs berlin | indeed (2), stepstone, medwing-Anzeige (biac „bis 37€ pro Stunde“), jobworld, kimeta, jobsora, jobcube, jobs-in-berlin | nur Jobbörsen | kein Anbieter mit eigener Seite | nein |
| 7 | anästhesiepflege zeitarbeit berlin | medi-karriere (FKP Intensiv/Anästhesie Berlin), doctari, hireadoctor (beide Ärzte), avanti.jobs (2 Anzeigen), maskemed, jobsintime-Anzeige, persowerk (`/zeitarbeit-anaesthesiepflege/`, bundesweit), luxx-fachpersonal | gemischt, schwach passend | einzige Themenseite: persowerk, ohne Berlin | nein |
| 8 | altenpflegefachkraft zeitarbeit berlin | indeed (2), medwing-Anzeige (biac „bis 29€“), glassdoor, kleinanzeigen, care-by-call „Altenpfleger Jobs Berlin – Top Gehalt bis 4.500 €“, jooble (2), jobsintime | Jobbörsen + 1 Anbieter-Blog | care-by-call: Umfang [DATEN NOETIG] | nein |
| 9 | gkp zeitarbeit berlin | arbeitsagentur (2 WS-Anzeigen), brekstar Berlin, maskemed, jobsintime Berlin, **persos Berlin**, stepstone, goyellow, vitago Für Bewerber | Anzeigen + Stadtseiten | vitago 839 W, FAQ nein, € nein | **ja** |
| 10 | fachkrankenpfleger intensiv berlin | medi-karriere, DRK Kliniken (Weiterbildung + Berufsseite mit Gehalt), stepstone, mein-pflegejob, rangruppe-Anzeige, permacon-Anzeige, teilzeitstellen.net | Jobbörsen + Klinik-Karriere | kein Personaldienstleister mit Themenseite | nein |
| 11 | pflege zeitarbeit gehalt berlin | indeed (Gehaltsseite + 2 Suchen), carerockets (Ratgeber, bundesweit), jobvector Gehalt Berlin, care-by-call, brekstar Berlin, jobsintime, jooble | Gehaltsportale + Ratgeber | carerockets nennt „17,50€/h bis 32,50€/h“ (Auszug) | nein |
| 12 | pflege leasing berlin | **DRK Kliniken „Acht Gründe, warum ein Job im Leasing Dich … nicht dauerhaft glücklich machen wird“**, medstar, vitago, competenceandmore, nora-zeitarbeit, persorent, maskemed, stepstone (2) | Anbieter-Startseiten + 1 Gegenartikel | DRK-Artikel ca. 1.200 bis 1.400 W (Schätzung Abruf), vom 25.03.2024 | nein |
| 13 | personalleasing pflege berlin | medstar, aretia, maskemed, persorent, profimed, jobsintime, anbosa, flexitime, vitago | Anbieter-Startseiten | aretia 407 W, € „bis 35€“ · maskemed 1.090 W, € nein | nein |
| 14 | arbeitnehmerüberlassung pflege berlin | **Berliner Krankenhausgesellschaft (Mustervertrag Zeitarbeit Pflege)**, medwing Magazin, care-by-call, aretia, medstar, careworker, eli-service, provenservice, sanapol Magazin | Verband + Ratgeber + Anbieter | BKG-Seite: Überarbeitung 31.01.2025 | nein |
| 15 | personalvermittlung pflege berlin | personalvermittlung-headhunter.de, connect-medical Berlin, unique-med Berlin, mpv-personalvermittlung, provenservice, anbosa, pflegeagenten, alpha-med Berlin, jobsintime | Anbieter-Stadtseiten | connect-medical 1.192 W, FAQ nein, € nein | nein |
| 16 | zeitarbeitsfirma pflege berlin | connect-medical, care-by-call (2), brekstar, tricuraflex, jobsintime, maskemed, pflegeagenten, vitago | Anbieter-Stadtseiten | siehe #1, #15 | nein |
| 17 | beste zeitarbeitsfirma pflege berlin | connect-medical, care-by-call, tricuraflex, jobsintime, alpha-med, pflegeagenten, vitago, competenceandmore, nora-zeitarbeit | Anbieter-Seiten, **kein Vergleichsartikel in der Liste** (Juni noch social-media-recruiting.net, care-trust.de, provenservice.de) | keine Liste mit Kriterien gesehen | nein |
| 18 | op schwester jobs berlin | indeed (4), medi-karriere, kleinanzeigen, jobworld, jooble, stepstone | nur Jobbörsen | kein Anbieter | nein |
| 19 | pflegekräfte leasing krankenhaus (ohne Berlin) | doctari Magazin, Tagesspiegel, DRK Kliniken Berlin, tausend-talente, mpl-personal, labournet, social-media-recruiting.net, heidacare, sanapol Magazin | Ratgeber und Presse | heidacare 372 W, FAQ nein; Tagesspiegel-Auszug: Kliniken zahlen „bis zu 85 Euro plus Spesen“ je Stunde | nein |
| 20 | sitzwache jobs berlin | indeed (4), stepstone (9 Stellen), trenkwalder, kimeta, jooble (2) | nur Jobbörsen | Hilfskraft-Suche, außerhalb der neuen Zielgruppe | nein |

**Querschnitt**

- Persos in 3 von 20 Trefferlisten gesehen, jedes Mal mit derselben Seite `/berlin/pflege-zeitarbeit/`.
- BREKSTAR in 6 von 20 (#1, #4, #5, #9, #11, #16), zusätzlich in der Dienstwagen-Suche S50. Gelistet war immer die Berlin-Seite bzw. die Startseite, nie eine Berufsseite.
- Reine Jobbörsen-Suchen (#2, #6, #18, #20) und Ausbildungs-Suche (#3): kein Personaldienstleister in der Liste. Dort entscheidet Google for Jobs bzw. Präsenz auf den Börsen, nicht eine eigene Landingpage. Ob eine Google-for-Jobs-Box erscheint: [DATEN NOETIG].

---

## 5. Lücken, die Persos besetzen kann

### L1: Spezialisierung × Berlin × Zeitarbeit mit Gehalt je Qualifikation

- **Beleg:** Bei #4, #5, #7, #10 wurde keine Berlin-Seite eines Personaldienstleisters zu Intensiv, OP, Anästhesie oder Fachkrankenpflege gesehen. Die vorhandenen Spezialisierungsseiten sind entweder bundesweit (BREKSTAR `/intensivpflege-zeitarbeit/`, `/ota-zeitarbeit/`; Pacura `/fachbereiche/…`; Connect Medical Berufsbilder; persowerk Anästhesie), ohne Zahl (promedis24 OTA Berlin 723 W, kein €, kein Schema) oder dünn (jobs in time Intensivpflege 163 W). (S21 bis S24, S31 bis S33, S18, S26, S27, S37)
- **Was fehlt im Markt:** eine Seite je Spezialisierung mit Berlin-Bezug, konkretem €/h je Qualifikation (mit/ohne Fachweiterbildung), FAQ und JobPosting-Verknüpfung.
- **Persos-Stand:** keine dieser Seiten vorhanden (S44). Die Berlin-Seite fängt die Suchen bereits generisch (#4, #5, #9), das zeigt, dass Google Persos für diese Absicht zulässt.
- **Voraussetzung:** echte Stundensätze je Spezialisierung von Persos. [DATEN NOETIG]

### L2: Berliner Gehaltstransparenz als Unterscheidung

- **Beleg:** Von acht Anbietern mit Sitz in Berlin nennen fünf keinen Eurobetrag (MASKEmed, vitago, pflegeagenten, op-med, Connect Medical). Wer konkrete €/h je Spezialisierung auf einer Berlin-Seite nennt, ist BREKSTAR, Sitz Eschborn. (S2, S5, S13, S15, S17, S20)
- **Persos-Hindernis:** eigene Zahlen widersprechen sich (60 % Startseite gegen 38 % Berlin-Seite). Vor der Nutzung als Unterscheidungsmerkmal muss eine belegbare Zahl feststehen. [DATEN NOETIG] (S45, S46)

### L3: Antwort auf den Anti-Leasing-Artikel der DRK Kliniken

- **Beleg:** Bei „pflege leasing berlin“ steht der DRK-Artikel „Acht Gründe, warum ein Job im Leasing Dich als Pflegefachperson nicht dauerhaft glücklich machen wird“ in der Trefferliste; Argumente u. a. keine finanzierte Fachweiterbildung Intensiv/Anästhesie, Rentennachteile, Einsatzstornos, „bis zu 150 € pro Stunde“ an Leasingfirmen. Kein Anbieter mit direkter Gegenrede in den Trefferlisten gesehen. (S51)
- **Chance:** eine sachliche Seite, die jeden der acht Punkte mit Persos-Fakten beantwortet (Vertrag, Rentenbeiträge, Weiterbildung, Einsatzgarantie). Welche Punkte Persos tatsächlich widerlegen kann: [DATEN NOETIG].
- **Anknüpfung:** Pacura zeigt mit der „Einkommensgarantie“ (Lohn bei Nicht-Einsatz), dass Sicherheit ein Verkaufsargument ist, das Berliner Anbieter nicht spielen. (S32)

### L4: B2B-Seite mit Berliner Vertragsrahmen

- **Beleg:** Bei „arbeitnehmerüberlassung pflege berlin“ steht der BKG-Mustervertrag (Equal Pay mit Tarifbindung, gedeckelte Overheadkosten, Abwerbeverbot, Qualitätsstandards; überarbeitet 31.01.2025). Die B2B-Seiten der Anbieter sind kurz: tricuraflex `/fuer-unternehmen` 130 W, heidacare 372 W, Medical Care Kunden-Berlin 444 W, MedStar `/einrichtungen` 742 W. Auf neun B2B-Seiten (tricuraflex, heidacare, Medical Care Kunden-Berlin, MedStar, BREKSTAR, Pacura, vitago, MASKEmed und Persos `/einrichtungen/arbeitnehmerueberlassung/`) ergab eine Textsuche nach „Mustervertrag“, „Krankenhausgesellschaft“ oder „BKG“ **0 Treffer**; Gegenprobe auf der BKG-Seite selbst: 36 Treffer. (S52, S4, S12, S10, S30, S24, S35, S54)
- **Chance:** eine Einrichtungsseite „Arbeitnehmerüberlassung Pflege Berlin“, die erklärt, ob und wie Persos zum BKG-Mustervertrag arbeitet, Einsatzvorlauf, AÜG-Erlaubnis, Spezialisierungen verfügbar. Ob Persos nach BKG-Mustervertrag abrechnet: [DATEN NOETIG].

### L5: Vergleichs- und Empfehlungsanfragen ohne Listicle

- **Beleg:** Bei „beste zeitarbeitsfirma pflege berlin“ erscheinen am 27.09. nur Anbieter-Seiten, kein Vergleichsartikel. Im Juni standen dort noch social-media-recruiting.net, care-trust.de, provenservice.de (War Room §4). (S53)
- **Chance:** eine sachliche Kriterien-Seite („Woran erkennt man eine seriöse Zeitarbeitsfirma Pflege in Berlin“: AÜG-Erlaubnis, Tarif, GVP/iGZ, Probezeit, Einsatzgarantie). Risiko: Eigenlob ohne Belege wird nicht zitiert. Wirkung auf KI-Zitate: [DATEN NOETIG].

### L6: Lokaler Beleg gegen den Eschborner Gegner

- **Beleg:** BREKSTAR rankt breit in Berlin-Suchen, hat laut eigener Seite den Sitz in Eschborn und eine Frankfurter Telefonnummer (069). (S20)
- **Chance:** Persos hat eine Berliner Adresse (Joachimsthaler Str. 17). Namentliche Berliner Disponentinnen, Berliner Einsatzorte je Spezialisierung, Berliner Telefonnummer auf jeder Fachkraftseite. Welche Einrichtungen Persos namentlich nennen darf: [DATEN NOETIG].

### Nicht angreifen

- **Reine Jobbörsen-Begriffe** (#2 pflegefachmann jobs berlin, #6 ota jobs berlin, #18 op schwester jobs berlin): nur Indeed, Stepstone, medi-karriere, medwing gesehen. Eine Landingpage hat dort geringe Aussicht; Hebel ist Google for Jobs über gültiges JobPosting (War Room G2).
- **#3 pflegefachfrau berlin:** Ausbildungsabsicht, Behörden und Schulen.
- **#20 sitzwache jobs berlin:** Hilfskraft-Suche, passt nicht zur neuen Zielgruppe.

---

## 6. Quellen

Alle abgerufen am 27.09.2026.

| Nr. | URL |
|---|---|
| S1 | https://www.vitago-personal.de/sitemap.xml |
| S2 | https://www.vitago-personal.de/fuer-bewerber |
| S3 | https://tricuraflex.de/sitemap.xml |
| S4 | https://tricuraflex.de/zeitarbeit-pflegekraefte-berlin · https://tricuraflex.de/fuer-pflegefachkraefte · https://tricuraflex.de/fuer-unternehmen |
| S5 | https://www.maskemed.de/ |
| S6 | https://www.maskemed.de/sitemap_index.xml · https://www.maskemed.de/dienstleistungen/ |
| S7 | https://www.anbosa.de/sitemap.xml |
| S8 | https://www.anbosa.de/zeitarbeit-pflegepersonal/ · https://www.anbosa.de/zeitarbeit-pflege/ |
| S9 | https://medical-care-personalservice.de/krankenpflege-jobs-berlin/ |
| S10 | https://medical-care-personalservice.de/fuer-kunden/kunden-berlin/ |
| S11 | https://www.medical-care-personalservice.de/sitemap_index.xml · https://medical-care-personalservice.de/standorte/berlin/ |
| S12 | https://heidacare.de/leasing-pflegekraefte/ · https://heidacare.de/sitemap.xml |
| S13 | https://www.op-med.de/ · https://www.op-med.de/sitemap.xml |
| S14 | https://www.op-med.de/karriere/ · https://www.op-med.de/brutto-netto-rechner/ |
| S15 | https://www.pflegeagenten.de/ · https://www.pflegeagenten.de/sitemap.xml |
| S16 | https://care-by-call.de/blog/Zeitarbeit-Pflege-Berlin · https://care-by-call.de/blog/Altenpfleger-Jobs-Berlin · https://care-by-call.de/blog/Pflegehelfer-Berlin-Gehalt (nur Suchtreffer) |
| S17 | https://www.connect-medical.de/zeitarbeitsfirma-pflege-berlin |
| S18 | https://www.connect-medical.de/berufe/berufsbild-pflegefachkraft · https://www.connect-medical.de/berufe/berufsbild-ota · https://www.connect-medical.de/berufe/berufsbild-anaesthesiepfleger |
| S19 | https://www.connect-medical.de/sitemap.xml |
| S20 | https://brekstar.de/pflege-zeitarbeit-berlin/ |
| S21 | https://brekstar.de/pflegefachkraft-zeitarbeit/ |
| S22 | https://brekstar.de/ota-zeitarbeit/ |
| S23 | https://brekstar.de/intensivpflege-zeitarbeit/ |
| S24 | https://brekstar.de/ · https://brekstar.de/fuer-unternehmen/ |
| S25 | https://brekstar.de/sitemap.xml |
| S26 | https://www.jobsintime-medical.de/locations/stellenangebote-jobs-pflege-berlin/ |
| S27 | https://www.jobsintime-medical.de/beruf/pflegefachkraft/ · https://www.jobsintime-medical.de/beruf/ota/ · https://www.jobsintime-medical.de/beruf/intensivpflege/ |
| S28 | https://www.jobsintime-medical.de/sitemap.xml |
| S29 | https://www.medstar-leasing.de/pflegekraefte |
| S30 | https://www.medstar-leasing.de/einrichtungen · https://www.medstar-leasing.de/sitemap.xml · https://www.medstar-leasing.de/ |
| S31 | https://www.pacura-med.de/fachbereiche/pflegefachkraft/ · https://www.pacura-med.de/fachbereiche/fachkrankenpfleger/ |
| S32 | https://www.pacura-med.de/pflegekraefte/einkommensgarantie/ |
| S33 | https://www.pacura-med.de/fachbereiche/operationstechnischer-assistent/ |
| S34 | https://www.pacura-med.de/pflegekraefte/lohnrechner/ |
| S35 | https://www.pacura-med.de/sitemap.xml · https://www.pacura-med.de/einrichtungen/zeitarbeit/ |
| S36 | https://www.promedis24.de/ · https://www.promedis24.de/sitemap.xml |
| S37 | https://promedis24.de/wissenswelt/operationstechnischer-assistent-jobs-und-karriere/operationstechnischer-assistent-jobs-berlin · https://promedis24.de/wissenswelt/krankenpfleger-jobs-und-karriere/krankenpfleger-jobs-berlin |
| S38 | https://www.promedis24.de/kontakt/standort-berlin |
| S39 | https://www.pflegia.de/sitemap.xml |
| S40 | https://www.pflegia.de/gehaltsrechner |
| S41 | https://www.pflegia.de/stellenangebote/zeitarbeit/ · https://www.pflegia.de/jobs/berlin/ |
| S42 | https://medwing.com/jobs/de-de/jobs_als-pflegefachkraft_in-berlin · https://medwing.com/jobs/de-de/jobs_in-berlin · https://medwing.com/de/de/fuer-pflegekraefte/zeitarbeit · https://medwing.com/jobs/de-de/job/e908a407-bfe1-46eb-bca8-3eacb4571fdd (nur Suchtreffer, Abruf 403) |
| S43 | https://www.medi-karriere.de/pflegefachmann-frau-jobs/berlin/ |
| S44 | https://www.persos-personal.de/sitemap-index.xml |
| S45 | https://www.persos-personal.de/berlin/pflege-zeitarbeit/ |
| S46 | https://www.persos-personal.de/ |
| S47 | https://medwing.com/jobs/de-de/job/59feef0e-aa63-4caa-9549-1b23fc6d19ee (Suchtreffer „OTA … BIS 37€ PRO STUNDE bei biac“) |
| S48 | https://medwing.com/jobs/de-de/job/8f361fea-8f6a-411d-9eb9-b97dfec70c13 (Suchtreffer „… BIS 29€ PRO STUNDE bei biac“) |
| S49 | https://www.aretia-personalservice.de/ |
| S50 | WebSearch „Pflegefachkraft Zeitarbeit Berlin über Tarif Dienstwagen Wunschdienstplan Prämie“ (Treffer brekstar.de, persos-personal.de, p1-medical.de) |
| S51 | https://karriere.drk-kliniken-berlin.de/acht-gruende-warum-ein-job-im-leasing-dich-als-pflegefachperson-nicht-dauerhaft-gluecklich-machen-wird |
| S52 | https://www.bkgev.de/fair-und-flexibel-der-ueberarbeitete-mustervertrag-fuer-zeitarbeit-in-der-pflege/ |
| S53 | WebSearch-Trefferlisten der 20 Suchbegriffe aus Abschnitt 4, darin u. a. https://de.indeed.com/q-zeitarbeit-pflege-l-berlin-jobs.html · https://www.arbeitsagentur.de/jobsuche/jobdetail/10001-1003615278-S · https://persowerk.com/zeitarbeit-anaesthesiepflege/ · https://www.tagesspiegel.de/wirtschaft/streit-um-zeitarbeit-in-krankenhausern-was-gegen-pflege-leasing-spricht--und-was-dafur-9530105.html · https://carerockets.com/de/blog/gehalt-zeitarbeit-pflege · https://www.jobvector.de/gehalt/pflege/berlin/ · https://www.connect-medical.de/zeitarbeitsfirma-pflege-berlin · https://alpha-med.org/locations/berlin · https://www.nora-zeitarbeit.de/ · https://competenceandmore.de/ · https://persorent-berlin.de/ · https://profimed-personal.de/ · https://unique-med.de/kontakt/niederlassungen/berlin · https://www.medi-karriere.de/fachkrankenpfleger-intensivpflege-anaesthesie-jobs/berlin/ · https://www.medi-karriere.de/op-schwester-jobs/berlin/ · https://www.stepstone.de/jobs/ota/in-berlin |
| S54 | https://www.vitago-personal.de/fuer-kunden · https://www.maskemed.de/dienstleistungen/ · https://www.persos-personal.de/einrichtungen/arbeitnehmerueberlassung/ |
| Basis | `competitor-profiles/*.md` (Stand 04.07.2026), `docs/SEO_WAR_ROOM.md` §4 und §6 (Stand 17.06.2026) |
