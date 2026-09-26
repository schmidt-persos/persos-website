# PERSOS — SEO-Forensik: Befund, Schlachtplan, Übergabe

**Erstellt:** 20.09.2026, Nacht · **Status:** Analyse abgeschlossen, Umsetzung noch nicht begonnen
**Repo:** `/Users/shawn/dev/persos` · **Live:** `https://www.persos-personal.de`
**Auftrag des Owners:** Forensischer Deep Research zu Traffic-Einbruch, Indexierung und SEO —
kritisch, ohne Annahmen, alles verifizieren, dann vollständiger Schlachtplan.

> Gerettet am 26.09.2026 aus der Plan-Datei `~/.claude/plans/im-download-ordner-befinden-effervescent-parasol.md`.
> Übersicht für den Owner als PDF: `docs/PERSOS-SEO-Forensik-Plan-2026-09-20.pdf`.

---

## 1. Was der Owner geliefert hat

Fünf Search-Console-Exporte in `~/Downloads/`, alle vom 19.09.2026, Zeitraum 18.03.–17.09.2026:

| Ordner | Inhalt |
|---|---|
| `https___persos-personal.de_-Performance-on-Search-2026-09-20/` | Leistung: Diagramm (184 Tage), Suchanfragen (1.000), Seiten (78), Länder, Geräte, Darstellung |
| `…-Performance-on-Search-2026-09-20 (1)/` | **identisch**, nur mit zusätzlichen News-Spalten (alle 0) |
| `…-Performance-on-Search-Generative-AI-Features-2026-09-20/` | AI-Übersichten: 762 Impressionen, keine Klick-Daten |
| `…-Coverage-Drilldown-2026-09-20/` | „Seite mit Weiterleitung" — 30 URLs |
| `…-Coverage-Drilldown-2026-09-20 (1)/` | „Nicht gefunden (404)" — 9 URLs |

**Kritischer Befund zur Datenquelle:** Alle URLs in allen Exporten lauten
`https://persos-personal.de/…` — **ohne `www`**. Die Seite läuft aber auf `www`.
Siehe Abschnitt 4, offene Frage Nr. 1.

---

## 2. Der gemessene Verlauf

Aus `Diagramm.csv`, Tagesdaten aggregiert:

| Monat | Tage | Klicks | Impressionen | Klicks/Tag | Impr/Tag | CTR |
|---|---|---|---|---|---|---|
| 2026-03 (ab 18.) | 14 | 40 | 1.223 | 2,9 | 87,4 | 3,27 % |
| 2026-04 | 30 | 133 | 2.915 | 4,4 | 97,2 | 4,56 % |
| 2026-05 | 31 | 236 | 7.666 | 7,6 | 247,3 | 3,08 % |
| **2026-06** | 30 | **250** | **7.206** | **8,3** | **240,2** | 3,47 % |
| 2026-07 | 31 | 188 | 4.748 | 6,1 | 153,2 | 3,96 % |
| **2026-08** | 31 | **61** | **1.923** | **2,0** | **62,0** | 3,17 % |
| 2026-09 (bis 17.) | 17 | 8 | 212 | 0,5 | 12,5 | 3,77 % |

**Wochenweise, Ø-Position:**

```
Woche(Mo)   Klicks  Impr   Ø-Pos
2026-06-01      75  2067     9,1   ← Höhepunkt
2026-07-06      42  1082    11,5
2026-08-03      24   734    12,3
2026-08-10      20   569    15,3
2026-08-17       3   199    16,2   ← BRUCH
2026-08-24       4   202    29,4
2026-08-31       2    82    19,0
2026-09-07       1    92    17,1
2026-09-14       5    60    13,8
```

**Tagesgenau um den Bruch:**
```
14.08.  K=3  I=57      19.08.  K=0  I=28      24.08.  K=1  I=20
15.08.  K=1  I=42      20.08.  K=1  I=36      25.08.  K=0  I=59  Pos 28,9
16.08.  K=1  I=52      21.08.  K=0  I=24      26.08.  K=1  I=23  Pos 30,8
17.08.  K=1  I=43      22.08.  K=0  I=10 ←    29.08.  K=1  I=24  Pos 42,4
18.08.  K=1  I=42
```

**Geräte:** Mobil 582 Klicks / 13.989 Impr / Pos 10,31 · Computer 327 / 11.712 / 12,43
**Darstellung:** Stellenangebot 310 Klicks / **8.061 Impr** / Pos 7,79 · Stellenbeschreibung 89 / 561 / 1,27
**Länder:** Deutschland 881 Klicks / 21.762 Impr · USA 3 / 1.579 (auffällig, unerklärt)

---

## 3. Befunde — nach Sicherheitsgrad getrennt

### 3A. BEWIESEN (selbst gemessen, jederzeit reproduzierbar)

#### B1 — Apex-Weiterleitung ist 307 (temporär) statt 308 (permanent)
```bash
curl -sS -o /dev/null -w '%{http_code}\n' https://persos-personal.de/            # 307
curl -sS -o /dev/null -w '%{http_code}\n' https://persos-personal.de/kontakt/    # 307
curl -sS -o /dev/null -w '%{http_code}\n' https://persos-personal.de/jobs/job-als-sozialassistent-in/  # 307
curl -sS -o /dev/null -w '%{http_code}\n' http://persos-personal.de/             # 308 (HTTP→HTTPS ist korrekt)
```
Quelle: Vercel (`server: Vercel` im Antwortkopf, beide Domains auf Vercel-IPs 216.150.x).
Sitzt **nicht** in `vercel.json`, sondern in den Domain-Einstellungen des Vercel-Projekts `persos-1`.
Im Repo bereits als offener Punkt notiert: `docs/OFFEN.md:47`, `docs/ADS_HANDOFF.md:209`.

**Bedeutung:** 307 sagt Google „nur vorübergehend". Google behält die alte Adresse als
kanonisch und überträgt Autorität nur zögerlich.

#### B2 — 18 von 23 alten Adressen liefern 404; ausnahmslos die Varianten MIT Schrägstrich
Vollständige Messung (Reproduktion siehe Abschnitt 8):
```
200  /                          404  /2017/10/08/                404  /jobs/bewerbung/
200  /impressum/                404  /author/benjamin-haas/      404  /jobs/disposition-personalmanagent/
200  /kontakt/                  404  /category/uncategorized/    404  /jobs/fachkraefte-und-hilfskraefte/
200  /ueber-uns/                404  /datenschutzerklaerung/     404  /jobs/jobs-in-der-pflege/
                                404  /entleiher-kunden/          404  /jobs/vermittlung-pflegekraft/
                                404  /haftungsausschluss/        404  /kontakt/impressum/
                                404  /hello-world/               404  /coachings/
                                404  /jobs/                      404  /karriere/
                                404  /fuer-fachkraefte/          404  /fuer-kliniken-einrichtungen/
                                404  /coachings-weiterbildung/
```

