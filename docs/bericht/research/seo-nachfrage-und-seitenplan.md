# PERSOS: Suchnachfrage nach Zielgruppe und Seitenplan

Stand 27.09.2026. Grundlage: Search-Console-Export vom 19.09.2026, Property `https://persos-personal.de` (ohne www), Zeitraum 18.03. bis 17.09.2026.
Maschinenlesbare Summen, Regeln, CTR-Kurve und alle Cluster: `docs/bericht/research/gsc-gruppen.json`.

Quellenkürzel in diesem Bericht:

| Kürzel | Datei |
|---|---|
| **[SA]** | `~/Downloads/https___persos-personal.de_-Performance-on-Search-2026-09-20/Suchanfragen.csv` |
| **[SE]** | dieselbe Ablage, `Seiten.csv` |
| **[DI]** | dieselbe Ablage, `Diagramm.csv` |
| **[DA]** | dieselbe Ablage, `Darstellung in der Suche.csv` |
| **[FO]** | `docs/SEO-FORENSIK-2026-09-20.md` |
| **[SI]** | `docs/SEO_SEMANTIK_INTERN.md` |
| **[WR]** | `docs/SEO_WAR_ROOM.md` |
| **[KO]** | `/Users/shawn/dev/persos-pflegefachkraft/docs/KONZEPT-2026-09-26-pflegefachkraft-berlin.md` |

---

## 1. Was die Daten können und was nicht

1. **[SA] enthält 1.000 Suchbegriffe mit 15.822 Impressionen und 515 Klicks.** Das sind 61 % der 25.893 Impressionen aus [DI]. Den Rest hat Google anonymisiert. Alle Gruppensummen beziehen sich auf die 15.822.
2. **Search Console misst Sichtbarkeit, nicht Nachfrage.** Ein Begriff erscheint nur, wenn PERSOS dafür angezeigt wurde. Für Begriffe, bei denen PERSOS auf Seite 3 steht oder gar nicht, zeigt [SA] wenig oder nichts. Daraus folgt: Die Fachkraft-Zahlen unten sind eine **Untergrenze der Nachfrage**, keine Messung des Marktes. Das echte Suchvolumen liefert nur der Keyword-Planer im Google-Ads-Konto (siehe Abschnitt 9, Zuarbeit Inhaber).
3. **92 % der Impressionen fallen vor August.** [DI] je Monat: März (ab 18.) 1.223, April 2.915, Mai 7.666, Juni 7.206, Juli 4.748, August 1.923, September (bis 17.) 212. 18.03. bis 31.07. sind 23.758 von 25.893 = 91,8 %. Der Abfall ab Mitte August ist in dieser Property die Umkanonisierung auf www und wird hier nicht als Einbruch gedeutet.
4. **Monatswerte für Prognosen** rechne ich deshalb als Spanne: untere Grenze Summe ÷ 6 Monate, obere Grenze Summe × 0,918 ÷ 4,47 Monate (18.03. bis 31.07. = 136 Tage).
5. **Suchbegriff und Seite sind in diesem Export nicht verknüpft.** Welche Seite für welchen Begriff rankt, ist aus [SA] und [SE] nicht ablesbar. Wo ich eine Zuordnung nenne, ist sie als Vermutung markiert.
6. **Die www-Property fehlt** ([FO] Abschnitt 4, Frage 1). Wie die Lage seit Ende August aussieht, ist aus diesen Dateien nicht bestimmbar.

---

## 2. Aufgabe 1: Alle 1.000 Suchbegriffe in Gruppen

### 2.1 Zuordnungsregeln (Wortliste)

Die Regeln laufen in dieser Reihenfolge. **Die erste passende Regel gewinnt**, jeder Begriff landet in genau einer Gruppe. Groß- und Kleinschreibung spielt keine Rolle. Vollständige reguläre Ausdrücke: `gsc-gruppen.json`, Feld `regeln`.

