# Was ist noch offen?

**Stand: 12. August 2026** · `main` auf `5c18336` · Arbeitsverzeichnis sauber, alles gepusht

> Diese Datei ist die Antwort auf „was ist noch offen". Sie wird bei jeder Änderung mitgepflegt.
> Wer tiefer will: [HANDOFF-2026-08-06-pagespeed-seo-tracking.md](HANDOFF-2026-08-06-pagespeed-seo-tracking.md).
> Was von der Website wo ankommt, steht gemessen in [FUNNEL-LANDKARTE.html](FUNNEL-LANDKARTE.html).
> Vor jedem Deploy: `npm run vorflug` — ein Befehl, der alles fährt und eine Tabelle druckt.

**Am Code der Website ist die Arbeit abgeschlossen.** Performance 99 · Barrierefreiheit 100 · Best Practices 100 · SEO 100 (Median aus 5 Läufen gegen live). Alles, was unten steht, liegt **außerhalb** des Repos — in Konten, Dashboards oder im Posteingang.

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
| **Eine Testbewerbung im HubSpot-Kontakt bestätigen** | Jeder Formular-Weg der Website ist automatisch geprüft — bis zu dem Punkt, an dem HubSpot annimmt. Die Tests fangen den Aufruf bewusst ab, damit keine Testbewerbungen entstehen. Diesen letzten Schritt kann kein Programm ersetzen. Drei Fragen am Kontakt: Ist die Bewerbung da? Steht die Berufsgruppe drin? Stehen die Quiz-Antworten im Nachrichtenfeld? |
| **Vier Einträge mit `PROBE` in allen Feldern löschen** | Aus einer Formular-Prüfung entstanden, tragen `PROBE` in jedem Feld. |
| **Search-Console-Export** (Queries + Pages + Länder, 12 Monate) | Für „welche Suchbegriffe bringen wirklich Bewerbungen". Ohne die Daten wird nicht geraten. |
| **apex-Redirect 307 → 308** | Vercel → Domain-Einstellungen, **nicht** `vercel.json`. Für eine Domain-Kanonisierung gehört dort ein permanenter Redirect. |

---

## 3. Bekannte Tech-Schuld (kein Zeitdruck)

- **`/berlin/pflege-zeitarbeit`: rund 40 Kontraststellen.** Eigene Baustelle, bewusst nicht am Ende einer langen Sitzung angefasst.
- **Blog-Datumsangaben stehen auf April 2025.** Umdatieren ohne inhaltliche Überarbeitung wäre Geschichtsfälschung — Owner-Entscheidung.
- **`unsplashImage` in `jobsData.ts`** ist ein toter Fallback (alle 33 Jobs haben lokale Bilder), ~3 KB pro Job-Seite.
- **UTM-Parameter gehen nicht als eigene HubSpot-Felder mit** — nur die GCLID. Für den Offline-Import reicht das; für Auswertung direkt in HubSpot wären eigene Felder nötig.
- **Kein Hostname-Guard am GTM-Loader.** Würde Preview-/Localhost-Pings verhindern, fasst aber die sensibelste Zeile im Projekt an.
- **Hero-Bilder kommen von `images.unsplash.com`.** Beim Prüflauf gemessen: mehrere Seiten laden Bilder von einem Fremd-Host. Das kostet Tempo und überträgt die IP-Adresse der Besucher an einen Dritten — für eine Seite mit Consent-Banner ein eigenes Thema. Lokale Kopien wären der Weg.
- **`JobSidebarForm` ist auf keiner Seite eingebunden.** Vollständig gebautes Bewerbungsformular, über die Oberfläche nicht erreichbar. Entweder einbinden oder entfernen.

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
- ~~Berufsgruppe und Quiz-Antworten kommen im Kontakt an~~ — Berufsgruppe wird in einen gültigen Wert der HubSpot-Auswahlliste übersetzt, alle Antworten zusätzlich im Klartext im Nachrichtenfeld

---

## Vor dem nächsten Deploy

```bash
npm run build
npx astro preview --port 4399 &
node scripts/verify-tracking.mjs          # muss grün sein
```

## Nach jedem Deploy

```bash
node scripts/verify-production.mjs        # Conversion, Consent, CSP
node scripts/verify-ads-funnel.mjs        # kompletter bezahlter Funnel
```

Beide fangen die ausgehenden Requests ab — **es entsteht kein Testlead und keine Testconversion**. Mindestens 45 Sekunden Abstand zwischen Läufen gegen die Live-Domain, sonst greift Vercels Bot-Schutz.

Übertragbar auf andere Projekte: der Skill `~/.claude/skills/live-site-verify/`, Projektwerte in `.claude/site-verify.json`.