Gegenprobe, warum: **Dieselben Adressen OHNE Schrägstrich funktionieren:**

| Adresse | ohne `/` | **mit `/`** |
|---|---|---|
| `/jobs` | 308 → `/pflegekraefte` | **404** |
| `/karriere` | 308 → `/pflegekraefte` | **404** |
| `/fuer-fachkraefte` | 308 → `/pflegekraefte` | **404** |
| `/entleiher-kunden` | 308 → `/einrichtungen` | **404** |
| `/fuer-kliniken-einrichtungen` | 308 → `/einrichtungen` | **404** |
| `/coachings` | 308 → `/einrichtungen/team-coaching` | **404** |
| `/coachings-weiterbildung` | 308 → `/einrichtungen/team-coaching` | **404** |
| `/sitemap.xml` | 308 → `/sitemap-index.xml` | **404** |

**Warum das zählt:** Die Vorgängerseite war WordPress — belegt durch den Wayback-Snapshot
vom 22.04.2026: `<meta name="generator" content="WordPress 6.9.4">` plus 49× `wp-content`.
WordPress hängt an jede Adresse einen Schrägstrich. **Jede Adresse, die Google von der alten
Seite kennt, endet auf `/` — und trifft exakt die Variante, die 404 liefert.**

Die Regeln in `vercel.json:66-106` sind ohne Schrägstrich definiert (8 funktionale 301).

**Was dadurch verloren ging** (aus dem 6-Monats-Export, Werte vor dem Bruch verdient):

| 404-Adresse | Impressionen | Klicks | Ø-Position |
|---|---|---|---|
| `/jobs/` | 799 | 12 | **3,66** |
| `/jobs/bewerbung/` | 375 | 0 | 2,86 |
| `/entleiher-kunden/` | 148 | 0 | 3,66 |
| `/coachings/` | 103 | 0 | 2,76 |
| `/author/benjamin-haas/` | 90 | 0 | 9,42 |
| `/datenschutzerklaerung/` | 33 | 0 | 4,58 |
| `/jobs/vermittlung-pflegekraft/` | 22 | 0 | 4,59 |
| `/haftungsausschluss/` | 12 | 0 | 5,25 |
| `/category/uncategorized/` | 5 | 0 | 6,40 |

#### B3 — 13 von 33 Stellenseiten haben null interne Links
Methode: alle 52 Sitemap-Adressen abgerufen, alle `<a href>` extrahiert, normalisiert, gezählt.

```
 0 eingehende Links:  buchhaltung-sachbearbeitung · fgkp-neurologie-rehabilitation ·
                      fgkp-notfallpflege · fgkp-onkologie · fgkp-op-pflege ·
                      fgkp-palliativ-hospiz · fgkp-psychiatrie · fgkp-rehabilitation-langzeit ·
                      fgkp-stroke-unit · intern-bei-persos-personalmanagement ·
                      job-als-pflegefachassistent-in · job-als-sozialassistent-in ·
                      medizinische-fachangestellte-mfa
 1–5 Links:           20 weitere Stellenseiten
52 Links:             jede Footer-Seite
```
Darunter `/jobs/job-als-sozialassistent-in/` mit **81 Klicks und 1.246 Impressionen** —
eine der drei stärksten Seiten überhaupt, und sie hängt an nichts.

`/pflegekraefte/` (das Ziel der `/jobs`-Weiterleitung) verlinkt **4 von 33** Stellen:
```
/jobs/job-als-examinierte-altenpfleger-in-ap
/jobs/job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp
/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp
/jobs/job-als-krankenschwester-und-krankenpfleger
```
**Eine echte Job-Übersicht existiert nicht** (kein `src/pages/jobs/index.astro`).

**Nebenbefund:** `/quiz/` und `/prop-ed-med/` werden von **allen 52 Seiten** verlinkt, sind
aber per `robots.txt` gesperrt. Zwei gesperrte Ziele ziehen den internen Linkfluss ab.

#### B4 — Zwei Seiten stehen mit `noindex` in der Sitemap
```
/impressum/    HTTP 200 · in Sitemap · <meta name="robots" content="noindex, nofollow">
/datenschutz/  HTTP 200 · in Sitemap · <meta name="robots" content="noindex, nofollow">
```
`/impressum/` hat **1.044 Impressionen und 11 Klicks auf Position 2,66** verdient.
Code: `src/pages/impressum.astro:8`, `src/pages/datenschutz.astro:8` gegen `astro.config.mjs:26-31`.

Zusätzlich: `/quiz/` liefert `index, follow` (`src/pages/quiz.astro:21`), ist aber
robots-gesperrt und aus der Sitemap ausgeschlossen — widersprüchlich.

#### B5 — Alle 33 Stellenanzeigen: gleiches Datum seit 164 Tagen, kein Ablaufdatum
Alle 33 JobPosting-Blöcke ausgelesen:
```
33/33:  datePosted  = 2026-04-06   (am 20.09.2026 = 164 Tage alt)
33/33:  validThrough = FEHLT
33/33:  baseSalary   = EUR 2.800–6.200 / MONTH   (identisch)
```
Ursache: kein Datensatz in `src/data/jobsData.ts` setzt die Felder; das Template fällt auf
die Konstante zurück (`src/pages/jobs/[slug].astro:23-24`), `validThrough` wird nur bedingt
ausgegeben (`[slug].astro:64-65`) und daher nie.

**Wichtige Einschränkung:** Das Markup ist **formal valide** — alle fünf Pflichtfelder
(`datePosted`, `description`, `hiringOrganization`, `jobLocation`, `title`) sind vorhanden.
Das Problem ist Aktualität, nicht Struktur. Fehlend/empfohlen: `validThrough`,
`jobLocationType`, `applicantLocationRequirements`.

Googles Doku wörtlich: *„Failure to take timely action on expired jobs may result in a
manual action."* Ein automatisches Entfernungsintervall nennt Google **nicht**.

**Gewicht:** Die Darstellungsart „Stellenangebot" (Google Jobs) brachte **8.061 von 25.893
Impressionen = 31 % der gesamten Sichtbarkeit**, bei Position 7,79.

