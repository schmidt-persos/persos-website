# Google-Bewertungen — Betrieb

Die Bewertungen auf der Startseite werden **zur Build-Zeit** aus `src/data/reviews.json`
gerendert. Kein Fremd-Widget, kein Client-JS, kein Request an Google oder SerpApi aus dem
Besucher-Browser.

```
GitHub Action (täglich 03:17 UTC)
  └─ scripts/fetch-reviews.cjs   [Secrets: SERPAPI_KEY, PERSOS_DATA_ID]
       └─ SerpApi (engine=google_maps_reviews)
            └─ src/data/reviews.json   ← committet, nur bei echter Änderung
                 └─ Vercel-Build
                      ├─ GoogleReviews.astro      (die Sektion)
                      └─ reviewStats.ts           (Schema.org + alle Zahlen der Seite)
```

## Vorgeschichte

Bis Juli 2026 lief hier das Featurable-Widget `f34eb0b2-5a94-496a-ba7e-38381a9d33dd`.
Dessen Datenquelle existiert nicht mehr:

```
$ curl -s https://api.featurable.com/v1/widgets/f34eb0b2-5a94-496a-ba7e-38381a9d33dd
{"success":false,"error":{"key":"widget_not_found","message":"Widget not found"}}
```

Kein CSP- oder Ladefix konnte das beheben — das Widget wurde vollständig ersetzt.

---

## Einrichtung (einmalig)

### 1. `data_id` ermitteln

SerpApi braucht nicht die `place_id`, sondern eine interne `data_id`.

```bash
export SERPAPI_KEY="…"                 # niemals in eine Datei schreiben
node scripts/fetch-reviews.cjs --place-id
```

Ausgabe prüfen — **Name und Adresse müssen stimmen**:

```
Treffer:   Persos Personal Services GmbH
Adresse:   Joachimsthaler Str. 17, 10719 Berlin
data_id:   0x…:0x…
```

Stimmt der Treffer nicht, mit `--find "Persos Personal Services, Berlin"` gegensuchen.

### 2. Secrets hinterlegen

Repository → Settings → Secrets and variables → Actions:

| Typ | Name | Wert |
|---|---|---|
| Secret | `SERPAPI_KEY` | der SerpApi-Schlüssel |
| Secret | `PERSOS_DATA_ID` | die `data_id` aus Schritt 1 |
| Secret | `REVIEWS_PUSH_TOKEN` | Fine-grained PAT, `Contents: Read and write`, nur dieses Repo |
| Variable | `PERSOS_PLACE_ID` | `ChIJ3cuIpzRaqEcRKp6LG4ItJjE` (nicht geheim) |

> **Stand 3. August 2026: alle vier sind gesetzt** — bis auf `REVIEWS_PUSH_TOKEN`,
> das noch fehlt (siehe Hinweis zum 60-Tage-Cron unten). Die aufgelöste `data_id`
> lautet `0x47a85a34a788cbdd:0x31262d821b8b9e2a`.

Per CLI:

```bash
gh secret set SERPAPI_KEY      --repo athleticbmx-bot/persos-1
gh secret set PERSOS_DATA_ID   --repo athleticbmx-bot/persos-1
gh secret set REVIEWS_PUSH_TOKEN --repo athleticbmx-bot/persos-1
gh variable set PERSOS_PLACE_ID --body 'ChIJ3cuIpzRaqEcRKp6LG4ItJjE' --repo athleticbmx-bot/persos-1
```

Wozu der PAT: GitHub deaktiviert `schedule`-Workflows nach **60 Tagen ohne
Repository-Aktivität**. Ein Push mit dem Standard-`GITHUB_TOKEN` zählt nicht zuverlässig
als Aktivität. Ohne PAT läuft der Cron irgendwann stillschweigend nicht mehr.

### 3. Ersten echten Abruf auslösen

```bash
gh workflow run reviews-refresh.yml -f dry_run=true   # Trockenlauf, committet nichts
gh run watch
gh workflow run reviews-refresh.yml                   # Echtlauf
```

**Damit schaltet sich die Sektion selbst scharf.** Solange `src/data/reviews.json` das Feld
`"placeholder": true` enthält (Platzhalterdaten aus dem Lieferpaket), rendert die Sektion
bewusst **nichts** und das Schema führt kein Rating — es sollen nie erfundene Bewertungen
online gehen. Der erste erfolgreiche Abruf überschreibt die Datei ohne dieses Feld, und
alles wird sichtbar.

---

## Was das Skript kann

```bash
node scripts/fetch-reviews.cjs --place-id            # data_id auflösen
node scripts/fetch-reviews.cjs --find "Name, Ort"    # data_id per Textsuche
node scripts/fetch-reviews.cjs --dry-run             # abrufen, ausgeben, nichts schreiben
node scripts/fetch-reviews.cjs                       # abrufen → src/data/reviews.json
```

### Schreib-Schutz

Das Skript schreibt **nur**, wenn alle Prüfungen bestanden sind. Andernfalls bricht es mit
Exit-Code 1 ab und die bestehende Datei bleibt unangetastet:

| Prüfung | Grund |
|---|---|
| HTTP-Fehler / `data.error` | fängt auch „out of searches" und eine ungültige `data_id` |
| weniger als 4 Bewertungen | Teil- oder Fehlantwort |
| weniger als 60 % der bisherigen Anzahl | Verdacht auf abgebrochenen Abruf |
| `place_info.rating` oder `.reviews` fehlt | sonst stünde „null bei Google" auf 31 Jobseiten |

