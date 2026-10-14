# PERSOS — Fallen-Katalog

Format: **Falle** · Beleg · Erkennen · Abhilfe. Neue Fallen bekommen die nächste Nummer. Ist eine Falle überholt, wird sie korrigiert, nicht gelöscht.

---

**P01 · Menü/Reiter erst bei Interaktion → für Google gibt es die Links nicht**
Beleg 01.10.2026: Startseite 0 Stellenlinks im HTML, 13/33 Stellen ohne jeden Link. Das Mega-Menü stand hinter `openDropdown === "pflege" &&`
(`Header.tsx`), die Reiter rendern nur `JOBS_BY_KAT[activeKat]` (`BerufsgruppenTabs.tsx`).
Erkennen: `curl -s <url> | grep -o 'href="/jobs/[^"]*"' | sort -u | wc -l`. Der Wert ist viel kleiner als das, was ein Mensch sieht.
Abhilfe: Alles rendern, das Inaktive per `hidden`. Bei Reitern den `key` beim Aktivwerden wechseln, damit die Einblendung wie bisher neu startet.
Der Prüfer ist `gate-seo` (Abschnitt 4).

**P02 · Ganze Seiten lassen sich nicht reproduzierbar fotografieren**
Beleg 01.10.2026: Zwei Aufnahmen desselben Builds wichen bei 17/29 Bildern ab, mit eingefrorener Uhr noch bei 11/29.
Ursachen: Einblend-Abschnitte (mal sichtbar, mal nicht), Hero mit Bildwechsel, Zähler.
Erkennen: Erst Vorher gegen Vorher vergleichen. Weicht das schon ab, misst man Rauschen.
Abhilfe: Layout-Fingerabdruck (sichtbare Elemente: Lage, Größe, Text, Transformationen aus) plus Pixelvergleich nur der geänderten Bauteile.
Werkzeug: `docs/werkzeuge/unsichtbar-beweis/` (Repo, Branch `feat/sichtbarkeit-welle-1`).

**P03 · Ein eigener Plan widerspricht der Google-Doku — erst den Wortlaut holen**
Beleg 01.10.2026: Mein Konzept sah `validThrough` = Bestätigung + 60 Tage vor. Der alte Code-Kommentar sagte, das sei falsch, und hatte recht.
Google: *„If a job posting never expires … do not include this property.“*
Erkennen: Ein Code-Kommentar begründet das Gegenteil des Plans.
Abhilfe: Vor dem Bau die Primärquelle wörtlich abrufen (WebFetch Search Central). Dann den Plan korrigieren, nicht den Kommentar.

**P04 · Owner-Entscheidung versteckt im Schema**
Beleg 01.10.2026: Das unsichtbare FAQ-Schema der Stellen (`[slug].astro`) trägt den Arbeitsvertrags-Satz, den der Owner am 19.09. stehen ließ.
Beim Entfernen wäre die Entscheidung gebrochen worden.
Erkennen: `grep -n 'unbefristet' src/pages/jobs/[slug].astro`.
Abhilfe: Nicht entfernen ohne Owner-Wort. Der Prüfer führt den Punkt als „BEKANNT“-Hinweis, nicht als Befund.

**P05 · Platzhalter-Erklärung im Kommentar bricht den Statusseiten-Bau**
Beleg 02.10.2026: Ein Kommentar `{{datei.feld}}` in `lage.md` wurde als fehlender Messwert gewertet, der Bau brach ab (Exit 2).
Abhilfe: In Kommentaren keine doppelten geschweiften Klammern verwenden.

**P06 · `timeout` gibt es auf macOS nicht, und `| tail` verdeckt das**
Beleg 01.10.2026: `timeout 900 node …` brach sofort ab, `… | tail -3` lieferte trotzdem Exit 0. Zwei Aufnahmeläufe liefen „grün“ ins Leere.
Abhilfe: Keinen `timeout` verwenden, das Zeitlimit setzt der Hintergrundlauf. Den Exit-Code ausdrücklich schreiben (`; echo EXIT $?`), nie hinter eine Pipe.

**P07 · Variablen mit mehreren Pfaden werden in zsh nicht aufgeteilt**
Beleg 02.10.2026: `P="a b"; git add $P` → `pathspec 'a b' did not match`.
Abhilfe: Pfade direkt ausschreiben oder ein Array verwenden.

**P08 · Die Search-Console-Daten stammen aus der falschen Property**
Beleg 20.–27.09.2026: Alle Exporte waren von `https://persos-personal.de` ohne www. Der August-„Einbruch“ war teils Googles Umzug auf www.
Erkennen: Die URLs im Export haben kein `www`.
Abhilfe: Exporte der www- oder Domain-Property anfordern. Nie „95 % Einbruch“ behaupten.