#### B6 — Jede Adresse ist unter zwei Varianten mit HTTP 200 erreichbar
```
/jobs/fgkp-imc   → 200      /jobs/fgkp-imc/  → 200
```
`trailingSlash` ist weder in `astro.config.mjs` noch in `vercel.json` gesetzt.
**Aber:** Die Canonical-Angabe zeigt korrekt auf die Variante mit Schrägstrich.
**Problem:** Alle internen Links zeigen auf die Variante **ohne** — gemessen auf
`/pflegekraefte/`: `href="/jobs/job-als-examinierte-altenpfleger-in-ap"`.
Im GSC-Export tauchen dadurch 16 Adressen doppelt auf.

#### B7 — Die laufende Seite selbst ist sauber (wichtige Entwarnung)
Alle 52 Sitemap-Adressen abgerufen, Statuscode + Canonical + Robots-Meta geprüft:
```
Adressen mit Problem:  2 von 52   (nur die beiden noindex aus B4)
Sauber:               50 von 52
Alle 52:              HTTP 200, Canonical == Sitemap-Schreibweise, exakt
```
**Das ist die entscheidende Risiko-Information: Die neue Seite ist technisch in Ordnung.
Das Problem sitzt fast ausschließlich im Übergang von der alten Seite.** Die allermeisten
Reparaturen sind deshalb rein additiv.

### 3B. BELEGT, ABER NICHT BEWIESEN (zeitliche Korrelation)

#### K1 — Der Bruch fällt exakt auf das Google Spam Update August 2026
Google rollte das **August 2026 Spam Update vom 18.–21.08.2026** aus (Search Status
Dashboard: Start 18.08. 09:27 PT, Ende 21.08. 01:49 PT). **Kein Core Update im August 2026.**

Gemessen: Der Kollaps beginnt am 22.08., einen Tag nach Abschluss. Die Ø-Position springt in
der Folgewoche von 16,2 auf 29,4.

**Das ist Korrelation, keine bewiesene Kausalität.** Der Rückgang begann bereits im Juli.

### 3C. GEPRÜFT UND WIDERLEGT (nicht wiederbeleben)

#### W1 — „Google bestraft dünne oder duplizierte Massenseiten" — trifft NICHT zu
Methode: alle 33 Stellenseiten heruntergeladen, HTML gestrippt, paarweise Jaccard-Ähnlichkeit
über 8-Wort-Ketten (528 Paare).
```
Median-Ähnlichkeit:     26,9 %   (normal für gleichen Header/Footer)
Mittelwert:             29,0 %
Paare über 60 %:             1   (nur job-als-alten-und-krankenpflegehelfer-in-aph-kph
                                  ↔ job-als-pflegefachassistent-in, 85 %)
Textlänge Median:        5.283 Zeichen
```
**Die Seiten sind weder dünn noch dupliziert.** Diese naheliegende Hypothese ist gemessen
und verworfen.

### 3D. NICHT GEPRÜFT (ehrliche Lücken)

| Lücke | Warum offen | Wer kann es |
|---|---|---|
| Erscheinen die Stellen noch in der Google-Job-Box? | Von außen nicht messbar | Owner, 1 Minute: bei Google „Sitzwache Jobs Berlin" suchen |
| GSC-Seitenindexierung (wie viele Seiten indexiert?) | Nur die zwei Teil-Exporte vorhanden | Owner: GSC → Indexierung → Seiten → Exportieren |
| Traffic in der **www**-Property | Export fehlt | Owner, siehe offene Frage 1 |
| Core Web Vitals / CrUX-Felddaten | PageSpeed-API-Kontingent erschöpft | Nächster Chat mit API-Key oder Lighthouse lokal |
| Backlink-Profil (zeigen Links auf non-www?) | Kein Tool verfügbar | Ahrefs/Semrush oder GSC → Links |
| Warum steht die Marke `persos` nur auf Position 4,14? | Ursache unklar | zu untersuchen |
| ~~Risikoanalyse Quiz-/Ads-Funnel~~ | **ERLEDIGT** — siehe Abschnitt 3E | — |

### 3E. RISIKOANALYSE (nachgeliefert, vollständig belegt)

#### R1 — `/quiz` auf noindex zu setzen bricht KEIN Tracking, ist aber eine Geschäftsentscheidung
- Das `noIndex`-Prop steuert in `QuizLayout.astro` **ausschließlich** Z. 80-82 (das Robots-Meta).
  GTM (Z. 67-71), Consent Mode (Z. 40-63) und die gclid-/UTM-Persistierung (Z. 104-117)
  hängen nicht daran. Kein Code liest `meta[name=robots]`.
- `rel="nofollow"` an einem `<a>` berührt `onClick` nicht — `trackEvent("cta_click", …)` in
  `HeroSection.tsx:55-56` und `BerlinHero.tsx:94` feuert unverändert.
- **ABER:** `/quiz` hat **13 sichtbare CTAs** (u. a. Hauptnavigation `headerData.ts:18`,
  Startseiten-Hero, Quiz-Nudge direkt vor dem Bewerbungsformular auf **allen 5 Ads-LPs**),
  ist der **zweite Einstieg in den Lead-Funnel** und hat einen **eigenen
  Ads-Conversion-Trigger** (Custom Event `form_submit_success`, `form_type` enthält `quiz`,
  `docs/GTM_CONFIG.md:35`).
- **Überraschung:** `/quiz` und `/quiz/einrichtung` stehen im Code auf `index, follow`
  (`quiz.astro:21` setzt ausdrücklich `noIndex={false}`). Die Doku behauptet das Gegenteil
  (`docs/SEO_STRATEGY.md:18`, `docs/DEPLOYMENT.md:48-49`) — **die Doku ist falsch.**
- **Richtige Kombination wäre:** robots.txt-Sperre entfernen **und** noindex setzen — nur so
  sieht Google das noindex überhaupt. Heute ist es umgekehrt und damit wirkungslos.
- **Owner-Entscheidung nötig**, nicht technisch zu entscheiden.

#### R2 — `trailingSlash: 'always'` in `astro.config.mjs` ist WIRKUNGSLOS
Belegt aus Astros eigener Typdoku (`node_modules/astro/dist/@types/astro.d.ts:448`):
*„Set the route matching behavior of the **dev server**."* Und aus dem Sitemap-Quellcode
(`@astrojs/sitemap/dist/index.js:64-70`): nur `'never'` hat einen Effekt, `'always'` fällt in
denselben Zweig wie heute.

