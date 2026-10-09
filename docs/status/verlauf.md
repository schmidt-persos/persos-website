### 09.10.2026 nachts — Lohn-Bühne warm, zwei Varianten zur Wahl (nichts gepusht)
- Owner: „muss wärmer sein … wirkt, als wenn das kein Teil der Seite ist … Motion Graphic … Banger“. Konzept als Art-Direction mit der Motion Engine (Stilfamilien, Lexikon, Regiebuch), Bild für Bild: `docs/KONZEPT-2026-10-09-lohnbuehne-motion.md`.
- Zwei Varianten auf eigenem Zweig `feat/pfk-lohnbuehne-motion`: A „Goldene Stunde“ (Licht erzählt, Logo geht im Bernstein-Abend auf) und B „Lohn-Film“ (ein Punkt trägt die Geschichte, bleibt hell). Vorschau nur lokal unter `/vorschau/lohnbuehne-licht` und `-film`.
- Neuer Prüfer `pruefen-lohnbuehne-waerme.cjs` (12 Prüfungen, 15 Einstellungen, Chrome/WebKit/Firefox): auf dem alten Stand rot bei Naht, Kasten und Wärme, auf beiden Varianten grün; drei unabhängige Kritiker-Runden eingearbeitet.
- **Was das bedeutet:** Der Owner wählt A oder B, Ben sieht Vorher/Nachher, dann geht alles zusammen auf „hochladen“ live. Live ist unverändert.

### 09.10.2026 — Seite Pflegefachkraft fertig für den Livegang
- Seite Pflegefachkraft Berlin in einen frischen Zweig übernommen (ohne Danke-Seite und Vertrauens-Sektionen), Owner-Lohn „Bis zu ca. 33,05 €* pro Stunde“, Copy-Deck v2, § 4 PflBG, zwei Links hin, alle Knöpfe blau, Hero hell.
- Ben hat am 09.10. entschieden (5× Ja, 2× Nein); Aufklapper mit 27,75 € und neue Vorteile-Überschrift entfallen.
- Neuer Flaggschiff-Prüfer in `scripts/gate-seo.mjs` (18 Punkte), Gegenproben rot/grün. `vorflug` 11/11.
- **Bedeutung:** Ein Push bringt Bens Paket und die Seite live; vorher ändert sich live nichts.

### 07.10.2026 — Ben gibt alle fünf Punkte frei
- Punkte 1–5 Ja: Knopf, OP-Schwester im Menü, Vergütung OTA, sichtbare FAQ, klare Google-Texte bleiben unverändert. Kein Code geändert.
- Frage 27,75 € für Altenpflege/GKKP: später. Frage Vergütung auf mehr Stellen: Ja — Lohn-Anfrage je Berufsgruppe an Ben gebaut.
- **Was das bedeutet:** Beide Zweige sind fertig und abgesegnet; live geht es mit dem Push-Wort.

### 02.10.2026 abends — Ohne Gehaltstabelle weiter, Vorschläge für Ben gebaut (nichts gepusht)
- **Welle 1** (unsichtbar): Einheitsgehalt raus; `baseSalary` nur noch bei {{seo-lokal.gehaltStellen}} Stellen mit tatsächlichem Owner-Lohn. Prüfregel zuerst rot (33 von 33 gleich), Gegenprobe min > max rot.
- **Zweig `stufe-1-2`** (sichtbar, Freigabe offen): toter Knopf, OTA im Menü, Vergütungs-Block OTA nach Owner-Text, sichtbare FAQ, klare Google-Texte für 34 Seiten; {{seo-lokal.titelAbgeschnitten}} Titel noch abgeschnitten (vorher 5, Prüfregel neu).
- `vorflug` 11/11 grün. Zwei Mängel in den Handy-Aufnahmen selbst gefunden und behoben (Euro-Zeichen allein in der Zeile, Naht im FAQ).
- **Was das bedeutet:** Alles ist fertig gebaut; live geht es erst mit Bens Häkchen und dem Push-Wort.

### 02.10.2026 — Push zurückgestellt
- Owner: Welle 1 noch nicht auf `main`; die genauen Gehälter kommen zuerst. Branch bleibt lokal, ohne Upstream.

### 01.10.2026 — Welle 1 „unsichtbar“ gebaut (nicht gepusht)
- **Befund:** Im ausgelieferten HTML verlinkte die Startseite {{seo-lokal-vorher.startseiteStellen}} Stellen; {{seo-lokal-vorher.stellenOhneLinks}} Stellen hatten keinen einzigen internen Link. Ursache: Menü und Reiter entstehen erst durch Hover/Klick, Google interagiert nicht mit Seiten.
- **Gebaut:** Pflege-Menü und Reiter stehen jetzt vollständig im HTML (zugeklappt wie bisher); Brotkrumen in Canonical-Schreibweise; Feld `offen` für Stellen; SEO-Prüfer um Stellen-, JobPosting-, FAQ- und Brotkrumen-Regeln erweitert (zuerst rot auf dem alten Stand, lokal und live identisch; Gegenprobe mit eingebauten Defekten rot).
- **Ergebnis lokal:** Startseite {{seo-lokal.startseiteStellen}} Stellenlinks, Median {{seo-lokal.eingehendMedian}} eingehende Links je Stelle, {{seo-lokal.stellenOhneLinks}} Stellen ohne Link (die zwei Büro-Stellen, nur sichtbar lösbar).
- **Korrigiert gegenüber dem Konzeptentwurf:** kein `validThrough` (Google: bei unbefristet ausgeschriebenen Stellen weglassen); FAQ-Schema bleibt bis zur Owner-Entscheidung.
- **Was das bedeutet:** Der Mechanismus ist behoben, sobald es live ist. Ob daraus Klicks werden, zeigt erst die Search Console nach 2–6 Wochen.

