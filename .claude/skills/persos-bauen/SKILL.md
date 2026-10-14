---
name: persos-bauen
description: Bauweise, Prüfstand und Fallen-Katalog für die Website PERSOS Personal (persos-personal.de, Pflege-Zeitarbeit Berlin) — Astro statisch + React-Inseln, HubSpot-Formulare, Vercel; Repo ~/dev/persos und Worktrees ~/dev/persos-*, GitHub athleticbmx-bot/persos-1. Aktivieren bei JEDER Arbeit an PERSOS — SEO/Sichtbarkeit, Stellenseiten/Google Jobs, Menü/Header, Formulare/HubSpot, Statusseite, Push/Deploy. Vor jedem Debugging references/FALLEN.md, vor jedem Prüflauf references/PRUEFSTAND.md.
---

# PERSOS — bauen

Website eines Pflege-Personaldienstleisters in Berlin. Bewerber (du-Form) und Einrichtungen (Sie-Form).
Der Auftraggeber ist Ben, der Geschäftsführer. **Er will keine sichtbare Änderung, die nicht vorher abgeklärt ist.**
Der Skill wächst mit jeder Sitzung, siehe „Wie dieser Skill wächst“.
**Ort seit 09.10.2026: im Repo** `.claude/skills/persos-bauen/` (zuerst auf Zweig `feat/flaggschiff-pflegefachkraft`). Global liegt nur ein Verweis.

## 1. Boot
1. `git -C ~/dev/persos worktree list`, dann das neueste `docs/HANDOFF-*` des Strangs lesen. Es gibt mehrere Stränge parallel
   (`persos-flaggschiff` = Livegang-Stand seit 09.10., `persos-sichtbarkeit`, `persos-pflegefachkraft`, `persos-ratgeber`, `persos-seo`, `persos-tarifzahlen`). **Fremde Worktrees nicht anfassen.**
   Neuer Worktree: `.env` aus `~/dev/persos/.env` kopieren (`chmod 600`), sonst kann der HubSpot-Prüfer nicht laufen (P16).
2. `git fetch` und `git log --oneline origin/main..main` im Haupt-Checkout. Das lokale `main` war am 27.09. abgezweigt (Danke-Seite, nie gepusht).
3. Maschine prüfen (`uptime`, `top -l 2 -n 0 | grep CPU`, `sysctl vm.swapusage`).

## 2. Harte Regeln
- **Push auf `main` = Produktion (Vercel `persos-1`). Nur mit ausdrücklichem Owner-Wort**, je Vorgang neu.
- **Neuer Worktree:** `git worktree add … -b <zweig> origin/main` setzt `origin/main` als Upstream. **Sofort `git branch --unset-upstream`**,
  sonst geht ein versehentliches `git push` live.
- **Jede Maßnahme vor dem Bau einer Sichtbarkeits-Stufe zuordnen** (Konzept `docs/KONZEPT-2026-10-01-sichtbarkeit.md` Teil 0):
  0 = für Besucher unsichtbar (Push-Wort genügt) · 1 = nur im Google-Ergebnis sichtbar · 2 = kleine sichtbare Änderung · 3 = neue Seite.
  Stufe 1–3 braucht die Abklärung mit dem Auftraggeber, vorher mit Vorher/Nachher-Bild.
  Stufe 0 braucht einen Beweis, dass sich nichts ändert (`docs/werkzeuge/unsichtbar-beweis/`).
- **Unantastbar:**
  - `/bewerbung_gesendet`, `head-datalayer`, `form_submit_success` (nie doppelt)
  - die Anker „Vielen Dank“, „Dein persönliches Ergebnis“, „Ihre Anfrage“
  - Form-GUIDs und Feldnamen
  - der Arbeitsvertrags-Satz („unbefristet … ist möglich“, Owner 19.09.) — nicht „nebenbei aufräumen“, auch nicht im Schema
  - die Zusage unter den Bewertungen („Wir zeigen jede Bewertung … können sie nicht auswählen“): Bewertungen nie umsortieren oder filtern (P14)
- **Keine Annahme als Aussage (Ben 09.10.2026):** Jeder Satz über das Arbeiten bei Persos braucht einen Beleg im Repo oder ein GF-Wort.
  Pflegekräfte planen nicht selbst: Sie sagen ihre Wünsche, Persos plant. Der Flaggschiff-Prüfer sperrt „planst du selbst“, „bestimmst deine Dienste“.
