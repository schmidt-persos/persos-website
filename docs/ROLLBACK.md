# Rollback — zurück auf den letzten funktionierenden Stand

Vier Ebenen, absteigend nach Geschwindigkeit. **Ebene 1 braucht keinen Build und keinen Commit**
und ist im Zweifel immer der erste Griff.

## Wiederherstellungspunkte

| Tag | Zeigt auf | Bedeutung |
|---|---|---|
| `live-pre-reviews` | `9ceb76b` | Der Stand, der vor dem Umbau **live** war (17. Juli 2026) |
| `local-pre-reviews` | `b7c51b5` | Der lokale Stand vor dem Umbau (12 Commits weiter) |

```bash
git show live-pre-reviews --stat | head
```

> Die beiden Stände sind **nicht** identisch: Vor dem Umbau lag die lokale `main` 12 Commits
> vor `origin/main`. Live lief der ältere Stand.

---

## Ebene 1 — Vercel Instant Rollback (Sekunden)

Vercel behält jedes Production-Deployment als fertiges Artefakt.

1. Vercel-Dashboard → Projekt → **Deployments**
2. Das letzte grüne Deployment auswählen
3. **⋯ → Promote to Production**

Der alte Build wird sofort wieder ausgeliefert. Es wird nichts neu gebaut, nichts kompiliert —
es kann dabei nichts schiefgehen.

CLI-Variante:

```bash
npx vercel rollback <deployment-url>
```

**Wichtig:** Der nächste Push auf `main` überschreibt diesen Rollback wieder. Ebene 1
verschafft Zeit, sie ersetzt keine Korrektur im Repo. Wenn du Zeit brauchst, zusätzlich:

```bash
gh workflow disable reviews-refresh.yml    # verhindert, dass der Cron dazwischenfunkt
```

---

## Ebene 2 — Not-Aus nur für die Bewertungen (ein Commit)

Wenn ausschließlich die Bewertungs-Sektion Ärger macht und der Rest des Deploys bleiben soll:

```ts
// src/data/reviewStats.ts
export const REVIEWS_ENABLED = false;
```

Wirkung: Die Sektion verschwindet aus der Startseite, `AggregateRating` und `Review[]`
verschwinden aus dem Schema. Alles andere — Zahlen auf den Jobseiten, Hero-Stats, CSP —
bleibt unberührt. Kein Rückbau, kein Revert.

---

## Ebene 3 — nur die Daten zurückdrehen

Bewertungen kaputt oder unerwünscht, Code in Ordnung. `src/data/reviews.json` ist versioniert;
jeder Bot-Commit ist ein eigener Wiederherstellungspunkt.

```bash
git log --oneline -- src/data/reviews.json     # alle Datenstände ansehen
git checkout <sha> -- src/data/reviews.json    # gewünschten zurückholen
git commit -m "revert(reviews): Datenstand <sha> wiederhergestellt"
git push

# NICHT VERGESSEN — sonst holt der Cron morgen früh die kaputten Daten zurück:
gh workflow disable reviews-refresh.yml
```

Wieder scharfschalten: `gh workflow enable reviews-refresh.yml`

---

## Ebene 4 — den gesamten Umbau zurücknehmen

Der Umbau liegt auf dem Branch `feat/google-reviews` mit **einem atomaren Commit pro Phase**
und wird als **ein** Merge-Commit nach `main` gebracht.

```bash
git revert -m 1 <merge-sha>     # kompletter Umbau raus
git push
```

Einzelne Phase statt alles:

```bash
git log --oneline main          # Commit der betroffenen Phase suchen
git revert <sha>
```

Deshalb sind Schema, Zahlen-Sync, CSP und Datenschutz **getrennte** Commits — man kann einen
Teil zurücknehmen, ohne den Rest zu verlieren.

Harter Notfall („zurück auf den Stand vom 17. Juli"): mit `git revert` gegen
`live-pre-reviews` arbeiten, **nicht** mit `reset --hard` + Force-Push. Kein Historienverlust,
Vercel deployt ganz normal.

---

## Was nicht zurückgedreht werden muss

- **CSP** (`vercel.json`): die Änderung ist rein subtraktiv — die Featurable-Domains wurden
  entfernt. Rollt man den Code zurück, ohne die CSP mitzurollen, funktioniert trotzdem alles;
  es gibt nichts mehr, was diese Domains bräuchte.
- **Zahlen-Sync**: reiner String-Austausch. Ein Revert stellt die alten Literale wieder her.
- **Kein Datenverlust möglich**: Quelle ist Googles öffentliches Profil. Ein verlorenes
  `reviews.json` ist mit einem Skriptlauf wiederhergestellt
  (`node scripts/fetch-reviews.cjs`).

---

## Vor dem Ernstfall einmal üben

Ebene 1 einmal durchspielen, statt sie nur zu lesen:

1. Nach dem ersten erfolgreichen Deploy auf das vorherige Deployment promoten
2. Live-Seite kurz prüfen
3. Wieder zurück-promoten

Dauert zwei Minuten und ist der einzige Weg, sicher zu wissen, dass der Notausgang offen ist.
