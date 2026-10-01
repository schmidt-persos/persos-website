# KONZEPT — PERSOS wird gefunden

**Stand:** 01.10.2026 · **Für:** Shawn (Umsetzung) und den Geschäftsführer (Freigabe)
**Live:** https://www.persos-personal.de · Push auf `main` = sofort live

> Nach Freigabe wird dieses Konzept 1:1 ins Repo gerettet: `docs/KONZEPT-2026-10-01-sichtbarkeit.md`
> plus eine ansehbare Fassung `docs/KONZEPT-2026-10-01-sichtbarkeit.html`.

> ## ⚠ Korrekturen bei der Umsetzung (01.10.2026, spät) — gehen dem Text unten vor
> 1. **`validThrough` NICHT setzen** (S0-5, Teil 4.1). Google wörtlich: *„If a job posting never expires, or you do not know
>    when the job will expire, do not include this property."* PERSOS schreibt die Berufsbilder dauerhaft aus, der alte
>    Code-Kommentar (`jobsData.ts`) hatte recht. Umgesetzt wird nur das Feld `offen` (bei `false` entfällt das JobPosting).
>    Der Prüfer meldet stattdessen ein **abgelaufenes** `validThrough`.
> 2. **Unsichtbares FAQ-Schema der Stellen bleibt vorerst** (S0-3). Es trägt den Arbeitsvertrags-Satz „ist möglich", den der
>    Owner am 19.09. bewusst stehen ließ. Entfernen erst nach Owner-Wort. Der Prüfer führt es als bekannten Hinweis.
> 3. **Berlin-Reiter nicht angefasst** (S0-2): Sie tragen je nur einen Stellenlink, und das Menü verlinkt nach Welle 1 ohnehin
>    30 Stellen von jeder Seite aus.
> 4. Neuer Fund für die Abklärung (Stufe 2): **OTA / OP-Schwester fehlt im sichtbaren Menü**. `headerJobs.ts` führt sie unter
>    dem Kategorie-Schlüssel `fachkraefte-wb` statt unter ihrem Stellen-Slug, der Filter wirft sie heraus. Ebenso fehlen
>    Buchhaltung und Intern (gewollt?).

---

## TEIL 0 — Was ändert sich SICHTBAR? (Vorgabe des Auftraggebers: nichts ohne Abklärung)

Jede Maßnahme dieses Konzepts gehört in genau eine von vier Stufen. **Welle 1 enthält ausschließlich Stufe 0.**
Sie kann deshalb live gehen, ohne dass der Auftraggeber eine Gestaltungsfrage klären muss. Nötig ist nur das Wort für den Push.

| Stufe | Was der Besucher merkt | Wer entscheidet | Beweis, dass es stimmt |
|---|---|---|---|
| **0 — unsichtbar** | **nichts**: kein Pixel, kein Text, kein Klickweg ändert sich | Push-Freigabe genügt | **Pixelvergleich** vorher/nachher je Seite bei 1440 + 390 px, Differenz = 0 (Teil 0.3) |
| **1 — nur bei Google sichtbar** | nichts auf der Seite; im Google-Ergebnis steht ein anderer Titel bzw. Beschreibungstext | Auftraggeber gibt Wortliste frei | Gegenüberstellung alt/neu je Seite (Teil 3, Snippets) |
| **2 — kleine sichtbare Änderung** | ein Link, ein Menüpunkt, eine Zeile mehr oder weniger an einer bestehenden Seite | Auftraggeber, mit Vorher/Nachher-Bild | Aufnahme Computer + Handy, nebeneinander |
| **3 — neue Seite / neuer Abschnitt** | neue Adresse oder neuer Inhaltsblock | Auftraggeber, mit Entwurf am Dev-Server | Aufnahme jedes Zustands |

### 0.1 Einordnung aller Maßnahmen
| # | Maßnahme | Stufe | Beleg für den Nutzen (Teil 0.2) |
|---|---|---|---|
| S0-1 | **Hauptmenü „Pflege“ vollständig ins HTML schreiben.** Es bleibt zugeklappt wie heute, ausgeklappt wird es wie heute erst beim Darüberfahren. Ergebnis: 31 der 33 Stellen sind von **jeder** Seite aus verlinkt, darunter alle 13 heute verwaisten Pflege-Stellen | **0** | B1, B2, M1, M2 |
| S0-2 | **Reiter auf `/pflegekraefte` und `/berlin/pflege-zeitarbeit` vollständig ins HTML.** Die inaktiven Reiter bleiben ausgeblendet wie heute | **0** | B1, B2, M1 |
| S0-3 | **Unsichtbare FAQ aus dem Stellen-Schema entfernen.** Die Seite zeigt diese 4 Fragen nicht, Google verlangt aber, dass Schema-Inhalt sichtbar ist. Es entfällt nur Code, kein Text auf der Seite | **0** | B4 |
| S0-4 | **Schema-Brotkrume der Stellen korrigieren** (Schreibweise mit Schrägstrich wie Canonical) | **0** | B6 |
| S0-5 | **Stellendaten ehrlich machen:** `validThrough` für jede vom Owner als offen bestätigte Stelle. Nicht mehr offene Stellen verlieren das JobPosting, die Seite bleibt bestehen | **0** | B3 |
| S0-6 | **Prüfer** `gate-seo` um die neuen Regeln erweitern und **`docs/STATUS.html`** anlegen. Beides läuft nur intern | **0** | — |
| S1-1 | Beschreibungstexte der 33 Stellen (Slogan → Klartext ohne Abbruch) | **1** | B5, M3 (Annahme A3) |
| S1-2 | Title und Beschreibung Pflegeleasing („Leasing“ statt nur „Arbeitnehmerüberlassung“) | **1** | M4 (Annahme A4) |
| S1-3 | `/quiz` indexierbar (robots.txt + Sitemap) | **1** | B1 (Annahme A5) |
| S2-1 | Toter Knopf „Unsere Services“ auf `/einrichtungen` springt zum Service-Abschnitt | **2** | gemessen: `#services` existiert nicht |
| S2-2 | Hauptmenü: neuer Punkt „Stellen“, Quiz raus, PROP ED MED raus | **2** | — |
| S2-3 | Footer-Spalte „Stellen“ + Link Berlin-Seite | **2** | — |
| S2-4 | Startseite: Hero-Knopf „Einen Job finden“ → `/jobs/`, Streifen „Beliebte Stellen“ | **2** | — |
| S2-5 | Stellenseiten: Faktenleiste, sichtbare FAQ, 6 statt 3 ähnliche Stellen, Einrichtungs-Zeile | **2** | — |
| S2-6 | Header-Knopf auf `/einrichtungen*` „Personal anfragen“ | **2** | Conversion-Analyse |
| S3-1 | Neue Stellenübersicht `/jobs/` (statt Weiterleitung auf `/pflegekraefte`) | **3** | M5 (Annahme A6) |
| S3-2 | Seite Pflegefachkraft Berlin (fertig auf Branch) | **3** | Seitenplan Rang 2 |
| S3-3 | Ratgeber Pflegereform (fertig auf Branch) | **3** | — |
| S3-4 | Pflegeleasing-, Vermittlungs-, OP-Ausbau | **3** | M4 |
| S3-5 | Eine Tarif-Zahl statt 60 %/38 % | **2–3** (47 Textstellen) | Tarif-Inventur |

### 0.2 Belegregister — was bewiesen ist, was angenommen wird
**B = Beleg aus Primärquelle oder eigener Messung · A = Annahme (plausibel, nicht bewiesen) · M = Messwert**

