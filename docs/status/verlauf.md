### 02.10.2026 — Push zurückgestellt
- Owner: Welle 1 noch nicht auf `main`; die genauen Gehälter kommen zuerst. Branch bleibt lokal, ohne Upstream.

### 01.10.2026 — Welle 1 „unsichtbar“ gebaut (nicht gepusht)
- **Befund:** Im ausgelieferten HTML verlinkte die Startseite {{seo-lokal-vorher.startseiteStellen}} Stellen; {{seo-lokal-vorher.stellenOhneLinks}} Stellen hatten keinen einzigen internen Link. Ursache: Menü und Reiter entstehen erst durch Hover/Klick, Google interagiert nicht mit Seiten.
- **Gebaut:** Pflege-Menü und Reiter stehen jetzt vollständig im HTML (zugeklappt wie bisher); Brotkrumen in Canonical-Schreibweise; Feld `offen` für Stellen; SEO-Prüfer um Stellen-, JobPosting-, FAQ- und Brotkrumen-Regeln erweitert (zuerst rot auf dem alten Stand, lokal und live identisch; Gegenprobe mit eingebauten Defekten rot).
- **Ergebnis lokal:** Startseite {{seo-lokal.startseiteStellen}} Stellenlinks, Median {{seo-lokal.eingehendMedian}} eingehende Links je Stelle, {{seo-lokal.stellenOhneLinks}} Stellen ohne Link (die zwei Büro-Stellen, nur sichtbar lösbar).
- **Korrigiert gegenüber dem Konzeptentwurf:** kein `validThrough` (Google: bei unbefristet ausgeschriebenen Stellen weglassen); FAQ-Schema bleibt bis zur Owner-Entscheidung.
- **Was das bedeutet:** Der Mechanismus ist behoben, sobald es live ist. Ob daraus Klicks werden, zeigt erst die Search Console nach 2–6 Wochen.
