# Deployment

## Git-Push-Befehl

```bash
git config user.email "athleticbmx@gmail.com"
git config user.name "Shawn Hammer"
git add -A
git commit -m "beschreibung"
git push https://GITHUB_TOKEN@github.com/athleticbmx-bot/persos-1.git main
```

Token erneuern unter: github.com → Settings → Developer Settings → Personal Access Tokens

## Vercel

- **Account:** Persos Personal Services GmbH
- **Projekt:** persos-1
- **Region:** Frankfurt (fra1)
- **Auto-Deploy:** Bei jedem Push auf `main`
- **Build-Zeit:** ca. 2-3 Minuten

**Wichtig:** Nur EIN Vercel-Account darf das Repo verbunden haben.
Zweiter Account → Domain-Konflikt → HTTP 403.

## Build lokal testen

```bash
npm install
npx astro build
# Erwartet: "63 page(s) built" und "Complete!"
```

## vercel.json

Alle HTTP-Header-Konfigurationen hier — NICHT in `public/_headers`.
Vercel bevorzugt `vercel.json`. `public/_headers` wird ignoriert wenn `vercel.json` existiert.

Wichtige Header:
- `Content-Security-Policy` — vollständig mit allen Google-Domains
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`

## Sitemap

`public/sitemap.xml` — manuell gepflegt.

Ausgeschlossen (noindex, nicht in Sitemap):
- `/quiz/*`
- `/pflege-jobs-berlin`
- `/zeitarbeit-pflege-berlin`
- `/pflegeleasing-berlin`
- `/krankenschwester-berlin`
- `/krankenpfleger-berlin`
- `/bewerbung_gesendet`

## robots.txt

`public/robots.txt`

Quiz-Seiten gesperrt:
```
Disallow: /quiz/
```

## Layouts

- `src/layouts/BaseLayout.astro` — Standard für alle Seiten
- `src/layouts/QuizLayout.astro` — Quiz-Seiten

Beide Layouts enthalten:
1. Consent Mode v2 Default
2. GTM-Script
3. GTM-Noscript-iframe

## Wichtige Konfigurationsdateien

| Datei | Zweck |
|---|---|
| `vercel.json` | HTTP-Headers, Rewrites, Redirects |
| `astro.config.mjs` | Astro + React Integration |
| `tailwind.config.mjs` | Design-System |
| `tsconfig.json` | TypeScript-Pfad-Aliases (`@/`) |
| `src/lib/berufsgruppen.ts` | Zentrale Berufsgruppen-Liste |

## Nach einem Deploy prüfen

1. `https://www.persos-personal.de/pflegekraefte` — Seite lädt
2. Form ausfüllen → HubSpot empfängt Lead mit `berufsgruppe`
3. `https://www.persos-personal.de/bewerbung_gesendet` — GTM DataLayer prüfen:
   ```js
   // In Browser-Console:
   console.log(window.google_tag_manager['GTM-M9DJNV4'])
   ```
4. Google Ads Conversion-Tag feuert auf `/bewerbung_gesendet`

Vor dem Push zusätzlich den automatischen Regressionstest laufen lassen:

```bash
npm run build
npx astro preview --port 4399 &
node scripts/verify-tracking.mjs
```

Vollständiges Protokoll inkl. Rollback-Kriterien:
[HANDOFF-2026-08-06-pagespeed-seo-tracking.md](HANDOFF-2026-08-06-pagespeed-seo-tracking.md) Abschnitt 4.
