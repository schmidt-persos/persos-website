# Conversion Tracking

## Kompletter Funnel

```
User kommt via Google Ads
→ GCLID in URL (?gclid=...)
→ useTrackingParams() speichert GCLID in sessionStorage
→ User füllt Formular aus
→ HubSpot-Submission mit hs_google_click_id
→ Redirect auf /bewerbung_gesendet
→ GTM Trigger: Page URL enthält /bewerbung_gesendet
→ Google Ads Conversion-Tag feuert
→ Google Ads zählt Conversion und ordnet dem Klick zu
```

## Google Consent Mode v2

**Pflicht für zuverlässiges Tracking.** Ohne Default-Block werden Conversions nicht gezählt.

Reihenfolge im HTML `<head>`:
1. Consent Mode Default (alles `denied`)
2. localStorage-Check (sofortiges Update auf `granted` wenn bereits zugestimmt)
3. GTM-Script

Beim Cookie-Banner-Klick "Alle akzeptieren":
- `gtag('consent', 'update', { ad_storage: 'granted', ... })`
- localStorage `persos_cookie_consent = 'all'`

## Tracking-Dateien im Code

| Datei | Funktion |
|---|---|
| `src/lib/tracking.ts` | `useTrackingParams()` Hook — liest GCLID aus URL |
| `src/components/shared/CookieConsent.tsx` | Cookie-Banner + Consent-Update |
| `src/layouts/BaseLayout.astro` | GTM-Script + Consent-Default |
| `src/layouts/QuizLayout.astro` | GTM-Script + Consent-Default (Quiz-Seiten) |

## DataLayer Events

```js
// Formular gestartet
trackEvent("form_start", { label: jobTitle, category: "job_application" })

// Formular abgesendet
trackEvent("form_submit", { ... })
window.dataLayer.push({ event: "form_submit_success" })

// Formular-Fehler
trackEvent("form_error", { ... })

// Quiz-spezifisch
window.dataLayer.push({ event: "form_submit_success", form_type: "quiz_pflegekraft" })
```

## GTM Conversion-Setup

**Tag:** Google Ads-Conversion-Tracking (Danke-Seite)
- Conversion-ID: `10840367167`
- Conversion-Label: `8_3MCKbPjJEDEL_Ai7Eo`
- Trigger: Page URL enthält `persos-personal.de/bewerbung_gesendet`

**Wichtig:** Nur EIN Trigger pro Conversion-Tag. Kein DataLayer-Event zusätzlich — sonst doppelte Zählung.

## Domain-Konfiguration in GTM

Beide Domains müssen in GTM konfiguriert sein:
- `persos-personal.de`
- `www.persos-personal.de`

Ohne diese Konfiguration bricht die GCLID-Attribution — Conversions werden technisch gezählt aber können keinem Klick zugeordnet werden.

## CSP für Tracking

In `vercel.json` — NICHT in `public/_headers`:

```
img-src: https://www.googletagmanager.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://www.google.com
connect-src: https://www.google.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://ccm.collect.google.com https://stats.g.doubleclick.net
frame-src: https://www.googletagmanager.com https://bid.g.doubleclick.net
```

**Kritisch:** `frame-src: 'none'` blockiert GTM-Noscript-iframe vollständig.

## Häufige Fehlerquellen

1. **Consent Default fehlt** → Conversions werden nicht gezählt auch bei Zustimmung
2. **Domains nicht in GTM** → Attribution bricht, Conversions werden verworfen
3. **CSP blockiert GTM** → Tags laden nicht, kein Tracking möglich
4. **Doppelter Trigger** → Doppelte Conversion-Zählung pro Bewerber
5. **vercel.json vs public/_headers** → Vercel nutzt vercel.json — public/_headers wird ignoriert
6. **Zweiter Vercel-Account** → 403-Fehler, Domain-Konflikt