**Der echte Hebel wäre `"trailingSlash": true` in `vercel.json` — und genau der ist
gefährlich:** Er legt einen 308-Hop auf **9 Post-Submit-Weiterleitungen** nach
`/bewerbung_gesendet` (alle ohne Slash kodiert), also genau in den teuersten Moment des
Funnels. **Nicht machen.** Die Entscheidung, das wegzulassen, bleibt richtig.

#### R3 — Kein Prüfstand im Repo sieht SEO
Der **einzige** SEO-Assert ist `scripts/verify-ads-funnel.mjs:141` (`/noindex/.test(robots)`)
und läuft ausschließlich über die fünf Ads-LPs. Nicht gemerkt würde:
`/quiz` auf noindex · `/quiz` umbenannt · robots.txt geändert · Sitemap-Inhalt geändert ·
Canonical geändert · interne Links entfernt · Apex 307 vs. 308.

**Der wichtigste vorhandene Wächter** ist `verify-ads-funnel.mjs:190`
(`location.pathname === '/bewerbung_gesendet'`, **exakter** Vergleich) — er würde bei einem
Trailing-Slash-Zwang rot. Vor jedem Deploy laufen lassen.

**Warnung aus `scripts/gate-deckung.mjs:1-19`:** *„Der bestehende Funnel-Test war monatelang
gruen, waehrend aus beiden Quizzen kein einziger Lead ankam. Er war nicht falsch gebaut. Er
hat die defekte Stelle nur nie betreten."*

#### R4 — `.replace(/\/$/, '')` in `astro.config.mjs:28` ist tragend
Ohne diese Zeile greift **kein einziger** Sitemap-Ausschluss (die URLs enden alle auf `/`),
und `/quiz`, `/bewerbung_gesendet` sowie alle 5 Ads-LPs landen in der Sitemap.
**Beim Anfassen des Filters nicht entfernen.** Kontrolle nach dem Build:
`grep -c '<loc>' dist/sitemap-0.xml` muss **52** ergeben.