Geschrieben wird atomar (Temp-Datei + `rename`) — eine halb geschriebene Datei ist nie sichtbar.

### Kein täglicher Leerlauf-Commit

`updated` wird nur bewegt, wenn sich Daten tatsächlich geändert haben. Sonst erzeugte der Cron
jeden Tag einen Commit plus ein volles Vercel-Deploy.

### Kosten

1 Lauf/Tag × 2 Ergebnisseiten ≈ **60 SerpApi-Abfragen/Monat**, unabhängig von der Besucherzahl.
Das Konto liegt auf dem Free Plan mit **250 Abfragen/Monat** — reichlich Luft; `--place-id`-Läufe
und manuelle Dispatches gehen vom selben Budget ab.

---

## Konfiguration

| Wo | Einstellung | Standard | Bedeutung |
|---|---|---|---|
| `scripts/fetch-reviews.cjs` | `PAGES` | `2` | Ergebnisseiten à ~8 Bewertungen |
| `scripts/fetch-reviews.cjs` | `SORT` | `newestFirst` | Reihenfolge beim Abruf |
| `scripts/fetch-reviews.cjs` | `MIN_REVIEWS` | `4` | darunter wird nicht geschrieben |
| `scripts/fetch-reviews.cjs` | `MAX_SHRINK` | `0.6` | zulässige Schrumpfung gegenüber dem Bestand |
| `src/data/reviewStats.ts` | `REVIEWS_ENABLED` | `true` | Not-Aus, siehe `ROLLBACK.md` |
| `src/data/reviewStats.ts` | `MAX_CARDS` | `9` | angezeigte Karten |
| `GoogleReviews.astro` | `MIN_VISIBLE` | `3` | darunter rendert die Sektion nichts |

### Kein Sterne-Filter — bewusst

Das gelieferte Widget hatte `minRating: 4` und blendete 1–3-Sterne-Bewertungen aus, zeigte
aber Googles Gesamtdurchschnitt. Gefilterte Auswahl plus repräsentativ wirkende Gesamtnote ist
genau die Konstellation, die **§ 5b Abs. 3 UWG** und **Anhang Nr. 23b/23c UWG** adressieren.
Deshalb wird nicht gefiltert, und im Fuß der Sektion steht die vorgeschriebene
Transparenzangabe. Wer das ändert, muss die Angabe entsprechend anpassen.

---

## Wenn etwas nicht angezeigt wird

| Symptom | Ursache | Behebung |
|---|---|---|
| Sektion fehlt komplett | `reviews.json` hat noch `"placeholder": true` | ersten echten Abruf ausführen (oben, Schritt 3) |
| Sektion fehlt komplett | `REVIEWS_ENABLED = false` | in `src/data/reviewStats.ts` zurücksetzen |
| Sektion fehlt komplett | weniger als 3 Bewertungen | ist so gewollt — lieber nichts als eine halbleere Sektion |
| Action rot: „out of searches" | SerpApi-Kontingent erschöpft | Tarif prüfen; die Website zeigt weiter die letzten Daten |
| Action rot: „place_info unvollständig" | SerpApi lieferte keine Gesamtwerte | erneut ausführen; hält an, wenn die `data_id` veraltet ist |
| Action rot: „Verdacht auf Teil-Antwort" | deutlich weniger Bewertungen als bisher | einmal wiederholen; bleibt es dabei, wurden Bewertungen bei Google gelöscht → `MAX_SHRINK` prüfen |
| Bewertungen veralten | Cron nach 60 Tagen deaktiviert | Repo → Actions → Workflow → „Enable workflow"; PAT hinterlegen |
| Zahlen auf der Seite ändern sich nicht | Vercel deployt nicht auf `main` | Vercel → Settings → Git prüfen |
| Build bricht ab: `reviews.json` nicht auflösbar | Datei fehlt oder wurde ignoriert | `git check-ignore -v src/data/reviews.json` muss leer sein |

---

## Sicherheit

- Der `SERPAPI_KEY` steht **ausschließlich** in der Umgebung bzw. als GitHub-Secret.
  Er landet nie in `reviews.json`, nie im Build-Log, nie im Website-Code.
- `.gitignore` sperrt `.env*` — auch „nur kurz zum Testen" gehört der Key nicht in eine Datei.
- Bei Verdacht auf Leak: **zuerst bei serpapi.com rotieren.** Das ist der eigentliche Fix;
  History-Bereinigung ist sekundär.

## Datenschutz

- Nachnamen werden bereits beim Abruf gekürzt („Max M."). Volle Nachnamen stehen nie in der
  ausgelieferten Datei.
- Es werden **keine** Google-Profilbilder gespeichert oder geladen — die Sektion zeigt Initialen.
  Deshalb ist `lh3.googleusercontent.com` auch aus der CSP entfernt.
- Löscht jemand seine Bewertung bei Google, verschwindet sie beim nächsten Lauf automatisch
  (binnen 24 h). Das ist zugleich der DSGVO-Löschweg.
- Details stehen in der Datenschutzerklärung, Abschnitt „Google-Bewertungen".

**Offen für den Owner:** SerpApi ins Verzeichnis von Verarbeitungstätigkeiten (Art. 30 DSGVO)
aufnehmen und den AVV abschließen.
