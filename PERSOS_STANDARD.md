# PERSOS DEVELOPMENT STANDARD
## Marktführerstandard für Healthcare-Zeitarbeit Websites
### Version 1.0 — April 2026

---

## PRÄAMBEL: WARUM DIESES PROJEKT FUNKTIONIERT

Diese Dokumentation fasst die Prinzipien, Entscheidungen und technischen Standards zusammen, die das PERSOS-Projekt von einer Lovable-Migration zu einer produktionsreifen, SEO-optimierten, performance-starken Website geführt haben. 

**Desktop Score: 100/100. Mobile: 77 (aktiv in Optimierung).**  
**TTFB: 18ms. CLS: 0. TBT: 30ms.**

Das ist kein Zufall. Das ist System.

---

## TEIL 1: WARUM ES FUNKTIONIERT HAT

### 1.1 Scannen vor Bauen — immer

Jede Session beginnt mit vollständigem Lesen des bestehenden Codes, bevor eine einzige Zeile geschrieben wird. Das verhindert:
- Duplizierte Logik
- Inkompatible Patterns
- Falsche Farb- oder Schriftwerte
- Kaputte Imports nach Umstrukturierung

**Regel:** `cat`, `grep`, `ls` vor dem ersten `str_replace`.

### 1.2 Eine einzige Source of Truth pro Domäne

| Domäne | Datei | Warum |
|---|---|---|
| Alle Jobs (32+) | `jobsData.ts` | Einmal pflegen, überall verfügbar |
| Header-Navigation | `headerJobs.ts` | Minimal-Version: 4KB statt 106KB |
| Recruiting-Seiten | `recruitingData.ts` | Separate Datenstruktur, gleicher Slug-Key |
| Design-Tokens | `global.css` CSS Variables | Nicht in Tailwind-Config, nicht inline |
| Blog-Content | `src/content/blog/*.md` | Astro Content Collections |

**Regel:** Wenn etwas zwei Mal im Code steht, wird es abstrahiert. Sofort.

### 1.3 Commit-Disziplin

58 Commits. Jeder beschreibt genau was passiert ist:
```
feat: Quiz 1 komplett rebuilt – Multi-Select Painpoints, Branching FGKP/GKKP
perf: Header jobsData 106KB→4KB, LCP static HTML fix, font latin-only (-20%)
fix: Mobile-Menü – Kontrast-Fix via inline styles, Job-Pills größer
```

**Regel:** Jeder Commit ist ein abgeschlossener Zustand. Nie halb fertig pushen.

### 1.4 Build vor Push — immer

```bash
npm run build
```
Kein einziger Push ohne erfolgreichen Build. Das hat mehrfach Produktions-Crashes verhindert. JSX-Fehler, doppelte Imports, fehlende Typen — alles wird lokal gefunden.

---

## TEIL 2: DAS DESIGN SYSTEM

### 2.1 Brand Tokens

```css
/* Navy Deep Background — einzigartiger Marker */
--persos-navy-deep: hsl(217, 45%, 9%)

/* Brand Gradient — von Blau nach Orange */
--gradient-brand: linear-gradient(135deg, 
  hsl(213,72%,39%) 0%, 
  hsl(215,70%,45%) 50%, 
  hsl(27,96%,61%) 100%
)

/* Card Radius */
--card-radius: 20px
```

### 2.2 Typografie-Hierarchie

| Klasse | Font | Verwendung |
|---|---|---|
| `font-heading` | Plus Jakarta Sans | Alle Headlines, Labels, Buttons |
| `font-body` | DM Sans | Fließtext, Beschreibungen |

**Gewichte geladen:** 600, 700, 800 (Plus Jakarta Sans) + 400, 500 (DM Sans)  
**Subset:** latin-only — DSGVO-konform, kein Google Fonts Request

### 2.3 Das Persos-Komponenten-System

Vier wiederverwendbare Haupt-Patterns, die überall einheitlich eingesetzt werden:

**1. `persos-gradient-border`**
```html
<div class="persos-gradient-border">
  <div class="persos-gradient-border-overlay" />
  <div class="persos-gradient-border-inner">
    <!-- Inhalt -->
  </div>
</div>
```
2px Gradient-Rahmen (Blau → Orange), weiße Innenfläche, Hover: Overlay ausblenden = Gradient sichtbar.