- **Vor jedem Umtexten** die Kommentare der Datei nach Owner-/Ben-Entscheiden durchsuchen (`grep -n 'Owner\|Ben' <datei>`). Ein gestrichener Satz kommt nur als eigene Frage zurück (P13).
- **Sichtbare Änderungen an Ben** über die Zeigen-Vorlage (`node ~/dev/persos/docs/vorlage/zeigen-bauen.mjs <json> <html>`, Inhalt `docs/zeigen/*.json`, max. 7 Karten). Seine Antwort kommt als Paste-Prompt zurück und wird wörtlich unter `docs/zeigen/*-antwort-ben.md` abgelegt.
- **Kein globales `trailingSlash`**. `.replace(/\/$/, '')` in `astro.config.mjs` bleibt (Forensik 20.09., R2/R4).
- **Zahlen auf `docs/STATUS.html` nur als Platzhalter** `{{datei.feld}}` in `docs/status/lage.md`. Der Generator bricht ab, wenn ein Wert fehlt.
- **Vor jedem Commit** `git diff --cached --name-status` lesen und `git commit -- <pfade>`. `vorflug` schreibt Zeitstempel in
  `docs/FUNNEL-LANDKARTE.html`, `research/healthcheck/data/forms.json` und `quiz-flows.json`. Ändert sich nur der Zeitstempel: `git checkout --`.

## 3. SEO-Grundsätze (belegt aus Googles Doku, Zitate im Konzept Teil 0.2)
- **Google klickt nicht und fährt nicht über Menüs.** Ein Link zählt nur, wenn er als `<a href>` im ausgelieferten HTML steht.
  Menüs und Reiter deshalb immer rendern und per `hidden` zuklappen, nie per `{offen && …}` einfügen.
- **`validThrough` nur bei befristeten Stellen.** PERSOS schreibt dauerhaft aus, also weglassen. Besetzte Stelle: `offen: false`
  in `jobsData.ts`, dann entfällt das JobPosting und die Seite bleibt (nie 404).
- **`datePosted` = ursprüngliches Datum.** Nie automatisch auf „heute“ setzen.
- **`baseSalary` = tatsächliches Gehalt, keine Schätzung.** Die heutige Einheitsspanne 2.800–6.200 € gilt für alle 33 Stellen und wird ersetzt, sobald der Owner die Gehälter liefert.
- **FAQ-Rich-Results gibt es seit 2023 nur für Behörden- und Gesundheitsseiten.** FAQ-Schema nie als Gewinn verkaufen.
- **JobPosting nur auf Stellenseiten** (eine Stelle je Seite). Landingpages wie `/pflegekraefte/pflegefachkraft/berlin` tragen nur FAQPage, kein JobPosting, kein BreadcrumbList ohne sichtbare Brotkrumen.
- **Vergleichswerte (33,05 €, 36,66 €, „60 %“) nie in strukturierte Daten**, auch nicht über gemeinsam genutzte Textfelder (P20).
- **Spam-Updates Aug/Sep 2026:** keine Stadt-×-Beruf-Seiten aus einer Vorlage. Neue Berufs-/Ortsseite nur mit eigenen Fakten. Grundsätze G1–G13 mit Quellen: `docs/AUFTRAG-2026-10-08-flaggschiff-pflegefachkraft.md` Abschnitt 3.
- **Titelwörter nur mit Beleg aus dem GSC-Export**: „Stellenangebote“ statt „Pflege-Jobs“, „Leasing“ statt „Arbeitnehmerüberlassung“.
  Seiten mit guter Klickrate (Sitzwache) nicht anfassen.

## 3a. Gestaltung
Vor jeder sichtbaren Änderung zusätzlich **`persos-oberflaeche`** laden (Material der Seite, warm statt dunkler Bänder, Bewegungsregeln, Gestaltungsfallen aus den Kritiker-Runden 09.10.2026).
Varianten zur Wahl nur unter `/vorschau/…` in einem eigenen Commit (noindex, `SITEMAP_EXCLUDE`) und vor dem Livegang zurücknehmen.

## 4. Prüfen — einmal, auf dem Auslieferungsstand
`npm run vorflug`: ein Befehl, 11 Prüfer, darunter `gate-seo` mit dem Flaggschiff-Prüfer (Abschnitt 6, 18 Punkte) für die Seite Pflegefachkraft. Danach nur noch `node scripts/gate-seo.mjs --live`, mit 45 s Abstand zum letzten Lauf.
Einzelheiten stehen in `references/PRUEFSTAND.md`.

## 5. Wie dieser Skill wächst
Beim „Zusammenfassen“ einsortieren: Fallen → `references/FALLEN.md` (nummeriert), Befehle und Prüfer → `references/PRUEFSTAND.md`,
Ablauf und Regeln → hier. Nur Belegtes, Wiederkehrendes und Handlungsleitendes. Der Sitzungsstand gehört ins Handoff.