| Nr. | Aussage | Art | Quelle (wörtlich) |
|---|---|---|---|
| B1 | Google klickt und fährt nicht über Menüs. Was erst durch Interaktion entsteht, sieht Google nicht | **Beleg** | Google Search Central, Lazy loading: *„Google Search does not interact with your page.“* |
| B2 | Google findet Seiten über Links und nutzt sie als Relevanzsignal. Lesbar ist nur `<a href>` | **Beleg** | Google, Crawlable links: *„Google uses links as a signal when determining the relevancy of pages and to find new pages to crawl.“* · *„Google can only crawl your link if it's an `<a>` HTML element with an `href` attribute.“* |
| M1 | Im ausgelieferten HTML stehen Stellenlinks: Startseite **0**, `/pflegekraefte` **4**, Berlin-Seite **1**. Gemessen am 01.10. per `curl`, also ohne Klick, genau wie Google | **Messung** | Teil 1.4 |
| M2 | Das Menü entsteht erst bei `openDropdown === …` und zeigt nur die aktive Gruppe (`Header.tsx:~170`). Die Menüdaten enthalten 31 von 33 Stellen; es fehlen Buchhaltung und Intern | **Messung** | Code-Inventur 01.10. |
| B3 | `datePosted` = **ursprüngliches** Veröffentlichungsdatum. Geschlossene Stellen müssen ablaufen, sonst droht eine manuelle Maßnahme. `baseSalary` = tatsächliches Gehalt, **keine Schätzung** | **Beleg** | Google, Job posting: *„The original date that employer posted the job“* · *„Jobs that are no longer open for applications must be expired … Failure to take timely action on expired jobs may result in a manual action.“* · baseSalary: *„The actual base salary for the job, as provided by the employer (not an estimate).“* |
| B4 | FAQ-Rich-Results gibt es seit 2023 **nur noch für bekannte Behörden- und Gesundheitsseiten**. Für PERSOS bringt FAQ-Schema im Suchergebnis **nichts** | **Beleg** | Google, FAQPage: *„the feature is only shown for well-known, authoritative government and health websites“* |
| B5 | Google baut Snippets vor allem aus dem Seiteninhalt. Die Meta-Description nimmt es nur, wenn sie die Seite genauer beschreibt | **Beleg** | Google, Snippets: *„Snippets are primarily created from the page content itself. However, Google sometimes uses the meta description … if it might give users a more accurate description“* |
| B6 | Gleiche Inhalte unter mehreren Adressen werden über die Canonical zusammengeführt | **Beleg** | Google, Job posting: *„use canonical URLs on each copy of the page“* |
| B7 | Google-Jobs ist in Deutschland verfügbar | **Beleg** | Google, Job posting, Region availability |
| M3 | Klickrate Fachkraft-Begriffe 0,6 % gegenüber Hilfskraft 8,8 %. Stellen-Beschreibungen sind Slogans mit „…“ | **Messung** | GSC-Export (non-www) + `curl` 01.10. |
| M4 | 44 Leasing-Begriffe, 1.546 Impr., Ø-Pos. 19,5, Klickrate 0,4 %. Der Seitentitel enthält „Leasing“ nicht | **Messung** | GSC-Export, Seitenplan §6 Rang 3 |
| M5 | `/jobs/` hatte 799 Impr. auf Pos. 3,66, obwohl die Adresse nur weiterleitet | **Messung** | GSC-Export, Seiten.csv |
| **A1** | Mehr interne Links auf die Stellen verbessern deren Ranking. **Wie stark, sagt keine Quelle.** Belegt ist nur, *dass* Links ein Signal sind (B2) | **Annahme** | — |
| **A2** | PERSOS ist ganz oder teilweise aus dem Google-Jobs-Kasten gefallen. **Unbewiesen**, die Daten stammen aus der falschen Property | **Annahme** | prüfbar durch G1 + G2 |
| **A3** | Ein klarer Beschreibungstext hebt die Klickrate. Google kann ihn ignorieren (B5). Wirkung nur messbar per Vorher/Nachher in der GSC | **Annahme** | — |
| **A4** | „Leasing“ im Title verbessert die Position bei Leasing-Begriffen. Plausibel nach Googles Title-Regeln (*„a few descriptive terms“*), aber nicht garantiert | **Annahme** | Google, Title links |
| **A5** | Ein indexierbares Quiz bringt mehr Bewerbungen über die Suche | **Annahme**, schwach | — |
| **A6** | Eine echte `/jobs/`-Seite gewinnt die frühere Position 3,66 zurück | **Annahme** | M5 zeigt nur die Vergangenheit |

**Was daraus folgt:** Gesichert ist der Mechanismus, also dass Google die Stellenwege heute nicht sieht (B1, B2, M1, M2). Gesichert ist auch, dass die Stellendaten Googles Regeln nur teilweise erfüllen (B3).
**Nicht gesichert ist die Höhe des Gewinns.** Deshalb gilt: Stufe 0 zuerst (risikolos, unsichtbar), dann **4 Wochen messen**, und erst mit Zahlen über Stufe 1–3 entscheiden (Teil 0.4).

### 0.3 Wie bewiesen wird, dass Stufe 0 wirklich nichts Sichtbares ändert
1. **Vorher:** Aufnahmen von 8 Seiten bei 1440 und 390 px vom unveränderten Stand. Die Seiten: Startseite, `/pflegekraefte`, Berlin-Seite, eine Hilfskraft-Stelle, eine Fachkraft-Stelle, `/einrichtungen`, Pflegeleasing, `/quiz`. Dazu je ein Bild **mit geöffnetem Menü** in allen 4 Gruppen und von jedem Reiter.
2. **Nachher:** dieselben Aufnahmen vom neuen Stand.
3. **Pixelvergleich.** Erwartet wird eine Differenz von 0 Pixeln. Jede Abweichung stoppt den Push. Das Vergleichswerkzeug liegt im Skill `designsystem-vereinheitlichen`.
4. **Gegenprobe**, damit der Vergleich nachweislich anschlägt: eine Seite mit 1 px verschobenem Element muss rot werden.
5. **Klickwege:** `npm run vorflug` mit 41 Formularwegen, `verify:ads` und jedem Menü- und Reiterwechsel per Playwright.

### 0.4 Wie wir profitieren — und wann wir es wissen
```
 Tag 0            Tag 1–3                 Woche 1–4                     Woche 4–6
 Push Stufe 0 ─► Google crawlt neu ─► GSC www-Property beobachten ─► Entscheidung Stufe 1–3
                 (Indexierung der        Messgrößen:                    mit Zahlen statt
                 13 Stellen beantragen)  • indexierte Stellenseiten      Annahmen
                                         • Impr. „Stellenangebot“ (Jobs-Kasten)
                                         • Impr./Klicks der 13 verwaisten Stellen
                                         • Crawl-Statistik: Abrufe /jobs/*
```
**Erfolgskriterium Stufe 0:**
- In GSC → Links → interne Links hat jede Stelle ≥ 10 Verweise.
- Die 13 verwaisten Stellen erscheinen als „indexiert“.
- Ihre Impressionen steigen gegenüber den 4 Wochen davor.
**Bleibt das aus, ist A1 widerlegt.** Dann gehören die Mittel in neue Seiten (Stufe 3), nicht in mehr Links.

**Nötig dafür:** Zugang zur Search Console mit www-Property (G1). Ohne ihn kann niemand den Nutzen messen, weder ich noch der Auftraggeber.

---

## TEIL 1 — Warum die Seite nicht performt (in einer Seite)

### 1.1 Die Kurzantwort
Die Website ist **technisch gesund** (51 von 51 Adressen sauber, Weiterleitungen seit 27.09. repariert).
Sie performt nicht, weil sie Google **drei Dinge nicht gibt, die Google für Stellen- und Dienstleistersuchen verlangt**:

```
   WAS GOOGLE WILL                           WAS PERSOS HEUTE LIEFERT
   ─────────────────────────────────────     ─────────────────────────────────────────────
1  echte, gepflegte Stellenanzeigen      →   33 Anzeigen ohne Ablaufdatum, niemand prüft,
   (Google-Jobs-Kasten = 31 % aller           ob sie noch offen sind (B3: Pflicht);
   Sichtbarkeit bis Juli)                     33 × dasselbe Gehalt 2.800–6.200 € — für
                                              Sozialassistenz wie für Fachweiterbildung;
                                              Google verlangt „tatsächlich, keine Schätzung"
2  eine Seite pro Suchabsicht            →   Keine Stellenübersicht, keine Seite für
   („Pflegefachkraft Jobs Berlin",            Pflegefachkraft / OP / Intensiv,
   „Pflegeleasing Berlin")                    Kundenseite heißt „Arbeitnehmerüberlassung"
3  starke interne Wege zu jeder Seite    →   13 von 33 Stellen hängen an NICHTS,
                                              /pflegekraefte zeigt 4 von 33 Stellen
```

Dazu kommt ein Klick-Problem: Wer PERSOS im Suchergebnis sieht, klickt selten — die Texte unter dem Titel
sind Slogans ohne Gehalt, die mitten im Satz abbrechen (live, 01.10.):
> *„Aufmerksam da sein · Leben schützen · Sicherheit geben. Als Einzelbetreuer/in (Sitzwache) übernimmst du eine verantwortungsvolle Aufgabe: Du bist die…"*

