# Was ist noch offen?

**Stand: 5. September 2026** · Arbeitsverzeichnis sauber, alles gepusht

> Diese Datei ist die Antwort auf „was ist noch offen". Sie wird bei jeder Änderung mitgepflegt.
> Wer tiefer will: [HANDOFF-2026-08-06-pagespeed-seo-tracking.md](HANDOFF-2026-08-06-pagespeed-seo-tracking.md).
> Was von der Website wo ankommt, steht gemessen in [FUNNEL-LANDKARTE.html](FUNNEL-LANDKARTE.html).
> Vor jedem Deploy: `npm run vorflug` — ein Befehl, der alles fährt und eine Tabelle druckt.

**Am Code der Website ist die Arbeit weitgehend abgeschlossen.** Das meiste, was unten steht, liegt **außerhalb** des Repos — in Konten, Dashboards oder im Posteingang.

> **Zur Zahl „Performance 99":** Sie stammt aus einem Lauf gegen live, der **vor** dem Intro-Loader gemessen wurde. Der Loader kam danach dazu und ist inzwischen auf den fünf Anzeigen-Landingpages wieder abgeschaltet. Damit ist die Zahl für den heutigen Stand **unbelegt** — sie gehört neu gemessen, statt weitergereicht zu werden.
> Ein Versuch am 5. September lief ins Leere: die PageSpeed-API weist ohne eigenen Schlüssel
> ab (`Quota exceeded … Queries per day`). Entweder einen API-Schlüssel hinterlegen oder die
> Messung über die Weboberfläche von PageSpeed Insights machen — **nicht** durch eine lokale
> Lighthouse-Zahl ersetzen, das misst eine andere Maschine und ein anderes Netz.

---

## 1. Beim Google-Ads-Menschen

Vollständige Unterlage: **[ADS_HANDOFF.md](ADS_HANDOFF.md)** — die gibst du komplett weiter, sie erklärt sich selbst.

| Wirkung | Aufgabe | Wo |
|---|---|---|
| **groß** | **AW-Loader entfernen.** Es laden drei Google-Tag-Loader, zwei reichen. Der dritte kostet gemessen 141 KiB und rund 81 ms Blockierzeit. **Das ist der einzige verbleibende Tempo-Hebel überhaupt.** Kein Eingriff am Conversion-Tag, kein Code. | GTM-Container |
| groß | Enhanced Conversions for Leads aktivieren | Ads-UI |
| mittel | **Final URLs prüfen:** zeigen die Anzeigen auf `persos-personal.de` ohne `www`? Dann kostet jeder bezahlte Klick 135 ms Umweg (gemessen). Reiner Lesevorgang. | Ads-UI |
| mittel | Offline-Conversion-Import — die eigentliche Geldmetrik (besetzte Schichten statt abgeschickte Formulare) | Ads + HubSpot |
| klein | Anruf-Conversion gegenprüfen — `phone_click` kommt jetzt in GA4 an | Ads-UI |
| klein | GA4-Custom-Dimensions für `lp_path`, `form_id`, `berufsgruppe`, `job_slug` | GA4 |
| Entscheidung | Conversion-Werte je Berufsgruppe festlegen — Marge pro Vermittlung, keine Zahl aus dem Code | Ads-UI |

**Warnung, die ihm sonst Stunden kostet:** `window.gtag` existiert auf der Seite **nicht**. Ein Custom-HTML-Tag, das darauf zugreift, läuft still ins Leere. Begründung in ADS_HANDOFF Abschnitt 1.1.

---

## 2. Bei Persos

| Aufgabe | Warum |
|---|---|
| **Einen `ZZTEST`-Kontakt in HubSpot ansehen** | Dass HubSpot annimmt, ist jetzt **echt** belegt: 42 vollständig ausgefüllte Sendungen über jeden Weg der Website, alle `HTTP 200` (`research/healthcheck/data/echt-lauf.json`). Offen bleibt nur, was im Kontakt **steht** — Berufsgruppe als sauberer Auswahlwert, Quiz-Antworten im Nachrichtenfeld. Das sieht man nur im Portal. |
| **`hs_google_click_id` in allen vier Formularen ergänzen** | Der Code sendet es korrekt, aber **kein** Formular kennt das Feld — HubSpot verwirft es still und antwortet 200. Solange das so ist, erfährt Google Ads nie, welche Anzeige eine Bewerbung gebracht hat. Marketing → Formulare → bearbeiten → Feld hinzufügen → als **verstecktes Feld**. Für alle vier. |
| **Testkontakte löschen** | Filter: Vorname ist `ZZTEST`. Darunter die älteren Prüfläufe, **42 aus dem Echt-Lauf** (`research/healthcheck/data/echt-lauf.json`) und **3 aus dem Pflichtfeld-Beweis** (`Pflichtfeld-leer`, `-slug`, `-gueltig`). Dazu vier ältere mit `PROBE` in jedem Feld. |
| **Herkunft von 7 Bildern bestätigen** | `op-chirurgie`, `intensivpflege`, `intensiv-pflege-frau`, `personaldisposition-office`, `kinderkrankenpflege-hero`, `team-pflegekraefte`, `berlin-skyline` stehen in `src/data/bildherkunft.ts` auf **`unklar`**. Sie wirken wie echte Fotografie, aber in den Dateien steht keine Herkunft — kein C2PA, kein EXIF. Sie tragen deshalb kein KI-Kennzeichen und werden auf `/bildnachweis` offen als „Herkunft in Klärung" geführt. Was davon KI ist, weiß nur, wer es erstellt hat. |
| **Search-Console-Export** (Queries + Pages + Länder, 12 Monate) | Für „welche Suchbegriffe bringen wirklich Bewerbungen". Ohne die Daten wird nicht geraten. |
| **apex-Redirect 307 → 308** | Vercel → Domain-Einstellungen, **nicht** `vercel.json`. Für eine Domain-Kanonisierung gehört dort ein permanenter Redirect. |

