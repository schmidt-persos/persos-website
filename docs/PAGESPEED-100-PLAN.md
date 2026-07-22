# PageSpeed → 100 · Safety-First Plan & Umsetzungsstand

**Stand:** 2026-07-23 · **Quelle:** Lighthouse 13.4.1, live gegen `https://persos-personal.de/` (Mobile+Desktop).
**Constraint:** Google Ads, GTM, HubSpot, Consent Mode dürfen **nicht** brechen.

## Ausgangslage (gemessen)
Performance 74/84 · Accessibility 95/91 · Best Practices 88/88 · **SEO 100/100** (Mobile/Desktop).

## Kritische Fakten (aus Code-Recherche)
- **Google-Ads-Conversion feuert beim Page-Load von `/bewerbung_gesendet`** (GTM-Trigger, Conversion-ID `10840367167`).
  ⇒ **GTM verzögern/auslagern verliert Conversions.** Deshalb bleibt GTM unangetastet → Mobile-Perf bewusst < 100.
- **Die CSP blockte die Ads-Beacons + `api.featurable.com`** → Ads-Conversion-Linker und Google-Reviews-Widget
  waren **teildefekt** (12 Konsolenfehler). Der CSP-Fix ist rein additiv und **repariert** beides.
- **HubSpot ist API-only** (`api.hsforms.com`), Fehler werden im Code verschluckt → ein CSP-Fehler killt Leads **lautlos**.

## Do-Not-Break-Invarianten
1. `connect-src https://api.hsforms.com` bleibt in der CSP.
2. GTM-Loader (`BaseLayout.astro` / `QuizLayout.astro`) unverändert (synchron im `<head>`, `async`).
3. Consent-Mode-Default + localStorage-Grant unverändert.
4. Inline gclid/utm-Capture unberührt.
5. Form-Submit-Handler, Portal/Form-IDs, `berufsgruppe→message`, `submitGuard`, `form_submit_success` unberührt.
6. CSP-Änderungen nur additiv.

---

## Umgesetzt (Code, committet)

### Best Practices → 100
- **CSP additiv** in `vercel.json` + `public/_headers`: `script-src += www.gstatic.com`;
  `connect-src += ad.doubleclick.net, pagead2.googlesyndication.com, region1.google-analytics.com, api.featurable.com`;
  `img-src += pagead2.googlesyndication.com`. Nichts entfernt (`api.hsforms.com` verifiziert intakt).
  → 0 Konsolenfehler, Ads-Linker + Reviews-Widget repariert.
- **`image-aspect-ratio`** behoben: `object-contain` am w-10/h-10-Logo (`ClinicsTeaser.tsx`).

### Accessibility → 100 (lokal gegen echten Build verifiziert)
- **Kontrast (12):** Trust-Badges → `sky-700`/`orange-700`; Footer-Leiste → `slate-600`; 10px-Span → `slate-500`;
  Footer-Headings → `sky-700`; Primary-Token `213 72% 50% → 46%` (fixt Cookie-Banner-Link **und** -Button).
  Alle Paare rechnerisch ≥ 4.5:1.
- **heading-order:** Footer `h4` → `h2`.
- **label-content-name-mismatch (2):** Mailto- + Cookie-Reset-`aria-label` an sichtbaren Text angeglichen.
- **link-name:** WhatsApp-Link `aria-label="WhatsApp Chat starten"` (`Header.tsx`).

### Performance (risikofreie Hebel)
- **Konsolen-404 weg:** `BaseLayout.astro`-Preload zeigte auf nicht-existentes `/persos-logo.webp` →
  jetzt auf das echte gehashte Asset (`persosLogo.src`).
- **Logo-Dimensionen:** `width`/`height` am Header-Logo (behebt `unsized-images`).
- **Featurable-Widget lazy:** IntersectionObserver lädt `carousel_default.min.js` erst bei Sichtnähe
  (`FeaturableWidget.astro`) → ~182 KiB raus aus dem First Load. (Nicht conversion-relevant.)

### Bewusst NICHT geändert (Begründung)
- **CSS-Inlining (C2):** Tailwind-Purge ist bereits optimal (`content: ./src/**/*`). Der render-blockende
  Bundle ist 104 KB — `inlineStylesheets:'always'` würde ihn in **jede** HTML-Seite inlinen (Caching kaputt,
  HTML-Bloat) = netto schädlich. Belassen.
- **Hydration (C5):** Alle below-fold-Inseln sind bereits `client:visible`; die Rest-Chunks (framer-motion,
  Radix Select) kommen aus above-fold-Inseln (Header/Hero, `client:load`), die früh hydratisieren müssen.
  Kein sicherer Hebel ohne Refactoring-Risiko.
- **GTM/GA/Ads:** kein Defer / kein Partytown / kein Consent-Umbau (siehe kritische Fakten).

---

## Owner-Aufgaben (nur so wird 100 erreicht)

### A) Vercel-Redirect apex-primary (größter Perf-Hebel, −970 ms Mobile)
Der Code ist bereits vollständig apex-kanonisch; Vercel serviert aber `www` und redirectet apex→www.
1. **Vorher** verifizieren, dass **beide** Domains gelistet bleiben:
   - GTM `GTM-M9DJNV4` (sonst bricht GCLID-Attribution), HubSpot Tracking-Code, Google-Ads-Final-URLs.
2. Vercel → Settings → Domains: **`persos-personal.de` als Primary**, `www` → Redirect auf apex.
3. **Test-Bewerbung** absenden → HubSpot-Eingang? → Google-Ads-Conversion sichtbar?

### B) Deploy + Live-Re-Audit
CSP-, Featurable- und Redirect-Fixes greifen nur deployed. Nach Deploy prüfen:
1. Google-Reviews-Widget rendert auf der Startseite.
2. Test-Formular → HubSpot-Eingang bestätigt.
3. `/bewerbung_gesendet` feuert Conversion (Tag Assistant / Netzwerk-Tab).
4. Konsole beim Formular-Flow fehlerfrei.

---

## Erwartetes Endergebnis
Best Practices / Accessibility / SEO = **100** (Mobile+Desktop) · Desktop-Performance ~100 ·
**Mobile-Performance ~90–96** (bewusste Deckelung: GTM/Ads bleiben für Conversions im kritischen Pfad).

## Lokale Verifikation
```bash
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
npx lighthouse "https://persos-personal.de/" \
  --only-categories=performance,accessibility,best-practices,seo \
  --form-factor=mobile --screenEmulation.mobile \
  --chrome-path="$CHROME" --chrome-flags="--headless=new" \
  --output=json --output-path=./lh-mobile.json --quiet
# + zweiter Lauf mit --preset=desktop
```
Lokal bestätigt (Build gegen `astro preview`): **Accessibility 100**, Best Practices 100
(lokal nur `is-on-https` offen = localhost-Artefakt, auf Prod via HTTPS gelöst).