**2. `persos-reveal-line`**
```css
.persos-reveal-line::after {
  content: '';
  position: absolute; bottom: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, hsl(213,72%,39%), hsl(27,96%,61%));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.persos-reveal-line:hover::after { transform: scaleX(1); }
```
Horizontale Gradient-Linie fährt von links auf Hover. Sitewide konsistent.

**3. `card-lift`**
```css
.card-lift:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.12);
}
```

**4. `AnimatedSection`**
IntersectionObserver-basiertes Reveal. `direction="up|left|right"`, `delay={ms}`, `threshold`, `rootMargin: "100px 0px"` für frühes Triggern. `willChange` für GPU-Compositing.

### 2.4 Farblogik — Hell vs. Dunkel

| Kontext | Hintergrund | Verwendung |
|---|---|---|
| Hero / Fullscreen | `hsl(217,45%,9%)` Navy Deep | Hero, Quiz, Berlin-Dark-Sektionen |
| Card | `white` mit Gradient-Border | Persos-Cards, FAQ, Testimonials |
| Section Light | `slate-50` / `white` | Reguläre Content-Sektionen |
| Section Accent | `gradient-brand` | LaraSection, FinalCTA, Berlin Hero |

**Regel:** Keine generischen Grau-Boxen. Jede Sektion hat eine bewusste Farbentscheidung.

---

## TEIL 3: PERFORMANCE-STANDARD

### 3.1 Core Web Vitals Zielwerte

| Metrik | Ziel | Aktuell Desktop | Aktuell Mobile |
|---|---|---|---|
| LCP | < 2,5s | 0,4s ✅ | 5,0s 🔴 |
| FCP | < 1,8s | 0,2s ✅ | 1,9s 🟡 |
| TBT | < 200ms | 40ms ✅ | 100ms ✅ |
| CLS | 0 | 0.001 ✅ | 0 ✅ |
| TTFB | < 100ms | 22ms ✅ | 22ms ✅ |

### 3.2 Bundle-Hierarchie

```
hoisted.js       ~14KB   Astro ViewTransitions (immer)
framer.js       124KB   Framer Motion (separater chunk, gecacht)
ui.js           255KB   Radix UI (lazy-loaded, nur bei Interaktion)
jobsData.js     106KB   Job-Daten (NUR auf Job-Seiten, nicht global)
headerJobs.ts     4KB   Navigation-Daten (überall statt jobsData)
```

**Regel:** Kein 3rd-Party-Bundle im kritischen Pfad der Homepage.

### 3.3 LCP-Strategie

Das LCP-Element (Hero-Bild) muss im **statischen HTML** stehen, nicht in React. React hydratisiert erst nach JS-Load — das ist für Mobile ~1.700ms Render-Delay.

```astro
<!-- index.astro — BEVOR die React-Komponente -->
<div id="lcp-hero-static" aria-hidden="true" style="position:fixed;inset:0;z-index:0;">
  <img src={heroImg.src} fetchpriority="high" decoding="async" />
</div>
<!-- + preload im <head> -->
<link rel="preload" as="image" href={heroImg.src} fetchpriority="high" />
```

### 3.4 Hydration-Strategie

| Priorität | Strategie | Komponente |
|---|---|---|
| Sofort sichtbar + interaktiv | `client:load` | Header, HeroSection, Quiz |
| Below-fold interaktiv | `client:visible` | Formulare, Sektionen |
| Selten gebraucht | `client:idle` | Impressum, Datenschutz, Über uns |
| Nur bei Interaktion | `React.lazy()` | QuickApplyModal (254KB Radix) |

### 3.5 Bild-Optimierung

```
Formate:     WebP für alle Assets (kein PNG außer Favicon)
Max-Breite:  1200px für reguläre Bilder, 800px für Mobile-Hero
Qualität:    72-82% je nach Bildtyp
Hero:        fetchPriority="high" + loading="eager" + preload
Below fold:  loading="lazy" + decoding="async"
```

### 3.6 CSS-Strategie

```
Font-Imports:   latin-only subsets, nur verwendete Gewichte (5 statt 9)
Tailwind:       applyBaseStyles: false (kein Reset-Overhead)
Kritisch:       Inlined im <head> via <style> für above-fold
Cache:          /_astro/* immutable 1 Jahr, HTML no-cache
```

### 3.7 Animationen — GPU-Only

**Erlaubt (GPU-composited):**
- `transform: translateY/X/scale`
- `opacity`

**Verboten (Layout-Recalc):**
- `height`, `width`, `top`, `left`, `margin`, `padding`