---

## 3. Bekannte Tech-Schuld (kein Zeitdruck)

- **`/berlin/pflege-zeitarbeit`: rund 40 Kontraststellen.** Eigene Baustelle, bewusst nicht am Ende einer langen Sitzung angefasst.
- **Blog-Datumsangaben stehen auf April 2025.** Umdatieren ohne inhaltliche Überarbeitung wäre Geschichtsfälschung — Owner-Entscheidung.
- **`unsplashImage` in `jobsData.ts`** ist ein toter Fallback (alle 33 Jobs haben lokale Bilder), ~3 KB pro Job-Seite.
- **UTM-Parameter gehen nicht als eigene HubSpot-Felder mit** — nur die GCLID. Für den Offline-Import reicht das; für Auswertung direkt in HubSpot wären eigene Felder nötig.
- **Kein Hostname-Guard am GTM-Loader.** Würde Preview-/Localhost-Pings verhindern, fasst aber die sensibelste Zeile im Projekt an.

---

## 4. Was NICHT mehr offen ist

Damit niemand doppelt arbeitet:

- ~~Performance-Optimierung am Code~~ — abgeschlossen, der Rest gehört Google
- ~~Tracking aktivieren~~ — läuft, ohne GTM-Eingriff
- ~~Consent erreicht Google~~ — behoben, an `gcs=G111` nachgewiesen
- ~~CSP blockiert das Ads-Remarketing-Tag~~ — behoben, null Blockierungen
- ~~Titel/Descriptions über Google-Limit~~ — 0 von 63
- ~~Funnel-Beweis Anzeigenklick → Conversion~~ — Ende-zu-Ende belegt
- ~~Jeder Formular-Weg der Website einzeln geprüft~~ — 27 Quiz-Pfade und 9 weitere Sende-Stellen, jeder mit einem echten Durchlauf im Browser belegt: `npm run verify:formulare`
- ~~Ein abgelehnter Versand fällt auf~~ — erzwungen geprüft: keine Danke-Seite, keine Conversion, sichtbare Meldung mit Telefonnummer
- ~~Jede der fünf Anzeigen-Landingpages wird geprüft~~ — vorher betrat nur `/pflege-jobs-berlin` ein Prüfer; jetzt alle fünf, als eigener Sende-Weg
- ~~Ein Pflichtfeld kann leer rausgehen, ohne dass es auffällt~~ — `npm run gate:hubspot` liest `required` aus der HubSpot-API und wird rot
- ~~Der Prüfstand deckt Sende-Stellen nur nach Anzahl ab~~ — jeder Weg benennt jetzt die Komponente, die er befährt
- ~~Der Intro-Loader verdeckt den Einstieg auf bezahlten Klicks~~ — auf den fünf LPs abgeschaltet, gemessen mit `npm run sicht:ads`
- ~~KI-Bilder sind nicht gekennzeichnet~~ — 27 fotorealistische KI-Bilder tragen „KI-generiert", alle 93 Bilder stehen mit Herkunft auf `/bildnachweis`, ein Gate hält die Liste dicht
- ~~Hero-Bilder kommen von images.unsplash.com~~ — alle 12 sichtbaren lokal, dazu 34 tote `unsplashImage`-Felder entfernt
- ~~Die Danke-Seite ist ein schwarzer Fremdkörper~~ — hell und markenkonform, alle drei Zustände gerendert und im Repo belegt
- ~~Jeder Fachpfleger sieht dasselbe falsche Profil~~ — die Profiltabelle stand doppelt und lief auseinander; jetzt einmal in `src/lib/quizProfil.ts`
- ~~Berufsgruppe und Quiz-Antworten kommen im Kontakt an~~ — Berufsgruppe wird in einen gültigen Wert der HubSpot-Auswahlliste übersetzt, alle Antworten zusätzlich im Klartext im Nachrichtenfeld

---

## Vor dem nächsten Deploy

```bash
npm run vorflug          # EIN Befehl: Typen · Build · Inventur · alle Wege ·
                         # HubSpot-Felder · Deckung · erster Moment auf den Ads-LPs
```

Läuft einmal, auf dem Stand, der ausgeliefert wird. Rot bricht ab — sonst messen alle
folgenden Prüfer den alten Build.

## Nach jedem Deploy

Nur noch, was lokal gar nicht messbar ist:

```bash
npm run verify:ads                        # alle 5 Ads-LPs, Consent, Conversion, CSP — gegen live
node scripts/verify-production.mjs        # Conversion, Consent, CSP
```

Beide fangen die ausgehenden Requests ab — **es entsteht kein Testlead und keine Testconversion**. Mindestens 45 Sekunden Abstand zwischen Läufen gegen die Live-Domain, sonst greift Vercels Bot-Schutz.

Übertragbar auf andere Projekte: der Skill `~/.claude/skills/live-site-verify/`, Projektwerte in `.claude/site-verify.json`.