### 1.2 Was in den letzten 6 Wochen passiert ist
```
 Jul ───── Aug ──────────── Sep ──────────────────────────── Okt
  │         │ 18.–21.08.     │ 20.09.          27.09.         01.10.
  │         │ Google Spam-   │ Forensik        Fundament      heute:
  │         │ Update         │ fertig          LIVE           Phasen 4–9
  │         │                │ (9 Phasen)      (Phasen 1–3)   NICHT gebaut
  │         ▼                ▼                                 │
  │   Wettbewerber bauen Berufs- und Stadtseiten:               │
  │   BREKSTAR (7 Städte, 6 Berufe, €/h im Titel),              │
  │   Pacura (7 Fachbereiche + Lohnrechner), Medical Care (~90) │
  │                                                             │
  └── PERSOS: 107 Commits auf 6 Branches gebaut, 0 davon live ──┘
```
**Die eigentliche Ursache ist ein Lieferstau, kein Wissensmangel.** Fertig sind: Seite Pflegefachkraft Berlin
(5 Runden), Ratgeber Pflegereform, Vertrauens-Sektionen, Danke-Seite. Alles wartet auf eine Freigabe.

### 1.3 Was wir ehrlich NICHT wissen
| Lücke | Warum wichtig | Wer schließt sie |
|---|---|---|
| Traffic seit Ende August | Die einzigen Search-Console-Zahlen stammen aus der Property **ohne www**; dort ist der August-Absturz teilweise Googles Umzug auf www. GA4 zeigt einen gleichmäßigeren Verlauf (550 Bewerbungsabschlüsse, 290 ohne Anzeige). | Owner: Export der www-/Domain-Property |
| Steht PERSOS noch im Google-Jobs-Kasten? | Entscheidet, wie groß Hebel 1 ist | Owner: 1 Suche, 1 Screenshot |
| Ladezeit / Core Web Vitals | PageSpeed-Kontingent erschöpft, Maschine heute nicht messfähig | Claude, nächste Sitzung |
| Echtes Suchvolumen für Fachkraft-Begriffe | Search Console zeigt nur, wofür PERSOS schon sichtbar ist | Owner: Keyword-Planer im Ads-Konto |

**Keiner dieser Punkte blockiert Welle 1** — die Befunde 1–3 sind live gemessen und schaden in jedem Fall.

---

## TEIL 2 — Das Zielbild

### 2.1 Seitenarchitektur VORHER → NACHHER
```
VORHER                                         NACHHER
──────                                         ───────
Start                                          Start
 ├─ /pflegekraefte ──→ 4 Stellen                ├─ /pflegekraefte ──→ /jobs/ + 6 Top-Stellen
 ├─ /jobs  ⇒ 308 auf /pflegekraefte             ├─ /jobs/  STELLENÜBERSICHT (neu, 33 Stellen,
 │                                              │    9 Fachbereiche, Sprungmarken)
 │   33 Stellen, 13 ohne Link                   │     └─ jede Stelle ⇄ 4–6 ähnliche Stellen
 │                                              ├─ /pflegekraefte/pflegefachkraft/berlin (Welle 2)
 ├─ /einrichtungen                              ├─ /einrichtungen
 │   ├─ arbeitnehmerueberlassung (dünn)         │   ├─ arbeitnehmerueberlassung = PFLEGELEASING (ausgebaut)
 │   └─ personalvermittlung (unsichtbar)        │   └─ personalvermittlung (ausgebaut)
 ├─ /quiz  (robots-gesperrt, 51× verlinkt)      ├─ /quiz  (indexierbar)
 └─ /prop-ed-med (gesperrt, 51× verlinkt)       └─ /prop-ed-med (aus Navigation raus)
```

### 2.2 Linkfluss (wer verlinkt wen)
```
             Hauptmenü „Stellen"   Footer (jede Seite)   Startseite
                      │                   │                  │
                      ▼                   ▼                  ▼
   /pflegekraefte ─────────────►  /jobs/  ◄──────── Ratgeber, Blog
                                    │
         ┌───────────┬──────────────┼──────────────┬───────────────┐
         ▼           ▼              ▼              ▼               ▼
   Pflegefach-   Spezialisierung   FGKP (12)    Hilfskräfte    Rettung/Sozial/
   kräfte (4)    OP, IMC, ITS …                 (6)            MFA/Büro
         │           │              │              │
         └──── jede Stelle: „Ähnliche Stellen" (gleicher Fachbereich, 4–6) ────┘
                     │
                     └──► „Für Einrichtungen: dieses Personal anfragen" → Pflegeleasing
```
**Regel:** Jede Stelle hat danach mindestens **3 eingehende Links** (Übersicht + 2 Geschwister). Heute: 13 Stellen mit 0.

### 2.3 Woran wir Erfolg messen (Ziel nach 8 Wochen, gemessen in der www-Property)
| Kennzahl | heute | Ziel | Quelle |
|---|---|---|---|
| Offene Stellen mit gültigem Ablaufdatum, geschlossene ohne JobPosting | 0 / 33 | alle | `gate-seo --live` |
| Stellenlinks im HTML der Startseite | 0 | ≥ 31 | `gate-seo --live` |
| Stellen ohne internen Link | 13 | 0 | `gate-seo --live` |
| Impressionen „Stellenangebot" (Jobs-Kasten) / Monat | unbekannt (Juni: ~1.300) | zurück auf Mai–Juli-Niveau | GSC www, Darstellung |
| Klickrate Fachkraft-Begriffe | 0,6 % | ≥ 2 % | GSC www, Suchanfragen |
| Ø-Position Pflegeleasing-Begriffe | 19,5 | ≤ 12 | GSC www |
| Bewerbungen ohne Anzeige / Monat | GA4 (Basis Sept.) | +30 % | GA4 `bewerbung_gesendet` |

---

### 1.4 Der Befund, der alles erklärt: Google sieht die Wege zu den Stellen nicht
Gemessen im ausgelieferten HTML (das, was Google liest), 01.10.:

| Seite | Stellenlinks, die ein Mensch sieht | Stellenlinks im HTML (Google) |
|---|---|---|
| Startseite | Menü „Pflege" mit ~30 Stellen | **0** |
| `/pflegekraefte` | Reiter mit 37 Stellen + Menü | **4** |
| `/berlin/pflege-zeitarbeit` | 6 Reiter „Alle X-Stellen ansehen" | **1** |
| eine Stellenseite | 3 „Ähnliche Stellen" | 3 |

Die Links stecken in **Reitern und Aufklapp-Menüs, die erst beim Klick entstehen**. Für Google gibt es sie nicht.
Dazu sind die Stellenlinks über **10 Dateien mit eigenen, von Hand gepflegten Listen** verstreut
(Header, Reiter, Seitenleisten, Quiz, 404-Seite …) — deshalb hängen 13 Stellen an nichts.
**Grundsatz für alles Folgende: Jeder wichtige Link steht als echter Link im HTML, und alle Listen kommen aus EINER Datenquelle (`jobsData.ts`).**

Weitere Funde der Inventur:
- Die Stellenseiten geben 4 FAQ **nur unsichtbar** an Google (`[slug].astro:112-149`), auf der Seite stehen sie nicht — Google verlangt sichtbare FAQ.
- Die Kundenseiten haben 5 bzw. 4 sichtbare FAQ, aber kein FAQ-Schema. **Das ist kein Verlust:** FAQ-Rich-Results gibt es für PERSOS ohnehin nicht (B4).
- `/einrichtungen`: Der Knopf „Unsere Services" springt zu `#services` — die Marke gibt es nicht, **der Knopf tut nichts** (`KlinikenHero.tsx:89-93`).
- Einrichtungs-Quiz: **0** echte Anfragen seit Start; Form D (Kundenanfrage): 12.
- Die Startseite verspricht „bis zu 60 % über Tarif" ohne Herleitung (47 Fundstellen), die Berlin-Seite „38 %" mit anderem Bezug (Tarif-Inventur 30.09.).

---

## TEIL 3 — Seite für Seite (Stufen 1–3: alles hier ist SICHTBAR und braucht die Freigabe des Auftraggebers)

> Teil 3 ist der **Vorschlag für die Abklärung**, nicht Welle 1. Gebaut wird er erst nach den Zahlen aus Teil 0.4 und nach Freigabe.
> Die Wireframes zeigen, wie es aussähe. Jeder Titel und jede Beschreibung ist in Teil 3.11 an Suchbegriffe mit gemessenen Impressionen gebunden.

Konventionen der Wireframes: `[Knopf]` · `‹Link›` · `▸` Sprungmarke · `▢` Bild · Breite Computer 1280 px, Handy 390 px.
Anrede wie auf der Seite: **du** für Pflegekräfte, **Sie** für Einrichtungen.

### 3.1 NEU: Stellenübersicht `/jobs/`