#### R5 — `/prop-ed-med` anzufassen ist risikofrei
2 sichtbare Links (`headerData.ts:12` im „Über uns"-Dropdown, `Footer.astro:48`).
Die Seite hat **kein Formular, keinen Conversion-Push** (Grep über `PropEdMedPage.tsx`:
null Treffer). Dreifach gesperrt (noindex + robots.txt + Sitemap-Ausschluss).

---

## 4. Offene Fragen an den Owner (unbeantwortet)

### Frage 1 — WELCHE Search-Console-Property? (blockierend für die Schadenshöhe)
Alle URLs im Export lauten **ohne www**. Die Seite läuft auf **www**. Der Property-Typ
entscheidet zwischen zwei sehr verschiedenen Wahrheiten:

- **URL-Property `https://persos-personal.de/`** → ein großer Teil des „Einbruchs" ist ein
  **Messartefakt**: Wegen des 307 (B1) führte Google monatelang die Adresse ohne www als
  kanonisch und schrieb ihr den Traffic gut. Mitte August schwenkte Google auf www — ab da
  landen die Zahlen in der www-Property, die alte fällt auf null.
- **Domain-Property `persos-personal.de`** (ohne `https://` davor) → die Zahlen sind
  vollständig, und **der Traffic ist wirklich weg**.

Der Owner sagte: *„anscheinend ist da nur die www"* — das widerspricht dem Export und ist
ungeklärt.

**Benötigt:** (a) Screenshot des Property-Menüs oben links, (b) aus der www- bzw.
Domain-Property: Leistung → letzte 6 Monate → Exportieren.

### Frage 2 — Erscheint PERSOS noch in der Google-Job-Box?
Bei Google nach „Sitzwache Jobs Berlin" oder „Rettungssanitäter Jobs Berlin" suchen:
Erscheint PERSOS im Kasten mit Stellenanzeigen? Das beantwortet, ob die 31 % Sichtbarkeit
aus Google Jobs wirklich weg sind — der größte Einzelhebel.

### Frage 3 — Seitenindexierungs-Bericht
GSC → Indexierung → Seiten → „Exportieren". Zeigt, wie viele Seiten indexiert sind und aus
welchen Gründen nicht.

### Bereits vom Owner beantwortet
- **Manuelle Maßnahmen / Sicherheitsprobleme: KEINE.** → Google-Strafe als Ursache ausgeschlossen.
- **Vorgehen: erst Plan, dann entscheiden.** Nichts wird ohne Freigabe gebaut oder deployt.

### Vom Owner gestellte Fragen — hier beantwortet
| Frage | Antwort |
|---|---|
| Bist du zu 100 % sicher? | Bei den **Defekten** (3A) ja — jeder mit `curl` gemessen, reproduzierbar. Bei der **Ursachenzuordnung** (3B) nein: zeitlich plausibel, nicht bewiesen. |
| Ist das Best Practice? | Ja, Standard-SEO. **Eine Korrektur am ersten Entwurf:** Die geplante globale `trailingSlash`-Umstellung ist **überflüssig und riskant** — B7 zeigt, dass die Canonicals bereits korrekt sind. Ersetzt durch: nur die internen Links angleichen. |
| Kleinere Phasen? | Ja — siehe Abschnitt 5, jede Phase ein Commit, eigener Beleg, eigene Rückabwicklung. |
| Wie brechen wir nichts? | B7 ist die Antwort: 50/52 Adressen sind sauber, es wird fast nur **hinzugefügt**. Was nicht angefasst wird, kann nicht brechen. Dazu: `npm run vorflug` vor jedem Commit, Vercel-Rollback als Netz. |
| Welche Infos fehlen noch? | Abschnitt 3D + Fragen 1–3. |

---

## 4B. ⚠️ DEPLOY-SPERRE UND GIT-STAND — vor jeder Umsetzung lesen

### Es gilt eine stehende Owner-Anweisung: NICHT pushen, NICHT deployen
Zwei Konzeptdokumente sagen es wörtlich:
- `docs/KONZEPT-2026-09-19-quiz-funnel-ergebnisse.md:668` — *„**Kein Push. Kein Deploy. Die
  Live-Seite bleibt, wie sie ist.** Das gilt für den gesamten Auftrag, bis der Owner
  ausdrücklich etwas anderes sagt."*
- `docs/KONZEPT-2026-09-20-trust-sektionen.md:3` — *„**Nichts davon ist live. Kein Push, kein Deploy.**"*

### Der Git-Stand ist heikel
```
Aktueller Branch:   feat/trust-sektionen   (KEIN Upstream konfiguriert)
origin/main HEAD:   97ef2f8
main ist 3 Commits VOR origin/main:
   839cd36  docs: Konzept fuer die Quiz-Ergebnisse
   09b5ce2  fix(danke): Proportionen der Vorlage getroffen
   9e2a6c2  feat(danke): Danke-Seite nach der Owner-Vorlage neu gebaut
feat/trust-sektionen ist 4 Commits vor main (Trust-Sektionen, Fotos, Vorschau)
```
**Ein Push auf `main` würde auch die zwei Danke-Seiten-Umbauten mitdeployen, die nie live
waren.** Vor jedem Push zwingend: `git log --oneline origin/main..main`.

Live läuft frühestens `97ef2f8`. Uncommittet sind nur drei Generator-Zeitstempel
(`docs/FUNNEL-LANDKARTE.html`, `research/healthcheck/data/forms.json`, `…/quiz-flows.json`)
— keine inhaltlichen Fremdänderungen.

### Unantastbare Bereiche (Owner-Festlegungen, nicht eigenmächtig ändern)
- **`/bewerbung_gesendet` und der `head-datalayer`-Slot** — `KONZEPT-2026-09-19:647-650`:
  *„Unantastbar: Route `/bewerbung_gesendet` und das Inline-Script … (daran hängt die
  Ads-Conversion) · nie ein zweites `form_submit_success` · die Anker „Vielen Dank",
  „Dein persönliches Ergebnis", „Ihre Anfrage" · `noIndex`, `OHNE_LOADER`,
  `OHNE_FLOATING_CTA`, `OHNE_SEITENRAHMEN`."*
- **Der Arbeitsvertrags-Widerspruch im JobPosting-Schema.** `BerlinFAQ.tsx:37` sagt
  „Ja. Ab dem ersten Tag. Unbefristet", `recruitingData.ts:113,155,196` und das JSON-LD in
  `jobs/[slug].astro:137` sagen „ist **möglich**". **Owner-Entscheidung vom 19.09.: beides
  bleibt stehen.** Betrifft direkt Phase 6 — beim Anfassen des Schemas **nicht „aufräumen"**.
- `scripts/vorschau-trust-seite.astro` darf **nicht** nach `src/pages/` wandern
  (`KONZEPT-2026-09-20:17-20`) — sie wäre sonst nach dem nächsten Push öffentlich.

### Rückabwicklung ist dokumentiert: `docs/ROLLBACK.md`, vier Ebenen
1. Vercel-Dashboard → letztes grünes Deployment → „Promote to Production"
   (`npx vercel rollback <url>`). **Achtung `ROLLBACK.md:39-40`: der nächste Push auf `main`
   überschreibt den Rollback wieder.**
2. `REVIEWS_ENABLED = false` (Not-Aus nur Bewertungen)
3. `git checkout <sha> -- src/data/reviews.json`
4. `git revert <sha>` — **nie** `reset --hard` + Force-Push (`ROLLBACK.md:102-104`)

Wiederherstellungspunkte existieren als Tags: `live-pre-reviews` → `9ceb76b`,
`local-pre-reviews` → `b7c51b5`.

### Messdisziplin gegen die Live-Domain
`docs/OFFEN.md:104` und `HANDOFF-2026-08-06:295`: **mindestens 45 Sekunden Abstand** zwischen
Läufen gegen die Live-Domain, sonst greift Vercels Bot-Schutz (HTTP 403 für ~10 Minuten).
Keine Preview-Deploys zur Tracking-Verifikation (`HANDOFF-2026-08-06:226-233`).

---

## 5. Schlachtplan — kleine Phasen, je ein Commit

**Grundregel:** Jede Phase ist eine abgeschlossene Änderung mit eigenem Vorher-Nachher-Beleg
und eigener Rückabwicklung. Nach jeder Phase `npm run vorflug`. Rückabwicklung immer:
`git revert <commit>` + Push, bzw. bei P1 die Vercel-Einstellung zurückstellen.

### Phase 0 — Messgrundlage (Owner, ~15 Min, vor allem anderen)
Fragen 1–3 aus Abschnitt 4 beantworten. **Ohne das reparieren wir blind.**
Empfehlung zusätzlich: eine **Domain-Property** anlegen — sie fasst www und non-www zusammen,
dann kann diese Verwirrung nie wieder entstehen.

### Phase 1 — Apex auf 308 (Risiko: niedrig · Aufwand: 5 Min · Nur Dashboard)
Vercel → Projekt `persos-1` → Settings → Domains → Redirect von `persos-personal.de` auf
`www.persos-personal.de` von 307 auf **308 (permanent)** umstellen.
- **Kein Code, kein Deploy.**
- Bruchrisiko: gering. 308 wird vom Browser dauerhaft gecacht — vor dem Umstellen prüfen,
  dass `www` einwandfrei antwortet (tut es, B7).
- Beleg vorher: `curl -o /dev/null -w '%{http_code}' https://persos-personal.de/` → 307
- Beleg nachher: → 308
- Rückabwicklung: Einstellung zurückstellen.

### Phase 2 — Fehlende Weiterleitungen ergänzen (Risiko: sehr niedrig · rein additiv)
In `vercel.json` ergänzen, **bestehende Regeln nicht anfassen**:
- Die 8 vorhandenen Regeln zusätzlich **mit** Schrägstrich (→ 16).
- Neu, je mit und ohne Schrägstrich:
  `/jobs/fachkraefte-und-hilfskraefte` → `/pflegekraefte/` ·
  `/jobs/jobs-in-der-pflege` → `/jobs/` (nach Phase 4) oder `/pflegekraefte/` ·
  `/jobs/vermittlung-pflegekraft` → `/einrichtungen/personalvermittlung/` ·
  `/jobs/bewerbung` → `/kontakt/` ·
  `/datenschutzerklaerung` → `/datenschutz/` ·
  `/haftungsausschluss` → `/impressum/` ·
  `/kontakt/impressum` → `/impressum/` ·
  `/jobs/disposition-personalmanagent` → `/pflegekraefte/`
- **410 Gone** (nicht weiterleiten, endgültig entfernt):
  `/author/benjamin-haas` · `/category/uncategorized` · `/hello-world` · `/2017/10/08`
- Beleg: die 23-Adressen-Messung aus Abschnitt 8 — vorher 18× 404, nachher 0× 404.
- Bruchrisiko: nur neue Regeln; bestehende Pfade unberührt.

### Phase 3 — Die beiden noindex-Widersprüche (Risiko: niedrig)
- `src/pages/impressum.astro:8` → `noIndex` entfernen (holt 1.044 Impr / Pos 2,66 zurück).
- `src/pages/datenschutz.astro:8` → Entscheidung: entweder indexierbar, oder `noindex`
  **und** aus der Sitemap. Nicht gemischt.
- Bruchrisiko: keins, betrifft nur ein Meta-Tag.

### Phase 4 — Echte Job-Übersicht `/jobs/` (Risiko: mittel — Reihenfolge beachten)
Neu: `src/pages/jobs/index.astro` mit allen 33 Stellen, nach Fachbereich gruppiert
(Gruppierung liegt bereits in `src/data/jobsData.ts:61-125`), plus `ItemList`-Schema.
- **Achtung:** In `vercel.json:72-76` existiert `/jobs` → `/pflegekraefte`. Diese Regel muss
  **gleichzeitig** entfernt werden, sonst schattet sie die neue Seite ab.
- Beleg: `/jobs/` liefert 200 statt 404; vorher 799 Impressionen auf Position 3,66.
- Rückabwicklung: `git revert` stellt Redirect und fehlende Seite wieder her.

### Phase 5 — Interne Verlinkung reparieren (Risiko: niedrig · rein additiv)
- Von `/jobs/` und `/pflegekraefte/` auf **alle 33** Stellen verlinken (statt 4).
- Auf jeder Stellenseite 4–6 verwandte Stellen anbieten.
- Alle internen Job-Links auf die kanonische Variante **mit** Schrägstrich umstellen.
  **Nicht** `trailingSlash` global umstellen — unnötig (B7) und riskant.
- Beleg: Verlinkungsmessung aus Abschnitt 8 — vorher 13 verwaist, nachher 0.

### Phase 6 — Stellendaten aktualisieren (Risiko: niedrig · der 31-%-Hebel)
- `datePosted` und `validThrough` **je Stelle** in `src/data/jobsData.ts` pflegen
  (Typen liegen bereits bereit, Z. 46 und 51). Regel: `validThrough` = `datePosted` + 90 Tage.
- Alle 33 Daten auf heute setzen.
- **Gehaltsspannen differenzieren** — 33× identisch 2.800–6.200 € ist für Google wertlos und
  für Bewerber unglaubwürdig. Aus `src/pages/jobs/[slug].astro:66-75` in die Daten verschieben.
  **Owner-Entscheidung nötig: echte Spannen je Qualifikation.**
- Optional ergänzen: `jobLocationType`, `applicantLocationRequirements`.
- Die zwei zu 85 % identischen Stellen trennen oder zusammenlegen.
- Beleg: Google Rich-Results-Test auf drei Stellenseiten, `validThrough` in der Zukunft.
- ⚠️ **Beim Anfassen des JobPosting-Schemas den Arbeitsvertrags-Widerspruch NICHT auflösen**
  (`jobs/[slug].astro:137` „ist möglich" gegen `BerlinFAQ.tsx:37` „Ja. Ab dem ersten Tag") —
  Owner-Entscheidung vom 19.09.: beides bleibt. Siehe Abschnitt 4B.
- Nebenbei erledigbar (`OFFEN.md:55`): `unsplashImage` in `jobsData.ts` ist ein toter
  Fallback, ~3 KB je Job-Seite.

### Phase 7 — Der Quiz-Widerspruch (Risikoanalyse liegt vor, siehe R1)
**Technisch ist alles davon sicher** — `noIndex` steuert nur das Robots-Meta, kein Tracking
hängt daran. **Aber es ist eine Geschäftsentscheidung des Owners, keine technische.**

Der heutige Zustand ist widersprüchlich und damit **wirkungslos**: `/quiz` sagt
`index, follow`, ist aber per robots.txt gesperrt — Google sieht das Index-Signal nie, kann
die Seite aber trotzdem ohne Snippet listen.

**Zwei saubere Auswege, Owner entscheidet:**
- **A) Quiz soll ranken:** robots.txt-Sperre für `/quiz` entfernen, `index, follow` behalten,
  Seite in die Sitemap aufnehmen. Dann fließt der interne Linkfluss der 13 CTAs nicht mehr
  ins Leere. **Empfehlung**, weil `/quiz` der zweite Lead-Einstieg ist.
