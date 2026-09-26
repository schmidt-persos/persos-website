# HANDOFF 26.09.2026 — SEO-Forensik gerettet und als Owner-PDF ausgeliefert

## Stand

**Gebaut (dieser Chat):**
- `docs/SEO-FORENSIK-2026-09-20.md`: der vollständige Befund und Schlachtplan vom 20.09.
  Er lag bis heute nur als flüchtige Plan-Datei unter `~/.claude/plans/` und war für den Owner
  unauffindbar. Der Inhalt ist 1:1 übernommen, nur der Rettungshinweis ist neu. Commit `87f93ac`.
- `docs/PERSOS-SEO-Forensik-Plan-2026-09-20.pdf`: Übersicht für den Owner, 11 Seiten, Deutsch,
  ohne Code. Inhalt: Titel · Auf einer Seite · Verlauf (2 Balkengrafiken) · Befunde B1–B6/K1/W1 ·
  Phasentabelle 0–9 · jede Phase einzeln · 5 Owner-Punkte mit Empfehlung · „bewusst NICHT" · Anhang
  (B2B-Cluster, alte 404-Adressen, Messbefehle). Commit `c508655`.
- `docs/praesentation/seo-forensik.html` ist die Druckvorlage. `docs/praesentation/drucken.mjs`
  nimmt jetzt `<vorlage> <ziel> "<fusszeile>"` als Argumente; ohne Argumente verhält es sich wie
  bisher.

**Nicht gebaut:** keine der SEO-Phasen 0–9. Website, `vercel.json` und `src/` sind unberührt.
Nichts gepusht, nichts deployt.

## Neu drucken

```bash
cd /Users/shawn/dev/persos
node docs/praesentation/drucken.mjs seo-forensik.html docs/PERSOS-SEO-Forensik-Plan-2026-09-20.pdf \
  "Persos Personal Services · SEO-Forensik · Analyse 20.09.2026, Stand 26.09.2026"
```
Voraussetzung: `dist/_astro` mit den Schrift-Dateien, sonst vorher `npm run build`. Exit-Codes:
0 gedruckt · 1 konnte nicht laufen · 2 verdächtig.

## Boot-Manifest (Lesereihenfolge)

1. `/Users/shawn/dev/persos/docs/SEO-FORENSIK-2026-09-20.md`: vollständig, vor allem §4 (Fragen),
   §4B (Deploy-Sperre und Git-Stand), §5 (Phasen), §7 (Anti-Carryover), §8 (Messbefehle).
2. `/Users/shawn/dev/persos/docs/PERSOS-SEO-Forensik-Plan-2026-09-20.pdf`: die Fassung, die der
   Owner kennt. Formulierungen dort sind mit ihm abgestimmt, bitte konsistent bleiben.
3. `/Users/shawn/dev/persos/docs/OFFEN.md`: Z. 47 (Apex 307→308).
4. `/Users/shawn/dev/persos/docs/ROLLBACK.md`: vier Rückabwicklungs-Ebenen.
5. `/Users/shawn/dev/persos/docs/KONZEPT-2026-09-19-quiz-funnel-ergebnisse.md`: Z. 647–684
   (Unantastbares, Deploy-Sperre, Arbeitsvertrags-Widerspruch).
6. `/Users/shawn/dev/persos/scripts/vorflug.mjs`: Z. 23–43, dort wird `gate-seo.mjs` eingehängt.

## Nächster konkreter Schritt

Phase 0 mit dem Owner (Blocker 1–3). Parallel Phase 9 vorbereiten: `scripts/gate-seo.mjs`
schreiben. Das Gate muss **zuerst auf dem heutigen Stand ROT** werden (9× 404 bzw. 18 von 23
Altadressen, Apex 307, 2× noindex in der Sitemap, 33× fehlendes `validThrough`, 13 verwaiste
Seiten). Danach die Phasen 1–8, jede einzeln zur Freigabe.

## Blocker / offene Owner-Entscheidungen

1. **BLOCKER:** Welche Search-Console-Property? Benötigt: Screenshot des Property-Menüs und einen
   Export der www- bzw. Domain-Property (Leistung, 6 Monate).
