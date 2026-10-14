# HANDOFF 02.10.2026 abends — Vorschläge für Ben gebaut, Vorher/Nachher liegt vor

Fortsetzung von `docs/HANDOFF-2026-10-02-sichtbarkeit-welle-1.md`. **Owner 02.10.:** Ben liefert die Gehälter vorerst nicht.
Alles bauen, Ben ein übersichtliches Vorher/Nachher zeigen, **deployen später**. Nichts ist gepusht, live ist unverändert.

## Stand: zwei Zweige im Worktree `~/dev/persos-sichtbarkeit`, beide ohne Upstream
| Zweig | Inhalt | Stufe | pushbar? |
|---|---|---|---|
| `feat/sichtbarkeit-welle-1` (bis `1761c01`) | Welle 1 plus Gehalt im JobPosting nur noch tatsächlich (OTA 33,00 €/h, GKP und Krankenschwester 27,75 €/h, Rest ohne `baseSalary`), Prüfregel `baseSalary` | 0, unsichtbar | ja, mit Owner-Wort |
| `feat/sichtbarkeit-stufe-1-2` (baut darauf auf) | C1 toter Knopf · C2 OTA im Menü · Google-Texte für 34 Seiten · Vergütungs-Block OTA · sichtbare FAQ · Blogtitel · Prüfregel Titel · Freigabe-Seite · Statusseite | 1–2, sichtbar | erst nach Bens Freigabe |

- Je Maßnahme ein Commit. Lehnt Ben einen Punkt ab, wird genau dieser Commit per `git revert` zurückgenommen:
  - `66e1f41` Knopf
  - `75b0a4b` Menü
  - `9c15a8a` Google-Texte
  - `30b82b6` FAQ und Vergütung
  - `fa8d5bb` Feinschliff dazu
  - `9913a2b` Blogtitel
- `npm run vorflug` lief auf dem Stand `9913a2b`: 11 von 11 grün. Danach kam nur `fa8d5bb` (CSS-Klasse, Leerzeichen) dazu, Build und `gate-seo` sind grün.
- Gebaut haben drei Sonnet-Agenten mit festen Dateigrenzen. Jeden Diff habe ich auf entfernte Zeilen geprüft.

## Für Ben
`docs/FREIGABE-2026-10-02-sichtbarkeit-vorher-nachher.html`
- 5 Punkte mit Vorher (live) und Nachher (Build), jeweils Computer und Handy, dazu Ja / Nein / Änderung.
- 34 Google-Treffer alt neben neu.
- 2 Rückfragen:
  - Gilt 27,75 € auch für Altenpflege und GKKP?
  - Soll der Vergütungs-Block auch auf weitere Stellen?
- Neu erzeugen:
  - `aufnahmen.mjs` (vorher gegen live, nachher gegen `dist`)
  - `seo-texte-liste.mjs`
  - `freigabe.mjs` (Aufruf im Dateikopf)

## Blocker / offene Owner-Entscheidungen
- 🔴 **Bens Häkchen** je Punkt. Daran hängt der Zweig `stufe-1-2`.
- 🔴 **Push-Wort** für `main`, Welle 1 allein oder zusammen mit den freigegebenen Punkten.
- 🟡 E4 (welche Stellen offen), G1 (Search Console www), G2 (Jobs-Kasten-Screenshot), Gehälter der übrigen 30 Stellen.

## Nach dem Push: Indexierung (Owner, Search Console www- oder Domain-Property)
1. `sitemap-index.xml` erneut einreichen.
2. Tag 1 per URL-Prüfung beantragen: `/`, `/pflegekraefte/`, `fgkp-neurologie-rehabilitation`, `fgkp-notfallpflege`, `fgkp-onkologie`, `fgkp-op-pflege`, `fgkp-palliativ-hospiz`, `fgkp-psychiatrie`, `fgkp-rehabilitation-langzeit`, `fgkp-stroke-unit`.
3. Tag 2: `job-als-pflegefachassistent-in`, `job-als-sozialassistent-in`, `medizinische-fachangestellte-mfa`, `job-als-rettungssanitaeter-in`, `job-als-rettungsassistent-in-bzw-notfallsanitaeter-in`, `gkkp-anaesthesie`, `gkkp-imc`, `gkkp-its-erwachsene`. Alle unter `/jobs/…/`, mit Schrägstrich am Ende.
4. Nach 7 und nach 28 Tagen prüfen:
   - Sind die Stellen indexiert?
   - Hat jede Stelle mindestens 10 interne Links?
   - Steigen die Impressionen?

## Anti-Carryover
- Den Vergleichswert (33,05 € / 36,66 €) **nie** ins JSON-LD schreiben, nur den tatsächlichen Lohn.
- Keine Gehälter schätzen und nicht von Pflegefachkraft auf Altenpflege oder GKKP übertragen ohne Bens Ja.
- Das Menü wurde bewusst nicht entdoppelt (nur gemeldet). Der Agent hat Geriatrie, Anästhesie und RS bewusst nicht umgeschlüsselt, weil das Doppelungen erzeugt hätte.
- Ganze Seiten nicht pixelvergleichen (Rauschen). Die Aufnahmen zeigen Ausschnitte.
- Fremde Worktrees bleiben unberührt. Für die Seite Pflegefachkraft (Welle 2) gilt Bens Vergütungstext analog; er gehört in den Strang `persos-pflegefachkraft`.

## Env-Stand
- Kein Dev- oder Preview-Server läuft. Die Aufnahmen kommen aus einem eigenen statischen Server, der sich nach dem Lauf selbst beendet.
- playwright-core 1.61.1 liegt nur im Sitzungs-Scratchpad. Neu installieren wie in `docs/werkzeuge/unsichtbar-beweis/README.md`.
