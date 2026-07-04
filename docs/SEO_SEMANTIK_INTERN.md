# SEO-Semantik-Architektur — INTERN (nicht ins geteilte Dossier)

**Stand:** 2026-07-04 · Grundlage: Wettbewerber-Forensik (`competitor-profiles/`) + Best-Practice-Recherche + Persos-Taxonomie (`src/lib/berufsgruppen.ts`, `jobsData.ts`).
**Zweck:** die verbindliche semantische Struktur festlegen, mit der Persos bundesweit „alles rankt" — ohne Google-Abstrafung. **Vertraulich.**

---

## 0. Warum medwing „strukturell uneinholbar" ist (Präzisierung)
„Uneinholbar" gilt **nur auf einer Achse** — nicht generell:
- **Domain-Autorität + Backlinks:** VC-finanziert, jahrelange PR/Presse → Backlink-Profil, das man mit Content allein in 1–2 Jahren nicht einholt.
- **Content-/Daten-Bestand:** Magazin (hunderte Artikel) + **Gehaltsatlas** als akkumuliertes Datenasset + tausende gealterte, vertrauenswürdige programmatische Seiten.
- **Marken-Entität:** Menschen suchen „medwing" direkt → Brand-Traffic, den keiner abgräbt.
- **Kapital:** kann bei Ads/Content/SEO überinvestieren.

**Aber uneinholbar ≠ unbesiegbar.** Sie dominieren **Head-Terms + Breite + Autorität**. Sie sind **schwach bei lokaler Tiefe** (Bezirks-Substanz, echte lokale Kliniken/Gehälter) und beim **echten Arbeitgeber-/Verleih-Angebot**. → Wir gewinnen **nicht frontal**, sondern über: (1) lokale Transaktions-Intents (Stadt/Bezirk × Beruf), (2) frischere First-Party-Daten (200k Schichten), (3) Verleih-/Leasing-Intents (B2B), (4) Speed/Schema. **Sie sind uneinholbar auf ihrer Achse — wir bauen unsere eigene.**

---

## 1. Die zwei Dimensionen (das Fundament)
Jede rankfähige Seite ist eine Kombination aus **WAS** (Beruf) × **WO** (Ort) × **WER** (Zielgruppe B2C/B2B).