```css
/* Falsch: */
transition: height 100ms linear;

/* Richtig: */
transform: scaleY(${percent / 100});
transition: transform 100ms linear;
willChange: transform;
```

---

## TEIL 4: SEO-STANDARD

### 4.1 Structured Data — überall

Jede Seite hat mindestens:
- `Organization` (global in BaseLayout)
- Seiten-spezifisch: `JobPosting`, `FAQPage`, `LocalBusiness`, `BreadcrumbList`

```astro
<BaseLayout structuredData={[localBusiness, faqSchema, breadcrumb]} />
```

### 4.2 Sitemap-Hierarchie

```xml
Priority 1.0:    / (Homepage)
Priority 0.95:   /berlin/pflege-zeitarbeit, /pflegekraefte
Priority 0.90:   /jobs/[slug] (32 Seiten)
Priority 0.80:   /einrichtungen, /blog
Priority 0.70:   /blog/[slug], /recruiting/[profession]
```

### 4.3 Content-Strategie

**3 SEO-Blog-Artikel mit AEO-Ausrichtung:**
1. `gkp-gehalt-berlin-2025.md` — Keyword: "GKP Gehalt Berlin"
2. `gehalt-gesundheits-krankenpfleger-berlin.md` — Long-tail Gehalt
3. `wunschdienstplan-pflege-zeitarbeit.md` — Keyword: "Wunschdienstplan Pflege"

**Prinzip:** Jeder Artikel beantwortet eine konkrete Suchanfrage vollständig. Am Ende: Berlin-CTA.

### 4.4 Canonical + Meta

Jede Seite hat:
- Eindeutiger `<title>` (max 60 Zeichen)
- Meta Description (max 160 Zeichen mit CTA)
- `canonical` = absolute URL
- `og:image`, `og:type`, `twitter:card`
- `robots: index, follow, max-snippet:-1, max-image-preview:large`

---

## TEIL 5: KONVERSIONS-ARCHITEKTUR

### 5.1 Drei-Funnel-Modell

```
Schnellschiesser   →  FloatingCTA / Hero-Button / QuickApplyModal
Normal             →  KarriereBewerbung Form (4 Felder, 30 Sekunden)
Recherchierer      →  Blog → Quiz → Form
```

### 5.2 Quiz-Strategie

**Quiz 1 — Pflegekraft:**
- Multi-Select Painpoints (6 Optionen) → personalisiertes Ergebnis
- Branching: FGKP → 12 Fachrichtungen, GKKP → 4 Spezialisierungen
- TV GVP-basierte Gehaltsberechnung
- Social Proof Counter (tagesbasiert)
- WhatsApp-Share
- Direkter Job-Link auf Ergebnisseite

**Quiz 2 — Einrichtung:**
- 4 Steps: Typ → Bereiche → Dringlichkeit → Erfahrung
- Anti-Einwand-Block bei negativer Zeitarbeit-Erfahrung
- Calendly-Integration (pending)

### 5.3 Verlinkungsnetz (intern)

```
Homepage → Pflegekraefte → Berlin-Seite → Quiz → Jobs
Blog-Artikel → Berlin-Seite (jeder Artikel)
Job-Seiten → Breadcrumb: Pflegekräfte → Berlin → Job
Header-Dropdown → Berlin 🐻
Footer → Pflege-Zeitarbeit Berlin
Mobile-Menü → Berlin als Featured Full-Width Card
```

---

## TEIL 6: COPYWRITING-STANDARD

### 6.1 Basis-Regeln

| Verboten | Erlaubt |
|---|---|
| "fair", "wertschätzend" (leere Behauptung) | Behauptung + Zahl/Beweis sofort |
| Gross-Monatsgehalt | Nur Stundensätze oder "bis zu X€" |
| "übertariflich", "außertariflich" bei Hilfskräften | "Top Bezahlung" |
| Em-Dashes (AI-Pattern) | – oder Komma |
| "hervorragend", "exzellent" | Konkretes Adjektiv |

### 6.2 Gehalts-Framing

```
✓ "bis zu 60% über Tariflohn*"
✓ "außertarifliche Bezahlung" (nur für Fachkräfte)
✓ "inkl. steuerfreier Zuschläge" immer dabei
✗ "faire Bezahlung"
✗ "Brutto-Jahresgehalt 60.000€"
```

### 6.3 Drei Wahrheiten (Differenzierung)