- **B) Quiz soll nicht ranken:** robots.txt-Sperre entfernen **und** `noIndex={true}` setzen
  (`quiz.astro:21`, `quiz/einrichtung.astro`). Nur so sieht Google das noindex überhaupt.
  Zusätzlich `rel="nofollow"` auf die 13 CTAs.

**Nicht: den heutigen Mischzustand lassen.**

`/prop-ed-med`: risikofrei (R5). Empfehlung: aus Header-Dropdown und Footer entfernen oder
`rel="nofollow"` — 52 Links auf eine dreifach gesperrte Seite sind reiner Verlust.

- Absicherung: `npm run verify:ads` und `npm run sicht:ads` müssen danach grün bleiben.
- **Kein Prüfstand merkt einen Fehler hier** (R3) — Sichtprüfung im gerenderten HTML:
  `curl -s https://www.persos-personal.de/quiz | grep 'name="robots"'`

### Phase 8 — B2B-Loch schließen (größtes Umsatzpotenzial, eigenes Arbeitspaket)
Alle 1.000 Suchbegriffe geclustert:

| Cluster | Begriffe | Impressionen | Klicks | CTR | Ø-Position |
|---|---|---|---|---|---|
| **B2B: Leasing / Vermittlung (Arbeitgeber)** | 170 | **4.163** | **16** | **0,38 %** | **20,2** |
| Job-Suche Pflege (Bewerber) | 430 | 5.353 | 169 | 3,16 % | 8,9 |
| Marke (persos/persus) | 20 | 3.200 | 294 | 9,19 % | 4,6 |
| Sonstige generisch | 374 | 3.093 | 36 | 1,16 % | 17,2 |