**P09 · Eine Bildschirmaufnahme zeigt die Farben falsch**
Beleg 02.10.2026 (Pflegewissen2go): Derselbe Paywall-Knopf maß im PNG-Screenshot `#B85C78`, im iPhone-Video `#A7456C`. Beim Gold war es `#C9973B` gegen `#B18A3F`.
Erkennen: Dasselbe Element in PNG und Video messen. Weichen die Werte ab, verschiebt das Video.
Abhilfe: Hex-Werte nur aus PNG-Screenshots übernehmen. Videofarben gelten nur als „≈“ und relativ zueinander.

**P10 · Owner-Aufnahmen enthalten private Daten**
Beleg 02.10.2026: Die App-Aufnahme zeigte die Konto-E-Mail des Owners (Einstellungen, 258–261 s) und Browser-Tabs mit privaten Suchen.
Abhilfe: Vor dem Commit jedes Einzelbild auf E-Mail, Namen und Tabs prüfen und schwärzen. Rohframes in `.gitignore`.
Beim Weitergeben des Originalvideos darauf hinweisen.

**P11 · Ein alter Arbeitszweig trägt fremde, nie freigegebene Commits**
Beleg 08.10.2026: `feat/pflegefachkraft-berlin` stand auf einem alten `main` und enthielt Danke-Seite (`/bewerbung_gesendet`!), Quiz-Konzept und Vertrauens-Sektionen. Ein Merge hätte sie live geschaltet.
Erkennen: `git log --oneline origin/main..<zweig>` lesen, jeden Commit einem Thema zuordnen.
Abhilfe: Frischer Zweig ab `origin/main`, nur die eigenen Commits per `cherry-pick -x`. Konflikte (`BaseLayout.astro`, `bildherkunft.ts`) so lösen, dass Fremdes draußen bleibt.

**P12 · Ein Wächter, der einen Wortlaut sucht, wird von einer Umformulierung umgangen**
Beleg 09.10.2026: Der § 4-Wächter in `pruefen-mobil-und-links.cjs` suchte den alten Satz wörtlich. Die neue Fassung mit „§ 4 Pflegeberufegesetz“ lief grün durch, obwohl der Owner den Inhalt gestrichen hatte.
Abhilfe: Muster statt Wortlaut (`/§\s*4\s*(PflBG|Pflegeberufegesetz)/`). Gegenprobe mit einer anderen Formulierung.

**P13 · Eine Owner-Entscheidung steht nur im Code-Kommentar**
Beleg 09.10.2026: `PfkAufgaben.astro` sagte „Satz zu § 4 PflBG … am 26.09. auf Owner-Wunsch entfallen“. Das freigegebene Konzept hätte ihn still zurückgeholt.
Erkennen: `grep -n 'Owner\|Ben\|entfallen' <datei>` vor jedem Umtexten.
Abhilfe: Gestrichenes nur als eigene Frage zurückbringen (Schalter wie `PARAGRAF4`), bis dahin gilt die alte Entscheidung.

**P14 · Eine Zusage im Seitentext verbietet eine Gestaltungsidee**
Beleg 09.10.2026: Copy-Deck wollte die Bewertungen umsortieren (1-Stern- und Einrichtungs-Bewertungen nach hinten). Der Fuß der Bewertungen verspricht „Wir zeigen jede Bewertung … können sie weder auswählen noch verändern“ (§ 5b Abs. 3 UWG).
Abhilfe: Vor jeder Änderung an Bewertungen, Preisen, Löhnen den Rechts- und Zusagetext der Seite lesen. Bewertungen nie sortieren oder filtern.

**P15 · Ein Satz behauptet eine Arbeitsweise, die es nicht gibt**
Beleg 09.10.2026 (Ben): „Deine Dienste planst du selbst ist nicht korrekt, das sind genau solche Annahmen …“. Derselbe Fehler stand auch in „Du bestimmst deine Dienste“.
Abhilfe: Persos-Formel „Du sagst uns, wann du arbeiten möchtest, wir planen danach.“ Der Flaggschiff-Prüfer sperrt die Annahme-Sätze.

**P16 · Neuer Worktree ohne `.env` → HubSpot-Prüfer „konnte nicht laufen“**
Beleg 09.10.2026: `vorflug` 10/11, Exit 1, `kein HUBSPOT_TOKEN`.
Abhilfe: `cp ~/dev/persos/.env <worktree>/.env && chmod 600 <worktree>/.env`. Inhalt nie ausgeben.

**P17 · Seitenprüfer messen gegen einen fest eingetragenen Port**
Beleg 09.10.2026: `pruefen-mobil-und-links.cjs` und `aufnehmen-verguetung-takte.cjs` riefen fest `localhost:4461` auf. Dort kann ein fremder, alter Server laufen.
Abhilfe: Eigene Vorschau starten, den Port aus der Startzeile lesen, `PFK_URL=http://localhost:<port>/pflegekraefte/pflegefachkraft/berlin` setzen, danach Vorschau beenden.

**P18 · Feste Leisten verdecken Ausschnitt-Aufnahmen**
Beleg 09.10.2026: Seitenkopf und schwebende Knöpfe lagen über den Reiter- und Stellen-Ausschnitten.
Abhilfe: Vor `locator.screenshot()` alle `position: fixed|sticky` unsichtbar schalten (`festeAus` in `docs/werkzeuge/vorher-nachher/flaggschiff-aufnahmen.mjs`). Den Handy-Hero als ganzen ersten Bildschirm aufnehmen.