1. **Jede Minute wird bezahlt** — TV GVP §5, keine unbezahlten Übergaben
2. **Kein ungeplantes Einspringen** — Wunschdienstplan ist bindend, 200+ Einrichtungen = immer Lösung
3. **Nachtdienste brutto = netto** — § 3 Nr. 31 EStG, steuerfreie Zuschläge

### 6.4 Tonalität

Hormozi-Style adaptiert für Healthcare:
- Provokative Hero-Sektionen ("Berlin hat 80 Kliniken. Du brauchst nur einen Arbeitgeber.")
- Warme, konkrete Benefits (keine Floskeln)
- Faktische FAQs (direkte Antworten, keine Umschreibungen)
- Du-Form durchgängig

---

## TEIL 7: TECHNISCHE ARCHITEKTUR

### 7.1 Stack

```
Framework:    Astro 4.16 (Static Output)
UI Library:   React 18 (Islands Architecture)
Styling:      Tailwind CSS + CSS Variables
Animation:    Framer Motion (lazy-loaded)
UI Components: Radix UI (lazy-loaded)
Fonts:        @fontsource (lokal, DSGVO-konform)
Deployment:   Vercel (Edge Network)
Analytics:    GA4 + PostHog (Platzhalter aktiv)
Forms:        HubSpot API (Platzhalter)
Reviews:      Featurable GMB Widget
```

### 7.2 Routing

```
/                          → index.astro
/pflegekraefte             → pflegekraefte.astro
/jobs/[slug]               → jobs/[slug].astro  (32 statische Seiten)
/berlin/pflege-zeitarbeit  → berlin/pflege-zeitarbeit.astro
/quiz                      → quiz.astro
/quiz/einrichtung          → quiz/einrichtung.astro
/blog/[slug]               → blog/[slug].astro
/recruiting/[profession]   → recruiting/[profession].astro
```

**Schlüsselprinzip:** `/recruiting/:profession` und `/jobs/:slug` teilen `jobsData.ts`. Keine doppelte Datenhaltung.

### 7.3 Astro Islands — Hydration-Budget

Jede React-Komponente kostet JS-Download. Budget-Bewusstsein:

```
client:load   = sofort, blockiert LCP-Zeit → sparsam einsetzen
client:visible = erst bei Sichtbarkeit → Standard für Sektionen
client:idle   = erst nach Browser-Idle → statische Inhaltsseiten
lazy()        = erst bei User-Aktion → Modals, schwere Komponenten
```

### 7.4 Data Flow (Zielarchitektur)

```
Website Forms → Supabase → Persos OS Dashboard → Google Ads API
```
**Kein HubSpot**, kein Drittanbieter-CRM. Direkte Pipeline.

---

## TEIL 8: BEKANNTE PROBLEME + OFFENE PUNKTE

### 8.1 Performance (aktuell, in Bearbeitung)

**Mobile LCP 5,0s — Ursache:**
```
Time to First Byte:     0ms     ✅
Ressourcen-Verzögerung: 400ms   ← render-blocking CSS
Ressource laden:        410ms   ← hero-mobile.webp
Render-Verzögerung:     1.740ms ← React hydration delay
```

**Fix-Plan:**
1. `hero-mobile.webp` statisch im HTML (wie Desktop bereits gelöst)
2. Featurable Widget async laden (131KB JS, 261ms Main Thread)
3. `preconnect` zu `featurable.com` + `lh3.googleusercontent.com`

**Featurable-Problem:** Externe Review-Bilder ohne `alt`-Attribute — nicht kontrollierbar. Lösung: eigene Review-Komponente oder `aria-hidden="true"` auf Widget-Container.

### 8.2 Accessibility (aktiv)

| Issue | Quelle | Fix |
|---|---|---|
| Buttons ohne aria-label | Featurable Carousel | Nicht kontrollierbar (extern) |
| img ohne alt | Featurable Reviews | Nicht kontrollierbar (extern) |
| Footer Kontrast | `opacity-50` auf weißem Grund | `opacity-70` oder `text-slate-600` |
| Footer h4 Hierarchie | h4 ohne vorangehendes h3 | h4 → p oder section nav |
| WhatsApp-Link | Kein aria-label | `aria-label="WhatsApp öffnen"` |

### 8.3 Offene Features

- [ ] Alle 6 Formulare ohne Backend (nur Toast)
- [ ] GA4 / PostHog IDs noch nicht eingetragen
- [ ] HubSpot Portal-ID für Quiz-Formulare
- [ ] Calendly-Integration Quiz 2 Ergebnisseite
- [ ] AÜG-Erlaubnisnummer im Impressum
- [ ] FGKP Außerklinische Beatmung, Radiologie (fehlende Jobs)