**Frage des Nutzers:** „Welche Stellen hat PERSOS in Berlin, und welche passt zu mir?"
**Suchbegriffe (belegt):** `/jobs/` hatte 799 Impr. auf Pos. 3,66 · GKKP-Stellenbegriffe 364 Impr. auf Pos. 4,06 ohne Klick · „pflegefachkraft jobs berlin" Pos. 5,36
**Weg:** Google / Menü „Stellen" / Footer / `/pflegekraefte` / Startseite → `/jobs/` → Fachbereich → Stelle → Bewerbung (Form C, unverändert)
**Bau:** reine Astro-Seite ohne React-Insel → alles steht im HTML. Datei `src/pages/jobs/index.astro`, Layout `BaseLayout`, Klassen `persos-card`, `container mx-auto px-4`.

**Computer (1280):**
```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ HEADER (unverändert, neuer Menüpunkt „Stellen" aktiv)                                 │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ ‹Startseite› › Stellen                                                                │
│                                                                                       │
│ Pflege-Jobs in Berlin: alle offenen Stellen bei PERSOS          ┌──────────────────┐ │
│ 33 offene Stellen · zuletzt bestätigt am 02.10.2026             │ Unsicher, welche │ │
│ Zeitarbeit oder Festanstellung, Einsatz in Berliner Kliniken    │ Stelle passt?    │ │
│ und Pflegeeinrichtungen. Wähle deinen Bereich:                  │ [Rückruf in 24 h]│ │
│                                                                 │ ‹030 …› Lara     │ │
│                                                                 └──────────────────┘ │
├─ STICKY SPRUNGLEISTE ─────────────────────────────────────────────────────────────────┤
│ ▸Pflegefachkräfte(3) ▸Spezialisierung(3) ▸Kinderkrankenpflege(4) ▸Fachweiterbildung(12)│
│ ▸Pflegehilfe(5) ▸Rettungsdienst(2) ▸Soziales & Praxis(2) ▸Büro(2)        = 33         │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ ## Pflegefachkräfte (3-jährig examiniert)                                             │
│ (Karten mit vorhandenem Stellenfoto aus jobImages.ts; 4. Karte erst nach Welle 2)     │
│ ┌────────────────────┐ ┌────────────────────┐ ┌────────────────────┐ ┌──────────────┐ │
│ │▢ Foto 16:9         │ │▢                   │ │▢                   │ │▢             │ │
│ │Gesundheits- und    │ │Altenpfleger/in     │ │Krankenschwester/   │ │Pflegefach-   │ │
│ │Krankenpfleger/in   │ │                    │ │-pfleger            │ │kraft Berlin  │ │
│ │Zeitarbeit · Berlin │ │Zeitarbeit · Berlin │ │Zeitarbeit · Berlin │ │(Welle 2)     │ │
│ │[Gehaltszeile *]    │ │[Gehaltszeile *]    │ │[Gehaltszeile *]    │ │              │ │
│ │‹Stelle ansehen →›  │ │‹Stelle ansehen →›  │ │‹Stelle ansehen →›  │ │              │ │
│ └────────────────────┘ └────────────────────┘ └────────────────────┘ └──────────────┘ │
│ ## Fachkräfte mit Spezialisierung   (OP/OTA · IMC/Intensiv · Wachkoma)  …             │
│ ## Fachweiterbildung (FGKP) — 12 Stellen als kompakte Liste, 3 Spalten:              │
│    ‹Geriatrie›  ‹Gerontopsychiatrie›  ‹IMC›  ‹ITS›  ‹Neurologie/Reha›  ‹Notfall› …     │
│ ## … übrige Bereiche (Karten bzw. Liste ab > 6 Stellen)                               │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ ┌─ FÜR EINRICHTUNGEN (heller Kasten, Sie-Form) ─────────────────────────────────────┐ │
│ │ Sie suchen Pflegepersonal? Diese Qualifikationen stellen wir Ihnen per            │ │
│ │ Pflegeleasing bereit.                      [Personal anfragen →]                  │ │
│ └───────────────────────────────────────────────────────────────────────────────────┘ │
│ ## Keine passende Stelle dabei?                                                       │
│ Bewirb dich ohne Stellenwahl – wir melden uns mit passenden Einsätzen.                │
│ [Initiativ bewerben] → /pflegekraefte#bewerbung     ‹Gehalt-Quiz: 2 Minuten›         │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ FOOTER (mit neuer Spalte „Stellen")                                                   │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

**Handy (390):**
```
┌──────────────────────────────┐
│ HEADER                       │
│ Startseite › Stellen         │
│ Pflege-Jobs in Berlin:       │
│ alle offenen Stellen         │
│ 33 offene Stellen ·          │
│ bestätigt 02.10.2026         │
├─ STICKY, quer wischbar ──────┤
│ ▸Fachkräfte ▸Spezial. ▸FGKP →│
├──────────────────────────────┤
│ ## Pflegefachkräfte          │
│ ┌──────────────────────────┐ │
│ │ Gesundheits- und         │ │  Zeilenkarte ohne Foto
│ │ Krankenpfleger/in      → │ │  (schnell, ganze Fläche
│ │ Zeitarbeit · Berlin      │ │   ist der Link, ≥ 56 px)
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ Altenpfleger/in        → │ │
│ └──────────────────────────┘ │
│ …                            │
│ ## Fachweiterbildung (12)    │
│ ‹Geriatrie›                → │  einfache Linkliste
│ ‹Gerontopsychiatrie›       → │
│ …                            │
│ ┌ Für Einrichtungen ───────┐ │
│ │ [Personal anfragen →]    │ │
│ └──────────────────────────┘ │
│ [Initiativ bewerben]         │
│ FOOTER                       │
└──────────────────────────────┘
```

**Wortlaut:**
| Platz | Text |
|---|---|
| Title (≤ 60) | `Stellenangebote Pflege Berlin: alle offenen Stellen \| PERSOS` (59), Beleg in 3.11 |
| Description (≤ 155) | `{n} offene Stellenangebote in der Pflege in Berlin: Pflegefachkraft, Kinderkrankenpflege, OP, Intensiv, Pflegehilfe. Zeitarbeit oder Festanstellung.` |
| H1 | Stellenangebote Pflege in Berlin: alle offenen Stellen bei PERSOS |
| Unterzeile | `{n}` offene Stellen · zuletzt bestätigt am `{datum}` — **beide Werte aus den Daten gezählt, nie getippt** |
| Einleitung | Zeitarbeit oder Festanstellung, Einsatz in Berliner Kliniken und Pflegeeinrichtungen. Wähle deinen Bereich: |
| Kasten rechts | Unsicher, welche Stelle passt? · [Rückruf anfordern] · Telefon |
| Einrichtungs-Kasten | Sie suchen Pflegepersonal? Diese Qualifikationen stellen wir Ihnen per Pflegeleasing bereit. [Personal anfragen →] |
| Schluss | Keine passende Stelle dabei? Bewirb dich ohne Stellenwahl – wir melden uns mit passenden Einsätzen. [Initiativ bewerben] |

**Fachbereiche (bereinigt; ersetzt die 12 sich überschneidenden `jobCategories`):**
| Reihenfolge | Bereich | Stellen |
|---|---|---|
| 1 | Pflegefachkräfte | GKP, Altenpflege, Krankenschwester/-pfleger (+ Pflegefachkraft Berlin nach Welle 2) |
| 2 | Fachkräfte mit Spezialisierung | OTA/OP, IMC/Intensiv, Wachkoma & Beatmung |
| 3 | Kinderkrankenpflege | GKKP, GKKP Anästhesie, GKKP IMC, GKKP ITS |
| 4 | Fachweiterbildung (FGKP) | 12 FGKP-Stellen |
| 5 | Pflegehilfe & Assistenz | Sitzwache, Pflegehelfer, Stationsassistenz, APH/KPH, Pflegefachassistenz |
| 6 | Rettungsdienst | Rettungssanitäter, Notfallsanitäter |
| 7 | Soziales & Praxis | Sozialassistenz, MFA |
| 8 | Büro & Verwaltung | Buchhaltung, Intern HR |

**Zustände:**
| Element | Zustand | Verhalten |
|---|---|---|
| Sprungleiste | Ruhe / Hover / Fokus | Text dunkel / unterstrichen / 2 px Fokusring `--primary`; klebt unter dem Header (`position: sticky`, läuft in allen Browsern) |
| Sprungleiste | Bereich ohne Stellen | Eintrag entfällt (aus Daten) |
| Stellenkarte | Ruhe / Hover / Fokus / Gedrückt | `persos-card` / Schatten + 2 px heben / Fokusring / Schatten weg; ganze Karte ist der Link |
| Gehaltszeile | Spanne liegt vor (E3) / fehlt | „ab 23 €/h" / Zeile entfällt — **nie „bis zu 60 %"** |
| Stelle | `offen: false` | erscheint nicht in der Übersicht |
| Ohne JavaScript | — | alles funktioniert, nur Sprungmarken |

**Schema:** `ItemList` (Einträge = Stellen-URLs mit Schrägstrich) + `BreadcrumbList`. **Kein** `JobPosting` auf der Übersicht.
**Weiterleitungen:** in `vercel.json` `/jobs` und `/jobs/` → `/pflegekraefte` **entfernen** (Z. 72-75, 107), `/jobs/jobs-in-der-pflege(/)` → `/jobs/`.

### 3.2 UMBAU: jede Stellenseite `/jobs/<stelle>/` (33×, eine Vorlage)

**Frage:** „Was verdiene ich, wo arbeite ich, ist die Stelle aktuell — und wie bewerbe ich mich?"
**Heute:** Hero → Vorteile → Text → Skills → Warum PERSOS → Gehalts-Hinweis → 3 ähnliche Stellen. FAQ unsichtbar. Brotkrume zeigt auf `/pflegekraefte#bewerbung`.
**Neu (nur Ergänzungen, Hero und Formular bleiben):**