2. **BLOCKER:** Erscheint PERSOS noch in der Google-Job-Box? („Sitzwache Jobs Berlin")
3. **BLOCKER:** GSC → Indexierung → Seiten → Exportieren.
4. Echte Gehaltsspannen je Qualifikation (Phase 6).
5. Quiz ranken lassen? Empfehlung: ja (robots-Sperre weg, `index, follow`, in die Sitemap).
6. Freigabe für Push/Deploy, sobald umgesetzt wird. Die stehende Sperre gilt weiter.

## Anti-Carryover

Gilt unverändert aus `SEO-FORENSIK-2026-09-20.md` §7, in Kurzform:
- Die Hypothese „dünne/duplizierte Seiten" ist widerlegt (Median 26,9 %).
- Kein `trailingSlash` in `astro.config.mjs` (wirkungslos) und keiner in `vercel.json`
  (308-Hop auf 9 Post-Submit-Weiterleitungen).
- `.replace(/\/$/, '')` in `astro.config.mjs:28` bleibt.
- `docs/SEO_STRATEGY.md:18,24` und `DEPLOYMENT.md:43,48-49` sind falsch (Quiz-noindex, manuelle
  Sitemap).
- `/bewerbung_gesendet` und der `head-datalayer`-Slot sind unantastbar, der
  Arbeitsvertrags-Widerspruch bleibt, `scripts/vorschau-trust-seite.astro` bleibt außerhalb von
  `src/pages/`.
- Kein Push, kein Deploy, keine Preview-Deploys. Mindestens 45 s Abstand bei Live-Messungen.
- **Nicht** behaupten, der Traffic sei „95 % eingebrochen", bevor Blocker 1 geklärt ist.
- Die Plan-Datei unter `~/.claude/plans/im-download-ordner-…` ist gerettet. Nicht mehr als Quelle
  verwenden, die Wahrheit ist das Repo.
- Nicht gestaged und fremd (nicht committen): `docs/FUNNEL-LANDKARTE.html`,
  `research/healthcheck/data/{forms,quiz-flows}.json` (Generator-Zeitstempel), dazu untracked
  `docs/KONZEPT-2026-09-08-entwicklungsumgebung.md`, `docs/PERSOS-Entwicklungsumgebung-2026-09-08.pdf`,
  `docs/persos.code-workspace`, `docs/praesentation/entwicklungsumgebung.html`.

## Git-Stand

- Branch `feat/trust-sektionen` (kein Upstream). Zwei neue Commits `87f93ac` und `c508655`, dazu
  dieser Handoff.
- `main` bleibt 3 Commits vor `origin/main` (Danke-Seite und Quiz-Konzept, nie live). Vor jedem
  Push: `git log --oneline origin/main..main`.
- Unabhängig davon läuft der Worktree `~/dev/persos-pflegefachkraft` (Branch
  `feat/pflegefachkraft-berlin`, eigener Handoff). Nicht vermischen.

## Known Gaps / Tech-Schuld

- `docs/STATUS.html` existiert nicht. Sie ist Teil von Phase 9, nicht dieses Chats.
- Die Schrift-Einbettung im Druckskript braucht einen vorhandenen Build (`dist/_astro`).
- CWV/CrUX ungemessen, Backlinks ungeprüft, die Marken-Position 4,14 ist unerklärt (Forensik §3D).

## Prozess-Learning

- **Eine Plan-Datei ist kein Ablageort.** Der Übergabe-Prompt vom 20.09. nannte das Retten als
  Schritt 1. Weil der nächste Chat nie damit begann, hielt der Owner einen 690-Zeilen-Plan für
  verloren. Deshalb gilt: retten, bevor der Chat endet, nicht als Aufgabe für den nächsten.

## Env-Stand

- Maschine: Load ~3, Swap 8,3 von 9,2 GB belegt (hoch, aber nur gedruckt, nicht gemessen).
- Keine Dev-Server gestartet. Das Druckskript beendet seine Chrome-Instanz selbst.
- Tools vorhanden: Chrome, `pdftoppm` (Homebrew), Node. `weasyprint` ist **nicht** installiert
  und wird nicht gebraucht.
- Gmail/Calendar-MCP sind nicht autorisiert, das ist hier irrelevant.
