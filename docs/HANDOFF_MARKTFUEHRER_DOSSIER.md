# Handoff — PERSOS Marktführer-Dossier & Wettbewerbsanalyse

**Stand:** 2026-07-04 · **Autor:** Claude-Session · **Kontext:** Aus einer „Roadmap-HTML" wurde ein bundesweites Strategie-Dossier + forensische Wettbewerbsanalyse + interne SEO-Semantik-Architektur.

---

## 1. Was gebaut wurde (fertig ✅)
### Deliverable 1 — `docs/PERSOS_ROADMAP.html` (Single-File Multi-View-Dossier)
- **Optik:** Tactical-Telemetry-War-Room im **Persos-Gradient** (Navy-Basis + Royal-Blau→Orange, `--gradient-brand` aus `src/styles/global.css`). Legende: Blau = unser/erledigt · Orange = in Arbeit/Chance · Rot = Lücke/Gegner.
- **8 anklickbare Ansichten** (Hash-Routing, JS-View-Switch): `#lage` · `#markt` · `#wettbewerber` · `#keil` · `#northstar` · `#fahrplan` · `#anhang` · `#seo`.
- **Ansicht 08 „SEO-Engine" ist INTERN** — HUD-Schalter oben rechts („◐ INTERN AN/AUS") blendet Ansicht + Nav-Item aus (für externe/Investor-Präsentation). CDP-getestet: Klick → `body.hide-intern`, Nav-Item weg, Redirect weg von `#seo`, Label toggelt.
- **Publikum:** internes Team + Investoren (zwei Lesebenen: Marktführer-Story + operativer Fahrplan).
- **Kern-Narrativ:** Berlin → bundesweit, **200.000 → 2 Mio. Schichten in 3 Jahren**.
- Screenshots: `docs/_screens/01-lage.png` … `08-seo.png`.

### Deliverable 2 — `competitor-profiles/` (forensische Wettbewerbsanalyse)
13 Anbieter live analysiert (WebFetch + **Tech-Stack-Fingerprint** aus HTML/Headern). `_summary.md`, `00-markt-entwicklung.md`, 6 Tier-1-Dossiers (anbosa, promedis24, pacura-med, pflegia, medwing, medstar-leasing), `tier2-kurzprofile.md` (8 weitere), `README.md`.

### Deliverable 3 — `docs/SEO_SEMANTIK_INTERN.md` (vertraulich)
Verbindliche Semantik-Architektur: Pfadbaum (Hub-and-Spoke, dual B2C/B2B), Beruf×Stadt-Taxonomie (16 Berufe), Skalierungs-Mathematik (~420→~1.100 Seiten, angebots-gedeckelt), Doorway-Qualitäts-Gate (≥5/8, ≥60 % unique), Keyword-Map, 5 Content-Pillars, 20 benannte Blog-Titel, B2B-PDF-Lead-Engine-Funnel, medwing-„uneinholbar"-Analyse.

## 2. Kern-Strategie (der rote Faden)
- **Der Keil:** direkte Gegner sind regional & digital dünn; SEO-Reichweite bei Plattformen (pflegia/medi-karriere/medwing), die aber **kein echtes Verleihmodell** haben → **offener Quadrant = programmatische Stadt×Beruf-Seiten auf dem echten Modell + First-Party-Daten (200k Schichten) als Moat.**
- **Tech-Beweis:** vitago=Wix, aretia=Webflow, biac=Joomla, Masse=WordPress; nur pflegia/promedis24/medwing=Next.js. Persos' **Astro 100/100** schlägt das WP-Feld.
- **Northstar:** Wachstums-Flywheel + DE-rechtssicheres Outreach (§7 UWG → telefon-first + Referral) + neue Erlösquellen (Direktvermittlung, Auslandsrecruiting GAPA/RAL, Academy, Managed Services). Automation = **erst Blueprint** (kaufen: zvoove/Clay/PostHog · bauen: n8n-Orchestrierung + SEO-Pipeline + Datenprodukte).

## 3. Bekannte Lücken / offene Punkte (Known Gaps)
- **„Procura"-Annahme:** als Pacura med aufgenommen (kein prominenter Klinik-Verleiher heißt „Procura") — vom User bestätigen lassen.
- **Harte SEO-Zahlen fehlen:** alles Live-Recherche/Schätzung (ehrlich markiert). Härtung offen via GSC / Sistrix-Sichtbarkeit / Ahrefs-Free / Keyword Planner.
- **Zu verifizierende Hypothesen** (im Dossier Anhang): HeyReach-LinkedIn-Sperre 03/2026, „May-2026-Core-Update", exakte Pflege-Provisionssätze.
- **Alt-Compliance-To-dos** (Persos-Seite selbst): AÜG-Erlaubnisnummer im Impressum, Review-Schema, 2 fehlende Berufsbilder (FGKP Außerklinische Beatmung, Radiologie).

## 4. Tech-Schuld / Hinweise
- Screenshots (`docs/_screens/*.png`, ~4 MB) sind mitcommittet als Deliverable-Artefakte. Bei Bedarf später auslagern.
- HTML ist bewusst **eine** self-contained Datei (Google-Fonts via CDN mit Fallback-Stacks; offline greifen Systemfonts).

## 5. Wiederverwendbare Tools/Skripte (Prozess-Learnings)
- **Tech-Stack-Fingerprint:** `curl -sL -A "<Browser-UA>"` je Domain → HTML + Header speichern → grep auf Signale (WordPress `wp-content`, Next.js `__NEXT_DATA__`, Webflow `w-mod-js`, Wix `Pepyaka`-Server, Joomla, GTM/GA4/Meta/TikTok-Pixel, Calendly/HubSpot/WhatsApp/kununu, `"@type"`-Schema). Schnell, kein MCP nötig.
- **Multi-View-Screenshot:** `chrome --headless=new --virtual-time-budget=2500 --window-size=W,H --screenshot=out.png "file://…#view"` — Hash-Routing wird ausgeführt, Reveal-Elemente erscheinen (bei hohem Fenster alle sichtbar).
- **Exakte Layout-Messung / Interaktions-Test (WICHTIG):** Chrome-`--window-size` setzt `innerWidth` in Headless **nicht** zuverlässig (gab 500 statt 402!). Für echte Mobile-Messung + Klick-Tests: `chrome --remote-debugging-port=PORT` + Node (`http` + globale `WebSocket`, Node ≥22) → `Emulation.setDeviceMetricsOverride({width:402…})` + `Runtime.evaluate`. Damit `scrollWidth`/Overflow messen und Buttons `.click()` verifizieren, statt Screenshots zu raten.
- **Detail-Inspektion:** `sips -c <h> <w> --cropOffset <y> <x> in.png --out crop.png` für 1:1-Ausschnitte (Read-Tool skaliert große PNGs herunter → Clipping-Artefakte möglich; per CDP gegenmessen).

## 6. Nächster logischer Schritt
Datenmodell **Beruf × Stadt** in der Codebasis anlegen + erste **Berlin-Bezirks-Pilotseite** (z. B. Neukölln) mit vollem Qualitäts-Gate → Strategie zu echtem Ranking-Code machen. Danach: 1 First-Party-Gehaltsreport (GEO-Magnet), Ratgeber-Pillar 1+2, B2B-PDF-Lead-Engine-Pilot.