```
Computer                                                   Handy
┌───────────────────────────────────────────────────┐     ┌──────────────────────────┐
│ ‹Startseite› › ‹Stellen› › ‹Spezialisierung› › OTA │     │ ‹← Alle Stellen›         │
│ HERO (wie heute)                                   │     │ HERO (wie heute)         │
├─ NEU: FAKTENLEISTE (direkt unter dem Hero) ───────┤     ├─ FAKTENLEISTE 2×2 ──────┤
│ 💶 Gehalt   │ 📍 Einsatz  │ 🕒 Arbeitszeit │ ✓ Stand │     │ 💶 Gehalt  │ 📍 Berlin  │
│ ab 24 €/h * │ Berlin, Kli-│ Voll- oder     │ Stelle  │     │ 🕒 Voll/TZ │ ✓ 02.10.  │
│             │ niken       │ Teilzeit       │ offen,  │     ├──────────────────────────┤
│             │             │                │ 02.10.  │     │ … Inhalt wie heute …     │
├───────────────────────────────────────────────────┤     │ NEU: Häufige Fragen      │
│ … Inhalt wie heute (Vorteile, Aufgaben, Skills) … │     │ ▸ Frage 1 (aufklappbar)  │
│                                                   │     │ ▸ Frage 2 …              │
│ NEU: ## Häufige Fragen zur Stelle                 │     │ Ähnliche Stellen (6)     │
│ ▸ Wie viel verdiene ich als OTA bei PERSOS?       │     │ ‹IMC/Intensiv›         → │
│ ▸ Ist der Vertrag unbefristet?  (Text wie heute!) │     │ ‹FGKP OP-Pflege›       → │
│ ▸ Wo finden die Einsätze statt?                   │     │ ‹Alle 33 Stellen →›      │
│ ▸ Wie schnell kann ich anfangen?                  │     │ Für Einrichtungen:       │
│                                                   │     │ ‹OTA-Personal anfragen›  │
│ ÄHNLICHE STELLEN: 6 statt 3, im HTML              │     └──────────────────────────┘
│ ┌────┐┌────┐┌────┐  + ‹Alle Stellen ansehen →›    │
│ └────┘└────┘└────┘                                │
│ Für Einrichtungen: ‹OTA-Personal per Pflegeleasing anfragen›                       │
└───────────────────────────────────────────────────┘
```
* Gehaltszeile erst mit Owner-Spannen (E3), bis dahin entfällt das Feld; die Leiste zeigt dann 3 Felder.

**Regeln:**
- FAQ: die 4 Fragen, die heute nur im Schema stehen, **sichtbar** als `<details>` (aufklappbar ohne JavaScript, alle Browser). **Wortlaut 1:1 wie heute**, einschließlich des Arbeitsvertrags-Satzes „ist möglich" (Owner-Entscheidung 19.09.: bleibt).
- Brotkrume: Startseite › Stellen › Fachbereich › Stelle, alle mit Schrägstrich; Schema-Brotkrume identisch.
- „Ähnliche Stellen": vorhandene Komponente `RelatedJobs.tsx` von 3 auf 6, gleicher Fachbereich zuerst, dann Nachbarbereich; als **statisches Astro-Markup** ausgeben (nicht erst im Browser).
- Für Einrichtungen-Zeile nur bei Fachkraft- und Spezialisierungsstellen.

**Suchergebnis-Text (Snippet) — Formel statt Slogan:**
| | heute | neu |
|---|---|---|
| Title | `OTA / OP-Schwester Jobs Berlin \| PERSOS` | bleibt (gut) — mit E3: `OTA / OP-Schwester Jobs Berlin – ab 24 €/h \| PERSOS` |
| Description | `Präzision im OP · Elite-Qualifikation · Leben retten täglich. Als Operationstechnische/r Assistent/in bist du das Rückgrat…` | `OTA / OP-Schwester (m/w/d) in Berlin: Zeitarbeit oder Festanstellung, Einsätze in Berliner Kliniken, Wunschdienstplan. Jetzt in 2 Minuten bewerben.` |
Formel: `{Titel} in Berlin: {Anstellungsart}, {Einsatzort}, {ein echter Vorteil}{, Gehalt ab X €/h wenn E3}. Jetzt in 2 Minuten bewerben.` — 140–155 Zeichen, keine Mittelpunkte, kein Abbruch. Erzeugt in `src/lib/seo.ts` (`jobSeoDescription`, Z. 54) aus den Daten.

### 3.3 UMBAU: `/pflegekraefte`