### WAS — Beruf-Taxonomie (aus den 8 Berufsgruppen abgeleitet)
**Tier-A Berufe** (eigener Hub + volle Stadt-Ausrollung — hohes Volumen):
1. Gesundheits- & Krankenpfleger (GKP / „Pflegefachkraft")
2. Altenpfleger (Altenpflegefachkraft)
3. Intensivpflege / ITS
4. OP-Pflege / OTA
5. Anästhesie / ATA
6. Rettungssanitäter / Notfallsanitäter
7. Pflegehelfer / Pflegehilfskraft
8. Kinderkrankenpfleger (GKKP)

**Tier-B Spezialisierungen** (eigener Hub, selektive Stadt-Ausrollung — Longtail, wenig Wettbewerb, hohe Marge):
9. Onkologie · 10. Stroke Unit · 11. Notfallpflege · 12. Psychiatrie/Gerontopsychiatrie · 13. Palliativ/Hospiz · 14. IMC · 15. Dialyse/Nephrologie · 16. (außerklinische) Beatmung

> Regel: Tier-B ist der Longtail, den **kein direkter Gegner** bespielt (anbosa/vitago/biac haben *nichts* davon) und der medwing zu kleinteilig ist. Hier ist am leichtesten die #1 zu holen.

### WO — Stadt-Taxonomie (Wellen)
- **Welle 1 (jetzt):** Berlin — maximale Tiefe (inkl. 12 Bezirke).
- **Welle 2:** Top-Metropolen (~10): Hamburg, München, Köln, Frankfurt, Stuttgart, Düsseldorf, Leipzig, Hannover, Bremen, Nürnberg.
- **Welle 3:** Ausbau auf ~25–40 Städte — **nur wo Persos echte Präsenz/Angebot aufbaut.**

### WER — duale Architektur (wie medwing, Pflicht)
Bewerber und Einrichtungen suchen mit **anderen Wörtern** → strikt getrennte Pfadbäume.

---

## 2. URL-/Seiten-Architektur (Hub-and-Spoke)
```
B2C  /pflegekraefte/                              ← Zielgruppen-Hub
     /pflegekraefte/[beruf]/                      ← Beruf-Hub (national)   z.B. /pflegekraefte/intensivpflege/
     /pflegekraefte/[beruf]/[stadt]/              ← Spoke (Beruf×Stadt)    z.B. /pflegekraefte/intensivpflege/berlin/
     /berlin/[bezirk]/[beruf]/                    ← Berlin-Tiefe (Bezirk)  z.B. /berlin/neukoelln/altenpfleger/
     /gehalt/[beruf]/[stadt]/                     ← Daten-/Gehaltsseite (Citation-Magnet)
     /jobs/[slug]                                 ← Job-Detail (JobPosting-Schema, bestehend)

B2B  /einrichtungen/                              ← Zielgruppen-Hub
     /einrichtungen/[leistung]/                   ← Leistung-Hub  (pflegeleasing | arbeitnehmerueberlassung | personalvermittlung)
     /einrichtungen/[leistung]/[stadt]/           ← Spoke         z.B. /einrichtungen/pflegeleasing/berlin/

CONTENT  /ratgeber/[cluster]/[artikel-slug]       ← Blog/Ratgeber (Topical Authority)
```
**Harte Regeln:**
- Organische Programmseiten **niemals** auf den noindex-Ads-Slugs (z.B. `/pflegeleasing-berlin`) — eigener Pfad (`/einrichtungen/pflegeleasing/berlin/`), sonst Kannibalisierung.
- **JobPosting-Schema nur** auf echten Job-Detailseiten mit **einer** kanonischen URL; `validThrough` pflegen (abgelaufene raus).
- Sichtbarer Seiteninhalt muss zum Schema passen (Gehalt/Ort/Arbeitgeber).

---

## 3. Wie viele Unterseiten? (Zahl = angebots-gedeckelt, nicht template-gedeckelt)
| Seitentyp | Welle 2 | Welle 3 (Ausbau) |
|---|---|---|
| Beruf-Hubs | 16 | 16 |
| Stadt-Hubs | 10 | ~40 |
| Beruf × Stadt (Spokes) | 16 × 10 = 160 | bis 16 × 40 = 640 |
| Berlin Bezirk × Beruf | 12 × 8 = 96 | 96 |
| Gehalts-/Datenseiten | ~80 | ~200 |
| B2B Leistung × Stadt | 3 × 10 = 30 | 3 × 40 = 120 |
| Ratgeber-Artikel | ~30 | ~80 |
| **Summe (Richtwert)** | **~420** | **~1.100 (Ceiling)** |

**Die eigentliche Antwort auf „wie viele":** *So viele, wie wir mit echter lokaler Substanz belegen können.* Jede Seite braucht eigene First-Party-Daten (siehe §4). Kein „5.000 Template-Klone" → das ist genau der Doorway-Trigger. **Angebots-gedeckelt, wellenweise, gemessen.**

---

## 4. Der Qualitäts-Gate (so werden wir NICHT bestraft)
Google trennt legitime Programmseiten von „Scaled Content Abuse/Doorway" an **einzigartiger, nützlicher Substanz**. Jede Beruf×Stadt-Seite muss **≥5 der 8** Bausteine haben, sonst **nicht veröffentlichen**:
1. Live-Anzahl offener Schichten/Stellen für diesen Beruf in dieser Stadt (aus Persos-Daten)
2. Regionales Gehaltsband + lokale Schichtzulagen (First-Party aus 200k Schichten)
3. Namentliche kooperierende Kliniken/Einrichtungen vor Ort
4. Stadt-/bezirksspezifische FAQ (3–5 echte Q&A)
5. Lokales Testimonial/Case (wo vorhanden)
6. Anfahrt/ÖPNV + lokale Arbeitsmarkt-Notiz
7. Einzigartiger Intro-Text (kein Stadtnamen-Austausch)
8. Sauberes JobPosting-Schema + interne Verlinkung (Hub↔Spoke)

**Prozess:** Welle veröffentlichen → **nach 6 Wochen messen** (Impressionen/Klicks/Rankings in GSC) → nur Gewinner-Muster skalieren. `≥60 %` einzigartiger Inhalt pro Seite als harte Untergrenze.

---

## 5. Keyword-Map (pro Seitentyp)
| Seitentyp | Primär-Keyword-Muster | Beispiel | Intent |
|---|---|---|---|
| Beruf-Hub (B2C) | „[beruf] zeitarbeit" / „[beruf] jobs" | intensivpflege zeitarbeit | transaktional |
| Beruf × Stadt | „[beruf] jobs [stadt]" / „[beruf] zeitarbeit [stadt]" / „[beruf] stellen [stadt]" | altenpfleger jobs berlin | transaktional (lokal) |
| Berlin Bezirk × Beruf | „[beruf] [bezirk]" / „pflege jobs [bezirk]" | pflege jobs neukölln | lokal (Longtail) |
| Gehaltsseite | „gehalt [beruf] [stadt] 2026" / „was verdient [beruf]" | gehalt gkp berlin 2026 | informational → transaktional |
| B2B Leistung × Stadt | „personalleasing pflege [stadt]" / „arbeitnehmerüberlassung pflege [stadt]" / „zeitarbeit pflegekräfte [stadt]" | pflegeleasing berlin | B2B-transaktional |
| Ratgeber | „[thema] pflege" / „zeitarbeit pflege [frage]" | schichtzulagen steuerfrei | informational (GEO) |
| Trust/Decision | „beste zeitarbeit pflege [stadt]" / „seriöse zeitarbeit pflege" / „[gegner] alternative" | seriöse zeitarbeit pflege berlin | Vergleich/Vertrauen |

**Achtung (aus War Room):** „pflegepersonal finden [stadt]" liest Google als **Jobsuche** — für B2B **nicht** nutzen; stattdessen „personalleasing / arbeitnehmerüberlassung / zeitarbeitskräfte anfragen".

---

## 6. Content-Cluster (Oberkategorien + Unterteilung) — Topical Authority
5 Pillar-Seiten, je mit Cluster-Artikeln (interne Verlinkung Pillar↔Cluster):

**Pillar 1 — „Gehalt & Verdienst in der Pflege(-Zeitarbeit)"** (B2C, Daten)
- Gehalt [Beruf] [Stadt] 2026 (je Tier-A-Beruf) · Schichtzulagen steuerfrei · Zeitarbeit-Gehalt vs. Festanstellung · Nacht-/Sonn-/Feiertagszuschläge · „Wo verdient man am meisten?" (Städtevergleich).

**Pillar 2 — „Pflege-Zeitarbeit verstehen"** (B2C, Vertrauen)
- Wie Zeitarbeit in der Pflege funktioniert · Wunschdienstplan erklärt · Seriöse Zeitarbeitsfirma erkennen (Checkliste) · Deine Rechte in der Zeitarbeit · Vor-/Nachteile ehrlich.

**Pillar 3 — „Für Einrichtungen: Personal sichern"** (B2B)
- Pflegeleasing: Kosten/Ablauf/Besetzungszeit · Ausfallschichten reduzieren · Arbeitnehmerüberlassung rechtssicher · Auslandsanwerbung fair (GAPA/RAL) · Personalvermittlung vs. Leasing.

**Pillar 4 — „Berufsbilder & Spezialisierungen"** (B2C, Beruf-Hubs als Content)
- Je Tier-A/B-Beruf: Aufgaben, Voraussetzungen, Gehalt, Weiterbildung, wo gebraucht.

**Pillar 5 — „Pflege in Berlin" (Local)** — später je Metropole
- Berliner Kliniken-Überblick · Bezirks-Guides · Arbeitsmarkt Pflege Berlin · ÖPNV/Anfahrt zu Kliniken.

---

## 7. Blog-Benennung (Konvention + 20 konkrete Titel)
**Muster:** `[Nutzen/Zahl] + [Beruf/Thema] + [Stadt] + [Jahr]`. Konkret, keyword-vorn, ehrlich (keine Prozent-Versprechen ohne Sternchen, keine Em-Dashes — PERSOS_STANDARD).

*B2C:*
1. „Gehalt Gesundheits- und Krankenpfleger Berlin 2026: echte Zahlen aus 200.000 Schichten"
2. „Steuerfreie Schichtzulagen in der Pflege: was 2026 wirklich netto übrig bleibt"
3. „Seriöse Zeitarbeitsfirma in der Pflege erkennen: 9 Prüfkriterien"
4. „Wunschdienstplan in der Pflege-Zeitarbeit: wie er wirklich funktioniert"
5. „Zeitarbeit vs. Festanstellung in der Pflege: das Rechenbeispiel 2026"
6. „Intensivpflege-Gehalt Berlin: Zuschläge, Zulagen und die Realität"
7. „Als examinierte Pflegekraft in Berlin am meisten verdienen: der Standort-Vergleich"
8. „OP-Pflege und OTA: Aufgaben, Gehalt und Einstieg 2026"
9. „Deine Rechte in der Pflege-Zeitarbeit: TV GVP einfach erklärt"
10. „Quereinstieg Pflege: als Pflegehelfer starten (Berlin)"

*B2B:*
11. „Pflegekräfte-Leasing für Kliniken: Kosten, Ablauf und Besetzungszeit"
12. „Ausfallschichten in Kliniken reduzieren: was Zeitarbeit wirklich leistet"
13. „Arbeitnehmerüberlassung in der Pflege: rechtssicher und schnell besetzen"
14. „Pflegekräfte aus dem Ausland anwerben: der faire Weg (GAPA/RAL)"
15. „Personalvermittlung oder Leasing? Der Entscheidungs-Leitfaden für Einrichtungen"

*Daten/GEO (Link- & Zitat-Magneten):*
16. „Pflege-Zeitarbeit Gehaltsreport Berlin 2026"
17. „Report: Personalengpässe in Berliner Kliniken 2026"
18. „Schichtzulagen-Rechner: brutto vs. netto in der Pflege"
19. „Was kostet eine unbesetzte Schicht? Der Klinik-Benchmark 2026"
20. „Beste Zeitarbeitsfirmen für Pflege in Berlin: worauf es ankommt" (Vergleichs-/Trust-Seite)

---

## 8. Was ein Marktführer nach Google-Standard tut (E-E-A-T + technisch)
- **E-E-A-T schließen:** namentliche Autoren mit Bio + Person-Schema (heute Lücke); echte Bewertungen mit **Review/AggregateRating-Schema**; „Über uns"/Impressum mit AÜG-Nummer + Expertise.
- **Topical Authority:** Pillar-Cluster **vollständig** abdecken statt Einzelartikel.
- **First-Party-Datenreports:** einzigartige Zahlen aus 200k Schichten = Backlink- und KI-Zitat-Magnet.
- **Entität konsistent:** NAP, LinkedIn-Company, ggf. Wikidata/Crunchbase, einheitliche Marke „PERSOS".
- **Technisch (Vorsprung halten):** Astro-Speed, sauberes Schema, Hub-Spoke-Interlinking, XML-Sitemaps, Freshness (Datenseiten aktualisieren).
- **GEO/AEO:** `llms.txt`, KI-Crawler in robots.txt erlauben, FAQ-Schema, prägnante Antwort im 1. Absatz, Verzeichnis-/Listicle-Präsenz, KI-Sichtbarkeit tracken (LLMrefs/Peec).

---

## 9. B2B PDF-Lead-Engine (Kliniken via Werbeanzeige gewinnen)
Ja — eine „PDF-Lead-Engine" (wie bei Feltfreund) = **gated Lead-Magnet-Funnel**: Interessent lädt ein wertvolles PDF herunter und gibt dafür Kontaktdaten (= Opt-in). Für Persos-B2B der **DSGVO-/UWG-konforme Inbound-Gegenpart** zum telefon-first-Outbound.

**Funnel:**
```
Werbeanzeige (LinkedIn: PDL/HR/GF an Kliniken/Heimen · Google: „pflegeleasing [stadt]")
   → Landingpage mit PDF-Lead-Magnet (echter Mehrwert, Persos-Daten)
   → Formular (Name · Einrichtung · Rolle · E-Mail/Tel)  ┐ Opt-in = Rechtsbasis fürs Nachfassen (§7 UWG)
   → sofortige PDF-Auslieferung (E-Mail-Automation)       │
   → ALTERNATIV/zusätzlich: „15-Min-Termin buchen" (Cal.com/Calendly, Self-Booking)
   → Lead landet in CRM (zvoove) → n8n-Automation → telefonisches Nachfassen
   → Retargeting-Pixel für Nicht-Konverter
```

**Zwei CTAs je Anzeige/Seite:**
- Top-Funnel: **„Report gratis herunterladen"** (niedrige Hürde, Lead-Capture)
- Bottom-Funnel: **„15-Min-Erstgespräch buchen"** (heiße Leads self-service)

**Lead-Magnet-Ideen (B2B, doppelt nutzbar als GEO/PR-Asset):**
- „Ausfallschicht-Kosten-Report 2026: was eine unbesetzte Schicht wirklich kostet"
- „Checkliste: In 48 Stunden zur besetzten Schicht — der Klinik-Leitfaden"
- „Benchmark: Personalengpässe in Berliner Kliniken 2026"
- „Auslandsanwerbung Pflege: der rechtssichere Fahrplan (SGB XI + RAL)"
- „Kostenvergleich: eigenes Recruiting vs. Leasing vs. Vermittlung"

**Tool-Stack:** Landingpage (Persos/Astro) · Formular → CRM · PDF-Auslieferung + Sequenz (n8n / E-Mail) · Terminbuchung (Cal.com self-host = DSGVO) · Retargeting (Meta/LinkedIn/Google) · Analytics (PostHog-Funnel).

**Warum das rechtlich sauber ist:** Der Download ist **aktives Opt-in** → legitime Basis für Follow-up; kein kalter Massen-Mail-Versand. Inbound + Referral + telefon-first bilden zusammen die vollständige, abmahnsichere B2B-Akquise.

---

## 10. Nächste konkrete Schritte (priorisiert)
1. **Struktur festzurren:** Pfadbaum (§2) + Beruf-/Stadt-Taxonomie (§1) als verbindliches Schema in der Codebasis anlegen (Datenmodell für Beruf, Stadt, Beruf×Stadt).
2. **Berlin-Tiefe zuerst:** Tier-A-Berufe × Berlin + 3 Bezirks-Pilotseiten (Neukölln/Pankow/Spandau) mit vollem Qualitäts-Gate (§4).
3. **Gehalts-Datenseite als Leuchtturm:** 1 First-Party-Gehaltsreport Berlin → Backlink-/GEO-Magnet.
4. **Ratgeber-Start:** Pillar 1 + 2 anlegen, 8–10 Artikel (§7) mit namentlichem Autor (Person-Schema).
5. **B2B-Lead-Engine:** 1 Lead-Magnet-PDF + Landingpage + Cal.com + Retargeting live schalten, erste Ad-Kampagne (Berlin).
6. **Messen & skalieren:** GSC nach 6 Wochen; Gewinner-Muster in Welle 2 (Top-Metropolen) ausrollen.