**Die Bewerberseite funktioniert. Die zahlende Kundenseite existiert für Google praktisch
nicht.** Die 25 größten ungenutzten Begriffe (≥60 Impr, Position 11–40, ≤2 Klicks) bringen
zusammen **2.716 Impressionen und 6 Klicks**:
```
216 Pos 19,2  op schwester                 115 Pos 29,7  personalleasing berlin
194 Pos 21,8  pflege leasing berlin         96 Pos 23,9  leasingfirmen pflege berlin
193 Pos 22,3  personal leasing              92 Pos 26,8  zeitarbeit pflege berlin
130 Pos 18,1  personal leasing firma        91 Pos 37,0  personalvermittlung pflege berlin
125 Pos 18,5  leasingfirma pflege berlin    89 Pos 14,3  leasing firma pflege berlin
121 Pos 20,1  op schwester stelle           88 Pos 15,8  personalmarketing altenpflege
```
Maßnahmen: `/einrichtungen/arbeitnehmerueberlassung/` zur starken Seite für
„Personalleasing Pflege Berlin" ausbauen · eigene Seite „Personalvermittlung Pflege Berlin" ·
OTA/OP-Seite stärken · `BreadcrumbList` auf `/einrichtungen/**`, `/recruiting/**`, `/berlin/**`
ergänzen (fehlt dort) · **Marken-Anomalie klären:** warum steht `persos` nur auf Position 4,14?

### Phase 9 — Absicherung (damit es nicht wiederkommt)
**Die Kernursache, warum das ein halbes Jahr unbemerkt blieb: Das Repo hat 19 Prüfskripte und
10 Vorflug-Gates — aber kein einziges prüft SEO.**

- **`scripts/gate-seo.mjs`**, eingehängt in `npm run vorflug`. Prüft: jede Sitemap-Adresse
  liefert 200 · keine Adresse mit `noindex` in der Sitemap · Canonical == Sitemap-Schreibweise ·
  jede alte Adresse (Liste Abschnitt 8) endet in 200 oder 410, nie 404 · Apex antwortet 308 ·
  jedes JobPosting hat `validThrough` in der Zukunft.
  **Pflicht: Das Gate muss zuerst auf dem heutigen, unveränderten Stand ROT werden** —
  sonst misst es die falsche Größe. Danach beide Richtungen zeigen.
- **`docs/STATUS.html`** aufbauen (fehlt; im Repo als Lücke notiert, `git show 97ef2f8`):
  Messwerte automatisch aus JSON, Urteil von Hand, Abschnitt „Kann ein Nutzer …?" und
  Vier-Stufen-Matrix gebaut/verdrahtet/befüllt/sichtbar.
- Gate in `.github/workflows/waechter.yml` aufnehmen (läuft dort täglich 05:17 UTC).
- Nach dem Deploy: Sitemap in der **www**-Property neu einreichen, reparierte Adressen per
  „URL-Prüfung → Indexierung beantragen" anstoßen.

---

## 6. Boot-Manifest — Lesereihenfolge für den nächsten Chat

1. **Dieses Dokument** vollständig (bzw. `docs/SEO-FORENSIK-2026-09-20.md` nach der Rettung).
2. `/Users/shawn/dev/persos/docs/OFFEN.md` — besonders Z. 47 (Apex-Redirect 307→308).
3. `/Users/shawn/dev/persos/vercel.json` — Z. 66-217, die 8 funktionalen Weiterleitungen.
4. `/Users/shawn/dev/persos/src/data/jobsData.ts` — Z. 46 und 51 (Typen für `datePosted`/`validThrough`), Z. 61-125 (Gruppierung).
5. `/Users/shawn/dev/persos/src/pages/jobs/[slug].astro` — Z. 22-24, 50-100 (JobPosting).
6. `/Users/shawn/dev/persos/astro.config.mjs` — Z. 8-31 (Sitemap-Ausschlüsse), Z. 22 (`site`).
7. `/Users/shawn/dev/persos/docs/ROLLBACK.md` — vier Rückabwicklungs-Ebenen, **vor jeder Umsetzung**.
8. `/Users/shawn/dev/persos/docs/KONZEPT-2026-09-19-quiz-funnel-ergebnisse.md` — Z. 647-650
   (Unantastbares), Z. 668 (Deploy-Sperre), Z. 675-684 (Arbeitsvertrags-Widerspruch).
9. `/Users/shawn/dev/persos/scripts/vorflug.mjs` — Z. 23-43, wo das SEO-Gate eingehängt wird.
10. `/Users/shawn/dev/persos/scripts/verify-ads-funnel.mjs` — Z. 141 und 190, die beiden
    Assertions, die SEO-Fehler überhaupt bemerken könnten.
11. `~/Downloads/https___persos-personal.de_-Performance-on-Search-2026-09-20/` — die Rohdaten.

**Git-Stand zuerst prüfen:** `git branch --show-current` (erwartet `feat/trust-sektionen`,
**nicht** `main`) und `git log --oneline origin/main..main` (3 Commits, nicht deployed).

---

## 7. Anti-Carryover — was NICHT wiederbelebt werden darf

- **Die Hypothese „dünne/duplizierte Massenseiten" ist gemessen und widerlegt** (W1,
  Median-Ähnlichkeit 26,9 %). Nicht erneut aufstellen.
- **Keine `trailingSlash`-Umstellung.** In `astro.config.mjs` wäre sie **wirkungslos**
  (R2, belegt aus Astros Typdoku und dem Sitemap-Quellcode), in `vercel.json` **gefährlich**
  (308-Hop auf 9 Post-Submit-Weiterleitungen im Conversion-Moment). Stattdessen nur interne
  Links angleichen (Phase 5).
- **NICHT pushen, NICHT deployen** ohne ausdrückliche neue Owner-Freigabe — stehende
  Anweisung aus zwei Konzeptdokumenten, siehe Abschnitt 4B.
- **Den Arbeitsvertrags-Widerspruch NICHT „nebenbei aufräumen"** — bewusste
  Owner-Entscheidung vom 19.09.
- `docs/SEO_STRATEGY.md:18` und `docs/DEPLOYMENT.md:48-49` behaupten, `/quiz` stehe auf
  noindex — **falsch**, es steht auf `index, follow` (`quiz.astro:21`). Doku nicht glauben.
- `.replace(/\/$/, '')` in `astro.config.mjs:28` **nicht entfernen** — sonst greift kein
  einziger Sitemap-Ausschluss mehr (R4).
- Keine Preview-Deploys zur Tracking-Verifikation (GTM sendet von Fremd-Domains).
- Nicht im Sekundentakt gegen die Live-Domain messen — 45 s Abstand, sonst 403.
- `docs/redirects.netlify.example` ist eine **Netlify**-Vorlage und **nicht aktiv**. Einzige
  wirksame Quelle ist `vercel.json`.