Heute: Die Stellen liegen in 4 Reitern („Egal in welchem Bereich"), nur der erste ist im HTML.
**Neu:** Die Reiter bleiben für Menschen. Darunter kommt ein **neuer Block, der im HTML steht**, und der Hero-Knopf wird ergänzt:

```
Hero:  [Jetzt in 30 Sekunden bewerben]   ‹Alle 33 offenen Stellen ansehen →›  ← NEU, /jobs/
…
## Egal in welchem Bereich   (Reiter wie heute)
NEU direkt darunter:
┌────────────────────────────────────────────────────────────────────┐
│ Alle offenen Stellen auf einen Blick                    ‹Übersicht →›│
│ Pflegefachkräfte: ‹GKP› ‹Altenpflege› ‹Krankenschwester›             │
│ Spezialisierung:  ‹OTA/OP› ‹IMC/Intensiv› ‹Wachkoma›                 │
│ Kinderkrankenpflege: ‹GKKP› ‹Anästhesie› ‹IMC› ‹ITS›                 │
│ Fachweiterbildung: ‹Geriatrie› ‹ITS› ‹OP-Pflege› … (12)              │
│ Pflegehilfe: ‹Sitzwache› ‹Pflegehelfer› ‹Stationsassistenz› …        │
│ Rettung · Soziales · Büro: ‹…›                                       │
└────────────────────────────────────────────────────────────────────┘
Handy: dieselbe Liste, jeder Bereich als eigene Zeile, Links umbrechend (≥ 44 px Tippfläche)
```
Baustein: neue Astro-Komponente `src/components/jobs/StellenVerzeichnis.astro` (aus `jobsData`), wiederverwendet in 3.3, 3.4 (Footer, kompakt) und 404-Seite.

### 3.4 UMBAU: Hauptmenü, Footer, Startseite

**Hauptmenü** (`headerData.ts:15-22`):
```
heute:  Pflegekräfte▾ · Einrichtungen▾ · 💡 Gehalt-Quiz · Ratgeber · Über uns▾ · Kontakt
neu:    Pflegekräfte▾ · Stellen · Einrichtungen▾ · Ratgeber · Über uns · Kontakt   [Jetzt bewerben]
```
- „Stellen" → `/jobs/` (echter Link, kein Aufklapp-Menü).
- Das Quiz bleibt prominent über Startseite, `/pflegekraefte` und Berlin-Seite, aus der Hauptleiste raus (Platz für „Stellen").
- „Über uns" ohne Untermenü (PROP ED MED fällt weg).
- Auf `/einrichtungen*` heißt der Header-Knopf **„Personal anfragen"** statt „Jetzt bewerben" (`Header.tsx:253`).

**Footer** (`Footer.astro`), neue erste Spalte:
```
STELLEN                 FÜR FACHKRÄFTE          FÜR EINRICHTUNGEN        KONTAKT
‹Alle offenen Stellen›  ‹Bewerben›              ‹Pflegeleasing›          …
‹Pflegefachkräfte›      ‹Pflege-Zeitarbeit      ‹Personalvermittlung›
‹OP & Intensiv›          Berlin›  ← NEU         ‹Team-Coaching›
‹Kinderkrankenpflege›   ‹Karriere GKP/AP/RD›    ‹Personal anfragen›
‹Fachweiterbildung›     ‹Ratgeber›              (PROP ED MED entfällt)
‹Pflegehilfe›
```
Die Bereichslinks zeigen auf `/jobs/#bereich`. Damit verlinkt **jede Seite** die Übersicht und die Berlin-Seite.

**Startseite:** Hero-Knopf „Einen Job finden" → `/jobs/` statt `/pflegekraefte`. Neuer schmaler Streifen nach den TrustBadges:
```
Beliebte Stellen in Berlin:  ‹Sitzwache›  ‹Pflegehelfer/in›  ‹GKP›  ‹Altenpflege›  ‹OTA/OP›  ‹Alle 33 →›
(Handy: 2 Zeilen, wischbar)
```
Die Auswahl richtet sich nach den Klicks laut GSC: Sitzwache 228, Pflegehelfer 21, GKP und Krankenschwester je 7–8.

**Berlin-Seite:** Die 6 Reiter-Links „Alle X-Stellen ansehen" zusätzlich als statische Zeile unter den Reitern (`BerlinBerufeTabs.tsx`).

### 3.5 Quiz und gesperrte Ziele

**Empfehlung, umgesetzt in Welle 1, sofern der Owner nicht widerspricht:** `/quiz` und `/quiz/einrichtung` werden **indexierbar** (Ausweg A der Forensik).
Dazu wird die Sperre in robots.txt entfernt und beide Seiten kommen in die Sitemap.
- **Warum:** Das Quiz ist der zweite Bewerber-Einstieg mit 13 Knöpfen. Die Linkkraft fließt heute ins Leere. Tracking und Conversion hängen nicht am Robots-Meta (Forensik R1).
- **`/prop-ed-med`:** fällt aus Menü und Footer. Die Seite bleibt erreichbar und gesperrt (Forensik R5: risikofrei).

### 3.6 AUSBAU: Pflegeleasing `/einrichtungen/arbeitnehmerueberlassung/` (Welle 3, Adresse bleibt)

**Frage der Einrichtung:** „Bekomme ich in Berlin kurzfristig examinierte Pflegekräfte? Ist das seriös, was kostet es, wie schnell geht es?"
**Suchbegriffe:** leasing pflege berlin 228 / Pos. 19,9 · pflege leasing berlin 194 / 21,8 · leasingfirma pflege berlin 125 / 18,5 · beste leasingfirma pflege berlin 75 / 13,5. Zusammen 44 Begriffe, 1.546 Impr., Pos. 19,5.
**Heute:** 550–650 Wörter, Title „Arbeitnehmerüberlassung …". Das Wort „Leasing" fehlt, FAQ-Schema fehlt.

```
Computer                                                       Handy
┌────────────────────────────────────────────────────────┐     ┌──────────────────────────┐
│ ‹Startseite› › ‹Einrichtungen› › Pflegeleasing           │     │ Einrichtungen › Leasing  │
│ Pflegeleasing in Berlin: examinierte Pflegekräfte für    │     │ Pflegeleasing in Berlin: │
│ Ihre Einrichtung                                         │     │ examinierte Pflegekräfte │
│ Ein Satz WAS · FÜR WEN · WIE SCHNELL (nur belegte Zeit)  │     │ für Ihre Einrichtung     │
│ [Personal anfragen]  ‹Rückruf von Björn› ‹030 …›         │     │ [Personal anfragen]      │
├─ Kennzahlen (wie heute, nur belegte) ────────────────────┤     │ ‹Björn anrufen›          │
│ ## Diese Qualifikationen stellen wir bereit              │     ├──────────────────────────┤
│ ┌GKP/Pflegefachkraft┐┌Altenpflege┐┌GKKP┐┌OP/OTA┐┌IMC/ITS┐ │     │ ## Qualifikationen       │
│ │Einsatz: Station … ││…          ││…   ││…     ││…      │ │     │ ‹GKP›  ‹Altenpflege› …   │
│ │‹Stellenprofil ›   ││           ││    ││      ││       │ │     │ ## Einsatzbereiche       │
│ └───────────────────┘└───────────┘└────┘└──────┘└───────┘ │     │ ## Ablauf (4 Schritte)   │
│ ## Einsatzbereiche: Krankenhaus · stationäre Altenpflege │     │ ## Kosten                │
│    · Intensiv- und Beatmungspflege · OP                  │     │ ## Leasing o. Vermittlung│
│ ## Von der Anfrage zum ersten Dienst (wie heute)         │     │ ## Häufige Fragen        │
│ ## Was kostet Pflegeleasing? (Zusammensetzung, ohne      │     │ FORMULAR (Form D)        │
│    erfundene Zahl; Spanne nur mit Owner-Angabe E5)       │     └──────────────────────────┘
│ ## Pflegeleasing oder Personalvermittlung? (2 Spalten,   │
│    Link auf Vermittlung)                                 │
│ ## Häufige Fragen (heutige 5 + 3 neue, sichtbar + Schema)│
│ FORMULAR (Form D, unverändert)                           │
└────────────────────────────────────────────────────────┘
```
**Wortlaut:**
| Platz | Text |
|---|---|
| Title | `Pflegeleasing Berlin: Pflegekräfte kurzfristig \| PERSOS` |
| Description | `Pflegeleasing in Berlin: examinierte Pflegekräfte, OP- und Intensivpersonal für Kliniken und Altenpflege. Kurzfristig, rechtssicher nach AÜG. Jetzt anfragen.` (Die Seite sagt heute schon „nach AÜG".) |
| H1 | Pflegeleasing in Berlin: examinierte Pflegekräfte für Ihre Einrichtung |
| neue FAQ | Was kostet Pflegeleasing? · Auch für Altenheime? · Woran erkenne ich eine seriöse Leasingfirma? |

**Schema:** `Service` bleibt, dazu `BreadcrumbList`. FAQPage-Schema wird nicht ergänzt, es bringt PERSOS nichts (B4).
**Owner-Material (E5):** belegte Reaktionszeit und Größe des Personalpools. Die **Erlaubnis nach AÜG wird nur genannt, wenn der Owner es ausdrücklich freigibt** (bisherige Vorgabe: nicht erwähnen).
Ohne diese Angaben bleiben die heutigen Aussagen stehen, es kommt nichts Neues dazu.

### 3.7 AUSBAU: Personalvermittlung + Kundenfehler
- **Stufe 0 (Welle 1):** Schema-`BreadcrumbList` auf `/einrichtungen/**`. Das ist reines Schema und auf der Seite unsichtbar.
- **Stufe 2 (zur Abklärung, dringend):** Der tote Knopf „Unsere Services“ springt künftig zu `#arbeitnehmerueberlassung` (`KlinikenHero.tsx:89-93`). Optisch ändert sich nichts, der Knopf funktioniert nur endlich.
- **Welle 3:**
  - Personalvermittlung: Abschnitt „Was kostet Personalvermittlung in der Pflege?", nur mit Honorarmodell vom Owner (E6).
  - Eigener Absatz zur Altenpflege (361 Impr.).
  - Title bleibt.

### 3.8 AUSBAU: OP/OTA-Stelle (Welle 3)
- Gilt für die bestehende Seite `/jobs/job-als-ota-op-schwester/` mit 1.076 Impr. auf Pos. 18,8. Eine neue Adresse gibt es nicht.
- **Neue Abschnitte:**
  - OP-Schwester, OTA, Fachkraft OP-Pflege: die Unterschiede.
  - Aufgaben im OP.
  - Einsatzarten in Berlin.
  - Dienste und Bereitschaft.
  - Gehalt OP (E3).
- **FAQ** aus den belegten Fragen: „was macht eine OP-Schwester" 24 · „Unterschied OTA und OP-Schwester".
- **Wechselseitige Links:** FGKP OP-Pflege ⇄ GKKP Anästhesie ⇄ Pflegeleasing.

### 3.9 LIVE BRINGEN: Seite Pflegefachkraft Berlin (Welle 2)
- **Stand:** Die Seite ist in 5 Runden fertig gebaut (Worktree `persos-pflegefachkraft`). Sie hat 16 Sektionen, JobPosting, FAQ und Brotkrume.
- **Schritte:**
  - Auf `origin/main` holen.
  - `vorflug` laufen lassen.
  - Owner-Blick am Dev-Server, danach Freigabe O1.
  - `noindex` und Sitemap-Ausschluss lösen.
  - In `/jobs/` an erster Stelle verlinken, ebenso in `/pflegekraefte` und in der GKP-Stelle.
- **Achtung, doppelte Stelle:** Die GKP-Stelle und die neue Seite beschreiben dieselbe Tätigkeit. Stufe 2 aus dem Konzept dort setzt deshalb die Canonical der GKP-Stelle auf die neue Seite. Das geschieht spätestens 4 Wochen nach Livegang, sobald die neue Seite indexiert ist.
- **Blocker:** Die Vergütungs-Bühne lautet „bis zu 60 %". Sie muss zur Tarif-Entscheidung passen (siehe 3.10).

### 3.10 EINE Zahl statt 60 % und 38 % (Welle 2)
- **Grundlage:** die Tarif-Inventur vom 30.09. „60 %" steht 47-mal ohne Herleitung im Text, „38 %" vergleicht mit dem Berliner Festanstellungs-Durchschnitt.
- **Empfehlung:** „bis zu X % über TV-GVP-Tariflohn". Dazu kommt eine Fußnote mit Rechenweg und ein Beispiel aus einer echten Lohnabrechnung (Owner).
- **Umsetzung:** Alle 47 Stellen ändern sich in einem Zug über eine zentrale Konstante. Bis zur Owner-Zahl bleibt der Text unverändert.

### 3.11 Wortlaut-Nachweis: welches Wort, welcher Beleg
- **Quelle:** GSC-Export `Suchanfragen.csv` (non-www, 18.03.–17.09.2026), mit einem CSV-Parser ausgewertet am 01.10.
- **Grenze:** Die Zahlen zeigen nur Begriffe, bei denen PERSOS schon angezeigt wurde. Sie messen **Sichtbarkeit, nicht Nachfrage**. Echte Suchvolumen liefert nur der Keyword-Planer im Ads-Konto (E1).

| Seite | vorgeschlagenes Wort | Beleg (Begriffe / Impr. / Klicks) | Gegenprobe | Urteil |
|---|---|---|---|---|
| `/jobs/` | **„Stellenangebote Pflege Berlin“** | „stellenangebote“ + pflege: 42 / 345 / 4, u. a. examinierte GuK stellenangebote 86 · Pos. 2,7, GKKP stellenangebote 60 · Pos. 1,6 | „pflege jobs berlin“: 5 / **14** / 0 | „Stellenangebote“ belegt, „Pflege-Jobs“ **nicht**. Mein erster Entwurf war falsch |
| Pflegeleasing | **„Pflegeleasing“ / „Leasing Pflege Berlin“** | leasing + pflege: 27 / **1.296** / 11, u. a. leasing pflege berlin 228 · Pos. 19,9 | „arbeitnehmerüberlassung“: 6 / **54** / 0 | klar belegt (24 : 1) |
| OP/OTA | „OP-Schwester“ vor „OTA“ | op schwester: 28 / 597 / 1, davon „op schwester“ allein 216 | „ota“ allein kaum | heutiger Title „OTA / OP-Schwester“ ist ok, Reihenfolge prüfen |
| Sitzwache | **nichts ändern** | sitzwache: 17 / 584 / **62**, Pos. 2,7, Klickrate 11 % | — | funktioniert, **ausgenommen** von S1-1 |
| Gehalt im Titel | „ab X €/h“ | gehalt/lohn: 8 / 132 / 2, davon 118 ein einziger Begriff | — | **keine Suchnachfrage belegt**. Wirkt höchstens über die Klickrate im Ergebnis (Annahme A3), deshalb nur als Test an 3 Stellen |
| Pflegefachkraft | „Pflegefachkraft … Stellenangebote Berlin“ | pflegefachkraft stellenangebote (berlin): 33 + 24 + 18 Impr., Pos. 6–10 | jobs pflegefachkraft berlin 5 | belegt, gering |
| Zeitarbeit | „Zeitarbeit Pflege Berlin“ | 20 / 324 / **0**, Pos. 20–30 | — | Nachfrage da, PERSOS hat dafür keine passende Seite. Kandidat für die Berlin-Seite (Stufe 1) |

**Regeln für jeden neuen Titel und jede neue Beschreibung (aus Googles Doku, B5 + Title-Link-Leitfaden):**
1. Je Seite ein eigener Text. Google: *„distinct text that describes the content of the page … for each page“*
2. Wenige beschreibende Begriffe, keine Wiederholung. Google: *„Avoid keyword stuffing“*
3. Der Begriff mit der meisten belegten Sichtbarkeit steht vorn.
4. **Seiten mit guter Klickrate werden nicht angefasst** (Sitzwache, Startseite für Marken-Begriffe).
5. **Jede Textänderung wird gemessen:** Klickrate 28 Tage vorher gegen 28 Tage nachher in der GSC je Seite. Fällt sie, kommt der alte Text zurück.

---

## TEIL 4 — Stellendaten nach Googles Regeln (Stufe 0)

### 4.1 Datenmodell (Ergänzung in `src/data/jobsData.ts`, Typ `JobData` Z. 24-52)
| Feld | Typ | Herkunft | wirkt auf (alles unsichtbar) |
|---|---|---|---|
| `offen` | `boolean` | Owner-Bestätigung | JobPosting ja/nein. Bei `false` bleibt die Seite **unverändert sichtbar**, nur das JobPosting-Schema entfällt (nie 404) |
| `bestaetigtAm` | ISO-Datum | Owner-Bestätigung | `validThrough` |
| `validThrough` | berechnet = `bestaetigtAm` + 60 Tage | — | JobPosting |
| `datePosted` | bleibt `2026-04-06`, außer bei echter Neuausschreibung | Repo | JobPosting (B3: *„original date“*) |
| `gehaltStundeVon/Bis` | `number?` | Owner (E3) | `baseSalary`. **Erst Stufe 2–3** (Faktenleiste, Snippet), solange nur Schema: Stufe 0 |
- **Verworfen gegenüber dem ersten Entwurf:** alle Daten „auf heute“ setzen. Das widerspräche Googles Definition (B3).
- **Offene Frage an den Owner (B3, Pflicht):** Stimmt „2.800–6.200 €/Monat“ für **jede** Stelle, von der Sozialassistenz bis zur Fachweiterbildung?
  - Wenn nein: `baseSalary` bis E3 weglassen. Das Feld ist nur empfohlen, eine Schätzung ist laut Google nicht erlaubt.
  - Für Besucher ändert sich nichts, der Gehalts-Hinweis auf der Seite bleibt.

### 4.2 Monatlicher Ablauf (5 Minuten für den Owner)
```
 1. des Monats            Owner (5 Min.)                Claude (15 Min.)              Google
 gate-seo meldet   ──►   Häkchen-Liste der 33 Stellen   trägt ein, baut,        ──►   nur offene Stellen
 „Bestätigung fällig"    (docs/stellen-check.html):     vorflug, Push                  mit gültigem
 (Tag 45 gelb,           ☑ offen  ☐ besetzt/pausiert    (mit Owner-Wort)               Ablaufdatum
  Tag 60 ROT)
```
**Warum das nötig ist:** Google verlangt, dass geschlossene Stellen ablaufen. Sonst droht eine **manuelle Maßnahme**, also eine Strafe (B3).
Heute prüft das niemand.

---

## TEIL 5 — Prüfer (Stufe 0): damit das nie wieder still kaputtgeht

`scripts/gate-seo.mjs` (seit 27.09., lokal + `--live`) bekommt neue Regeln. **Jede Regel wird zuerst auf dem heutigen Live-Stand ROT:**

| Regel | heute live | nach Welle 1 |
|---|---|---|
| Jede Stelle hat ≥ 3 eingehende Links **im ausgelieferten HTML** | rot (13 mit 0) | grün (≥ 50 je Pflegestelle über das Menü) |
| Jede Seite liefert die Menülinks im HTML (31 Stellen) | rot (0) | grün |
| Jede als offen markierte Stelle hat `validThrough` in der Zukunft | rot (33 ohne) | grün |
| Kein FAQ-Schema ohne sichtbare Fragen | rot (33 Stellen) | grün |
| Schema-Brotkrume = Canonical-Schreibweise | rot | grün |
| **Pixelgleichheit** der 8 Referenzseiten + geöffnete Menüs/Reiter gegen den Vorher-Stand | — | grün (Differenz 0) |
| Zahl der Sitemap-Adressen = 51 | grün | grün (unverändert) |

**`docs/STATUS.html`** (Pflicht, fehlt bisher) zeigt:
- die Kennzahlen aus `gate-seo --live` und den GSC-Exporten,
- die Nutzerwege mit Ampel,
- die Matrix gebaut/verdrahtet/befüllt/sichtbar, mit den 6 liegengebliebenen Branches als „gebaut, nicht sichtbar“.

---

## TEIL 6 — Fahrplan

| Welle | Inhalt | Stufe | braucht | Aufwand | wann |
|---|---|---|---|---|---|
| **1 — unsichtbar** | S0-1 Menü ins HTML · S0-2 Reiter ins HTML · S0-3 unsichtbare FAQ-Schemas raus · S0-4/3.7 Brotkrumen · S0-5 Stellendaten (`validThrough`, ggf. `baseSalary` raus) · S0-6 Prüfer + STATUS.html | **0** | Push-Wort · E4 „welche Stellen offen?“ · Antwort zu 2.800–6.200 € | 1 Tag | sofort nach Wort |
| **Messen** | GSC www: Indexierung + Impressionen der 13 Stellen, Jobs-Kasten, interne Links | — | **G1 Zugang/Export**, G2 Screenshot | 30 Min./Woche | Woche 1–4 |
| **Abklärung** | Freigabe-Seite für den Auftraggeber: jede Stufe-1–3-Maßnahme mit Vorher/Nachher-Bild (Computer + Handy) und Wortliste alt/neu | — | Termin mit dem Auftraggeber | ½ Tag | parallel zu Woche 1 |
| **2 — freigegebenes Sichtbares** | was der Auftraggeber abhakt, in der Reihenfolge: toter Knopf (S2-1) → Snippets (S1-1, S1-2) → `/jobs/` (S3-1) → Menü/Footer (S2-2/3) → Pflegefachkraft-Seite (S3-2) | 1–3 | Freigaben | je 0,5–1 Tag | ab Woche 2 |
| **3 — Inhalte mit Owner-Material** | Gehaltsspannen (E3) · Pflegeleasing (S3-4) · Tarif-Zahl (S3-5) · Ratgeber | 2–3 | E3, E5, E6, T | 2–3 Tage | Okt./Nov. |

### Was Welle 1 realistisch bringt — ehrlich
- **Gesichert:** Google kann ab dem nächsten Crawl alle 31 Pflegestellen von jeder Seite aus erreichen (B1, B2, M2). Die Stellendaten verstoßen nicht mehr gegen die Ablauf-Pflicht (B3).
- **Nicht gesichert:** wie viele Klicks daraus werden (A1, A2). Die einzige Vergleichsgröße: Die Darstellung „Stellenangebot“ brachte bis Juli **310 Klicks in 6 Monaten** (~52/Monat). Ob davon heute etwas fehlt, zeigt erst G1/G2.
- **Risiko:** nahezu null für Besucher, belegt durch die Pixelgleichheit. Das technische Restrisiko (Menü-Funktion) fängt `vorflug` ab.
- **Was Welle 1 NICHT löst:** die fehlenden Seiten für Fachkräfte und Einrichtungen (Stufe 3) und die Klickrate (Stufe 1). Das sind die größeren Hebel. Sie sind sichtbar und gehören deshalb in die Abklärung.
- **Über Nacht rettet SEO nichts.** Google braucht 2–6 Wochen. Sofort wirkt nur Google Ads (heute 229 von 550 Bewerbungen).

---

## TEIL 7 — Was ich vom Owner brauche (eine Nachricht)

| Nr. | Frage | blockiert | Empfehlung |
|---|---|---|---|
| E0 | Push-Freigabe Welle 1 (nur Stufe 0, Pixelgleichheit belegt) | Welle 1 | freigeben |
| E4 | Welche der 33 Stellen sind **wirklich** offen? | S0-5 | — |
| E4b | Stimmt 2.800–6.200 €/Monat für jede Stelle? | S0-5 | bei Nein: Feld weglassen |
| G1 | Search Console: Zugang oder Export der **www-/Domain-Property** (Leistung 6 Monate, Seitenindexierung, Links) | **jede Erfolgsmessung** | Pflicht |
| G2 | Google-Suche „Sitzwache Jobs Berlin“: steht PERSOS im Jobs-Kasten? (Screenshot) | Größe von A2 | — |
| AG | Termin mit dem Auftraggeber zur Freigabe-Seite (Stufen 1–3) | Welle 2 | Woche 1 |
| E1 | Keyword-Planer-Volumen für ~60 Begriffe (Liste liefere ich) | echte Nachfrage statt Sichtbarkeit | — |
| E3, T, E5, E6, O1 | Gehaltsspannen, Tarif-Zahl, Pflegeleasing-Angaben, Honorar, Freigabe Pflegefachkraft-Seite | Welle 3 | — |

---

## TEIL 8 — Unantastbar, Risiken, Rückweg
- **Unantastbar:**
  - `/bewerbung_gesendet`, `head-datalayer`, `form_submit_success` (nie doppelt)
  - die Anker „Vielen Dank“, „Dein persönliches Ergebnis“, „Ihre Anfrage“
  - Formularfelder, Form-GUIDs, Arbeitsvertrags-Satz
  - **jedes sichtbare Detail in Welle 1**
- **Kein globales `trailingSlash`.** `.replace(/\/$/, '')` in `astro.config.mjs` bleibt.
- **Risiko Menü:** Wird das Menü dauerhaft ins HTML geschrieben, muss Auf- und Zuklappen exakt wie heute funktionieren. Das gilt für Darüberfahren, Klick, Tastatur und Handy-Menü.
  - **Abwehr:** Ein Playwright-Lauf öffnet jede Gruppe. Dazu der Pixelvergleich mit offenem Menü und `vorflug`.
  - Das Menü bleibt ein React-Teil. Es wird nur sichtbar/unsichtbar geschaltet statt eingefügt/entfernt. Server und Browser rendern dasselbe, also keine Hydrations-Abweichung.
- **Rückweg:** ein Commit je Maßnahme und `git revert`. Vercel-Rollback nach `docs/ROLLBACK.md`.

---

## TEIL 9 — Umsetzung Welle 1 (nur Stufe 0)

1. Konzept ins Repo: `docs/KONZEPT-2026-10-01-sichtbarkeit.md` + `.html`.
2. Worktree vorbereiten:
   - `git worktree add ~/dev/persos-sichtbarkeit -b feat/sichtbarkeit-welle-1 origin/main`
   - **sofort** `git branch --unset-upstream`
   - `npm ci`, `.env` verlinken
   - Skills `live-site-verify`, `messen-statt-raten`, `designsystem-vereinheitlichen` (Pixelvergleich) laden
3. Maschine prüfen. Swap stand am 01.10. bei 21,4/22,5 GB, vorher `bash ~/.claude/dev-aufraeumen.sh`.
4. **Vorher-Aufnahmen:** 8 Seiten × 2 Breiten, dazu alle Menügruppen und Reiter geöffnet. Ablage unter `docs/screenshots/sichtbarkeit-vorher/`.
5. `gate-seo.mjs`-Regeln aus Teil 5 einbauen. Belegen, dass sie lokal und `--live` **rot** sind (Commit).
6. `Header.tsx`:
   - Das Pflege-Menü rendert immer **alle** Gruppen.
   - Sichtbarkeit nur über CSS bzw. `hidden`, die Klassen und Abstände bleiben identisch.
   - Mobil genauso (`Header.tsx:364`) (Commit).
7. `BerufsgruppenTabs.tsx` und `BerlinBerufeTabs.tsx`: Alle Reiter-Listen kommen ins HTML, die inaktiven mit `hidden` (Commit).
8. `[slug].astro`:
   - FAQ-Schema entfernen
   - Brotkrumen-URLs mit Schrägstrich
   - `validThrough` aus `bestaetigtAm`
   - `offen: false` → kein JobPosting
   - `baseSalary` je nach E4b (Commit)
9. Schema-`BreadcrumbList` auf `/einrichtungen/**` (Commit).
10. `docs/STATUS.html`, `docs/STELLEN-AKTUALISIEREN.md`, `docs/stellen-check.html` (Commit).
11. **Einmal prüfen:**
    - `npm run vorflug` grün und `gate-seo` lokal grün
    - Nachher-Aufnahmen und **Pixelvergleich = 0**; Gegenprobe mit 1 px Versatz muss rot werden
    - Playwright öffnet jede Menügruppe und jeden Reiter
    - `curl` auf den Preview-Server: Startseite ≥ 31 Stellenlinks, `/pflegekraefte` ≥ 33
    - Rich-Results-Test für 3 Stellen
    - Preview mit `npx astro preview stop` beenden
12. Push nur mit Owner-Wort:
    - `git log origin/main..HEAD` darf nur Welle-1-Commits zeigen.
    - Danach `gate-seo --live`, mit 45 s Abstand.
    - Der Owner beantragt in GSC die Indexierung der 13 Stellen.
13. **Parallel:** die Freigabe-Seite für den Auftraggeber (Stufen 1–3) als HTML mit Vorher/Nachher-Bildern aus den Wireframes in Teil 3, gebaut am Dev-Server **in einem getrennten, nicht gepushten Branch**.

---

