# PERSOS — Prüfstand

| Befehl | prüft | Hinweis |
|---|---|---|
| `npm run vorflug` | 11 Prüfer: Typen · Build · SEO · Formular-Inventur · Bildherkunft · alle Formularwege · HubSpot-Felder · Deckung · erster Moment Ads-LPs · Danke-Seite · Funnel-Landkarte | **einmal** auf dem Auslieferungsstand; braucht `.env` mit `HUBSPOT_TOKEN` (im Worktree verlinken: `ln -s ~/dev/persos/.env .env`) |
| `node scripts/gate-seo.mjs` | lokal aus `dist/`: alte Adressen, Sitemap ohne noindex, **Stellenlinks im HTML** (Startseite ≥ 30, jede Stelle ≥ 3), kein abgelaufenes JobPosting, FAQ-Schema nur sichtbar, Brotkrumen mit Schrägstrich | schreibt `research/healthcheck/data/seo-lokal.json`; `--dist <ordner> --label <name>` misst einen anderen Build |
| `node scripts/gate-seo.mjs --live` | dasselbe gegen www.persos-personal.de + Apex 308 | ca. 2 Min., gedrosselt; **45 s Abstand** zu anderen Live-Läufen (sonst Bot-Schutz 403) |
| `node docs/status/zeilen.mjs` | Zeilen eigener Code / gesamt inkl. Bibliotheken / Doku | gegenmessen mit `git ls-files … \| xargs cat \| wc -l` |
| `node docs/status/build.mjs` | baut `docs/STATUS.html` aus `docs/status/lage.md` + JSON | Exit 2, wenn ein Platzhalter keinen Messwert hat |
| `docs/werkzeuge/unsichtbar-beweis/` | Layout-Fingerabdruck + Bauteil-Pixel, vorher/nachher | zuerst Vorher gegen Vorher (Rauschtest); playwright-core 1.61.1 im Scratchpad, nicht im Repo |
| `node scripts/verify-quiz-flows.mjs --echt` | sendet WIRKLICH an HubSpot | nur bewusst, Testkontakte heißen ZZTEST |

**Gegenprobe für `gate-seo` (belegt 01.10.):** In `dist/jobs/<stelle>/index.html` `"validThrough":"<vergangenes Datum>"` einsetzen und eine Brotkrume
ohne Schrägstrich schreiben. Der Prüfer muss genau diese beiden Befunde melden. Danach die Datei zurücksetzen.

## Video in Screens zerlegen (Vorlage: `docs/pflegewissen-app/tools/`, Branch `docs/pflegewissen-app-analyse`)
| Schritt | Werkzeug | Hinweis |
|---|---|---|
| Frames | `bash tools/frames_extrahieren.sh <video>` | 1 fps + Szenenwechsel, 440 px; ca. 3–5 Min. für 412 s 4K-Video → **im Hintergrund** starten |
| Dubletten | `tools/eindeutige_frames.py` | Graustufen-Differenz ohne Statusleiste > 2,0 → 412 → 273 Frames, 35 Kontaktbögen à 8 statt 412 Einzelbilder lesen |
| Screens | `screens.tsv` (ID · Sekunde · Slug) | Frame bei `Sekunde + 0,4`, 880 px. **Danach Übersichtsbogen ansehen**: 2 von 56 Bildern trafen einen Übergang oder einen Ladekreis |
| Index | `python3 tools/screen_index.py` | Exit 1, wenn ein Bild fehlt. Gegenprobe 02.10.: ein Bild weggenommen → rot, zurückgelegt → grün |

## Flaggschiff-Prüfer (Seite Pflegefachkraft Berlin, seit 08./09.10.2026)
- `node scripts/gate-seo.mjs` Abschnitt 6: 18 Punkte aus dem Prüfkatalog (indexierbar, Sitemap, eine URL-Schreibweise, eine H1, Wer-ist-Persos-Satz, „Ohne Lebenslauf“ ≤ 3, Zeitarbeit benannt, Floskel-Liste, Owner-Pitch 33,05 €, kein Aufklapper/27,75 €, § 4 genannt, ein Knopf-Text, kein JobPosting/BreadcrumbList, keine Lohnwerte im Schema, Hero-Preload mit `imagesrcset`, eingehende Links ≥ 2). `--live` holt die Seite von www.
- Ausnahmen stehen mit Beleg im Code: Kopf-Knopf „Jetzt bewerben“ (64-px-Kopf), alte Vorteile-Überschrift (Ben 09.10.).
- Seitenprüfer: `PFK_URL=… node scripts/pflegefachkraft-pruefung/pruefen-mobil-und-links.cjs` (8 Handygrößen, Links, § 4 muss da sein) und `… aufnehmen-verguetung-takte.cjs <ziel>` (Lohn-Bühne).
- Aufnahmen: `node docs/werkzeuge/vorher-nachher/flaggschiff-aufnahmen.mjs <dist-seite> <dist-rest> <ziel>` (10 Ausschnitte, Computer 1440 + Handy 390, WebP).
- Freigabe-Seite: `node ~/dev/persos/docs/vorlage/zeigen-bauen.mjs docs/zeigen/<name>.json docs/ZEIGEN-<datum>-<name>.html` (Vorlage liegt nur im Haupt-Checkout, untracked).

## Lohn-Bühne „warm und Teil der Seite“ (seit 09.10.2026)
- `PFK_URL=<adresse> node scripts/pflegefachkraft-pruefung/pruefen-lohnbuehne-waerme.cjs [--browser chromium,webkit,firefox] [--vp 1440,390,375] [--nur E06] [--bilder <ordner>] [--defekt]`: 15 Einstellungen E01–E15 × 12 Prüfungen (P1 Naht · P2 kein Kasten · P3 Wärme · P4 Kontrast aus Pixeln · P5 Ruhe nach 1,5 s, Finale 2,6 s · P6 ≤ 3 bewegte Gruppen · P7 keine Federkurve > 1,3 · P8 Titel ≤ 7 Wörter · P9 Höhepunkt allein · P10 keine Textkollision · P11 Wortlaut ⊆ `VERGUETUNG` · P12 reduzierte Bewegung). Exit 0 grün · 1 rot · 2 konnte nicht laufen. Volle Matrix ≈ 15 Min. je Variante → **im Hintergrund**.
- Gegenprobe 1 (belegt 09.10.): Stand `acda406` (Navy-Bühne) → P1/P2/P3 rot. Gegenprobe 2: `--defekt` → P1, P2, P3, P4, P7, P10 rot.
- `node scripts/pflegefachkraft-pruefung/filmstreifen-lohnbuehne.cjs <bilder-ordner> <ziel.jpg> "<Titel>"`: alle 15 Einstellungen, Computer + Handy, ein Bild (Motion-Engine-Regel F31: zeigen als Filmstreifen, nie als Bericht).
- Kritiker-Runde (Motion Engine §3.4): je Runde ein NEUER Agent, sieht nur Filmstreifen + Auftrag + Vorbilder, nie die Begründung; Ausgabe: 3 größte Schwächen je Variante, Stärken, Note 1–10. Größter Fehler zuerst beheben.
- Vor jeder Messung Last prüfen; bei Last > 16 wartet ein Hintergrundlauf (`until [ last < 14 ]`), Spotlight indiziert neue Bilder gern mit.