| Nr. | Untergruppe | Hauptgruppe | Trifft, wenn der Begriff enthält |
|---|---|---|---|
| 1 | Rauschen | Sonstiges | `site:`, Telefonnummern, „ota-buchungssystem", „rufbereitschaft", „car leasing", „personal leasing car", Einzelwörter ohne Bezug („ja", „job.") |
| 2 | KI-Fan-out | Sonstiges | ein Anführungszeichen oder Fragezeichen, Satzanfang „vergleiche / welche / wo kann / wie funktioniert / ich bin", „personalvermittlungen " (Plural), „früh- und spätdienste", „reisekosten", „dienstplan" |
| 3 | Marke | Marke | persos, persus, περσος, „pers os", „perso s", benjamin haas, marina milosevic, joachimsthaler, „haas zeitarbeit" |
| 4 | Fremdmarke | Sonstiges | Namen anderer Anbieter: pluss, prios, aretia, toleo, anbosa, persoplan, per4med, perlease, persorent, impuls personal, profimed, city personal, first choice, sileos, agilios, opeso, persolia, preos, persoo, kph services u. a. (vollständig in der JSON) |
| 5 | Kunden/B2B | Kunden/B2B | leasing, lease, leasingfirma, arbeitnehmerüberlassung, überlassung, personalvermittlung/-vermittler, vermittlung, vermittlungsagentur, personaldienstleistung/-dienstleister, zeitarbeitsfirma, zeitarbeitgeber, leihfirma, leiharbeitsfirma, personalagentur, personalberatung/-berater, personalmarketing, personalgewinnung, erecruiting, einstellen, personal mieten, personalvermietung, kostengünstiges/kurzfristiges personal, aushilfspersonal, personallösungen, personalüberlassung, aüg, „personal altenpflege/altenheim/pflege/rettungsdienst" |
| 5a | Ausnahme zu 5 | | **Enthält der Begriff zusätzlich ein Bewerberwort** (job, jobs, stelle, stellen, gehalt, lohn, verdien, minijob, bewerb, „arbeiten als", jobbörse), gilt er **nicht** als B2B und läuft weiter. Beispiel: „leasing pflege berlin gehalt" sucht eine Pflegekraft, keine Klinik. „einstellen" löst die Ausnahme nicht aus. |
| 6 | Ausbildung | Sonstiges | ausbildung (nicht „ohne ausbildung"), „wie werde", Endung „werden" |
| 7 | Spezialisierung | Spezialisierung | op schwester / op-schwester / opschwester, operationsschwester, op personal, op pflege, op-fachkraft, ota, ata, anästhesie, its, intensiv, imc, onkolog, stroke, notfallpflege, psychiatr, palliativ, hospiz, geriatrie, neurologie, reha, rehabilitation, beatmung, wachkoma, „1 zu 1", dialyse, fgkp |
| 8 | Hilfskraft | Hilfskraft | sitzwache, einzelbetreuer, betreuer, betreuungshelfer, seniorenbetreuung, pflegehelfer, pflegehilf, krankenpflegehelfer, kph, aph, basiskurs, quereinst, stationsassist, pflegefachassist, pfa, pflegeassist |
| 9 | Fachkraft (Berufsbezeichnung) | Fachkraft | pflegefachkraft, pflegefachmann/-frau, examiniert, gkp, gkkp, krankenschwester, krankenpfleger, kinderkrankenpfleger, gesundheits…, altenpfleger, pflegekraft/-kräfte, säuglingsschwester |
| 9a | Pflege allgemein | Fachkraft | trifft Regel 9 nur über „pflege", „pflegepersonal", „krankenpflege", „altenpflege" oder „zeitarbeit pflege", ohne eine Berufsbezeichnung aus 9 |
| 10 | Rettungsdienst | Sonstiges | rettungs…, notfallsanitäter, rettungsassistent, rettungsdienst, krankenwagen, rettungshelfer |
| 11 | Sozialassistenz | Sonstiges | sozialassistent, „sozial assistent" |
| 12 | MFA/Arzt | Sonstiges | mfa, medizinische fachangestellte, arzt, onkologe |
| 13 | Büro/HR | Sonstiges | hr, buchhaltung, sachbearbeitung, office, praktikum, intern, trainee, assistenz, it, rechnungswesen |
| 14 | Jobs generisch | Sonstiges | job(s), stelle, arbeit, karriere, minijob, teilzeit, vollzeit, bewerbung, zeitarbeit, „in der nähe", Bezirksnamen, „im sitzen" |
| 15 | Personal generisch | Sonstiges | alles mit „personal/personnel/service/perso…" ohne Branchenbezug, Tippfehler davon |
| 16 | Rest | Sonstiges | nichts davon (4 Begriffe) |

**Drei Grenzfälle, offengelegt, weil sie Zahlen verschieben:**
- **„zeitarbeit pflege berlin" (92 Impr., Pos. 26,75) und Varianten** landen in *Fachkraft / Pflege allgemein*, nicht in B2B. Grund: [WR] Abschnitt 3 ordnet „pflege zeitarbeit berlin" der Bewerberseite zu, und die rankenden Wettbewerber dort sind Bewerberseiten (vitago, tricuraflex, maskemed). [FO] Phase 8 hatte sie als B2B gezählt. Die elf „zeitarbeit"-Begriffe ohne „firma" bringen 231 Impressionen; nach B2B verschoben stiege B2B auf 3.489 Impressionen.
- **„zeitarbeitsfirma …"** ist B2B, wie im Auftrag vorgegeben, obwohl auch Bewerber so suchen.
- **KI-Fan-out**: 19 Begriffe mit 620 Impressionen haben Satzform, sind abgeschnitten und tragen Anführungszeichen (z. B. `vergleiche personalvermittlungen in berlin für reisepflege mit schneller reisekosten-erstattung`). Das Muster passt zu maschinell erzeugten Teilanfragen von Googles KI-Modus. **Das ist eine Vermutung, nicht bewiesen.** Sie stehen getrennt, damit sie keine Gruppe aufblähen.

### 2.2 Ergebnis je Gruppe [SA]

| Gruppe | Begriffe | Impressionen | Klicks | CTR | Ø-Position (nach Impr. gewichtet) |
|---|---:|---:|---:|---:|---:|
| **Fachkraft** | 114 | 1.158 | 7 | 0,60 % | 10,34 |
| davon Berufsbezeichnung | 90 | 773 | 4 | 0,52 % | 8,29 |
| davon Pflege allgemein / Zeitarbeit | 24 | 385 | 3 | 0,78 % | 14,45 |
| **Spezialisierung** | 75 | 746 | 4 | 0,54 % | 18,63 |
| **Hilfskraft** | 59 | 724 | 64 | 8,84 % | 5,10 |
| **Kunden/B2B** | 143 | 3.258 | 12 | 0,37 % | 25,08 |
| **Marke** | 19 | 3.294 | 295 | 8,96 % | 4,77 |
| **Sonstiges** | 590 | 6.642 | 133 | 2,00 % | 11,01 |
| **Summe der Gruppen** | **1.000** | **15.822** | **515** | 3,25 % | 12,65 |
| **Gesamtsumme der Datei** | **1.000** | **15.822** | **515** | 3,25 % | 12,65 |

**Kontrollsumme: stimmt** in Begriffen, Impressionen und Klicks (`gsc-gruppen.json`, Feld `kontrollsumme`). Die Datei wurde mit einem CSV-Parser gelesen, weil elf Begriffe Zeilenumbrüche in Anführungszeichen enthalten; zeilenweise gelesen ergibt die Datei 1.011 statt 1.000 Einträge (die Summen bleiben gleich, weil die Bruchstücke leere Zahlenfelder haben).

**Aufschlüsselung „Sonstiges"** (590 Begriffe, 6.642 Impr.):

| Untergruppe | Begriffe | Impr. | Klicks | CTR | Ø-Pos. |
|---|---:|---:|---:|---:|---:|
| Rettungsdienst | 79 | 2.110 | 63 | 2,99 % | 8,62 |
| Jobs generisch | 129 | 1.188 | 25 | 2,10 % | 9,97 |
| Personal generisch | 99 | 952 | 2 | 0,21 % | 13,49 |
| Sozialassistenz | 35 | 677 | 34 | 5,02 % | 10,90 |
| KI-Fan-out | 19 | 620 | 0 | 0,00 % | 6,09 |
| Büro/HR | 79 | 494 | 7 | 1,42 % | 9,95 |
| Fremdmarke | 70 | 324 | 0 | 0,00 % | 29,52 |
| Ausbildung | 53 | 235 | 2 | 0,85 % | 15,85 |
| Rauschen, Rest, MFA/Arzt | 27 | 42 | 0 | 0,00 % | |

**B2B nach Branche** (Wort „pflege/kranken/alten/medizin/klinik/ota/op" enthalten oder nicht):

| B2B-Segment | Begriffe | Impr. | Klicks | Ø-Pos. |
|---|---:|---:|---:|---:|
| Pflege | 83 | 2.281 | 10 | 24,01 |
| ohne Branche („personal leasing", „leasingfirma") | 50 | 817 | 2 | 28,86 |
| Rettungsdienst | 10 | 160 | 0 | 20,94 |

**Abgleich mit [FO] Phase 8:** Dort stehen B2B mit 170 Begriffen / 4.163 Impr. / Pos. 20,2 und Bewerber mit 430 / 5.353 / 169 Klicks. Meine Bewerbergruppen zusammen (Fachkraft + Spezialisierung + Hilfskraft + Rettungsdienst + Sozialassistenz) ergeben 5.415 Impr. und 172 Klicks, also fast dasselbe. Mein B2B-Wert ist kleiner, weil (a) Begriffe mit Bewerberwort herausfallen (Regel 5a, u. a. „leasing pflege berlin gehalt" 118 Impr.), (b) Anbieternamen mit „leasing" als Fremdmarke zählen, (c) die KI-Fan-out-Begriffe getrennt stehen und (d) „zeitarbeit pflege berlin" bei Fachkraft steht.

### 2.3 Was die Gruppen sagen

- **Die neue Zielgruppe ist heute fast unsichtbar.** Fachkraft und Spezialisierung zusammen: 1.904 Impressionen, 11 Klicks in sechs Monaten [SA]. Rettungsdienst allein bringt 2.110 Impressionen und 63 Klicks.
- **Die Hilfskraft-Begriffe sind die beste Nicht-Marken-Gruppe:** 8,84 % CTR auf Position 5,10. Fast alles davon ist Sitzwache (21 Begriffe, 622 Impr., 63 Klicks).
- **B2B hat Sichtbarkeit ohne Klicks:** 3.258 Impressionen, 12 Klicks, Position 25. Google hält PERSOS für relevant, zeigt die Seite aber auf Seite 2 bis 3.

---

## 3. Aufgabe 2: Die 10 Begriffe mit dem größten Potenzial je Gruppe

Auswahl: Position 5 bis 40, sortiert nach Impressionen [SA]. Format: Impressionen / Klicks / Position.

**Fachkraft**
| Begriff | Impr. | Kl. | Pos. |
|---|---:|---:|---:|
| leasing pflege berlin gehalt | 118 | 2 | 9,70 |
| zeitarbeit pflege berlin | 92 | 0 | 26,75 |
| examinierte kinderkrankenschwester | 39 | 0 | 10,44 |
| pflegefachkraft jobs berlin | 33 | 0 | 5,36 |
| pflegefachkraft stellenangebote | 33 | 0 | 10,15 |
| jobs zeitarbeit pflege berlin | 25 | 0 | 6,36 |
| stellenangebote pflegefachkraft berlin | 24 | 0 | 6,58 |
| berlin zeitarbeit pflege | 21 | 0 | 20,86 |
| pflegefachkraft stellenangebote berlin | 18 | 1 | 8,22 |
| zeitarbeit berlin pflege | 18 | 0 | 29,67 |

**Spezialisierung**
| Begriff | Impr. | Kl. | Pos. |
|---|---:|---:|---:|
| op schwester | 216 | 0 | 19,23 |
| op schwester stelle | 121 | 0 | 20,10 |
| op schwester stellenangebote | 34 | 0 | 27,85 |
| stellenangebote op schwester | 25 | 0 | 27,76 |
| was macht ein op schwester | 24 | 0 | 26,42 |
| op-personal | 22 | 0 | 15,23 |
| op schwester stellenangebote berlin | 18 | 0 | 10,17 |
| op schwester jobbörse | 18 | 0 | 23,00 |
| imc zeitarbeit | 17 | 0 | 15,47 |
| op schwester jobs | 17 | 0 | 23,53 |

**Hilfskraft**
| Begriff | Impr. | Kl. | Pos. |
|---|---:|---:|---:|
| sitzwache | 65 | 0 | 11,32 |
| sitzwache voraussetzung | 35 | 0 | 8,11 |
| stationsassistent | 26 | 0 | 8,00 |
| sitzwache minijob | 12 | 0 | 5,25 |
| pflegehelfer jobs berlin | 11 | 0 | 7,36 |
| sitzwache stellenangebote | 9 | 0 | 5,89 |
| pflegefachassistent jobs | 8 | 1 | 11,00 |
| pflegehelfer berlin | 6 | 0 | 5,67 |
| zeitarbeit berlin pflegehelfer | 6 | 0 | 11,00 |
| pflegehelfer stellenangebote | 5 | 0 | 6,60 |

**Kunden/B2B**
| Begriff | Impr. | Kl. | Pos. |
|---|---:|---:|---:|
| leasing pflege berlin | 228 | 3 | 19,86 |
| pflege leasing berlin | 194 | 1 | 21,84 |
| personal leasing | 193 | 2 | 22,32 |
| personal leasing firma | 130 | 0 | 18,08 |
| leasingfirma pflege berlin | 125 | 0 | 18,54 |
| personalleasing berlin | 115 | 0 | 29,70 |
| leasingfirmen pflege berlin | 96 | 0 | 23,95 |
| personalvermittlung pflege berlin | 91 | 0 | 37,02 |
| leasing firma pflege berlin | 89 | 0 | 14,27 |
| personalmarketing altenpflege | 88 | 0 | 15,85 |

**Marke**
| Begriff | Impr. | Kl. | Pos. |
|---|---:|---:|---:|
| persus personal gmbh offizielle webseite | 171 | 0 | 5,68 |
| persus personal gmbh | 107 | 1 | 14,60 |
| persus | 100 | 2 | 19,40 |
| benjamin haas | 79 | 0 | 9,44 |
| persus personal gmbh impressum | 16 | 0 | 9,25 |
| persoservice | 12 | 0 | 8,67 |
| persus personal | 9 | 2 | 8,67 |
| perso s | 7 | 0 | 8,00 |
| joachimsthaler straße 17 | 4 | 0 | 11,75 |
| pers os | 3 | 0 | 7,00 |

Hinweis: Ob mit „Persus Personal GmbH" PERSOS gemeint ist oder eine andere Firma, ist ungeprüft. Die Begriffe stehen laut Auftrag bei Marke.

**Sonstiges**
| Begriff | Impr. | Kl. | Pos. | Untergruppe |
|---|---:|---:|---:|---|
| rettungssanitäter jobs berlin | 461 | 15 | 7,00 | Rettungsdienst |
| jobs berlin | 404 | 9 | 9,60 | Jobs generisch |
| rettungssanitäter jobs | 271 | 9 | 6,29 | Rettungsdienst |
| sozialassistent jobs berlin | 269 | 16 | 10,84 | Sozialassistenz |
| rettungssanitäter job berlin | 144 | 8 | 6,76 | Rettungsdienst |
| personal | 137 | 0 | 24,07 | Personal generisch |
| personal service | 133 | 1 | 8,78 | Personal generisch |
| personal services | 129 | 0 | 11,37 | Personal generisch |
| personalvermittlung berlin stationäre altenpflege früh- und spätdienste | 128 | 0 | 6,04 | KI-Fan-out |
| hr jobs berlin | 122 | 1 | 11,11 | Büro/HR |

---

## 4. Aufgabe 3: Welche Seiten die Sichtbarkeit tragen [SE]

Achtung beim Lesen: [SE] zählt Impressionen je Adresse. Die Summe aller Zeilen ist 39.964 Impressionen und 1.128 Klicks, also mehr als die 25.893 / 916 aus [DI]. Anteile deshalb nur innerhalb von [SE] vergleichen.

| Seitengruppe | Adressen | Impr. | Klicks | Anteil Klicks in [SE] | CTR | Ø-Pos. |
|---|---:|---:|---:|---:|---:|---:|
| Startseite | 1 | 12.267 | 421 | 37,3 % | 3,43 % | 11,03 |
| **Hilfskraft** (Sitzwache, Pflegehelfer, Stationsassistenz, APH/KPH, PFA) | 6 | 6.234 | **262** | **23,2 %** | 4,20 % | 5,69 |
| Rettungsdienst | 2 | 4.312 | 153 | 13,6 % | 3,55 % | 9,87 |
| Marke/Info (Über uns, Kontakt, Impressum …) | 7 | 7.453 | 93 | 8,2 % | 1,25 % | 5,01 |
| Sozialassistenz | 2 | 1.263 | 85 | 7,5 % | 6,73 % | 9,80 |
| Büro/MFA/Intern | 8 | 1.208 | 48 | 4,3 % | 3,97 % | 11,56 |
| **Fachkraft** (GKP, GKKP, Krankenschwester, Altenpflege, /recruiting/altenpfleger, /berlin/pflege-zeitarbeit, Gehaltsartikel) | 11 | 3.324 | **27** | **2,4 %** | 0,81 % | 8,88 |
| **Spezialisierung** (OTA/OP, IMC, ITS, FGKP-Seiten, GKKP mit Spezialisierung, Wachkoma) | 33 | 2.279 | **26** | **2,3 %** | 1,14 % | 12,77 |
| /jobs/ und /jobs/bewerbung/ | 2 | 1.174 | 12 | 1,1 % | 1,02 % | 3,40 |
| Kunden/B2B | 4 | 450 | 1 | 0,1 % | 0,22 % | 3,77 |

**Die einzelnen Träger:**
- Hilfskraft: `/jobs/job-als-einzelbetreuer-in-sitzwache/` **228 Klicks**, 3.526 Impr., Pos. 4,54; `/jobs/job-als-pflegehelfer-in-ph/` 21 Klicks, 1.987 Impr., Pos. 5,33; Stationsassistenz 8 Klicks, 408 Impr.
- Fachkraft: `/recruiting/altenpfleger/` 1.065 Impr., **2 Klicks** (CTR 0,19 %), Pos. 9,97; GKP-Stelle 696 Impr., 7 Klicks, Pos. 7,13; GKKP-Stelle 659 Impr., 7 Klicks, Pos. 8,28; Krankenschwester-Stelle 517 Impr., 8 Klicks; `/berlin/pflege-zeitarbeit/` 94 Impr., 1 Klick, Pos. 15,14.
- Spezialisierung: `/jobs/job-als-ota-op-schwester/` 1.076 Impr., 7 Klicks, Pos. 18,76; Wachkoma/Beatmung 224 Impr., 8 Klicks; GKKP ITS 198 Impr., 2 Klicks; IMC/Intensiv 153 Impr., 0 Klicks. Die zwölf FGKP-Seiten zusammen liegen unter 500 Impressionen.
- B2B: `/einrichtungen/arbeitnehmerueberlassung/` 177 Impr., 1 Klick, Pos. 4,35; `/einrichtungen/personalvermittlung` taucht in [SE] **gar nicht** auf.

**Befund:** Die Bewerberklicks kommen von Hilfskraft, Rettungsdienst und Sozialassistenz (500 von 1.128 Klicks in [SE]). Fachkraft- und Spezialisierungsseiten zusammen bringen 53 Klicks. Die Fachkraft-Seiten haben Impressionen (5.603), aber eine CTR von rund 1 %. Beim Umbau auf Fachkräfte ist deshalb nicht nur Ranking, sondern auch die Darstellung im Suchergebnis (Titel, Gehalt im Stellenkasten) zu lösen.

---

## 5. Die eigene CTR-Kurve (Grundlage jeder Prognose)

Aus [SA], ohne Marken-Begriffe (Marke verzerrt die oberen Positionen). Bänder zusammengefasst, weil Einzelpositionen zu wenige Impressionen haben:

| Positionsband | Begriffe | Impr. | Klicks | **CTR** |
|---|---:|---:|---:|---:|
| 1 bis 3 | 156 | 1.180 | 75 | **6,36 %** |
| 4 bis 10 | 329 | 4.723 | 98 | **2,07 %** |
| 11 bis 15 | 215 | 2.321 | 36 | **1,55 %** |
| 16 bis 30 | 171 | 3.276 | 11 | **0,34 %** |
| über 30 | 110 | 1.028 | 0 | 0,00 % |

Nur B2B-Begriffe: Position 4 bis 10: 174 Impr., 1 Klick = **0,57 %**; 11 bis 15: 353 Impr., 2 Klicks = 0,57 %; 16 bis 30: 2.049 Impr., 8 Klicks = 0,39 %. Für Position 1 bis 3 gibt es bei B2B nur 6 Impressionen; daraus lässt sich keine Rate ableiten.

**Rechenregel für alle Prognosen in Abschnitt 6:**
`Klicks je Monat = Impressionen im Zeitraum ÷ Monate × CTR im Zielband`
- Monate: 6 (untere Grenze) bzw. 4,47 bei 91,8 % der Impressionen (obere Grenze), siehe Abschnitt 1.
- CTR: untere Grenze = Band unterhalb des Ziels bzw. bei B2B die eigene B2B-Rate; obere Grenze = Zielband der Nicht-Marken-Kurve.
- **Nicht eingerechnet:** Wer von Seite 2 auf Seite 1 steigt, bekommt mehr Impressionen, weil mehr Menschen Seite 1 sehen. Dafür gibt es in den eigenen Daten keinen Messwert. Alle Prognosen sind deshalb **Untergrenzen**.

---

## 6. Aufgabe 4: Seitenplan, sortiert nach Wirkung durch Aufwand

Übersicht (Einzelheiten danach):

| Rang | Seite | Adresse | Prognose Klicks/Monat (Rechenweg je Seite) | Aufwand Claude | Zuarbeit Inhaber |
|---|---|---|---|---|---|
| 1 | Stellenübersicht + Google-Stellenkasten | `/jobs/` + 33 Stellendaten | bis 52 bis 76 aus dem Stellenkasten (Rückgewinnung, Ursache unbewiesen) | 5 bis 8 h | Gehaltsspannen je Qualifikation, Freigabe offener Stellen |
| 2 | Pflegefachkraft Berlin | `/pflegekraefte/pflegefachkraft/berlin` (gebaut im Worktree) | 1,3 bis 4,9 | 2 bis 4 h | Freigabe, Deploy |
| 3 | Pflegeleasing (Kunden) | Ausbau `/einrichtungen/arbeitnehmerueberlassung` | 1,5 bis 6,6 (B2B, hoher Wert je Klick) | 6 bis 10 h | AÜG-Erlaubnis, Reaktionszeiten, Pool-Zahlen |
| 4 | OP-Pflege / OTA | Ausbau `/jobs/job-als-ota-op-schwester/` | 1,6 bis 2,6 | 5 bis 8 h | Gehaltsspanne OP, Einsatzarten |
| 5 | Personalvermittlung (Kunden) | Ausbau `/einrichtungen/personalvermittlung` | 0,6 bis 2,0 | 4 bis 7 h | Honorarmodell, Garantie |
| 6 | GKKP und Intensiv/IMC | über Rang 1 (Daten), eigene Seite erst später | GKKP 1,3 bis 4,8; Intensiv 0,3 bis 1,0 | in Rang 1 enthalten | wie Rang 1 |
| 7 | Gehaltsreport | `/gehalt/pflegefachkraft/berlin/` | 0,4 bis 1,7 aus Suche; Hauptzweck Stellenkasten und Zitate | 8 bis 14 h | Lohndaten-Export (Pflicht) |

Summe der organischen Prognosen Rang 2 bis 7: rund 7 bis 24 Klicks im Monat (1,3 bis 4,9 + 1,5 bis 6,6 + 1,6 bis 2,6 + 0,6 bis 2,0 + 1,3 bis 4,8 + 0,3 bis 1,0 + 0,4 bis 1,7), heute in denselben Clustern 3,2 Klicks im Monat [SA]. Der Stellenkasten (Rang 1) ist die größte einzelne Zahl. Diese Größenordnungen sind ehrlich klein. Der Grund ist Abschnitt 1, Punkt 2: [SA] zeigt nur, wofür PERSOS heute schon sichtbar ist. Wie viel Nachfrage es für „pflegefachkraft jobs berlin" tatsächlich gibt, beantwortet der Keyword-Planer.

---

### Rang 1: Stellenübersicht `/jobs/` und Google-Stellenkasten

**Adresse:** `/jobs/` (neu: `src/pages/jobs/index.astro`). Gleichzeitig Weiterleitung `/jobs` → `/pflegekraefte` in `vercel.json:72-76` und `vercel.json:107` entfernen, sonst verdeckt sie die Seite ([FO] Phase 4).

**Begriffe und Beleg:**
- Darstellung „Stellenangebot": **8.061 Impr., 310 Klicks, Pos. 7,79** [DA]. Das sind 31 % aller Impressionen und 34 % aller Klicks aus [DI] (310 von 916).
- `/jobs/`: 799 Impr., 12 Klicks, Pos. 3,66; `/jobs/bewerbung/`: 375 Impr., Pos. 2,86 [SE]. Google zeigt die Adresse also weit oben, obwohl sie heute nur weiterleitet.
- GKKP-Begriffe (17 Begriffe, 364 Impr., **0 Klicks, Pos. 4,06**) [SA], darunter „gesundheits und kinderkrankenpfleger stellenangebote" 60 Impr. Pos. 1,55 und „kinderkrankenpfleger jobs" 52 Impr. Pos. 1,42, beide ohne Klick. Vermutung: Hier zählt die Position des Stellenkastens, in dem PERSOS neben anderen Anbietern steht, und die Anzeige verliert gegen Stellen mit konkretem Gehalt. Nicht bewiesen.

**Abschnitte:**
1. H1 „Pflege-Jobs in Berlin: alle offenen Stellen bei PERSOS", ein Satz mit Anzahl offener Stellen (aus den Daten gezählt, nicht getippt).
2. Filterleiste nach Fachbereich; Gruppierung liegt in `src/data/jobsData.ts:61-125` (`jobCategories`, 12 Kategorien).
3. Je Fachbereich eine Liste aller Stellen mit Titel, Einsatzart, **Gehaltsspanne dieser Qualifikation**, Link mit Schrägstrich am Ende ([FO] B6).
4. Reihenfolge nach Neuausrichtung: Pflegefachkräfte, Spezialisierungen, FGKP, GKKP, dann Hilfskräfte, Rettungskräfte, Soziale Berufe, MFA, Verwaltung.
5. Kurzblock „Für Einrichtungen" mit Link zu Pflegeleasing (trennt die Zielgruppen).
6. Bewerbung ohne Stellenwahl (Link `/quiz` bzw. Kontakt).

**Stellendaten (der eigentliche Hebel, in `jobsData.ts`):**
- `baseSalary` je Stelle statt 33 mal 2.800 bis 6.200 € (`src/pages/jobs/[slug].astro:66-75`).
- `datePosted` und `validThrough`: Hier widersprechen sich Repo und Forensik. Der Kommentar in `jobsData.ts:40-51` hält ein rollierendes Datum für ein Manipulationssignal, [FO] Phase 6 will alle 33 auf heute setzen. **Empfehlung:** kein automatisches Datum. Stattdessen monatlich bestätigt der Inhaber, welche Stellen wirklich offen sind; nur diese bekommen ein neues `datePosted` und `validThrough` = +60 Tage; nicht bestätigte Stellen verlieren das `JobPosting`. Das ist ehrlich und hält die Daten frisch.
- Ergänzen: `jobLocationType` nur wo zutreffend, `applicantLocationRequirements` nicht nötig (Einsatz in Berlin).
- Die zu 85 % gleichen Stellen APH/KPH und Pflegefachassistenz trennen ([FO] W1).

**Schema:** `ItemList` (Einträge = Stellen-URLs) und `BreadcrumbList` auf `/jobs/`. Kein `JobPosting` auf der Übersicht, nur auf den Detailseiten ([SI] Abschnitt 2).

**Interne Links:** Hinweg: Hauptmenü, Footer (alle Seiten), `/pflegekraefte`, Startseite, jede Stellenseite („alle Stellen"). Wegweg: alle 33 Stellen (heute 13 ohne einen einzigen internen Link, [FO] B3), Pflegefachkraft-Berlin-Seite, Pflegeleasing.

**Warum sie ranken kann:** Die Adresse hat schon 799 Impressionen auf Pos. 3,66 ohne Inhalt [SE]. Der Stellenkasten ist die Darstellung mit den meisten Klicks [DA]. Das Markup ist formal gültig ([FO] B5); es fehlt Aktualität und Unterscheidbarkeit.

**Erwartete Wirkung (Rechenweg):**
- Durchschnitt Stellenkasten über sechs Monate: 310 ÷ 6 = **52 Klicks/Monat**.
- Niveau Mai bis Juli: Klicks gesamt [DI] (236 + 250 + 188) ÷ 3 = 224,7 je Monat gegenüber 916 ÷ 6 = 152,7 im Schnitt, Faktor 1,47. Unter der Annahme, dass der Stellenkasten-Anteil konstant war: 52 × 1,47 = **76 Klicks/Monat**.
- Das ist die **Obergrenze der Rückgewinnung**, falls die Stellen wegen veralteter Daten aus dem Kasten gefallen sind. Diese Ursache ist nicht bewiesen ([FO] 3B, K1). Wie viel davon heute fehlt, ist ohne www-Property unbekannt.
- Zusätzlich GKKP-Begriffe: 364 Impr. → 61 bis 75 im Monat, bei Pos. 1 bis 3 mit 2,07 bis 6,36 % CTR = **1,3 bis 4,8 Klicks/Monat** (heute 0).

**Aufwand:** Claude 5 bis 8 h (Übersicht, ItemList, Verlinkung, Gehaltsfelder, Weiterleitung entfernen, SEO-Prüfung nach [FO] Phase 9). Inhaber: Gehaltsspannen je Qualifikationsgruppe (rund 1 h), Regel für Stellenbestätigung festlegen.

---

### Rang 2: Pflegefachkraft Berlin

**Adresse:** `/pflegekraefte/pflegefachkraft/berlin` (gebaut im Worktree `/Users/shawn/dev/persos-pflegefachkraft`, fünf Runden, nicht live; [KO] Abschnitt 2, `noIndex` bis Freigabe).

**Begriffe und Beleg** (Cluster Berufsbezeichnung ohne Kinder- und Altenpflege: 64 Begriffe, 374 Impr., 4 Klicks, Pos. 8,24) [SA]:
- Haupt: pflegefachkraft jobs berlin 33 / Pos. 5,36 · stellenangebote pflegefachkraft berlin 24 / 6,58 · pflegefachkraft stellenangebote berlin 18 / 8,22 · pflegefachkraft berlin 13 / 10,23 · pflegefachkraft job berlin 8 / 7,50.
- Neben: examinierte gesundheits- und krankenpfleger stellenangebote 86 / 2,72 · pflegefachkraft stellenangebote 33 / 10,15 · krankenschwester 16 / 9,38 · zeitarbeit krankenpflege berlin 14 / 19,36 · krankenschwester jobs berlin 9 / 13,0 · krankenpfleger jobs berlin 8 / 13,0.
- **„pflegefachmann" und „pflegefachfrau" kommen in [SA] nicht vor.** Die Seite zielt laut [KO] auf genau diese Bezeichnung. Das ist kein Gegenbeweis (PERSOS hat dafür heute keine Seite, also keine Impressionen), aber es gibt auch keinen Beleg. Deshalb: „Pflegefachkraft" gleichrangig in Title und H1 behalten, wie im Konzept vorgesehen.

**Abschnitte:** wie [KO] Abschnitt 2 und 5 (H1 Pflegefachmann & Pflegefachfrau, Vergütung, Aufgaben, Einsatzbereiche, Berlin, Stimmen, Ablauf, Voraussetzungen, FAQ, Bewerbung). Keine Änderung am Konzept aus diesem Bericht. Ergänzungsvorschlag für eine spätere Runde: ein FAQ-Eintrag „Examinierte Pflegekraft, Pflegefachkraft, Pflegefachfrau: Was ist der Unterschied?" deckt die Altbegriffe (86 Impr. für „examinierte gesundheits- und krankenpfleger stellenangebote").

**Schema:** `JobPosting` (`directApply`), `FAQPage`, `BreadcrumbList` ([KO] Abschnitt 2). **Achtung Doppelung:** Solange die GKP-Stelle `/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp/` ebenfalls ein `JobPosting` für dieselbe Tätigkeit trägt, stehen zwei gleiche Stellen im Kasten. [KO] Stufe 2 (Canonical der GKP-Seite auf die neue Seite) löst das; die Stufe sollte nicht lange warten.

**Interne Links:** laut [KO]: von `/pflegekraefte`, GKP-Stelle, beiden Gehaltsartikeln, Footer. Zusätzlich aus diesem Plan: von `/jobs/` (Rang 1) an erster Stelle.

**Warum sie ranken kann:** Die Begriffe stehen heute schon auf Pos. 5 bis 10 ohne eigene Seite; eine Seite, die genau diesen Beruf in Berlin beschreibt, fehlt ([KO] Abschnitt 0). Laut [WR] Abschnitt 4 haben die Berliner Zeitarbeitsanbieter keine FAQ, kein JobPosting und keine Gehaltserklärung.

**Erwartete Wirkung (Rechenweg):** 374 Impr. → 62 bis 77 im Monat. Ziel Pos. 1 bis 3; untere Grenze CTR 2,07 % (nur Pos. 4 bis 10 erreicht), obere 6,36 %. **1,3 bis 4,9 Klicks/Monat**, heute 0,7. Dazu kommt die Wirkung als Anzeigen-Zielseite, die hier nicht gemessen ist.

**Aufwand:** Claude 2 bis 4 h (Freigabe-Prüfung, `noIndex` und `SITEMAP_EXCLUDE` lösen, Verlinkung, Stufe 2 vorbereiten). Inhaber: Freigabe und Deploy-Entscheidung ([FO] 4B: stehende Anweisung „nicht deployen").

---

### Rang 3: Pflegeleasing für Einrichtungen

**Adresse: Ausbau der bestehenden Seite `/einrichtungen/arbeitnehmerueberlassung`, Adresse bleibt.** Nie `/pflegeleasing-berlin` (noindex-Anzeigenseite).

**Begründung Ausbau statt neuer Adresse:**
1. Die Sucher sagen „Leasing", nicht „Arbeitnehmerüberlassung": 44 Pflege-Begriffe mit Leasing-, Überlassungs- oder Dienstleisterwort bringen 1.546 Impr., der Begriff „arbeitnehmerüberlassung pflege berlin" allein 27 Impr. auf Pos. 30,63 [SA]. Das Wort gehört deshalb in Title, H1 und Einleitung. In die Adresse muss es nicht; das Wort in der URL ist ein schwaches Signal.
2. [SI] Abschnitt 2 sieht `pflegeleasing` und `arbeitnehmerueberlassung` als zwei getrennte Leistungsseiten vor. Rechtlich ist Pflegeleasing Arbeitnehmerüberlassung. Zwei Seiten für eine Sache würden sich gegenseitig die Begriffe wegnehmen. Eine Seite.
3. Nach den Weiterleitungsschäden vom Sommer ([FO] B1, B2) spart eine unveränderte Adresse eine weitere Umzugsbaustelle. Die Seite hat 177 Impr. auf Pos. 4,35 [SE], die bleiben erhalten.
4. **Offene Alternative für den Inhaber:** neue Adresse `/einrichtungen/pflegeleasing/` mit 308 von der alten. Vorteil: passt zum Pfadbaum in [SI]. Nachteil: eine Weiterleitung mehr. Meine Empfehlung bleibt der Ausbau an Ort und Stelle.

**Begriffe und Beleg** [SA]:
- Haupt: leasing pflege berlin 228 / Pos. 19,86 · pflege leasing berlin 194 / 21,84 · leasingfirma pflege berlin 125 / 18,54 · leasingfirmen pflege berlin 96 / 23,95 · leasing firma pflege berlin 89 / 14,27.
- Neben: beste leasingfirma pflege berlin 75 / 13,49 · personaldienstleistung altenheim 59 / 4,64 · personaldienstleister pflege berlin 59 / 30,49 · leasing firma pflege 48 / 11,81 · pflegepersonal leasing 46 / 23,22 · personaldienstleistung altenpflege 39 / 7,36 · zeitarbeitsfirma pflege berlin 33 / 22,39 · personalleasing pflege 33 / 22,58 · arbeitnehmerüberlassung pflege berlin 27 / 30,63.
- Altenpflege als eigener Abschnitt: 11 Begriffe, 361 Impr., Pos. 13,51 (personalmarketing altenpflege 88, personalvermittlung altenpflege 61, personaldienstleistung altenheim 59 …).
- **Bewusst nicht Ziel:** „personal leasing" 193, „personal leasing firma" 130, „personalleasing berlin" 115 (branchenlos, 50 Begriffe, 817 Impr.). Wer so sucht, braucht meist kein Pflegepersonal.

**Title-Vorschlag** (≤ 60 Zeichen, `seo.ts` `TITLE_MAX`): `Pflegeleasing Berlin: Pflegekräfte per AÜ | PERSOS` (50 Zeichen). Heute steht dort „Arbeitnehmerüberlassung Pflege Berlin, Risikofrei | PERSOS" (im Original mit Halbgeviertstrich).

**Abschnitte:**
1. H1 „Pflegeleasing in Berlin: examinierte Pflegekräfte für Ihre Einrichtung". Antwort in den ersten 100 Wörtern: was, für wen, wie schnell (nur belegte Zeiten), auf welcher Rechtsgrundlage.
2. Qualifikationen im Pool: GKP/Pflegefachkraft, Altenpflege, GKKP, FGKP (ITS, IMC, OP, Anästhesie, Onkologie, Stroke …), OTA, Hilfskräfte. Jede mit Link auf die passende Stellenseite als Beleg, dass diese Menschen bei PERSOS arbeiten.
3. Einsatzbereiche: Krankenhaus und Station, **stationäre Altenpflege** (361 Impr. Beleg), Intensiv- und Beatmungspflege, OP.
4. Ablauf von der Anfrage bis zum ersten Dienst, mit belegten Zeiten.
5. Rechtliches in Klartext: AÜG-Erlaubnis mit Behörde und Datum, Höchstüberlassungsdauer, Equal Pay, Tarifbindung. Jede Aussage gegen Gesetzestext und Erlaubnisbescheid geprüft, nichts aus Wettbewerberseiten übernommen.
6. Kosten: woraus sich ein Stundenverrechnungssatz zusammensetzt, ohne erfundene Zahl. Nennt der Inhaber eine Spanne, kommt sie hierher.
7. Leasing oder Personalvermittlung: kurze Entscheidungshilfe mit Link auf Rang 5.
8. FAQ: „Wie finde ich eine seriöse Leasingfirma?", „Ist PERSOS als Verleiher zugelassen?", „Wie kurzfristig?", „Was kostet Pflegeleasing?", „Auch für Altenheime?". Die Fragen spiegeln belegte Begriffe (beste leasingfirma 75, zugelassen 4 + 13 Fan-out).
9. Anfrageformular (bestehender Einrichtungs-Funnel).

**Schema:** bestehendes `Service` behalten, ergänzen um `FAQPage` und `BreadcrumbList` (fehlt auf `/einrichtungen/**`, [FO] Phase 8). Kein `AggregateRating` für eigene Bewertungen.

**Interne Links:** Hinweg: Startseite (Kundenbereich), `/einrichtungen` (Hub), Header „Für Einrichtungen", Footer, `/jobs/` (Kurzblock), jede Spezialisierungs-Stellenseite („Für Einrichtungen: OP-Personal anfragen"), Ratgeber A04, A05, A08. Wegweg: Personalvermittlung, Team-Coaching, Anfrageformular, die Stellenseiten als Qualifikationsbeleg.

**Warum sie ranken kann:** 44 Begriffe auf Pos. 19,51 im Schnitt: Google stuft PERSOS als relevant ein, nur zu schwach. [WR] Abschnitt 4: die Leasing-Seiten der Wettbewerber sind dünn (heidacare „6 Punkte, keine FAQ, Standort Brandenburg"; medical-care mit `/fuer-kunden/berlin`); [WR] G4 „Die B2B-Seiten der Wettbewerber sind dünn". PERSOS hat technischen Vorsprung (Astro, Schema), laut `competitor-profiles/_summary.md`.

**Erwartete Wirkung (Rechenweg):** 1.546 Impr. → 258 bis 318 im Monat. Ziel Pos. 4 bis 10 in sechs Monaten (von 19,5 auf Seite 1 ist ehrgeizig, Pos. 1 bis 3 nicht realistisch angesetzt). CTR untere Grenze 0,57 % (eigene B2B-Rate Pos. 4 bis 10), obere 2,07 % (Nicht-Marke Pos. 4 bis 10). **1,5 bis 6,6 Klicks/Monat**, heute 1,7. Das klingt wenig; ein Klick einer Einrichtung kann viele Schichten bedeuten. Den Wert eines Kunden kennt nur der Inhaber.

**Aufwand:** Claude 6 bis 10 h. Inhaber: AÜG-Erlaubnis (Nummer, Behörde, Datum), belegbare Reaktionszeit, Poolgröße je Qualifikation, Freigabe Kostenabschnitt, eine anonymisierte Referenz (optional).

---

### Rang 4: OP-Pflege und OTA (erste Spezialisierung)

**Welche Spezialisierung zuerst, datenbasiert** [SA], Cluster je Fachgebiet:

| Spezialisierung | Begriffe | Impr. | Klicks | Ø-Pos. |
|---|---:|---:|---:|---:|
| **OP-Schwester / OTA / OP-Personal** | 29 | **606** | 0 | 21,06 |
| GKKP (Fachkraft, siehe Rang 6) | 17 | 364 | 0 | 4,06 |
| Intensiv / IMC / Beatmung / 1:1 | 23 | 79 | 3 | 7,97 |
| Neurologie / Reha | 10 | 23 | 0 | 7,09 |
| Psychiatrie | 9 | 15 | 1 | 8,53 |
| Onkologie | 3 | 11 | 0 | 12,82 |
| Stroke / Notfallpflege / Anästhesie | 1 | 1 | 0 | 13,0 |

OP ist mit Abstand zuerst. Für Onkologie, Stroke, Anästhesie, Notfall, Psychiatrie und Neurologie gibt es in [SA] **keinen Beleg** für eigene Seiten; sie bleiben Stellenseiten, bekommen aber interne Links (Rang 1).

**Adresse: Ausbau der bestehenden `/jobs/job-als-ota-op-schwester/`**, keine neue Seite. Gründe: Sie hat 1.076 Impr. auf Pos. 18,76 [SE], der Title lautet schon „OTA / OP-Schwester Jobs Berlin | PERSOS" (`jobSeoTitle` in `src/lib/seo.ts:42`), und eine zweite Seite mit eigenem `JobPosting` für dieselbe Tätigkeit wäre eine doppelte Stellenanzeige. Ein Wechsel auf den Pfadbaum `/pflegekraefte/op-pflege/berlin` ([SI]) lohnt erst, wenn die Pflegefachkraft-Seite (Rang 2) zeigt, dass das Muster rankt.

**Begriffe und Beleg:** op schwester 216 / 19,23 · op schwester stelle 121 / 20,10 · op schwester stellenangebote 34 / 27,85 · stellenangebote op schwester 25 / 27,76 · op-personal 22 / 15,23 · op schwester stellenangebote berlin 18 / 10,17 · op schwester jobs 17 / 23,53. Fragen für FAQ: was macht ein op schwester 24 / 26,42 · operationsschwester 19 / 41,37 · unterschied ota und op-schwester 3 · wie werde ich op schwester 3 · arbeiten als op-fachkraft in der zeitarbeit 3.

**Abschnitte:** Berufsbezeichnungen klären (OP-Schwester/-pfleger, OTA, Fachkraft für OP-Pflege, Abgrenzung ATA) · Aufgaben im OP (Instrumentieren, Springen, Aufbereitung) · Einsatzarten in Berlin (Klinik-OP, ambulante OP-Zentren, nur wenn belegt) · Dienstmodell und Bereitschaft · Vergütung mit OP-eigener Spanne · Voraussetzungen (Anerkennung OTA nach ATA-OTA-Gesetz, Fachweiterbildung) · FAQ aus den Fragebegriffen · Bewerbung.

**Schema:** bestehendes `JobPosting` mit eigenem `baseSalary`, `FAQPage`, `BreadcrumbList`.

**Interne Links:** Hinweg: `/jobs/` (Fachbereich Spezialisierungen), Pflegefachkraft-Berlin-Seite („mit OP-Erfahrung"), `fgkp-op-pflege` (heute ohne internen Link, [FO] B3), Ratgeber A02, Pflegeleasing (Qualifikationsbeleg). Wegweg: `fgkp-op-pflege`, `gkkp-anaesthesie`, Pflegefachkraft Berlin, Bewerbung.

**Warum sie ranken kann:** Die Seite steht für 29 OP-Begriffe schon auf Seite 2. Die meisten Begriffe haben kein „Berlin" (op schwester 216): Hier konkurriert PERSOS bundesweit mit Portalen ([WR] Abschnitt 4: Indeed, Stepstone, medi-karriere). Realistisch ist Seite 1 zuerst für die Berlin-Varianten (op schwester stellenangebote berlin, Pos. 10,17).

**Erwartete Wirkung (Rechenweg):** 606 Impr. → 101 bis 124 im Monat. Ziel Pos. 4 bis 10; CTR untere Grenze 1,55 % (Pos. 11 bis 15), obere 2,07 %. **1,6 bis 2,6 Klicks/Monat**, heute 0. Mehr bringt der Stellenkasten, wenn das Gehalt stimmt (in Rang 1 enthalten).

**Aufwand:** Claude 5 bis 8 h. Inhaber: Gehaltsspanne OP, welche Einsatzarten es wirklich gibt.

---

### Rang 5: Personalvermittlung für Einrichtungen

**Adresse: Ausbau `/einrichtungen/personalvermittlung`** (besteht, 26 Zeilen Astro plus `PersonalvermittlungPage.tsx`). Die Seite erscheint in [SE] nicht; die Vermittlungsbegriffe ranken also vermutlich mit einer anderen Seite oder mit der alten `/jobs/vermittlung-pflegekraft/` (22 Impr.).

**Begriffe und Beleg** (37 Begriffe mit „vermittl", 640 Impr., 0 Klicks, Pos. 35,9) [SA]: personalvermittlung pflege berlin 91 / 37,02 · personalvermittler pflege berlin 77 / 46,25 · berlin vermittlung altenpflegerin 76 / 18,01 · personalvermittlung berlin pflege 63 / 47,41 · personalvermittlung altenpflege 61 / 16,30 · personalvermittler pflege 30 / 37,27 · personalvermittlung krankenschwester 24 / 26,67 · kosten personalvermittlung pflege 20 / 41,20.
Hinweis: „berlin vermittlung altenpflegerin" kann auch eine Familie sein, die eine Betreuung sucht. Nicht geprüft.

**Abschnitte:** Was Vermittlung ist und wann sie besser passt als Leasing · Qualifikationen · Ablauf und Dauer bis zur Einstellung · Honorar (Modell und Fälligkeit, Nachbesetzungsgarantie, nur mit Inhaberangaben) · Altenpflege als eigener Absatz · FAQ „Was kostet Personalvermittlung in der Pflege?" (20 + 18 Impr. für Kosten, Rechner, Tabelle, Provision) · Anfrage.

**Schema:** `Service`, `FAQPage`, `BreadcrumbList`.

**Interne Links:** Hinweg: `/einrichtungen`, Pflegeleasing, Ratgeber A05 und A08, Footer. Wegweg: Pflegeleasing, Anfrage.

**Warum sie ranken kann:** Begriffe liegen heute auf Seite 4 bis 5; die bestehende Seite ist offenbar nicht die, die Google zeigt. Ein klarer Title „Personalvermittlung Pflege Berlin" existiert schon; es fehlt Substanz (Kosten, Ablauf) und Verlinkung.

**Erwartete Wirkung (Rechenweg):** 640 Impr. → 107 bis 131 im Monat. Ziel Pos. 11 bis 15 (von 36 ist Seite 1 in sechs Monaten nicht ehrlich ansetzbar); CTR untere Grenze 0,57 % (B2B), obere 1,55 %. **0,6 bis 2,0 Klicks/Monat**, heute 0.

**Aufwand:** Claude 4 bis 7 h. Inhaber: Honorarmodell, Garantie, typische Dauer.

---

### Rang 6: GKKP und Intensiv/IMC

- **GKKP:** 364 Impr. auf Pos. 4,06 ohne Klick (Rang 1). Das Problem ist die Darstellung, nicht das Ranking. Maßnahme: Gehalt und Titel der GKKP-Stellen in Rang 1. **Keine neue Seite.** Prognose 1,3 bis 4,8 Klicks/Monat, siehe Rang 1.
- **Intensiv / IMC / Beatmung:** 79 Impr., 3 Klicks, Pos. 7,97. 79 ÷ 6 bis 79 × 0,918 ÷ 4,47 = 13 bis 16 im Monat, bei 2,07 bis 6,36 % = **0,3 bis 1,0 Klicks/Monat**. Eigene Seite erst, wenn Rang 2 und 4 das Muster bestätigen; bis dahin Ausbau der Stelle `job-als-imc-intensiv-kraft` (153 Impr., 0 Klicks [SE]) mit Gehalt und FAQ, Aufwand 2 bis 3 h.

---

### Rang 7: Gehaltsreport

**Adresse:** `/gehalt/pflegefachkraft/berlin/` (Pfadbaum [SI] Abschnitt 2, `/gehalt/[beruf]/[stadt]/`). Die beiden Gehaltsartikel im Blog (`gehalt-gesundheits-krankenpfleger-berlin`, `gkp-gehalt-berlin-2025`) werden darin zusammengeführt ([KO] Stufe 2 nennt das schon) und leiten per 308 dorthin.

**Begriffe und Beleg:** Die Gehaltsnachfrage in [SA] ist dünn: 7 Begriffe, 129 Impr., 2 Klicks, Pos. 9,72; davon „leasing pflege berlin gehalt" 118 / 9,70. Der Artikel `/blog/gehalt-gesundheits-krankenpfleger-berlin/` hat 131 Impr., 1 Klick, Pos. 7,83 [SE]. **Die Suchdaten allein rechtfertigen die Seite nicht.** Sie lohnt sich aus zwei anderen Gründen: (1) Rang 1 braucht belegte Gehaltsspannen je Qualifikation, und diese Seite ist deren öffentliche Quelle. (2) [WR] G3 und [SI] Abschnitt 10 setzen auf eigene Gehaltsdaten als Zitat- und Linkquelle; dafür gibt es in den eigenen Daten keinen Messwert.

**Abschnitte:** Kernzahl je Qualifikation (Pflegefachkraft, GKKP, Altenpflege, FGKP-Fachgebiete, OP) als Stunden- und Monatsspanne · Zuschläge und ihre Steuerfreiheit nach § 3b EStG ([KO] D1: im Repo steht heute fälschlich § 3 Nr. 31) · Zeitarbeit gegen Tarif (TVöD-P) mit Quelle · Methodik (Stichprobe, Zeitraum, Anonymisierung) · FAQ.

**Schema:** `Dataset` (mit `temporalCoverage`, `measurementTechnique`), `Article`, `BreadcrumbList`.

**Voraussetzung (Blocker):** echte Lohndaten. [SI] spricht von 200.000 Schichten, `competitor-profiles/_summary.md` von 120.000; die Zahl selbst ist im Repo widersprüchlich. Ohne Export kein Report ([SI] Abschnitt 4, Qualitäts-Gate).

**Erwartete Wirkung (Rechenweg):** 129 Impr. → 22 bis 26 im Monat, bei 2,07 bis 6,36 % = **0,4 bis 1,7 Klicks/Monat** aus der Suche. Der Hauptnutzen ist indirekt (Stellenkasten, Zitate) und nicht bezifferbar.

**Aufwand:** Claude 8 bis 14 h. Inhaber: anonymisierter Lohndaten-Export, Freigabe jeder veröffentlichten Zahl.

---

## 7. Ratgeber-Plan, 6 Monate, 2 Artikel je Monat

Nur Themen mit Belegbegriffen aus [SA]. Summe = Impressionen aller Belegbegriffe, Pos. = gewichteter Schnitt. Belegbegriffe vollständig in `gsc-gruppen.json`, Feld `ratgeber_belege`. Pfad nach [SI]: `/ratgeber/[cluster]/[artikel]`; solange der Blog unter `/blog/` läuft, dort.

| Monat | Nr. | Arbeitstitel | Zielgruppe | Beleg [SA] (Begriffe / Impr. / Pos.) | wichtigste Belegbegriffe |
|---|---|---|---|---|---|
| Okt 2026 | A03 | Pflegeleasing aus Sicht der Pflegekraft: Gehalt, Einsatzplanung, Rechte | Fachkraft | 9 / 231 / 11,3 | leasing pflege berlin gehalt 118, leasing pflegefachkraft 50, leasing pflegefachkraft berlin 24, leasing pflegekraft 21 |
| Okt 2026 | A04 | Seriöse Leasingfirma in der Pflege erkennen: AÜG-Erlaubnis, Equal Pay, Prüfliste | Kunden | 9 / 143 / 17,6 | beste leasingfirma pflege berlin 75, arbeitnehmerüberlassung pflege berlin 27, beste zeitarbeitsfirma pflege berlin 16, Fan-out „zugelassen und seriös" 13 |
| Nov 2026 | A08 | Personal für die Altenpflege gewinnen: Leasing, Vermittlung, Personalmarketing im Vergleich | Kunden | 11 / 361 / 13,5 | personalmarketing altenpflege 88, berlin vermittlung altenpflegerin 76, personalvermittlung altenpflege 61, personaldienstleistung altenheim 59 |
| Nov 2026 | A01 | Pflege-Abkürzungen erklärt: GKP, GKKP, FGKP, PFA, APH, KPH | Fachkraft | 7 / 185 / 4,9 | gkkp 162, fgkp 14, was heißt kph 2, aph beruf 2, gkp beruf 2 |
| Dez 2026 | A02 | OP-Schwester, OTA, Fachkraft für OP-Pflege: Aufgaben, Unterschiede, Weg in die Zeitarbeit | Fachkraft | 12 / 90 / 31,0 | op schwester ausbildung berlin 29, was macht ein op schwester 24, operationsschwester 19, unterschied ota und op-schwester 3 |
| Dez 2026 | A06 | Planbare Dienste in der stationären Altenpflege: Früh- und Spätdienst, Dienstplan vier bis sechs Wochen im Voraus | Fachkraft | 6 / 397 / 5,8 | nur KI-Fan-out: „…stationäre altenpflege früh- und spätdienste" 128, „…verlässliche dienstpläne" 98 + 50, „…dienstplan vier bis sechs wochen" 56 + 7 |
| Jan 2027 | A05 | Was kostet Personalvermittlung in der Pflege? Honorar, Fälligkeit, Rechenbeispiel | Kunden | 7 / 57 / 35,7 | kosten personalvermittlung pflege 20, kostengünstiges personal 16, pflege personalvermittlung tabelle 7, rechner 5 + 4 |
| Jan 2027 | A11 | Intensivpflege und IMC in der Zeitarbeit: Einsätze, Voraussetzungen, 1:1-Versorgung | Fachkraft | 22 / 78 / 8,0 | imc zeitarbeit 17, intensivpflege zeitarbeit job 10, intensivpflege berlin stellenangebote 8 |
| Feb 2027 | A07 | Reisepflege von Berlin aus: Einsätze, Reisekosten-Erstattung, Unterkunft | Fachkraft | 2 / 163 / 6,7 | nur KI-Fan-out: „…reisepflege schnelle reisekosten-erstattung" 92 + 71 |
| Feb 2027 | A09 | Sitzwache: Voraussetzungen, Aufgaben, Verdienst | Hilfskraft | 11 / 156 / 8,2 | sitzwache 65, sitzwache voraussetzung 35, jobs im sitzen 30, sitzwache minijob 12 |
| Mär 2027 | A10 | Zeitarbeit im Rettungsdienst: Einsätze, Minijob, Verdienst | Rettungsdienst | 11 / 227 / 18,1 | zeitarbeit rettungsdienst 72, rettungssanitäter zeitarbeit 43, zeitarbeit rettungssanitäter 38 |
| Mär 2027 | A12 | Stationsassistenz und Pflegefachassistenz: Aufgaben, Voraussetzungen, Weg zur Pflegefachkraft | Hilfskraft → Fachkraft | 10 / 55 / 8,6 | stationsassistent 26, stationsassistent jobs 9, pflegefachassistent jobs 8, stationsassistentin aufgaben 4 |

**Bedingungen und Abgrenzungen:**
- A06 und A07 stützen sich nur auf KI-Fan-out-Begriffe (Beleg schwächer, Abschnitt 2.1). A06 darf den bestehenden Artikel `wunschdienstplan-pflege-zeitarbeit` nicht doppeln; er ergänzt ihn für die Altenpflege und verlinkt ihn.
- **A07 nur, wenn PERSOS Reisepflege anbietet** (Inhaberfrage). Sonst entfällt er; Ersatz ist die Zusammenführung der Gehaltsartikel (Rang 7).
- **A10 nur, wenn Rettungsdienst im Angebot bleibt** (Inhaberfrage, Abschnitt 8).
- A03 und Rang 3 teilen Wörter, aber nicht die Absicht: A03 spricht Pflegekräfte an, Rang 3 Einrichtungen. A03 verlinkt auf Rang 2 (Bewerbung), nicht auf Rang 3.
- A04, A05, A08 verlinken auf Rang 3 bzw. 5.
- Je Artikel: Claude 1,5 bis 3 h; Inhaber 15 bis 30 Min. Durchsicht, bei A04 und A05 zusätzlich Rechtsangaben bzw. Honorar.

---

## 8. Aufgabe 5: Was mit den Hilfskraft-Seiten passiert

**Empfehlung: behalten, indexierbar lassen, Stellendaten pflegen, nicht ausbauen.** Die Fachkraft-Ausrichtung passiert durch neue Seiten, Navigation und Verlinkung, nicht durch Abbau.

**Begründung:**
1. **Sie sind die stärkste Bewerberquelle.** Hilfskraft-Seiten: 262 von 1.128 Klicks in [SE] (23,2 %); die Sitzwache-Stelle allein 228 Klicks, mehr als alle Fachkraft- und Spezialisierungsseiten zusammen (53). Hilfskraft-Begriffe haben die beste Nicht-Marken-CTR (8,84 %, [SA]). Laut Auftrag kommen darüber heute viele Bewerbungen.
2. **Behalten schadet den Fachkraft-Seiten nicht.** Die These „dünne oder doppelte Seiten ziehen die Domain herunter" ist gemessen und verworfen ([FO] W1: Median-Ähnlichkeit 26,9 %). Hilfskraft- und Fachkraft-Begriffe überschneiden sich kaum (Abschnitt 2), also keine Kannibalisierung.
3. **Abbau kostet sicher, bringt unsicher.** 262 Klicks aufgeben für einen unbelegten Effekt ist kein guter Tausch.

**Was sich ändert:**
- Navigation, `/jobs/` und `/pflegekraefte` zeigen Fachkräfte zuerst; Hilfskräfte stehen weiter unten, aber verlinkt (Sozialassistenz ist heute sogar ganz ohne internen Link, [FO] B3).
- Auf jeder Hilfskraft-Seite ein Block „Weg zur Pflegefachkraft" (Pflegefachassistenz, Anerkennung, Ausbildung), wenn PERSOS diesen Weg begleitet. Das verbindet beide Gruppen, ohne die Seite umzudeuten.
- Stellendaten nach derselben Regel wie Rang 1 (monatlich bestätigen, ehrliches Gehalt).
- Kein neuer Hilfskraft-Inhalt außer A09 (Sitzwache) und A12 im Ratgeber.

**Die eine Bedingung, die das Ergebnis dreht (Inhaberentscheidung):** Vermittelt PERSOS **keine** Hilfskräfte mehr, dann dürfen diese Seiten keine `JobPosting`-Daten mehr tragen. Google verlangt, dass nur tatsächlich offene Stellen ausgezeichnet sind ([FO] B5, Zitat der Google-Doku). Dann: `JobPosting` entfernen, Seite als Berufsinfo mit Hinweis auf den Fachkraft-Weg weiterführen, **nicht** löschen und nicht auf 404 laufen lassen (das war der Schaden aus [FO] B2). Dieselbe Frage gilt für Rettungsdienst (153 Klicks) und Sozialassistenz (85 Klicks) in [SE].

---

## 9. Offene Inhaber-Entscheidungen und Zuarbeit (blockierend markiert)

| Nr. | Frage | blockiert | Empfehlung |
|---|---|---|---|
| E1 | **Keyword-Planer-Volumina** aus dem Google-Ads-Konto für die Begriffslisten in Rang 2, 3, 4, 5 | die Größe aller Prognosen | Export der Planer-Werte für rund 60 Begriffe; ich liefere die Liste |
| E2 | **www-Property exportieren** (Leistung, 3 Monate) | Stand heute, Rang 1 | wie [FO] Frage 1 |
| E3 | Gehaltsspannen je Qualifikationsgruppe | **Rang 1, 4, 7** | Stundenspanne je Gruppe, belegbar |
| E4 | Regel für Stellenbestätigung (`datePosted`/`validThrough`) | Rang 1 | monatliche Bestätigung, +60 Tage |
| E5 | AÜG-Erlaubnis, Reaktionszeit, Poolgröße | **Rang 3** | Bescheid-Daten liefern |
| E6 | Honorarmodell Personalvermittlung | Rang 5, A05 | Modell nennen oder Abschnitt ohne Zahl |
| E7 | Pflegeleasing an bestehender Adresse ausbauen oder `/einrichtungen/pflegeleasing/` mit 308 | Rang 3 | Ausbau an Ort und Stelle |
| E8 | Hilfskräfte, Rettungsdienst, Sozialassistenz: bleiben sie im Angebot? | Abschnitt 8, A09, A10, A12 | bleiben, solange vermittelt wird |
| E9 | Bietet PERSOS Reisepflege an? | A07 | nur bei Ja |
| E10 | Lohndaten-Export für den Gehaltsreport | **Rang 7** | anonymisiert, ein Jahr |
| E11 | Deploy-Freigabe Pflegefachkraft-Seite ([FO] 4B „nicht deployen") | **Rang 2** | freigeben nach Sichtprüfung |

---

## 10. Reproduzierbarkeit

- Gruppensummen, Untergruppen, Regeln, CTR-Kurven, Top-10, Seitengruppen, Seitenplan-Cluster und Ratgeber-Belege: `docs/bericht/research/gsc-gruppen.json`.
- Die Regeln dort sind die vollständigen regulären Ausdrücke in Anwendungsreihenfolge; zusammen mit Abschnitt 2.1 reichen sie, um jede Zahl nachzurechnen. Das Auswertungsskript lag im Sitzungs-Scratchpad und ist nicht im Repo.
- CSV mit einem echten Parser lesen (elf Begriffe mit Zeilenumbruch in Anführungszeichen).

---

## Zusammenfassung

1. [SA] hat 1.000 Begriffe, 15.822 Impr., 515 Klicks; die Gruppensummen stimmen exakt mit der Datei überein.
2. Fachkraft 1.158 Impr. / 7 Klicks, Spezialisierung 746 / 4, Hilfskraft 724 / 64, Kunden/B2B 3.258 / 12 (Pos. 25), Marke 3.294 / 295, Sonstiges 6.642 / 133 (davon Rettungsdienst 2.110 / 63).
3. Die Fachkraft-Zielgruppe ist in der Suche heute fast unsichtbar; [SA] misst Sichtbarkeit, nicht Nachfrage. Echte Volumina fehlen (Keyword-Planer, E1).
4. Die Bewerberklicks tragen Hilfskraft (262 in [SE], Sitzwache 228), Rettungsdienst (153) und Sozialassistenz (85); Fachkraft und Spezialisierung zusammen 53.
5. Eigene CTR-Kurve ohne Marke: Pos. 1 bis 3 6,36 %, 4 bis 10 2,07 %, 11 bis 15 1,55 %, 16 bis 30 0,34 %; B2B auf 4 bis 10 nur 0,57 %.
6. Rang 1: `/jobs/` plus Stellendaten; der Stellenkasten brachte 310 Klicks, Rückgewinnung bis 52 bis 76 Klicks/Monat möglich, Ursache unbewiesen.
7. Rang 2: Pflegefachkraft Berlin fertigstellen und freigeben (1,3 bis 4,9 Klicks/Monat laut Untergrenze).
8. Rang 3: Pflegeleasing als Ausbau von `/einrichtungen/arbeitnehmerueberlassung`; 1.546 Impr. auf Pos. 19,5, Sucher sagen „Leasing".
9. Rang 4: OP/OTA ist die einzige Spezialisierung mit Beleg (606 Impr.); Ausbau der bestehenden Stellenseite.
10. Rang 5 Personalvermittlung (640 Impr., Pos. 36), Rang 6 GKKP über Stellendaten (364 Impr. auf Pos. 4 ohne Klick), Rang 7 Gehaltsreport nur mit Lohndaten.
11. Ratgeber: 12 Themen, alle mit Belegbegriffen; zwei davon nur über KI-Fan-out belegt, zwei an Inhaberentscheidungen gebunden.
12. Hilfskraft-Seiten behalten und pflegen, nicht ausbauen; nur wenn PERSOS keine Hilfskräfte mehr vermittelt, `JobPosting` entfernen und die Seite als Info weiterführen.
13. Blockierend: Gehaltsspannen (E3), AÜG-Daten (E5), Lohndaten (E10), Deploy-Freigabe (E11).
