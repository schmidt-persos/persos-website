# GTM & Tracking-Konfiguration

## Google Tag Manager

- **Container-ID:** `GTM-M9DJNV4`
- **Account:** Persos Personal Services GmbH
- **Container:** persos-personal.de
- **Live-Version:** 13 (Stand: Mai 2026)
- **Eingebunden in:** `src/layouts/BaseLayout.astro` und `src/layouts/QuizLayout.astro`

## Google Ads

- **Conversion-ID:** `AW-10840367167`
- **Conversion-Label:** `8_3MCKbPjJEDEL_Ai7Eo`
- **Conversion-Name:** Lead-Formular senden

## Google Analytics 4

- **Measurement-ID:** `G-6MFS8PWBLZ`

## GTM Tags (konfiguriert)

| Tag | Typ | Trigger |
|---|---|---|
| Conversion-Verknüpfung | Conversion Linker | Alle Seiten |
| Google Ads Conversion-Tracking (Danke-Seite) | Google Ads Conversion | Danke-Seite |
| Google Ads Conversion-Tracking (Quiz) | Google Ads Conversion | Quiz Trigger |
| Google Analytics GA4-Konfiguration | Google Tag | Alle Seiten |
| Google-Tag AW-10840367167 | Google Tag | Initialization - Alle Seiten |
| Klick auf Telefonnummer | GA4 Event | Telefonnummer |

## Trigger

- **Danke-Seite (Bewerbung gesendet):** Page URL enthält `persos-personal.de/bewerbung_gesendet`
- **Quiz:** Benutzerdefiniertes Ereignis `form_submit_success` mit form_type enthält `quiz`

## Google Consent Mode v2

Eingebunden direkt vor dem GTM-Script in beiden Layouts:

```js
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500,
});
```

Beim Seitenaufruf: localStorage `persos_cookie_consent` wird geprüft.
Wenn `all` → sofortige `gtag('consent', 'update', {...granted})` vor GTM.

## DataLayer Events (aus dem Code)

```js
// Nach jedem erfolgreichen Form-Submit
window.dataLayer.push({ event: "form_submit_success" })

// Quiz-spezifisch
window.dataLayer.push({ event: "form_submit_success", form_type: "quiz_pflegekraft" })
window.dataLayer.push({ event: "form_submit_success", form_type: "quiz_einrichtung" })
```

## Wichtige Erkenntnisse

- **Conversion-Verknüpfungs-Tag ist Pflicht** — ohne ihn kann Google Ads GCLID-Cookies nicht korrekt setzen
- **Beide Domains müssen in GTM konfiguriert sein** (`persos-personal.de` und `www.persos-personal.de`) — sonst bricht Attribution
- **Consent Mode v2 muss VOR GTM-Script stehen** — sonst werden Conversions nicht gezählt auch wenn User zustimmt
- **Kein doppelter Trigger** — entweder URL-Trigger ODER DataLayer-Event für Conversion — nie beides gleichzeitig
- **GTM Account:** Zugang über `timo.fegeler@gmail.com` — er ist der Container-Owner

## CSP-Einbindung für GTM

In `vercel.json` (nicht `public/_headers` — Vercel bevorzugt vercel.json):

```
script-src: https://www.googletagmanager.com
img-src: https://www.googletagmanager.com https://googleads.g.doubleclick.net https://www.googleadservices.com
connect-src: https://www.google.com https://stats.g.doubleclick.net https://googleads.g.doubleclick.net https://www.googleadservices.com https://ccm.collect.google.com
frame-src: https://www.googletagmanager.com https://bid.g.doubleclick.net
```