---

## TEIL 9: MARKTFÜHRER-PARAMETER

### 9.1 Was uns von den Wettbewerbern unterscheidet

| Wettbewerber | Problem |
|---|---|
| BREKSTAR | Kein SEO-Blog, keine AEO-Optimierung |
| Vitago | Kein SEO-Blog, generisches Design |
| Doctari | Enterprise-Template, kein lokaler Berlin-Fokus |
| Pflegia | Job-Board-Mentalität, kein Branding |

**Unser Vorteil:**
1. Einzige Berliner Pflegezeit-Seite mit AEO-Blog
2. Einzige mit interaktivem Gehalts-Quiz
3. Einzige mit TV GVP-basierter Gehaltsberechnung im Quiz
4. Einzige Berlin-spezifische Landingpage mit 12-Bezirk-Grid
5. Desktop Score 100 — kein Wettbewerber kommt nah dran

### 9.2 SEO-Dominanz-Fenster

Zeitfenster bis Wettbewerber aufholen: **6 Monate** (aktuell kein relevanter Konkurrent hat einen SEO-Blog für diese Keywords).

---

## TEIL 10: TEMPLATE FÜR NEUE PROJEKTE

### 10.1 Projekt-Kickoff Checkliste

```
□ Vollständiges Brand-Audit (Farben, Fonts, Gradient-Logik)
□ Alle vorhandenen Komponenten scannen bevor neue bauen
□ Design-Token-Datei (global.css) von Tag 1
□ Eine Source of Truth pro Domäne festlegen
□ Hydration-Budget definieren (was braucht client:load wirklich?)
□ LCP-Element identifizieren und statisch in HTML setzen
□ Font: @fontsource statt Google Fonts
□ Commit-Konvention: feat/fix/perf/refactor: [was] – [warum]
□ Build lokal vor jedem Push
□ _headers für Vercel Cache (immutable für _astro/*)
□ robots.txt + sitemap.xml von Tag 1
□ Structured Data von Tag 1 (Organization global, Seiten-spezifisch)
```

### 10.2 Performance-Pflichtregeln

```
□ Kein 3rd-Party-JS im kritischen Pfad
□ Hero-Bild: statisch im HTML + preload im <head>
□ Alle Animationen: nur transform + opacity (GPU-composited)
□ ScrollProgressBar: scaleY statt height
□ Framer Motion: separater manualChunk
□ Radix UI: lazy() oder separater manualChunk
□ Schwerste JS-Chunks: lazy-loaded hinter User-Interaktion
□ Images: WebP, 72-82%, max 1200px, lazy unterhalb fold
□ Fonts: latin-only, nur verwendete Gewichte
```

### 10.3 Accessibility-Pflichtregeln

```
□ Alle Bilder: alt="" (dekorativ) oder beschreibender Text
□ Alle Icon-Buttons: aria-label
□ Heading-Hierarchie: h1 → h2 → h3 (kein Überspringen)
□ Kontrast: WCAG AA (4.5:1 für Fließtext)
□ prefers-reduced-motion Safety-Net auf allen Animationen
□ Skip-Link für Tastaturnavigation
```

### 10.4 SEO-Pflichtregeln

```
□ Canonical-URL auf jeder Seite
□ Structured Data: Organization global + Seiten-spezifisch
□ Sitemap mit korrekten Prioritäten
□ Blog: AEO-Fragen als H2 in korrekter Reihenfolge
□ Alt-Attribute auf ALLEN Bildern (auch dekorative: alt="")
□ Kein noindex auf produktiven Seiten
□ robots.txt: nur /intern oder /draft-Seiten blocken
```

---

## SCHLUSSGEDANKE

Die Migration und Weiterentwicklung lief einwandfrei weil kein einziger Schritt übersprungen wurde. Jede Entscheidung hatte einen Grund. Jeder Grund ist hier dokumentiert.

Das ist nicht eine Sammlung von Best Practices. Das ist eine Methode.

**Scan first. Think before build. Test before push. Document as you go.**

Diese vier Prinzipien machen den Unterschied zwischen einer Website die funktioniert und einer die dominiert.

---

*PERSOS Personal Services GmbH — Berlin, April 2026*  
*Joachimsthaler Str. 17, 10719 Berlin*