**P19 · Ein Teil-Commit vergisst eine abhängige Datei**
Beleg 09.10.2026: Commit „Bens Antworten“ löschte `PfkVerguetungDetails.astro`, `berlin.astro` importierte sie im selben Commit noch. Der Build wäre auf diesem Stand gebrochen.
Erkennen: Nach dem Commit `git show HEAD:<seite> | grep <gelöschte Komponente>`.
Abhilfe: Beim Löschen alle Importe im selben Commit mitnehmen (Teil-Inhalt per `git hash-object -w` + `git update-index --cacheinfo`).

**P20 · Ein gesperrter Wert rutscht über ein gemeinsames Textfeld ins Schema**
Beleg 08.10.2026: `HERO.lead` („bis zu 60 % über Tariflohn“) wurde per `ohneStern()` zur JobPosting-Beschreibung, die FAQ-Antwort 1 ins FAQ-Schema, ohne Sternchen und Fußnote.
Abhilfe: Antworten mit Zahlen bekommen eine eigene `schemaAntwort`. Der Flaggschiff-Prüfer sperrt `%`, `33,05`, `36,66`, `27,75`, `Tariflohn` im JSON-LD.

**P21 · `scroll-behavior: smooth` lässt Messskripte vor der Ankunft messen**
Beleg 09.10.2026: `global.css:121`. Der Lohn-Bühnen-Prüfer meldete „Naht unten ok“ auf einem Navy-Band, weil `scrollTo(0, y)` noch unterwegs war (Abschnittskante bei 1496 px statt 450 px).
Erkennen: Nach dem Sprung `getBoundingClientRect()` des Ziels lesen; liegt es nicht da, wo es hin sollte, rollt die Seite noch.
Abhilfe: In jedem Messskript `scrollTo({ top: y, behavior: 'instant' })`.

**P22 · Kontrast aus Pixeln: drei falsche Wege, ein richtiger**
Beleg 09.10.2026 (`pruefen-lohnbuehne-waerme.cjs`, P4): Häufigste Farbe INNERHALB der Zeile → weiße Glyphen gewinnen auf einem Verlauf (1,06 statt ≈ 15). Ring AUSSERHALB → falsch bei Schrift auf eigenem Grund (weiß auf blauem Chip 1,08) und bei Blöcken, die breiter sind als ihr Text (Ring lag neben dem Kreis auf Creme: 2,8 statt 4,6).
Abhilfe: Rechteck der Schrift über `Range.getBoundingClientRect()`; hat ein Vorfahr einen deckenden Grund (< 140 px hoch), innen 3 px vom Rand messen, sonst Median eines Rings außen. Text unter der festen Kopfleiste (y < 72) nicht messen.

**P23 · Riesiger `box-shadow` als Leuchten zeichnet eine rechteckige Kante**
Beleg 09.10.2026: Sonne mit `box-shadow: 0 0 140px 70px …` → in Chromium sichtbar hellere Rechteckkante um das Leuchten.
Abhilfe: Lichthof als eigene runde Ebene (`::before` mit `radial-gradient(closest-side, …)`), nie als großer Schatten.

**P24 · Playwright-Fassung und installierte Browser passen nicht zusammen**
Beleg 09.10.2026: `~/.claude/skills/playwright-skill` (1.59.1) erwartet Chromium-Headless 1217 und Firefox 1511, installiert sind neuere. WebKit lief, Chromium und Firefox „Executable doesn't exist“.
Abhilfe: `pruefen-lohnbuehne-waerme.cjs` nimmt die erste Fassung, mit der der Browser startet (`PW_PFAD`, dann playwright-skill, dann `~/dev/pflegelohn-check/node_modules/playwright-core` 1.61.1). Ein Prüfer, der keinen Browser bekommt, endet mit Exit 2, nie mit 0.

**P25 · Der Takt-Prüfer schreibt ohne Zielangabe in einen fremden Worktree**
Beleg: `aufnehmen-verguetung-takte.cjs` hat als Standardziel `~/dev/persos-pflegefachkraft/docs/screenshots`.
Abhilfe: Immer einen Zielordner mitgeben (`… aufnehmen-verguetung-takte.cjs <scratchpad-ordner>`).

**P26 · Textersetzung über ein Skript mit Sitzungspfad verändert den Pfad**
Beleg 09.10.2026: `sed -e 's/-4/-5/g'` machte aus dem Sitzungsordner `…-4fb2…` den Ordner `…-5fb2…`; der Prüflauf schrieb ins Leere und legte einen falschen Ordnerbaum an.
Abhilfe: Wiederholte Läufe als Skript mit Variable (`bash lauf-runde.sh <runde>`), nie Suchen-Ersetzen über Pfade. In zsh wird `$VAR` mit mehreren Pfaden nicht in Wörter geteilt: Pfade für `git add`/`commit` ausschreiben.