- `docs/DEPLOYMENT.md:43` und `docs/SEO_STRATEGY.md:24` behaupten eine handgepflegte
  `public/sitemap.xml` — **die Datei existiert nicht.** Doku veraltet, nicht folgen.
- `docs/status/lage.md`, `docs/status/verlauf.md`, `.planning/STATE.md`, Root-`README.md`
  existieren **nicht** — nicht danach suchen, ggf. in Phase 9 neu anlegen.
- Die Seite läuft **nicht** auf WordPress. WordPress war der Vorgänger (bis mind. 22.04.2026).
- Deploys **ohne** `--prebuilt` — ein lokaler Build liest die lokale Umgebung.
- Nicht behaupten, der Traffic sei „um 95 % eingebrochen", bevor Frage 1 beantwortet ist.

---

## 8. Reproduktion — die Messbefehle

```bash
# Maschine zuerst prüfen (Pflicht vor jeder Messung)
uptime; top -l 2 -n 0 | grep '^CPU' | tail -1; sysctl -n vm.swapusage

# B1 — Apex-Statuscode
for p in / /kontakt/ /jobs/job-als-sozialassistent-in/; do
  curl -sS -m 15 -o /dev/null -w "%{http_code}  $p\n" "https://persos-personal.de$p"; done

# B2 — alle alten Adressen (18 von 23 sind 404)
for p in / /2017/10/08/ /author/benjamin-haas/ /category/uncategorized/ \
  /datenschutzerklaerung/ /entleiher-kunden/ /haftungsausschluss/ /hello-world/ \
  /impressum/ /jobs/ /jobs/bewerbung/ /jobs/disposition-personalmanagent/ \
  /jobs/fachkraefte-und-hilfskraefte/ /jobs/jobs-in-der-pflege/ \
  /jobs/vermittlung-pflegekraft/ /kontakt/ /kontakt/impressum/ /ueber-uns/ \
  /coachings/ /karriere/ /fuer-fachkraefte/ /fuer-kliniken-einrichtungen/ \
  /coachings-weiterbildung/; do
  printf "%s  %s\n" "$(curl -sS -m 15 -o /dev/null -w '%{http_code}' \
    "https://www.persos-personal.de$p")" "$p"; done

# B2b — Schrägstrich-Gegenprobe
for p in /jobs /karriere /entleiher-kunden /coachings /sitemap.xml; do
  printf "%-28s ohne=%s  mit=%s\n" "$p" \
    "$(curl -sS -m 15 -o /dev/null -w '%{http_code}' https://www.persos-personal.de$p)" \
    "$(curl -sS -m 15 -o /dev/null -w '%{http_code}' https://www.persos-personal.de$p/)"; done

# B5 — validThrough aller Stellen (Python-Auswertung des JSON-LD, siehe Chatverlauf)
curl -sS https://www.persos-personal.de/sitemap-0.xml | grep -o '.../jobs/[^<]*'

# B7 — Sitemap vollständig gegen Live (52 Adressen, Status + Canonical + Robots)
```
Die vollständigen Python-Auswertungen (Verlinkungszählung, Jaccard-Ähnlichkeit,
Query-Cluster, Sitemap-Audit) stehen im Chatverlauf und sind in Phase 9 als
`scripts/gate-seo.mjs` zu verstetigen.

---

## 9. Env-Stand

- **Maschine messfähig:** Load 4,17 bei 8 Kernen, 89,9 % CPU frei, Swap 3,0 von 4,1 GB.
- **Keine Prozesse gestartet, keine Dev-Server offen.** Nichts aufzuräumen.
- **Geschriebene Dateien:** nur diese Plan-Datei. Temporär in `/tmp`: `persos_urls.txt`,
  `persos_jobs.txt` (beide entbehrlich, aus der Sitemap neu erzeugbar).
- **Repo unberührt** — keine Änderung an `/Users/shawn/dev/persos`.
- **PageSpeed-API:** Tageskontingent erschöpft, CWV ungemessen.
- **Nicht verfügbar:** Gmail und Google Calendar (MCP-Server nicht autorisiert) — für diese
  Arbeit irrelevant.
- **Offen aus dem Repo-Befund, nicht Teil dieser Arbeit:** `.env` liegt unverschlüsselt mit
  `HUBSPOT_TOKEN` im Arbeitsverzeichnis (per `.gitignore:10` ausgeschlossen, aber im Klartext
  auf der Platte).

---

## 10. Faktenblatt zum Repo (aus der Untersuchung)

- Astro `^4.16.0`, `output: 'static'`, **kein Adapter**; `site: 'https://www.persos-personal.de'`
  (`astro.config.mjs:22,33`).
- Vercel, Region `fra1`, Projekt `persos-1`, Auto-Deploy auf `main`; **kein `.vercel/` im Repo**
  → bei Deploy aus einem Worktree zuerst `vercel link`.
- 28 Seitendateien → 25 statische + 3 dynamische Routen (`/jobs/[slug]` 33 · `/blog/[slug]` 3 ·
  `/recruiting/[profession]` 3). Job-Daten hart in `src/data/jobsData.ts` (117 KB), kein CMS.
- Sitemap via `@astrojs/sitemap` mit 10 Ausschlüssen, 52 Live-Adressen, alle mit Schrägstrich.
- `robots.txt` (`public/robots.txt`): `Allow: /`, Disallow `/quiz*`, `/pflegekraefte-v2`,
  `/prop-ed-med`; Sitemap-Verweis auf `/sitemap-index.xml`.
- Canonical zentral aus `Astro.url.pathname` + `Astro.site` (`BaseLayout.astro:53,206`),
  kein Seiten-Override.
- Kein Env-Schalter für noindex; stattdessen Prop `noIndex` (Default `false`), 11 Seiten setzen `true`.
- Schema: Organization auf jeder Seite · LocalBusiness auf `/` und `/berlin/pflege-zeitarbeit` ·
  AggregateRating nur auf `/` · BreadcrumbList nur auf Jobs und Blog · FAQPage auf 5 Seitentypen.
- `npm run vorflug` fährt 10 Prüfer mit Drei-Zustands-Logik (0 sauber / 1 konnte nicht laufen /
  2 gefallen), Abbruch bei rotem Typen-Gate oder Build (`scripts/vorflug.mjs:23-43,52-55`).
- **Kein einziges SEO-Gate.** CI-Wächter `.github/workflows/waechter.yml` läuft täglich
  05:17 UTC, ohne SEO-Job.
