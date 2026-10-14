# Prüfungen der Seite /pflegekraefte/pflegefachkraft/berlin

Wegwerf-nahe Prüfskripte aus Runde 2 (26.09.2026). Sie laden Playwright aus
`~/.claude/skills/playwright-skill/node_modules` (kein Repo-Paket) und messen gegen
den Vorschau-Server: `npx astro build && npx astro preview --port 4461`.

| Skript | Prüft | Exit |
|---|---|---|
| `pruefen-mobil-und-links.cjs` | WebKit + Chrome, 360×640 bis 430×740: CTA im ersten Bildschirm, Foto über H1, nichts steht seitlich über; kein Link verlässt die Seite; Anker haben Ziele | 0 grün, 2 rot |
| `pruefen-querwischen.cjs <url>` | seitlich scrollbare Behälter (der gemeldete Defekt). Gegenprobe: Startseite wird rot | 0 / 2 |
| `messen-hero-stil.cjs` | getComputedStyle H1/Lead/CTA gegen /pflegekraefte | Tabelle |
| `aufnehmen-prozess-animation.cjs` | Einzelbilder „So einfach geht's" Desktop und Handy | Bilder |
| `aufnehmen-sektionen.cjs` | Sektions-Screenshots 1440 und 390 nach docs/screenshots | Bilder |
| `aufnehmen-einsatzorte.cjs [ziel]` | Einsatzorte-Leiste (Runde 3) vor/waehrend/nach der Einmal-Animation, Handy WebKit + Desktop Chrome | Bilder |
| `aufnehmen-verguetung-takte.cjs [ziel]` | Verguetungs-Buehne (Runden 3–5): jeder Takt und Punkt, Zahl 0/60, vordere Karte, Liste in Takt 4 unsichtbar, Takt 6 Buehne Deckkraft 0, Finale-Knopf und Logo mittig, Gegenprobe kein Foto/Zitat; dazu ohne JS und reduzierte Bewegung | 0 gruen, 2 rot |
| `pruefen-lohnbuehne-waerme.cjs` | Lohn-Bühne „warm und Teil der Seite“ (09.10.2026, Konzept `docs/KONZEPT-2026-10-09-lohnbuehne-motion.md`): 15 Einstellungen E01–E15 in Chromium, WebKit, Firefox × 1440/390/375. P1 Naht oben/unten · P2 kein Kasten · P3 Wärme · P4 Kontrast gegen Pixel-Hintergrund · P5 kommt zur Ruhe · P6 ≤ 3 bewegte Bühnen-Gruppen · P7 keine Federkurve · P8 Titel ≤ 7 Wörter · P9 Höhepunkt · P10 keine Textkollision · P11 Wortlaut ⊆ `VERGUETUNG` · P12 reduzierte Bewegung. `--bilder <ordner>` speichert jede Einstellung, `--defekt` spielt den gemeldeten Defekt ein (Gegenprobe). Gegenprobe 1: Stand `acda406` → P1/P2/P3 ROT. Sucht selbst eine Playwright-Fassung, mit der der Browser startet (`PW_PFAD`). | 0 grün, 1 rot, 2 konnte nicht laufen |
| `filmstreifen-lohnbuehne.cjs <ordner> <ziel.jpg> "<Titel>"` | setzt die Bilder aus `--bilder` zu EINEM Filmstreifen zusammen (Computer + Handy je Einstellung, beschriftet) | Bild |
